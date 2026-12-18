import { describe, expect, it, vi } from 'vitest';
import { buildGroupHref, requireGroupContext } from './group-context';
import { createSupabaseServerClient } from '@/lib/supabase/server';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: vi.fn((url: string) => { throw new Error(`REDIRECT:${url}`); }) }));

function makeMockDb(opts: {
  userId?: string | null;
  isAdmin?: boolean;
  groups?: Array<{ id: string; code: string; name: string; owner_user_id: string | null }>;
  memberships?: Array<{ group_id: string; role_code: string; status: string }>;
  kpis?: Array<Record<string, unknown>>;
  schools?: Array<{ id: string; code: string | null; name: string; commercial_name: string | null; status: string; enabled_modules: string[] | null }>;
}) {
  const query = (data: unknown) => {
    const result = { data, error: null };
    const chain = {
      select: () => chain,
      eq: () => chain,
      in: () => chain,
      order: () => chain,
      limit: () => Promise.resolve(result),
      maybeSingle: () => Promise.resolve(result),
      then: (resolve: (value: typeof result) => unknown) => Promise.resolve(result).then(resolve),
    };
    return chain;
  };

  return {
    auth: {
      getUser: async () => ({
        data: { user: opts.userId ? { id: opts.userId, email: `${opts.userId}@recette.local` } : null },
        error: null,
      }),
    },
    rpc: async (name: string) => {
      if (name === 'is_platform_admin') return { data: Boolean(opts.isAdmin), error: null };
      if (name === 'get_group_consolidated_kpis') return { data: opts.kpis ?? [], error: null };
      return { data: null, error: null };
    },
    from: (table: string) => {
      if (table === 'school_groups') return query(opts.groups ?? []);
      if (table === 'group_memberships') return query(opts.memberships ?? []);
      if (table === 'schools') return query(opts.schools ?? []);
      return query([]);
    },
  };
}

describe('requireGroupContext (M02-F005/F008/F012)', () => {
  it('flags manipulated foreign group IDs instead of silently leaking another group', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      makeMockDb({
        userId: 'u-ped',
        groups: [{ id: 'grp-a', code: 'GRP-A', name: 'Groupe A', owner_user_id: 'u-owner' }],
        memberships: [{ group_id: 'grp-a', role_code: 'group_pedagogy', status: 'active' }],
      }) as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
    );

    const ctx = await requireGroupContext({ requestedGroupId: 'grp-b-foreign' });
    expect(ctx.invalidGroupRequested).toBe(true);
    expect(ctx.activeGroup).toBeNull();
    expect(ctx.aggregates).toEqual([]);
  });

  it('denies finance route to group_pedagogy and restricts visible links', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      makeMockDb({
        userId: 'u-ped',
        groups: [{ id: 'grp-a', code: 'GRP-A', name: 'Groupe A', owner_user_id: 'u-owner' }],
        memberships: [{ group_id: 'grp-a', role_code: 'group_pedagogy', status: 'active' }],
        kpis: [{ school_id: 'sch-a1', school_code: 'A1', school_name: 'Ecole A1', school_status: 'active', student_count: 50 }],
        schools: [{ id: 'sch-a1', code: 'A1', name: 'Ecole A1', commercial_name: 'Ecole A1', status: 'active', enabled_modules: ['M01'] }],
      }) as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
    );

    const ctx = await requireGroupContext({ requiredPermission: 'group.finance.read' });
    expect(ctx.roleCode).toBe('group_pedagogy');
    expect(ctx.accessDenied).toBe(true);
    expect(ctx.visibleLinks.map((l) => l.href)).not.toContain('/group/finance');
    expect(ctx.visibleLinks.map((l) => l.href)).not.toContain('/group/hr');
    expect(ctx.visibleLinks.map((l) => l.href)).toContain('/group/pedagogy');
  });

  it('rejects external school IDs in URL selector (M02-F012)', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      makeMockDb({
        userId: 'u-fin',
        groups: [{ id: 'grp-a', code: 'GRP-A', name: 'Groupe A', owner_user_id: 'u-owner' }],
        memberships: [{ group_id: 'grp-a', role_code: 'group_finance', status: 'active' }],
        kpis: [{ school_id: 'sch-a1', school_code: 'A1', school_name: 'Ecole A1', school_status: 'active', school_invoiced_cents: 10000, school_paid_cents: 8000 }],
        schools: [{ id: 'sch-a1', code: 'A1', name: 'Ecole A1', commercial_name: 'Ecole A1', status: 'active', enabled_modules: ['M01', 'M05'] }],
      }) as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
    );

    const ctx = await requireGroupContext({
      requestedSchoolId: 'sch-b1-external',
      requiredPermission: 'group.finance.read',
    });
    expect(ctx.accessDenied).toBe(false);
    expect(ctx.invalidSchoolRequested).toBe(true);
    expect(ctx.selectedSchoolId).toBeNull();
    expect(ctx.aggregates).toEqual([]);
  });

  it('recognizes group_owner granted via group_memberships (parity with SQL is_group_owner)', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      makeMockDb({
        userId: 'u-group-owner-member',
        groups: [{ id: 'grp-a', code: 'GRP-A', name: 'Groupe A', owner_user_id: 'other-user' }],
        memberships: [{ group_id: 'grp-a', role_code: 'group_owner', status: 'active' }],
      }) as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
    );

    const ctx = await requireGroupContext({ requiredPermission: 'group.members.manage' });
    expect(ctx.isGroupOwner).toBe(true);
    expect(ctx.roleCode).toBe('group_owner');
    expect(ctx.accessDenied).toBe(false);
  });

  it('builds group-scoped URLs cleanly', () => {
    expect(buildGroupHref('/group/finance', 'g1', 's1')).toBe('/group/finance?group=g1&school=s1');
    expect(buildGroupHref('/group/finance', 'g1', null)).toBe('/group/finance?group=g1');
    expect(buildGroupHref('/group', null, null)).toBe('/group');
  });
});
