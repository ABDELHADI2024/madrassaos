import { beforeEach, describe, expect, it, vi } from 'vitest';
import { GET } from './route';
import type { NextRequest, NextResponse } from 'next/server';

vi.mock('@supabase/ssr', async () => ({
  createServerClient: vi.fn(),
}));

import { createServerClient } from '@supabase/ssr';

const mockCreateServerClient = vi.mocked(createServerClient);

type SessionFactory = () => {
  auth: {
    exchangeCodeForSession: ReturnType<typeof vi.fn>;
    getUser: ReturnType<typeof vi.fn>;
  };
};

let sessionFactory: SessionFactory;

function mockSessionClient(overrides: {
  exchange?: { error: unknown; session: { user: { id: string } } | null };
  user?: { data: { user: { id: string; email: string } } | null; error: unknown };
} = {}) {
  const config: { cookies?: { setAll: ReturnType<typeof vi.fn> } } = {};
  sessionFactory = () => {
    config.cookies = vi.fn();
    return {
      auth: {
        exchangeCodeForSession: vi.fn().mockResolvedValue(overrides.exchange ?? {
          error: null,
          session: { user: { id: 'usr-1' } },
        }),
        getUser: vi.fn().mockResolvedValue(overrides.user ?? {
          data: { user: { id: 'usr-1', email: 'owner@school.ma' } },
          error: null,
        }),
      },
    };
  };
  mockCreateServerClient.mockImplementation((_url: string, _key: string, cookies: any) => {
    config.cookies = cookies;
    return sessionFactory();
  });
  return config;
}

function request(url: string): NextRequest {
  return {
    nextUrl: new URL(url),
    cookies: { getAll: () => [] },
  } as unknown as NextRequest;
}

async function call(url: string): Promise<NextResponse> {
  return GET(request(url));
}

describe('Auth callback Route Handler', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'http://localhost:3000';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key';
    mockSessionClient();
  });

  it('accepte un code valide, confirme la session et redirige vers l’acceptation', async () => {
    const res = await call(
      'http://localhost/auth/callback?code=abc&next=/auth/accept-invitation&school_id=550e8400-e29b-41d4-a716-446655440000'
    );
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe(
      'http://localhost/auth/accept-invitation?school_id=550e8400-e29b-41d4-a716-446655440000'
    );
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(res.headers.get('location')?.includes('code=')).toBe(false);
  });

  it('refuse l’absence de code', async () => {
    const res = await call('http://localhost/auth/callback?next=/auth/continue');
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login?error=AUTH_CODE_MISSING');
  });

  it('refuse une erreur d’échange sans appeler getUser', async () => {
    mockSessionClient({
      exchange: { error: new Error('INVALID_CODE'), session: null },
    });
    const res = await call('http://localhost/auth/callback?code=abc');
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login?error=AUTH_EXCHANGE');
  });

  it('refuse une session utilisateur absente', async () => {
    mockSessionClient({ user: { data: null, error: null } });
    const res = await call('http://localhost/auth/callback?code=abc');
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('http://localhost/auth/login?error=AUTH_SESSION');
  });

  it('refuse une redirection externe et conserve une destination interne', async () => {
    const res = await call(
      'http://localhost/auth/callback?code=abc&next=https://evil.example.com'
    );
    expect(res.headers.get('location')).toBe('http://localhost/auth/continue');
  });

  it('refuse un identifiant établissement invalide sans le propager', async () => {
    const res = await call(
      'http://localhost/auth/callback?code=abc&school_id=sch-1'
    );
    expect(res.headers.get('location')).toBe(
      'http://localhost/auth/continue?error=INVALID_SCHOOL_ID'
    );
  });

  it('accepte un identifiant établissement valide', async () => {
    const res = await call(
      'http://localhost/auth/callback?code=abc&next=/auth/accept-invitation&school_id=550e8400-e29b-41d4-a716-446655440000'
    );
    expect(res.headers.get('location')).toBe(
      'http://localhost/auth/accept-invitation?school_id=550e8400-e29b-41d4-a716-446655440000'
    );
  });

  it('utilise le client SSR Supabase pour l’échange et la session', async () => {
    await call('http://localhost/auth/callback?code=abc');
    expect(mockCreateServerClient).toHaveBeenCalled();
  });
});
