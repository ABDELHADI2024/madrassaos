import { describe, expect, it, vi } from 'vitest';
import { requireSchoolContext } from './school-context';
import { createSupabaseServerClient } from '@/lib/supabase/server';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({ redirect: vi.fn((url: string) => { throw new Error(`REDIRECT:${url}`); }) }));

type SchoolRow = {
  id: string; name: string; commercial_name: string | null; official_name: string | null;
  code: string | null; slug: string | null; owner_user_id: string | null; status: string | null;
  enabled_modules: string[] | null; primary_color: string | null; secondary_color: string | null;
  opening_review_required?: boolean | null;
};

function makeMockDb(opts: {
  userId?: string | null;
  isAdminRpc?: boolean;
  profileRole?: string | null;
  schools?: SchoolRow[];
  years?: Array<{ id: string; school_id: string; name: string; label: string | null; starts_on: string; ends_on: string; status: string; is_current: boolean }>;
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
  const school = (opts.schools ?? [])[0] ?? null;
  return {
    auth: {
      getUser: async () => ({
        data: { user: opts.userId ? { id: opts.userId, email: `${opts.userId}@recette.local` } : null },
        error: null,
      }),
    },
    rpc: async (name: string) => {
      if (name === 'is_platform_admin') return { data: Boolean(opts.isAdminRpc), error: null };
      return { data: null, error: null };
    },
    from: (table: string) => {
      if (table === 'schools') return query(opts.schools ?? []);
      if (table === 'profiles') {
        return query(opts.userId ? { id: opts.userId, email: 'u@recette.local', full_name: 'U', role: opts.profileRole ?? null, preferred_locale: 'fr' } : null);
      }
      if (table === 'academic_years') return query(opts.years ?? []);
      return query([]);
    },
    _school: school,
  };
}

function mockDb(opts: Parameters<typeof makeMockDb>[0]) {
  vi.mocked(createSupabaseServerClient).mockResolvedValue(
    makeMockDb(opts) as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>
  );
}

const SCHOOL: SchoolRow = {
  id: 'sch-demo1', name: 'DEMO1', commercial_name: null, official_name: null, code: 'DEMO1',
  slug: 'demo1', owner_user_id: 'someone-else', status: 'active', enabled_modules: ['M01'],
  primary_color: null, secondary_color: null,
};

describe('requireSchoolContext — autorité plateforme (DEV01)', () => {
  it('un profil super_admin sans RPC valide ne confère aucun privilège plateforme', async () => {
    mockDb({ userId: 'u-1', isAdminRpc: false, profileRole: 'super_admin', schools: [SCHOOL] });
    const ctx = await requireSchoolContext('sch-demo1');
    expect(ctx.isPlatformAdmin).toBe(false);
    expect(ctx.isOwner).toBe(false);
  });

  it('la RPC is_platform_admin seule fait autorité', async () => {
    mockDb({ userId: 'u-2', isAdminRpc: true, profileRole: null, schools: [SCHOOL] });
    const ctx = await requireSchoolContext('sch-demo1');
    expect(ctx.isPlatformAdmin).toBe(true);
  });

  it('session absente → redirection login', async () => {
    mockDb({ userId: null, schools: [] });
    await expect(requireSchoolContext()).rejects.toThrow('REDIRECT:/auth/login');
  });

  it('école étrangère demandée → refus explicite, aucune école implicite', async () => {
    mockDb({ userId: 'u-3', schools: [SCHOOL] });
    await expect(requireSchoolContext('sch-demo2-etrangere')).rejects.toThrow('School unavailable or unauthorized');
  });

  it('mode mutation sans école explicite → refus (pas de repli silencieux)', async () => {
    mockDb({ userId: 'u-4', schools: [SCHOOL] });
    await expect(requireSchoolContext(undefined)).rejects.toThrow('Explicit authorized school required');
  });
});
