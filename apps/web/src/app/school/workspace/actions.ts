'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const academicYearSchema = z.object({
  code: z.string().min(3).max(20),
  label: z.string().min(3).max(100),
  starts_on: z.string().date(),
  ends_on: z.string().date(),
});

const classSchema = z.object({
  code: z.string().min(1).max(20),
  name: z.string().min(2).max(100),
  level_name: z.string().min(1).max(50),
  capacity: z.coerce.number().int().positive().default(30),
  academic_year_id: z.string().uuid(),
});

const studentSchema = z.object({
  student_number: z.string().min(1).max(30),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  birth_date: z.string().date().nullable().optional(),
  gender: z.enum(['M', 'F']).nullable().optional(),
});

export async function createRecord(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const kind = field(formData, 'kind');

  let error: Error | null = null;

  if (kind === 'year') {
    const parsed = academicYearSchema.safeParse({
      code: field(formData, 'code'),
      label: field(formData, 'label'),
      starts_on: field(formData, 'starts_on'),
      ends_on: field(formData, 'ends_on'),
    });
    if (!parsed.success) {
      error = new Error(parsed.error.errors.map(e => e.message).join(', '));
    } else {
      const { error: dbError } = await db
        .from('academic_years')
        .insert({ school_id, ...parsed.data, name: parsed.data.label, status: 'draft' });
      error = dbError;
    }
  } else if (kind === 'class') {
    const parsed = classSchema.safeParse({
      code: field(formData, 'code'),
      name: field(formData, 'label'),
      level_name: field(formData, 'level'),
      capacity: field(formData, 'capacity'),
      academic_year_id: field(formData, 'year'),
    });
    if (!parsed.success) {
      error = new Error(parsed.error.errors.map(e => e.message).join(', '));
    } else {
      const { code: _classCode, ...classData } = parsed.data;
      const { error: dbError } = await db
        .from('classes')
        .insert({ school_id, ...classData });
      error = dbError;
    }
  } else if (kind === 'student') {
    const parsed = studentSchema.safeParse({
      student_number: field(formData, 'code'),
      first_name: field(formData, 'first_name'),
      last_name: field(formData, 'last_name'),
      birth_date: field(formData, 'birth_date') || null,
      gender: field(formData, 'gender') || null,
    });
    if (!parsed.success) {
      error = new Error(parsed.error.errors.map(e => e.message).join(', '));
    } else {
      const { error: dbError } = await db
        .from('students')
        .insert({ school_id, ...parsed.data });
      error = dbError;
    }
  } else if (kind === 'subject') {
    const { error: dbError } = await db
      .from('subjects')
      .insert({
        school_id,
        code: field(formData, 'code'),
        name: field(formData, 'name_fr'),
        name_ar: field(formData, 'name_ar') || null,
        name_en: field(formData, 'name_en') || null,
      });
    error = dbError;
  } else if (kind === 'room') {
    const { error: dbError } = await db
      .from('rooms')
      .insert({
        school_id,
        code: field(formData, 'code'),
        name: field(formData, 'name'),
        capacity: Number(field(formData, 'capacity')) || 30,
      });
    error = dbError;
  } else {
    throw new Error('Action inconnue');
  }

  revalidatePath('/school/workspace');
  redirect('/school/workspace?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateRecord(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const kind = field(formData, 'kind');
  const id = field(formData, 'id');

  let error: Error | null = null;

  if (kind === 'year') {
    const { error: dbError } = await db
      .from('academic_years')
      .update({
        code: field(formData, 'code'),
        label: field(formData, 'label'),
        name: field(formData, 'label'),
        starts_on: field(formData, 'starts_on'),
        ends_on: field(formData, 'ends_on'),
      })
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'class') {
    const { error: dbError } = await db
      .from('classes')
      .update({
        name: field(formData, 'label'),
        level_name: field(formData, 'level'),
        capacity: Number(field(formData, 'capacity')) || 30,
        academic_year_id: field(formData, 'year'),
      })
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'student') {
    const { error: dbError } = await db
      .from('students')
      .update({
        student_number: field(formData, 'code'),
        first_name: field(formData, 'first_name'),
        last_name: field(formData, 'last_name'),
        birth_date: field(formData, 'birth_date') || null,
        gender: field(formData, 'gender') || null,
      })
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'subject') {
    const { error: dbError } = await db
      .from('subjects')
      .update({
        code: field(formData, 'code'),
        name: field(formData, 'name_fr'),
        name_ar: field(formData, 'name_ar') || null,
        name_en: field(formData, 'name_en') || null,
      })
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'room') {
    const { error: dbError } = await db
      .from('rooms')
      .update({
        code: field(formData, 'code'),
        name: field(formData, 'name'),
        capacity: Number(field(formData, 'capacity')) || 30,
      })
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else {
    throw new Error('Action inconnue');
  }

  revalidatePath('/school/workspace');
  redirect('/school/workspace?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function deleteRecord(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const kind = field(formData, 'kind');
  const id = field(formData, 'id');

  let error: Error | null = null;

  if (kind === 'year') {
    const { error: dbError } = await db
      .from('academic_years')
      .delete()
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'class') {
    const { error: dbError } = await db
      .from('classes')
      .delete()
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'student') {
    const { error: dbError } = await db
      .from('students')
      .delete()
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'subject') {
    const { error: dbError } = await db
      .from('subjects')
      .delete()
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else if (kind === 'room') {
    const { error: dbError } = await db
      .from('rooms')
      .delete()
      .eq('id', id)
      .eq('school_id', school_id);
    error = dbError;
  } else {
    throw new Error('Action inconnue');
  }

  revalidatePath('/school/workspace');
  redirect('/school/workspace?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function activateYear(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const year_id = field(formData, 'year_id');

  // Close any currently active year
  const { error: closeError } = await db
    .from('academic_years')
    .update({ status: 'closed' })
    .eq('school_id', school_id)
    .eq('status', 'active');

  // Activate the selected year
  const { error } = await db
    .from('academic_years')
    .update({ status: 'active' })
    .eq('id', year_id)
    .eq('school_id', school_id);

  if (closeError) console.error('Close error:', closeError);
  revalidatePath('/school/workspace');
  redirect('/school/workspace?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function logout() {
  const db = await createSupabaseServerClient();
  await db.auth.signOut();
  redirect('/auth/login');
}