'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const competencySchema = z.object({
  school_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  student_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  term: z.enum(['T1', 'T2', 'T3']),
  competency_label: z.string().min(2).max(200),
  level: z.enum(['not_acquired', 'in_progress', 'acquired', 'mastered']),
});

export async function addCompetency(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = competencySchema.safeParse({
    school_id,
    academic_year_id,
    student_id: field(formData, 'student_id'),
    subject_id: field(formData, 'subject_id'),
    term: field(formData, 'term'),
    competency_label: field(formData, 'competency_label'),
    level: field(formData, 'level'),
  });

  if (!parsed.success) {
    redirect('/school/academics/competencies?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('competency_assessments').insert({
    ...parsed.data,
    assessed_by: user.id,
  });

  revalidatePath('/school/academics/competencies');
  redirect('/school/academics/competencies?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkAssessCompetencies(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const subject_id = field(formData, 'subject_id');
  const term = field(formData, 'term');
  const competency_label = field(formData, 'competency_label');
  const default_level = field(formData, 'default_level') || 'not_acquired';

  // Get all students in the class
  const { data: enrollments } = await db
    .from('enrollments')
    .select('student_id')
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  if (!enrollments || enrollments.length === 0) {
    redirect('/school/academics/competencies?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=No+students+enrolled');
  }

  const assessments = enrollments.map(e => ({
    school_id,
    academic_year_id,
    student_id: e.student_id,
    subject_id,
    term,
    competency_label,
    level: default_level,
    assessed_by: user.id,
  }));

  const { error } = await db.from('competency_assessments').upsert(assessments, {
    onConflict: 'school_id,academic_year_id,student_id,subject_id,term,competency_label',
  });

  revalidatePath('/school/academics/competencies');
  redirect('/school/academics/competencies?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}