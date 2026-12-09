'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { canStudentAccessHomework } from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export async function submitHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const assignment_id = field(formData, 'assignment_id');
  const content = field(formData, 'content');
  const attachment_path = field(formData, 'attachment_path') || null;

  if (!assignment_id || !content) {
    redirect(`/portal/student?school=${encodeURIComponent(school_id)}&error=Contenu+requis`);
  }

  const { data: student } = await db
    .from('students')
    .select('id, school_id, class_id')
    .eq('user_id', user.id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!student) {
    redirect(`/portal/student?school=${encodeURIComponent(school_id)}&error=Student+not+found`);
  }

  const [{ data: enrollments, error: enrollmentError }, { data: assignment, error: assignmentError }] = await Promise.all([
    db
      .from('enrollments')
      .select('class_id')
      .eq('school_id', student.school_id)
      .eq('student_id', student.id)
      .in('status', ['enrolled', 'active']),
    db
      .from('homework_assignments')
      .select('id, class_id, is_published')
      .eq('id', assignment_id)
      .eq('school_id', student.school_id)
      .maybeSingle(),
  ]);

  const activeClassIds = (enrollments ?? []).map((e) => e.class_id);
  if (student.class_id && !activeClassIds.includes(student.class_id)) {
    activeClassIds.push(student.class_id);
  }

  if (enrollmentError || assignmentError || !assignment || !// Strict publication gate: a homework is accessible only when is_published is
// exactly true. Draft (false) or unknown (null) assignments are refused.
    canStudentAccessHomework(assignment.class_id, assignment.is_published === true, activeClassIds)) {
    redirect(`/portal/student?school=${encodeURIComponent(school_id)}&error=Devoir+non+autoris%C3%A9`);
  }

  const { error } = await db.from('homework_submissions').upsert(
    {
      school_id: student.school_id,
      assignment_id,
      student_id: student.id,
      content,
      attachment_path,
      submitted_at: new Date().toISOString(),
    },
    { onConflict: 'assignment_id,student_id' }
  );

  revalidatePath('/portal/student');
  redirect(`/portal/student?school=${encodeURIComponent(school_id)}${error ? '&error=1' : '&saved=1'}`);
}

const studentRequestSchema = z.object({
  request_type: z.enum(['certificate', 'absence_justification', 'schedule_inquiry', 'other']),
  subject: z.string().min(2).max(150),
  details: z.string().min(3).max(2000),
});

export async function createStudentRequest(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id') || null;

  const parsed = studentRequestSchema.safeParse({
    request_type: field(formData, 'request_type'),
    subject: field(formData, 'subject'),
    details: field(formData, 'details'),
  });

  if (!parsed.success) {
    redirect(`/portal/student?school=${encodeURIComponent(school_id)}&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`);
  }

  const { data: student } = await db
    .from('students')
    .select('id, school_id')
    .eq('user_id', user.id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!student) {
    redirect(`/portal/student?school=${encodeURIComponent(school_id)}&error=Student+not+found`);
  }

  const { error } = await db.from('student_requests').insert({
    school_id: student.school_id,
    academic_year_id,
    student_id: student.id,
    ...parsed.data,
  });

  revalidatePath('/portal/student');
  redirect(`/portal/student?school=${encodeURIComponent(school_id)}${error ? '&error=1' : '&saved=1'}`);
}

export async function viewTimetable(formData: FormData) {
  const school_id = field(formData, 'school_id');
  redirect('/portal/student/timetable?school=' + encodeURIComponent(school_id));
}
