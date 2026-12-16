import { describe, expect, it, vi } from 'vitest';
import { isAuthRateLimit, getSessionView } from './session-view';
import { createSupabaseServerClient } from '@/lib/supabase/server';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));

describe('isAuthRateLimit (SMS-ARCH-027 T08)', () => {
  it('reconnaît le code Supabase over_request_rate_limit', () => {
    expect(isAuthRateLimit({ code: 'over_request_rate_limit', message: 'Request rate limit reached' })).toBe(true);
  });
  it('reconnaît un statut HTTP 429', () => {
    expect(isAuthRateLimit({ status: 429, message: 'Too Many Requests' })).toBe(true);
  });
  it('reconnaît un message rate limit', () => {
    expect(isAuthRateLimit({ message: 'Auth rate limit exceeded' })).toBe(true);
  });
  it('refuse les autres erreurs et null', () => {
    expect(isAuthRateLimit(null)).toBe(false);
    expect(isAuthRateLimit({ code: 'invalid_credentials', message: 'Invalid login credentials' })).toBe(false);
    expect(isAuthRateLimit({ code: 'session_not_found', message: 'Session not found' })).toBe(false);
  });
});

describe('platform privilege authority', () => {
  it.each([false, true])('uses RPC result %s even for a legacy super_admin profile', async (allowed) => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.invalid');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'test');
    const query = (data: unknown) => {
      const result = { data, error: null };
      const chain = {
        select: () => chain, eq: () => chain, order: () => chain,
        limit: () => Promise.resolve(result), maybeSingle: () => Promise.resolve(result),
        then: (resolve: (value: typeof result) => unknown) => Promise.resolve(result).then(resolve),
      };
      return chain;
    };
    vi.mocked(createSupabaseServerClient).mockResolvedValue({
      auth: { getUser: async () => ({ data: { user: { id: 'legacy-user' } }, error: null }) },
      rpc: async () => ({ data: allowed, error: null }),
      from: (table: string) => query(table === 'profiles' ? { role: 'super_admin', full_name: 'Legacy' } : []),
    } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
    try {
      const session = await getSessionView();
      expect(session?.isPlatformAdmin).toBe(allowed);
      expect(session?.isOwner).toBe(allowed);
      expect(session?.code).toBe(allowed ? 'platform' : 'unknown');
    } finally {
      vi.unstubAllEnvs();
      vi.clearAllMocks();
    }
  });
});
