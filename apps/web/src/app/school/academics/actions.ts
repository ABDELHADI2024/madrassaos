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

const timetableSlotSchema = z.object({
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  teacher_user_id: z.string().uuid(),
  room_id: z.string().uuid().nullable().optional(),
  day_of_week: z.coerce.number().int().min(1).max(7),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  end_time: z.string().regex(/^\d{2}:\d{2}$/),
});

const evaluationSchema = z.object({
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  teacher_user_id: z.string().uuid(),
  term: z.coerce.number().int().min(1).max(3),
  title: z.string().min(2).max(100),
  max_score: z.coerce.number().positive().default(20),
  weight: z.coerce.number().nonnegative().default(1),
  is_formative: z.coerce.boolean().default(false),
});

const gradeEntrySchema = z.object({
  evaluation_id: z.string().uuid(),
  student_id: z.string().uuid(),
  score: z.coerce.number().min(0).max(20).nullable(),
  special_status: z.enum(['numeric', 'absent', 'exempt', 'not_entered']).default('numeric'),
  comment: z.string().optional(),
});

export async function createTimetableSlot(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = timetableSlotSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id'),
    room_id: field(formData, 'room_id') || null,
    day_of_week: field(formData, 'day_of_week'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
  });

  if (!parsed.success) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('timetable_slots')
    .insert({ school_id, academic_year_id, ...parsed.data });

  revalidatePath('/school/academics/timetable');
  redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateTimetableSlot(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const parsed = timetableSlotSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id'),
    room_id: field(formData, 'room_id') || null,
    day_of_week: field(formData, 'day_of_week'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
  });

  if (!parsed.success) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('timetable_slots')
    .update(parsed.data)
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/timetable');
  redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function deleteTimetableSlot(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('timetable_slots')
    .delete()
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/timetable');
  redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createEvaluation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = evaluationSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id'),
    term: field(formData, 'term'),
    title: field(formData, 'title'),
    max_score: field(formData, 'max_score'),
    weight: field(formData, 'weight'),
    is_formative: field(formData, 'is_formative') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/grades/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('evaluations')
    .insert({ school_id, academic_year_id, ...parsed.data, status: 'draft' });

  revalidatePath('/school/grades/evaluations');
  redirect('/school/grades/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateEvaluation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const parsed = evaluationSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id'),
    term: field(formData, 'term'),
    title: field(formData, 'title'),
    max_score: field(formData, 'max_score'),
    weight: field(formData, 'weight'),
    is_formative: field(formData, 'is_formative') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/grades/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('evaluations')
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/grades/evaluations');
  redirect('/school/grades/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function lockEvaluation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('evaluations')
    .update({ status: 'locked', updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/grades/evaluations');
  redirect('/school/grades/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createGradeEntry(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');

  const parsed = gradeEntrySchema.safeParse({
    evaluation_id,
    student_id: field(formData, 'student_id'),
    score: field(formData, 'score') || null,
    special_status: field(formData, 'special_status') || 'numeric',
    comment: field(formData, 'comment') || null,
  });

  if (!parsed.success) {
    redirect('/school/grades/entries?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('grade_entries')
    .upsert({ school_id, ...parsed.data, updated_at: new Date().toISOString() }, { onConflict: 'evaluation_id,student_id' });

  revalidatePath('/school/grades/entries');
  redirect('/school/grades/entries?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkCreateGradeEntries(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');
  const entriesJson = field(formData, 'entries_json');

  const parsedEntries = z.array(gradeEntrySchema.omit({ evaluation_id: true })).safeParse(parseJson(entriesJson));
  if (!parsedEntries.success) {
    redirect('/school/grades/entries?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + '&error=Invalid+JSON');
  }

  const validEntries = parsedEntries.data
    .filter((entry) => entry.student_id && (entry.score !== null && entry.score !== undefined || entry.special_status !== 'numeric'))
    .map((e) => ({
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

  revalidatePath('/school/grades/entries');
  redirect('/school/grades/entries?school=' + encodeURIComponent(school_id) + '&evaluation=' + encodeURIComponent(evaluation_id) + (error ? '&error=1' : '&saved=1'));
}