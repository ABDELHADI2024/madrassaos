import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

const DEFAULT_NEXT = '/auth/continue';
const ALLOWED_NEXT = new Set([
  '/auth/login',
  '/auth/continue',
  '/auth/accept-invitation',
  '/auth/set-password',
  '/school/dashboard',
]);

type OutgoingCookie = {
  name: string;
  value: string;
  options?: CookieOptions;
};

export async function GET(request: NextRequest): Promise<NextResponse> {
  const params = request.nextUrl.searchParams;
  const outgoingCookies: OutgoingCookie[] = [];

  const respond = (target: URL): NextResponse => {
    const response = NextResponse.redirect(target, 307);
    response.headers.set('Cache-Control', 'no-store');
    for (const { name, value, options } of outgoingCookies) {
      response.cookies.set(name, value, options);
    }
    return response;
  };

  const loginError = (code: string): NextResponse => {
    const target = new URL('/auth/login', request.nextUrl.origin);
    target.searchParams.set('error', code);
    return respond(target);
  };

  if (params.get('error')) {
    return loginError('AUTH_PROVIDER');
  }

  const code = params.get('code');
  if (!code) {
    return loginError('AUTH_CODE_MISSING');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    return loginError('AUTH_CONFIG');
  }

  const db = createServerClient(supabaseUrl, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(items: { name: string; value: string; options?: CookieOptions }[]) {
        items.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          outgoingCookies.push({ name, value, options });
        });
      },
    },
  });

  const { error: exchangeError } = await db.auth.exchangeCodeForSession(code);
  if (exchangeError) {
    return loginError('AUTH_EXCHANGE');
  }

  const { data, error: userError } = await db.auth.getUser();
  if (userError || !data?.user) {
    return loginError('AUTH_SESSION');
  }

  const requestedNext = params.get('next');
  const next =
    requestedNext !== null && ALLOWED_NEXT.has(requestedNext)
      ? requestedNext
      : DEFAULT_NEXT;

  const target = new URL(next, request.nextUrl.origin);

  const rawSchoolId = params.get('school_id');
  if (rawSchoolId !== null && rawSchoolId !== '') {
    const parsed = z.string().uuid().safeParse(rawSchoolId.trim());
    if (!parsed.success) {
      target.searchParams.set('error', 'INVALID_SCHOOL_ID');
    } else {
      target.searchParams.set('school_id', parsed.data);
    }
  }

  return respond(target);
}
