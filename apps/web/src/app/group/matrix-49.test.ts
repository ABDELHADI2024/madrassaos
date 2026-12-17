import { describe, expect, it, vi } from 'vitest';
import { requireGroupContext } from '@/lib/group-context';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  GROUP_ROLE_CODES,
  GROUP_ROUTE_PERMISSIONS,
  hasGroupPermission,
  type GroupRoleCode,
  type GroupRoutePath,
} from '@sms-pro/domain';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

const GROUP_A = { id: 'grp-a', code: 'GRP-A', name: 'Groupe A', owner_user_id: 'owner-a' };
const SCHOOLS_A = [
  { id: 'sch-a1', code: 'A1', name: 'Ecole A1', commercial_name: 'Ecole A1', status: 'active', enabled_modules: ['M01', 'M05'] },
  { id: 'sch-a2', code: 'A2', name: 'Ecole A2', commercial_name: 'Ecole A2', status: 'active', enabled_modules: ['M01', 'M04'] },
];
const KPIS_A = [
  { school_id: 'sch-a1', school_code: 'A1', school_name: 'Ecole A1', school_status: 'active', student_count: 3, active_enrollment_count: 3, attendance_present_count: 2, attendance_total_count: 3, school_invoiced_cents: 100000, school_paid_cents: 80000 },
  { school_id: 'sch-a2', school_code: 'A2', school_name: 'Ecole A2', school_status: 'active', student_count: 2, active_enrollment_count: 2, attendance_present_count: 2, attendance_total_count: 2, school_invoiced_cents: 50000, school_paid_cents: 40000 },
];

const ROUTES: readonly GroupRoutePath[] = [
  '/group',
  '/group/admissions',
  '/group/communication',
  '/group/finance',
  '/group/hr',
  '/group/pedagogy',
  '/group/policies',
];

const EXPECTED_ALLOWED: Record<GroupRoleCode, readonly GroupRoutePath[]> = {
  group_owner: ROUTES,
  group_director: ROUTES,
  group_pedagogy: ['/group', '/group/pedagogy', '/group/communication', '/group/policies'],
  group_finance: ['/group', '/group/finance', '/group/policies'],
  group_administration: ['/group', '/group/admissions', '/group/hr', '/group/communication', '/group/policies'],
  group_auditor: ROUTES,
  group_secretary: ['/group', '/group/admissions', '/group/communication', '/group/policies'],
};

function mockDbForRole(role: GroupRoleCode) {
  const userId = role === 'group_owner' ? 'owner-a' : `user-${role}`;
  const query = (data: unknown) => {
    const res = { data, error: null };
    const chain = {
      select: () => chain,
      eq: () => chain,
      in: () => chain,
      order: () => chain,
      limit: () => Promise.resolve(res),
      maybeSingle: () => Promise.resolve(res),
      then: (r: (v: typeof res) => unknown) => Promise.resolve(res).then(r),
    };
    return chain;
  };
  return {
    auth: { getUser: async () => ({ data: { user: { id: userId, email: `${role}@recette.local` } }, error: null }) },
    rpc: async (name: string) => {
      if (name === 'is_platform_admin') return { data: false, error: null };
      if (name === 'get_group_consolidated_kpis') return { data: KPIS_A, error: null };
      return { data: null, error: null };
    },
    from: (table: string) => {
      if (table === 'school_groups') return query([GROUP_A]);
      if (table === 'group_memberships') return query([{ group_id: GROUP_A.id, role_code: role, status: 'active' }]);
      if (table === 'schools') return query(SCHOOLS_A);
      return query([]);
    },
  };
}

describe('M02-F042 — Matrice exhaustive des 49 accès (7 rôles × 7 routes)', () => {
  const cases: Array<[GroupRoleCode, GroupRoutePath, boolean]> = [];
  for (const role of GROUP_ROLE_CODES) {
    for (const route of ROUTES) {
      cases.push([role, route, EXPECTED_ALLOWED[role].includes(route)]);
    }
  }

  it('covers exactly 49 role-route combinations', () => {
    expect(cases.length).toBe(49);
  });

  it.each(cases)('%s on %s -> allowed=%s', async (role, route, expectedAllowed) => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(mockDbForRole(role) as never);
    const ctx = await requireGroupContext({
      requestedGroupId: GROUP_A.id,
      requiredPermission: GROUP_ROUTE_PERMISSIONS[route],
    });
    expect(ctx.roleCode).toBe(role);
    expect(ctx.accessDenied).toBe(!expectedAllowed);
    if (expectedAllowed) {
      expect(ctx.aggregates.length).toBe(2);
    }
    if (role === 'group_auditor') {
      expect(hasGroupPermission(ctx.permissions, 'group.policies.manage')).toBe(false);
      expect(hasGroupPermission(ctx.permissions, 'group.members.manage')).toBe(false);
      expect(hasGroupPermission(ctx.permissions, 'group.communication.create')).toBe(false);
    }
  });
});
