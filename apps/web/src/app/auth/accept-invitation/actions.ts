'use server';

import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { acceptOwnerInvitationWithClient } from '@/lib/owner-invitation';

export async function acceptOwnerInvitationAction(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  const rawSchoolId = String(formData.get('school_id') ?? '').trim();
  const metadataSchoolId =
    typeof user.user_metadata?.school_id === 'string' ? user.user_metadata.school_id.trim() : '';
  const schoolId = rawSchoolId || metadataSchoolId;

  const result = await acceptOwnerInvitationWithClient(db, {
    schoolId,
    userId: user.id,
    email: user.email,
  });

  if (!result.ok) {
    const query = new URLSearchParams();
    if (schoolId) query.set('school_id', schoolId);
    query.set('error', result.code === 'INVITATION_EXPIRED' ? 'INVITATION_EXPIRED' : result.message);
    redirect('/auth/accept-invitation?' + query.toString());
  }

  redirect('/school/dashboard?welcome=owner');
}
