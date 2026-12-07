import { describe, expect, it } from 'vitest';
import {
  computePlatformKpis,
  filterAndPaginateSchools,
  normalizePlatformModules,
  type PlatformSchoolSummary,
} from './platform-utils';

describe('platform-utils', () => {
  it('normalizes M01-M14 modules with mandatory core and dependencies', () => {
    const modules = normalizePlatformModules(['M14', 'INVALID']);
    expect(modules).toContain('M01');
    expect(modules).toContain('M02');
    expect(modules).toContain('M06'); // dependency of M14
    expect(modules).toContain('M14');
    expect(modules).not.toContain('INVALID');
  });

  it('filters and paginates schools cleanly', () => {
    const schools: PlatformSchoolSummary[] = [
      { id: '1', name: 'Al Madina', commercial_name: 'Al Madina', code: 'alm', city: 'Casablanca', status: 'active', is_active: true, enabled_modules: ['M01', 'M02'], created_at: '2026-01-01' },
      { id: '2', name: 'Horizon', commercial_name: 'Horizon', code: 'hrz', city: 'Rabat', status: 'trial', is_active: true, enabled_modules: ['M01', 'M02'], created_at: '2026-01-02' },
      { id: '3', name: 'Atlas', commercial_name: 'Atlas', code: 'atl', city: 'Fès', status: 'suspended', is_active: false, enabled_modules: ['M01', 'M02'], created_at: '2026-01-03' },
    ];

    const byStatus = filterAndPaginateSchools(schools, { status: 'trial' });
    expect(byStatus.total).toBe(1);
    expect(byStatus.items[0]?.code).toBe('hrz');

    const paginated = filterAndPaginateSchools(schools, { page: 2, pageSize: 2 });
    expect(paginated.total).toBe(3);
    expect(paginated.totalPages).toBe(2);
    expect(paginated.items).toHaveLength(1);
    expect(paginated.items[0]?.id).toBe('3');
  });

  it('computes real SaaS KPIs from database rows', () => {
    const kpis = computePlatformKpis({
      schools: [
        { status: 'active', is_active: true },
        { status: 'draft', is_active: false },
      ],
      subscriptions: [{ status: 'trial' }, { status: 'active' }],
      invoices: [{ paid_cents: 120000 }, { paid_cents: 80000 }],
      tickets: [{ status: 'open' }, { status: 'resolved' }],
    });

    expect(kpis).toEqual({
      totalSchools: 2,
      activeSchools: 1,
      trialSubs: 1,
      totalSaasPaidCents: 200000,
      openTickets: 1,
    });
  });
});
