import { PLATFORM_SWITCHES, type PlatformModuleCode } from '@sms-pro/types';
import { isModuleEnabledWithDependencies } from '@sms-pro/domain';

const VALID_MODULE_CODES = new Set<string>(PLATFORM_SWITCHES.map((m) => m.code));

/**
 * Normalizes requested M01–M14 modules:
 * - Filters to valid canonical module codes
 * - Always keeps mandatory core M01 & M02
 * - Automatically includes transitive dependencies so M01–M14 invariants hold
 */
export function normalizePlatformModules(requested: readonly string[]): PlatformModuleCode[] {
  const result = new Set<PlatformModuleCode>(['M01', 'M02']);

  const addWithDeps = (code: PlatformModuleCode) => {
    if (result.has(code)) return;
    const def = PLATFORM_SWITCHES.find((m) => m.code === code);
    if (!def) return;
    for (const dep of def.dependencies) {
      addWithDeps(dep);
    }
    result.add(code);
  };

  for (const raw of requested) {
    const code = raw.trim().toUpperCase();
    if (VALID_MODULE_CODES.has(code)) {
      addWithDeps(code as PlatformModuleCode);
    }
  }

  const ordered = PLATFORM_SWITCHES.map((m) => m.code).filter((c) => result.has(c));
  return ordered.filter((c) => isModuleEnabledWithDependencies(ordered, c));
}

export interface PlatformSchoolSummary {
  id: string;
  name: string;
  commercial_name: string | null;
  code: string | null;
  city: string | null;
  status: string;
  is_active: boolean;
  group_id?: string | null;
  enabled_modules: string[];
  created_at: string;
}

export function filterAndPaginateSchools<T extends PlatformSchoolSummary>(
  schools: readonly T[],
  params: { query?: string; status?: string; page?: number; pageSize?: number }
): { items: T[]; total: number; page: number; totalPages: number } {
  const q = (params.query ?? '').trim().toLocaleLowerCase('fr');
  const status = (params.status ?? '').trim();
  const pageSize = Math.max(1, Math.min(50, params.pageSize ?? 10));

  const filtered = schools.filter((s) => {
    const matchesQuery =
      !q ||
      [s.name, s.commercial_name, s.code, s.city].some((v) =>
        (v ?? '').toLocaleLowerCase('fr').includes(q)
      );
    const matchesStatus = !status || s.status === status;
    return matchesQuery && matchesStatus;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.max(1, Math.min(totalPages, params.page ?? 1));
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    total,
    page,
    totalPages,
  };
}

export function computePlatformKpis(params: {
  schools: ReadonlyArray<{ status: string; is_active: boolean }>;
  subscriptions: ReadonlyArray<{ status: string }>;
  invoices: ReadonlyArray<{ paid_cents: number | null }>;
  tickets: ReadonlyArray<{ status: string }>;
}) {
  return {
    totalSchools: params.schools.length,
    activeSchools: params.schools.filter((s) => s.status === 'active' || s.is_active).length,
    trialSubs: params.subscriptions.filter((s) => s.status === 'trial').length,
    totalSaasPaidCents: params.invoices.reduce((sum, inv) => sum + (inv.paid_cents ?? 0), 0),
    openTickets: params.tickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length,
  };
}
