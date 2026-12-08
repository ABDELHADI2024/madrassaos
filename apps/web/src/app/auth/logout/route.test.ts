import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';
import { GET, POST } from './route';

const { signOut } = vi.hoisted(() => ({ signOut: vi.fn() }));
vi.mock('../../../lib/supabase/server', () => ({
  createSupabaseServerClient: vi.fn(async () => ({ auth: { signOut } })),
}));

describe('auth/logout route', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.invalid');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'test-key');
    signOut.mockReset().mockResolvedValue({ error: null });
  });
  afterEach(() => vi.unstubAllEnvs());

  it('redirects GET /auth/logout to /auth/login with Cache-Control: no-store', async () => {
    const req = new NextRequest('http://localhost/auth/logout', { method: 'GET' });
    const res = await GET(req);

    expect(signOut).toHaveBeenCalledOnce();
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('redirects POST /auth/logout to /auth/login with Cache-Control: no-store', async () => {
    const req = new NextRequest('http://localhost/auth/logout', { method: 'POST' });
    const res = await POST(req);

    expect(signOut).toHaveBeenCalledOnce();
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });
});
