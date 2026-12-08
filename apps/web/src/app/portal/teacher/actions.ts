'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return null;
  }
}

const attendanceEntriesSchema = z.array(z.object({
  student_id: z.string().min(1),
  status: z.string().min(1),
  late_minutes: z.coerce.number().int().nonnegative().optional(),
  note: z.string().optional(),
}));

const gradeEntriesSchema = z.array(z.object({
  student_id: z.string().min(1),
  score: z.coerce.number().nullable().optional(),
  special_status: z.enum(['numeric', 'absent', 'exempt', 'not_entered']).optional(),
  comment: z.string().optional(),
}));

const homeworkSchema = z.object({
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  title: z.string().min(2).max(200),
  instructions: z.string().min(1).max(5000),
  due_at: z.string().datetime(),
});

export async function createHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = homeworkSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    title: field(formData, 'title'),
    instructions: field(formData, 'instructions'),
    due_at: field(formData, 'due_at'),
  });

  if (!parsed.success) {
    redirect('/portal/teacher/homework?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('homework_assignments')
    .insert({
      school_id,
      class_id: parsed.data.class_id,
      subject_id: parsed.data.subject_id,
      teacher_user_id: user.id,
      title: parsed.data.title,
      instructions: parsed.data.instructions,
      due_at: parsed.data.due_at,
    });

  revalidatePath('/portal/teacher/homework');
  redirect('/portal/teacher/homework?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function gradeHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const assignment_id = field(formData, 'assignment_id');
  const student_id = field(formData, 'student_id');
  const teacher_feedback = field(formData, 'teacher_feedback');
  const status = field(formData, 'status') || 'reviewed';

  const { error } = await db
    .from('homework_submissions')
    .update({
      teacher_feedback,
      status,
    })
    .eq('assignment_id', assignment_id)
    .eq('student_id', student_id)
    .eq('school_id', school_id);

  revalidatePath('/portal/teacher/homework');
  redirect('/portal/teacher/homework?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function recordAttendance(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const attendance_date = field(formData, 'attendance_date');
  const timetable_slot_id = field(formData, 'timetable_slot_id') || null;

  const entriesJson = field(formData, 'entries_json');
  const parsedEntries = attendanceEntriesSchema.safeParse(parseJson(entriesJson));
  if (!parsedEntries.success) {
    redirect('/portal/teacher/attendance?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&class=' + encodeURIComponent(class_id) + '&date=' + encodeURIComponent(attendance_date) + '&error=Invalid+JSON');
  }
  const entries = parsedEntries.data;

  const records = entries.map(e => ({
    school_id,
    academic_year_id,
    class_id,
    student_id: e.student_id,
    attendance_date,
    status: e.status,
    late_minutes: e.late_minutes || 0,
    note: e.note || null,
    timetable_slot_id,
    recorded_by: user.id,
  }));

  const { error } = await db
    .from('attendance_records')
    .upsert(records, { onConflict: 'student_id,attendance_date,timetable_slot_id' });

  revalidatePath('/portal/teacher/attendance');
  redirect('/portal/teacher/attendance?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&class=' + encodeURIComponent(class_id) + '&date=' + encodeURIComponent(attendance_date) + (error ? '&error=1' : '&saved=1'));
}

export async function createEvaluation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const { error } = await db
    .from('evaluations')
    .insert({
      school_id,
      academic_year_id,
      class_id: field(formData, 'class_id'),
      subject_id: field(formData, 'subject_id'),
      teacher_user_id: user.id,
      term: Number(field(formData, 'term')),
      title: field(formData, 'title'),
      max_score: Number(field(formData, 'max_score')) || 20,
      weight: Number(field(formData, 'weight')) || 1,
      is_formative: field(formData, 'is_formative') === 'on',
      status: 'draft',
    });

  revalidatePath('/portal/teacher/grades');
  redirect('/portal/teacher/grades?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function enterGrades(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');

  const entriesJson = field(formData, 'entries_json');
  const parsedEntries = gradeEntriesSchema.safeParse(JSON.parse(entriesJson) as unknown);
  if (!parsedEntries.success) {
    redirect('/portal/teacher/grades?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + '&error=Invalid+JSON');
  }
  const entries = parsedEntries.data;

  const validEntries = entries
    .filter(e => e.student_id && (e.score !== null && e.score !== undefined || e.special_status !== 'numeric'))
    .map(e => ({
      school_id,
      evaluation_id,
      student_id: e.student_id,
      score: e.score ?? null,
      special_status: e.special_status || 'numeric',
      comment: e.comment || null,
      updated_at: new Date().toISOString(),
    }));

  const { error } = await db
    .from('grade_entries')
    .upsert(validEntries, { onConflict: 'evaluation_id,student_id' });

  revalidatePath('/portal/teacher/grades');
  redirect('/portal/teacher/grades?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + (error ? '&error=1' : '&saved=1'));
}

export async function sendMessage(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const recipient_user_id = field(formData, 'recipient_user_id');
  const student_id = field(formData, 'student_id') || null;
  const subject = field(formData, 'subject');
  const body = field(formData, 'body');

  const { error } = await db
    .from('messages')
    .insert({
      school_id,
      sender_user_id: user.id,
      recipient_user_id,
      student_id,
      subject,
      body,
    });

  revalidatePath('/portal/teacher/messages');
  redirect('/portal/teacher/messages?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}