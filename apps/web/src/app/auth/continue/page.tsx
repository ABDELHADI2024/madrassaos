import { redirect } from 'next/navigation';
import { getSessionView } from '@/lib/session-view';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function ContinuePage() {
  const session = await getSessionView();
  if (!session) redirect('/auth/login');
  if (session.code === 'platform') redirect('/platform');
  if (['teacher', 'parent', 'student'].includes(session.code)) redirect('/portal/' + session.code);

  if (session.code === 'unknown') {
    const db = await createSupabaseServerClient();
    const {
      data: { user },
    } = await db.auth.getUser();
    const invitedSchoolId =
      typeof user?.user_metadata?.school_id === 'string' ? user.user_metadata.school_id.trim() : '';
    if (user?.user_metadata?.role === 'owner' && invitedSchoolId) {
      redirect('/auth/accept-invitation?school_id=' + encodeURIComponent(invitedSchoolId));
    }
  }

  redirect('/school/dashboard');
}
