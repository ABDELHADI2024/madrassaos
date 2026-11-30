'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const attendanceSchema = z.object({
  class_id: z.string().uuid(),
  student_id: z.string().uuid(),
  attendance_date: z.string().date(),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  minutes_late: z.coerce.number().int().nonnegative().default(0),
  note: z.string().optional(),
});

const justificationSchema = z.object({
  attendance_id: z.string().uuid(),
  reason: z.string().min(5).max(500),
  attachment_path: z.string().url().nullable().optional(),
});

export async function recordAttendance(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const attendance_date = field(formData, 'attendance_date');

  // Handle bulk attendance from form with multiple students
  const entriesJson = field(formData, 'entries_json');
  let entries: any[] = [];
  
  try {
    entries = JSON.parse(entriesJson);
  } catch {
    // Single entry fallback
    const parsed = attendanceSchema.safeParse({
      class_id,
      student_id: field(formData, 'student_id'),
      attendance_date,
      status: field(formData, 'status'),
      minutes_late: field(formData, 'minutes_late') || 0,
      note: field(formData, 'note') || null,
    });
    if (parsed.success) entries = [parsed.data];
  }

  if (entries.length === 0) {
    redirect('/school/attendance?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&class=' + encodeURIComponent(class_id) + '&date=' + encodeURIComponent(attendance_date) + '&error=No+valid+entries');
  }

  const records = entries.map(e => ({
    school_id,
    academic_year_id,
    class_id: e.class_id || class_id,
    student_id: e.student_id,
    attendance_date: e.attendance_date || attendance_date,
    status: e.status,
    minutes_late: e.minutes_late || 0,
    note: e.note || null,
    recorded_by: user.id,
  }));

  const { error } = await db
    .from('attendance_records')
    .upsert(records, { onConflict: 'student_id,attendance_date' });

  revalidatePath('/school/attendance');
  redirect('/school/attendance?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&class=' + encodeURIComponent(class_id) + '&date=' + encodeURIComponent(attendance_date) + (error ? '&error=1' : '&saved=1'));
}

export async function submitJustification(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = justificationSchema.safeParse({
    attendance_id: field(formData, 'attendance_id'),
    reason: field(formData, 'reason'),
    attachment_path: field(formData, 'attachment_path') || null,
  });

  if (!parsed.success) {
    redirect('/school/attendance/justifications?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('attendance_justifications')
    .insert({
      school_id,
      ...parsed.data,
      submitted_by: user.id,
      review_status: 'pending',
    });

  revalidatePath('/school/attendance/justifications');
  redirect('/school/attendance/justifications?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function reviewJustification(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const review_status = field(formData, 'review_status') as 'accepted' | 'rejected';

  const { error } = await db
    .from('attendance_justifications')
    .update({
      review_status,
      reviewed_by: user.id,
    })
    .eq('id', id)
    .eq('school_id', school_id);

  // If accepted, update attendance record to excused
  if (review_status === 'accepted') {
    const { data: justification } = await db
      .from('attendance_justifications')
      .select('attendance_id')
      .eq('id', id)
      .single();

    if (justification) {
      await db
        .from('attendance_records')
        .update({ status: 'excused' })
        .eq('id', justification.attendance_id)
        .eq('school_id', school_id);
    }
  }

  revalidatePath('/school/attendance/justifications');
  redirect('/school/attendance/justifications?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function getAttendanceStats(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const date = field(formData, 'date');

  const { data, error } = await db
    .from('attendance_records')
    .select('status, count:student_id')
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .eq('class_id', class_id)
    .eq('attendance_date', date);

  return { data, error };
}