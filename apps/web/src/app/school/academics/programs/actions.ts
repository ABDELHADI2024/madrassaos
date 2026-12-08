'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const subjectSchema = z.object({
  school_id: z.string().uuid(),
  code: z.string().min(1).max(20).toUpperCase(),
  name: z.string().min(2).max(100),
  name_ar: z.string().max(100).nullable().optional(),
  name_en: z.string().max(100).nullable().optional(),
  category: z.string().max(100).nullable().optional(),
  coefficient: z.coerce.number().positive().max(10),
  hours_per_week: z.coerce.number().int().positive().max(10),
});

const progressionSchema = z.object({
  school_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  level: z.string().min(1).max(50),
  term: z.enum(['T1', 'T2', 'T3']),
  objectives: z.array(z.string()).min(1),
});

const objectiveSchema = z.object({
  school_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  code: z.string().min(2).max(50).toUpperCase(),
  description: z.string().min(5).max(500),
  level: z.string().min(1).max(50),
  domain: z.string().min(2).max(100),
  bloom_level: z.enum(['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create']),
});

const updateProgressionSchema = z.object({
  school_id: z.string().uuid(),
  id: z.string().uuid(),
  status: z.enum(['not_started', 'in_progress', 'completed']),
  completed_objectives: z.coerce.number().int().nonnegative(),
});

export async function createSubject(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = subjectSchema.safeParse({
    school_id,
    code: field(formData, 'code'),
    name: field(formData, 'name'),
    name_ar: field(formData, 'name_ar') || null,
    name_en: field(formData, 'name_en') || null,
    category: field(formData, 'category') || null,
    coefficient: field(formData, 'coefficient'),
    hours_per_week: field(formData, 'hours_per_week'),
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('subjects').insert({
    ...parsed.data,
    default_color: '#4F46E5',
    is_active: true,
  });

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createProgression(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = progressionSchema.safeParse({
    school_id,
    academic_year_id,
    subject_id: field(formData, 'subject_id'),
    level: field(formData, 'level'),
    term: field(formData, 'term'),
    objectives: field(formData, 'objectives').split('\n').map(o => o.trim()).filter(Boolean),
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const objectives = parsed.data.objectives;
  const { error } = await db.from('progressions').insert({
    ...parsed.data,
    objectives,
    completed_objectives: 0,
    total_objectives: objectives.length,
    status: objectives.length > 0 ? 'not_started' : 'not_started',
  });

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createObjective(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = objectiveSchema.safeParse({
    school_id,
    subject_id: field(formData, 'subject_id'),
    code: field(formData, 'code'),
    description: field(formData, 'description'),
    level: field(formData, 'level'),
    domain: field(formData, 'domain'),
    bloom_level: field(formData, 'bloom_level'),
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('learning_objectives').insert({
    ...parsed.data,
    is_active: true,
  });

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateProgressionStatus(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = updateProgressionSchema.safeParse({
    school_id,
    id: field(formData, 'id'),
    status: field(formData, 'status'),
    completed_objectives: field(formData, 'completed') || 0,
  });

  if (!parsed.success) {
    redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('progressions').update({
    status: parsed.data.status,
    completed_objectives: parsed.data.completed_objectives,
  }).eq('id', parsed.data.id).eq('school_id', school_id);

  revalidatePath('/school/academics/programs');
  redirect('/school/academics/programs?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}