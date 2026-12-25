import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { isModuleSubscribed } from '@sms-pro/domain';
import { resolveModuleForPath } from '@/lib/module-guard';
import { needsMfaChallenge } from '@/lib/mfa-guard';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  // Exact, public static entry points. Data access stays subject to Supabase RLS.
  if (/^\/(sms|recette)\/[a-z_-]+\.(html|js)$/.test(path)) return NextResponse.next();
  if (path==='/login' || path==='/login.html' || path==='/index.html') {
    const url=request.nextUrl.clone();
    url.pathname=path==='/index.html'?'/sms/index.html':'/sms/login.html';
    return NextResponse.redirect(url);
  }
  if (path === '/' || path.startsWith('/auth/')) return NextResponse.next();
  // Routes API : meme session rafraichie ici, mais reponses JSON (401/403),
  // jamais de redirection HTML vers /auth/login (M01-008 : exports SaaS).
  const isApi = path.startsWith('/api/');

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const login = () => (isApi
    ? NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 })
    : NextResponse.redirect(new URL('/auth/login', request.url)));

  if (!url || !key) return login();

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        items: Array<{ name: string; value: string; options?: CookieOptions }>
      ) {
        items.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        items.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return login();

  // MFA AAL2 (SMS-ARCH-027 / ANOM-004): facteur vérifié en session AAL1 →
  // challenge TOTP ; rôle sensible sans facteur → enrôlement forcé via /auth/mfa.
  if (await needsMfaChallenge(supabase, user.id)) {
    if (isApi) return NextResponse.json({ error: 'MFA_REQUIRED' }, { status: 403 });
    return NextResponse.redirect(new URL('/auth/mfa', request.url));
  }

  if (path === '/platform' || path.startsWith('/platform/')) {
    const { data: isAdmin, error: adminErr } = await supabase.rpc('is_platform_admin');
    if (adminErr || isAdmin !== true) {
      return NextResponse.redirect(new URL('/school/dashboard?error=platform_admin_required', request.url));
    }
  }

  const requiredModule = resolveModuleForPath(path);
  if (requiredModule) {
    const [{ data: isAdmin }, { data: schools }] = await Promise.all([
      supabase.rpc('is_platform_admin'),
      supabase.from('schools').select('id, enabled_modules'),
    ]);
    if (isAdmin !== true && Array.isArray(schools) && schools.length > 0) {
      const selectedSchoolId = request.nextUrl.searchParams.get('school');
      const targetSchool = selectedSchoolId
        ? schools.find((s: { id: string }) => s.id === selectedSchoolId)
        : schools[0];
      if (targetSchool && !isModuleSubscribed(targetSchool.enabled_modules as string[] | null, requiredModule)) {
        return NextResponse.redirect(new URL('/school/dashboard?error=module_not_subscribed', request.url));
      }
    }
  }

  // Allow access to all school routes for authenticated users with subscribed modules
  // RLS policies will enforce authorization at the database level
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };