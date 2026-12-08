'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const examSessionSchema = z.object({
  school_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  name: z.string().min(2).max(200),
  type: z.enum(['midterm', 'final', 'mock', 'standardized']),
  level: z.string().min(1).max(50),
  subject_id: z.string().uuid().nullable().optional(),
  exam_date: z.string().date(),
  start_time: z.string().regex(/^\d{2}:\d{2}$/),
  end_time: z.string().regex(/^\d{2}:\d{2}$/),
  duration_minutes: z.coerce.number().int().positive(),
});

const examRoomSchema = z.object({
  school_id: z.string().uuid(),
  exam_session_id: z.string().uuid(),
  room_id: z.string().uuid(),
  capacity: z.coerce.number().int().positive(),
  layout: z.string().optional().nullable(),
});

export async function createExamSession(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = examSessionSchema.safeParse({
    school_id,
    academic_year_id,
    name: field(formData, 'name'),
    type: field(formData, 'type'),
    level: field(formData, 'level'),
    subject_id: field(formData, 'subject_id') || null,
    exam_date: field(formData, 'exam_date'),
    start_time: field(formData, 'start_time'),
    end_time: field(formData, 'end_time'),
    duration_minutes: field(formData, 'duration_minutes'),
  });

  if (!parsed.success) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('exam_sessions').insert(parsed.data);

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createExamRoom(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = examRoomSchema.safeParse({
    school_id,
    exam_session_id: field(formData, 'exam_session_id'),
    room_id: field(formData, 'room_id'),
    capacity: field(formData, 'capacity'),
    layout: field(formData, 'layout') || null,
  });

  if (!parsed.success) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('exam_rooms').insert(parsed.data);

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&tab=seating' + (error ? '&error=1' : '&saved=1'));
}

export async function generateSummons(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const exam_session_id = field(formData, 'exam_session_id');

  // Get exam details
  const { data: exam } = await db.from('exam_sessions').select('level, academic_year_id').eq('id', exam_session_id).single();
  if (!exam) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&error=Exam+not+found');
  }

  // Get classes for this level
  const { data: classes } = await db.from('classes').select('id').eq('school_id', school_id).eq('level_name', exam.level);
  const classIds = classes?.map(c => c.id) || [];

  if (classIds.length === 0) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&error=No+classes+for+this+level');
  }

  // Get enrolled students
  const { data: enrollments } = await db
    .from('enrollments')
    .select('student_id, class_id')
    .in('class_id', classIds)
    .eq('status', 'enrolled');

  if (!enrollments || enrollments.length === 0) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&error=No+students+enrolled');
  }

  // Get published exam rooms
  const { data: rooms } = await db.from('exam_rooms').select('id, room_id, capacity').eq('exam_session_id', exam_session_id).eq('status', 'published');
  const roomMap = new Map<string, { id: string; room_id: string; capacity: number; assigned: number }>();
  for (const r of rooms || []) {
    roomMap.set(r.id, { id: r.id, room_id: r.room_id, capacity: r.capacity, assigned: 0 });
  }

  let roomIndex = 0;
  const roomArray = Array.from(roomMap.values());

  if (roomArray.length === 0) {
    redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&error=No+published+rooms+for+this+exam');
  }

  const summons = enrollments.map((e) => {
    const room = roomArray[roomIndex % roomArray.length]!;
    room.assigned++;
    roomIndex++;
    return {
      school_id,
      exam_session_id,
      student_id: e.student_id,
      room_id: room.room_id,
      seat_number: String(room.assigned).padStart(2, '0'),
      status: 'pending' as const,
    };
  });

  const { error } = await db.from('exam_summons').upsert(summons, {
    onConflict: 'exam_session_id,student_id',
  });

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&tab=summons' + (error ? '&error=1' : '&saved=1'));
}

export async function sendSummons(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const exam_session_id = field(formData, 'exam_session_id');

  const { error } = await db
    .from('exam_summons')
    .update({ status: 'sent', sent_at: new Date().toISOString() })
    .eq('exam_session_id', exam_session_id)
    .eq('school_id', school_id)
    .eq('status', 'pending');

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&tab=summons' + (error ? '&error=1' : '&saved=1'));
}

export async function generateAnonymousCodes(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const exam_session_id = field(formData, 'exam_session_id');

  const { error } = await db.rpc('generate_exam_anonymous_codes', {
    p_school_id: school_id,
    p_exam_session_id: exam_session_id,
  });

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&tab=anonymat' + (error ? '&error=1' : '&saved=1'));
}

export async function enterExamResult(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const exam_session_id = field(formData, 'exam_session_id');
  const student_id = field(formData, 'student_id');
  const score = Number(field(formData, 'score') ?? '0');
  const max_score = Number(field(formData, 'max_score') ?? '20');
  const is_anonymous = field(formData, 'is_anonymous') === 'on';

  const { error } = await db.from('exam_results').upsert({
    school_id,
    exam_session_id,
    student_id,
    score,
    max_score,
    is_anonymous,
    graded_by: user.id,
    graded_at: new Date().toISOString(),
  }, { onConflict: 'exam_session_id,student_id' });

  revalidatePath('/school/academics/exams');
  redirect('/school/academics/exams?school=' + encodeURIComponent(school_id) + '&tab=results' + (error ? '&error=1' : '&saved=1'));
}