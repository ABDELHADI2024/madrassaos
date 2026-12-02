'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const studentSchema = z.object({
  school_id: z.string().uuid(),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  student_number: z.string().max(40).optional().nullable(),
  birth_date: z.string().date().refine(v => v <= new Date().toISOString().slice(0, 10), 'Date de naissance future interdite').optional().nullable(),
  gender: z.enum(['M', 'F', 'X', '']).optional().nullable(),
});

export async function createStudent(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const parsed = studentSchema.safeParse({
    school_id: field(formData, 'school_id'),
    first_name: field(formData, 'first_name'),
    last_name: field(formData, 'last_name'),
    student_number: field(formData, 'student_number') || null,
    birth_date: field(formData, 'birth_date') || null,
    gender: field(formData, 'gender') || null,
  });

  if (!parsed.success) {
    redirect(
      `/school/students?school=${encodeURIComponent(field(formData, 'school_id'))}&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`
    );
  }

  const matricule = parsed.data.student_number || `STU-${crypto.randomUUID().toUpperCase()}`;
  const payload = {
    ...parsed.data,
    student_number: matricule,
    matricule,
    gender: parsed.data.gender || null,
  };

  const { error } = await db.from('students').insert(payload);

  revalidatePath('/school/students');
  redirect(
    `/school/students?school=${encodeURIComponent(parsed.data.school_id)}${error ? '&error=create_failed' : '&saved=1'}`
  );
}
