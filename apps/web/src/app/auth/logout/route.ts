import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '../../../lib/supabase/server';

async function handleLogout(request: NextRequest): Promise<NextResponse> {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const db = await createSupabaseServerClient();
    await db.auth.signOut();
  }

  const response = NextResponse.redirect(new URL('/auth/login', request.nextUrl.origin), 303);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleLogout(request);
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  return handleLogout(request);
}
