import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string; next?: string; school_id?: string; error?: string; error_description?: string }>;
}) {
  const params = await searchParams;
  const code = params.code;
  const next = params.next || '/auth/continue';
  const schoolId = params.school_id;

  if (params.error) {
    redirect(`/auth/login?error=${encodeURIComponent(params.error_description || params.error)}`);
  }

  if (code) {
    const db = await createSupabaseServerClient();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (error) {
      redirect(`/auth/login?error=${encodeURIComponent(error.message)}`);
    }
  }

  const redirectUrl = new URL(next, process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000');
  if (schoolId) {
    redirectUrl.searchParams.set('school_id', schoolId);
  }
  redirect(redirectUrl.toString());
}