'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireSchoolPermission } from '@/lib/rbac';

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
  teacher_user_id: z.string().uuid().nullable().optional(),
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
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db, user } = ctx;

  const parsed = timetableSlotSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id') || null,
    room_id: field(formData, 'room_id') || null,
    day_of_week: field(formData, 'day_of_week'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
  });

  if (!parsed.success) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // Check for conflicts
  const { data: conflicts, error: conflictError } = await db.rpc('check_timetable_conflicts', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id,
    p_class_id: parsed.data.class_id,
    p_teacher_user_id: parsed.data.teacher_user_id,
    p_room_id: parsed.data.room_id,
    p_day_of_week: parsed.data.day_of_week,
    p_start_time: parsed.data.start_time,
    p_end_time: parsed.data.end_time,
  });

  if (conflictError) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Conflict+check+failed');
  }

  if (conflicts && conflicts.length > 0) {
    const conflictMessages = conflicts.map((c: { conflict_type: string; conflict_detail: string }) => c.conflict_detail).join('; ');
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&conflict=' + encodeURIComponent(conflictMessages));
  }

  const { error } = await db
    .from('timetable_slots')
    .insert({ school_id, academic_year_id, ...parsed.data, teacher_user_id: parsed.data.teacher_user_id || user.id });

  revalidatePath('/school/academics/timetable');
  redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateTimetableSlot(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db, user } = ctx;

  const id = field(formData, 'id');

  const parsed = timetableSlotSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: field(formData, 'teacher_user_id') || null,
    room_id: field(formData, 'room_id') || null,
    day_of_week: field(formData, 'day_of_week'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
  });

  if (!parsed.success) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // Check for conflicts (excluding current slot)
  const { data: conflicts, error: conflictError } = await db.rpc('check_timetable_conflicts', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id,
    p_class_id: parsed.data.class_id,
    p_teacher_user_id: parsed.data.teacher_user_id,
    p_room_id: parsed.data.room_id,
    p_day_of_week: parsed.data.day_of_week,
    p_start_time: parsed.data.start_time,
    p_end_time: parsed.data.end_time,
    p_exclude_slot_id: id,
  });

  if (conflictError) {
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Conflict+check+failed');
  }

  if (conflicts && conflicts.length > 0) {
    const conflictMessages = conflicts.map((c: { conflict_type: string; conflict_detail: string }) => c.conflict_detail).join('; ');
    redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&conflict=' + encodeURIComponent(conflictMessages));
  }

  const { error } = await db
    .from('timetable_slots')
    .update({ ...parsed.data, teacher_user_id: parsed.data.teacher_user_id || user.id })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/timetable');
  redirect('/school/academics/timetable?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function deleteTimetableSlot(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  await requireSchoolPermission(school_id, 'academics.manage');
  const db = await createSupabaseServerClient();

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
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'grades.write');
  const { db, user } = ctx;

  const parsed = evaluationSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: user.id,
    term: field(formData, 'term'),
    title: field(formData, 'title'),
    max_score: field(formData, 'max_score') || 20,
    weight: field(formData, 'weight') || 1,
    is_formative: field(formData, 'is_formative') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/academics/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('evaluations')
    .insert({ school_id, academic_year_id, ...parsed.data, status: 'draft' });

  revalidatePath('/school/academics/evaluations');
  redirect('/school/academics/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateEvaluation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'grades.write');
  const { db, user } = ctx;

  const id = field(formData, 'id');

  const parsed = evaluationSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    teacher_user_id: user.id,
    term: field(formData, 'term'),
    title: field(formData, 'title'),
    max_score: field(formData, 'max_score') || 20,
    weight: field(formData, 'weight') || 1,
    is_formative: field(formData, 'is_formative') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/academics/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('evaluations')
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/evaluations');
  redirect('/school/academics/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function lockEvaluation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  await requireSchoolPermission(school_id, 'grades.validate');
  const db = await createSupabaseServerClient();

  const id = field(formData, 'id');

  const { error } = await db
    .from('evaluations')
    .update({ status: 'locked', updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/evaluations');
  redirect('/school/academics/evaluations?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createGradeEntry(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');

  await requireSchoolPermission(school_id, 'grades.write');
  const db = await createSupabaseServerClient();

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

const examSessionSchema = z.object({
  name: z.string().min(2).max(100),
  type: z.enum(['midterm', 'final', 'mock', 'standardized']),
  level: z.string().min(1).max(50),
  starts_on: z.string().date(),
  ends_on: z.string().date(),
});

const examSchema = z.object({
  exam_session_id: z.string().uuid(),
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  title: z.string().min(2).max(100),
  exam_date: z.string().date(),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  end_time: z.string().regex(/^\d{2}:\d{2}$/),
  duration_minutes: z.coerce.number().int().positive(),
  room_id: z.string().uuid().nullable().optional(),
});

const programmeSchema = z.object({
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  term: z.coerce.number().int().min(1).max(3),
  title: z.string().min(2).max(100),
  description: z.string().optional(),
  hours_planned: z.coerce.number().int().nonnegative().default(0),
});

const learningObjectiveSchema = z.object({
  programme_id: z.string().uuid(),
  code: z.string().min(1).max(50),
  description: z.string().min(1).max(500),
  domain: z.string().min(1).max(100),
  bloom_level: z.enum(['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create']),
  level: z.string().min(1).max(50),
});

export async function createExamSession(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db } = ctx;

  const parsed = examSessionSchema.safeParse({
    name: field(formData, 'name'),
    type: field(formData, 'type'),
    level: field(formData, 'level'),
    starts_on: field(formData, 'starts_on'),
    ends_on: field(formData, 'ends_on'),
  });

  if (!parsed.success) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('exam_sessions')
    .insert({ school_id, academic_year_id, ...parsed.data });

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createExam(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db } = ctx;

  const parsed = examSchema.safeParse({
    exam_session_id: field(formData, 'exam_session_id'),
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    title: field(formData, 'title'),
    exam_date: field(formData, 'exam_date'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
    duration_minutes: field(formData, 'duration_minutes'),
    room_id: field(formData, 'room_id') || null,
  });

  if (!parsed.success) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('exams')
    .insert({ school_id, academic_year_id, ...parsed.data });

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createProgramme(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db } = ctx;

  const parsed = programmeSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    term: field(formData, 'term'),
    title: field(formData, 'title'),
    description: field(formData, 'description') || null,
    hours_planned: field(formData, 'hours_planned'),
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('programmes')
    .insert({ school_id, academic_year_id, ...parsed.data });

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createLearningObjective(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db } = ctx;

  const parsed = learningObjectiveSchema.safeParse({
    programme_id: field(formData, 'programme_id'),
    code: field(formData, 'code'),
    description: field(formData, 'description'),
    domain: field(formData, 'domain'),
    bloom_level: field(formData, 'bloom_level'),
    level: field(formData, 'level'),
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('learning_objectives')
    .insert({ ...parsed.data });

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkCreateGradeEntries(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');
  const entriesJson = field(formData, 'entries_json');

  await requireSchoolPermission(school_id, 'grades.write');
  const db = await createSupabaseServerClient();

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

export async function checkTimetableConflicts(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const teacher_user_id = field(formData, 'teacher_user_id') || null;
  const room_id = field(formData, 'room_id') || null;
  const day_of_week = Number(field(formData, 'day_of_week'));
  const start_time = field(formData, 'start_time');
  const end_time = field(formData, 'end_time');
  const exclude_slot_id = field(formData, 'exclude_slot_id') || null;

  const { data, error } = await db.rpc('check_timetable_conflicts', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id,
    p_class_id: class_id,
    p_teacher_user_id: teacher_user_id,
    p_room_id: room_id,
    p_day_of_week: day_of_week,
    p_start_time: start_time,
    p_end_time: end_time,
    p_exclude_slot_id: exclude_slot_id,
  });

  return { data, error };
}