import { describe, expect, it, vi } from 'vitest';
import {
  publishGroupAnnouncement,
  upsertGroupMember,
  upsertPolicyOverride,
  upsertSharedPolicy,
} from './actions';
import { createSupabaseServerClient } from '@/lib/supabase/server';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

const GROUP_A = '11111111-1111-4111-8111-111111111111';
const USER_1 = '22222222-2222-4222-8222-222222222222';
const USER_2 = '33333333-3333-4333-8333-333333333333';
const SCHOOL_EXT = '44444444-4444-4444-8444-444444444444';

function mockSupabase(opts: {
  userId: string;
  isAdmin?: boolean;
  groupOwnerId?: string;
  membership?: { role_code: string; status: string } | null;
  schoolMatch?: { id: string } | null;
}) {
  const makeChain = (data: unknown) => {
    const res = { data, error: null };
    const chain = {
      select: () => chain,
      eq: () => chain,
      maybeSingle: () => Promise.resolve(res),
      upsert: () => Promise.resolve({ error: null }),
      update: () => chain,
      insert: () => Promise.resolve({ error: null }),
      then: (r: (v: typeof res) => unknown) => Promise.resolve(res).then(r),
    };
    return chain;
  };
  return {
    auth: { getUser: async () => ({ data: { user: { id: opts.userId } }, error: null }) },
    rpc: async (name: string) => ({ data: name === 'is_platform_admin' ? Boolean(opts.isAdmin) : null, error: null }),
    from: (table: string) => {
      if (table === 'school_groups') return makeChain({ id: GROUP_A, owner_user_id: opts.groupOwnerId ?? 'other-owner', shared_policies: {} });
      if (table === 'group_memberships') return makeChain(opts.membership ?? null);
      if (table === 'schools') return makeChain(opts.schoolMatch ?? null);
      return makeChain(null);
    },
  };
}

describe('Group server actions security enforcement (M02-F009/F011/F018)', () => {
  it('blocks group_auditor from writing shared policies', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      mockSupabase({ userId: USER_1, membership: { role_code: 'group_auditor', status: 'active' } }) as never
    );
    const fd = new FormData();
    fd.set('group_id', GROUP_A);
    fd.set('policy_key', 'POL-TEST');
    fd.set('policy_value', 'strict');
    await expect(upsertSharedPolicy(fd)).rejects.toThrow('FORBIDDEN%3Agroup.policies.manage');
  });

  it('blocks group_pedagogy from assigning group mandates', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      mockSupabase({ userId: USER_1, membership: { role_code: 'group_pedagogy', status: 'active' } }) as never
    );
    const fd = new FormData();
    fd.set('group_id', GROUP_A);
    fd.set('user_id', USER_2);
    fd.set('role_code', 'group_finance');
    await expect(upsertGroupMember(fd)).rejects.toThrow('FORBIDDEN%3Agroup.members.manage');
  });

  it('blocks group_owner from self-mandate change and owner escalation', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      mockSupabase({ userId: USER_1, groupOwnerId: USER_1 }) as never
    );
    const fdSelf = new FormData();
    fdSelf.set('group_id', GROUP_A);
    fdSelf.set('user_id', USER_1);
    fdSelf.set('role_code', 'group_director');
    await expect(upsertGroupMember(fdSelf)).rejects.toThrow('FORBIDDEN_SELF_MANDATE_CHANGE');

    const fdEsc = new FormData();
    fdEsc.set('group_id', GROUP_A);
    fdEsc.set('user_id', USER_2);
    fdEsc.set('role_code', 'group_owner');
    await expect(upsertGroupMember(fdEsc)).rejects.toThrow('FORBIDDEN_OWNER_ESCALATION');
  });

  it('rejects external school on group announcement and policy override', async () => {
    vi.mocked(createSupabaseServerClient).mockResolvedValue(
      mockSupabase({
        userId: USER_1,
        membership: { role_code: 'group_director', status: 'active' },
        schoolMatch: null,
      }) as never
    );
    const fdAnn = new FormData();
    fdAnn.set('group_id', GROUP_A);
    fdAnn.set('school_id', SCHOOL_EXT);
    fdAnn.set('title', 'Test');
    fdAnn.set('body', 'Message de test');
    await expect(publishGroupAnnouncement(fdAnn)).rejects.toThrow('FORBIDDEN_EXTERNAL_SCHOOL');

    const fdOvr = new FormData();
    fdOvr.set('group_id', GROUP_A);
    fdOvr.set('school_id', SCHOOL_EXT);
    fdOvr.set('policy_key', 'POL-1');
    fdOvr.set('status', 'overridden');
    await expect(upsertPolicyOverride(fdOvr)).rejects.toThrow('FORBIDDEN_EXTERNAL_SCHOOL');
  });
});
