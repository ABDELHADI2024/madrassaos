'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export async function submitHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const assignment_id = field(formData, 'assignment_id');
  const content = field(formData, 'content');
  const attachment_path = field(formData, 'attachment_path') || null;

  // Get student ID from user
  const { data: student } = await db
    .from('students')
    .select('id')
    .eq('user_id', user.id)
    .eq('school_id', school_id)
    .single();

  if (!student) {
    redirect('/portal/student?school=' + encodeURIComponent(school_id) + '&error=Student+not+found');
  }

  const { error } = await db
    .from('homework_submissions')
    .upsert({
      school_id,
      assignment_id,
      student_id: student.id,
      content,
      attachment_path,
      submitted_at: new Date().toISOString(),
    }, { onConflict: 'assignment_id,student_id' });

  revalidatePath('/portal/student');
  redirect('/portal/student?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function viewTimetable(formData: FormData) {
  // This is a read-only action, just redirects
  const school_id = field(formData, 'school_id');
  redirect('/portal/student/timetable?school=' + encodeURIComponent(school_id));
}