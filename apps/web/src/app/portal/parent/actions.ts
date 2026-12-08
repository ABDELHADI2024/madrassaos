'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export async function submitAbsenceJustification(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const attendance_id = field(formData, 'attendance_id');
  const reason = field(formData, 'reason');
  const attachment_path = field(formData, 'attachment_path') || null;

  // Verify parent owns this student
  const { data: attendance } = await db
    .from('attendance_records')
    .select('student_id')
    .eq('id', attendance_id)
    .eq('school_id', school_id)
    .single();

  if (!attendance) {
    redirect('/portal/parent?school=' + encodeURIComponent(school_id) + '&error=Attendance+not+found');
  }

  const { data: isParent } = await db
    .from('student_guardians')
    .select('guardian_id')
    .eq('student_id', attendance.student_id)
    .eq('guardian_id', (await db.from('guardians').select('id').eq('user_id', user.id).single()).data?.id)
    .maybeSingle();

  if (!isParent) {
    redirect('/portal/parent?school=' + encodeURIComponent(school_id) + '&error=Unauthorized');
  }

  const { error } = await db
    .from('attendance_justifications')
    .insert({
      school_id,
      attendance_record_id: attendance_id,
      submitted_by: user.id,
      reason,
      attachment_path,
      status: 'pending',
    });

  revalidatePath('/portal/parent');
  redirect('/portal/parent?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function submitAuthorizationRequest(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const student_id = field(formData, 'student_id');
  const type = field(formData, 'type'); // exit, pickup, etc.
  const details = field(formData, 'details');

  // Verify parent owns this student
  const { data: guardian } = await db
    .from('guardians')
    .select('id')
    .eq('user_id', user.id)
    .eq('school_id', school_id)
    .single();

  if (!guardian) {
    redirect('/portal/parent?school=' + encodeURIComponent(school_id) + '&error=Not+a+guardian');
  }

  const { data: isGuardian } = await db
    .from('student_guardians')
    .select('id')
    .eq('student_id', student_id)
    .eq('guardian_id', guardian.id)
    .single();

  if (!isGuardian) {
    redirect('/portal/parent?school=' + encodeURIComponent(school_id) + '&error=Unauthorized');
  }

  // Create a message to school admin
  const { error } = await db
    .from('messages')
    .insert({
      school_id,
      sender_user_id: user.id,
      recipient_user_id: (await db.from('schools').select('owner_user_id').eq('id', school_id).single()).data?.owner_user_id || '',
      student_id,
      subject: `Authorization Request: ${type}`,
      body: details,
    });

  revalidatePath('/portal/parent');
  redirect('/portal/parent?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}