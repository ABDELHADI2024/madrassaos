'use server';

import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const studentSchema = z.object({
  school_id: z.string().uuid(),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  student_number: z.string().max(40).optional().nullable(),
  birth_date: z
    .string()
    .date()
    .refine((v) => v <= new Date().toISOString().slice(0, 10), 'Date de naissance future interdite')
    .optional()
    .nullable(),
  gender: z.enum(['M', 'F', 'X', '']).optional().nullable(),
});

const guardianSchema = z.object({
  school_id: z.string().uuid(),
  student_id: z.string().uuid(),
  full_name: z.string().min(2).max(120),
  phone: z.string().min(5).max(30),
  email: z.string().email().optional().or(z.literal('')),
  relationship: z.enum(['parent', 'mother', 'father', 'guardian', 'other']).default('parent'),
  is_primary: z.coerce.boolean().default(false),
});

export async function createStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  await requireSchoolModule('M01', schoolId);
  const { db } = await requireSchoolPermission(schoolId, 'students.write', 'mutation');

  const parsed = studentSchema.safeParse({
    school_id: schoolId,
    first_name: field(formData, 'first_name'),
    last_name: field(formData, 'last_name'),
    student_number: field(formData, 'student_number') || null,
    birth_date: field(formData, 'birth_date') || null,
    gender: field(formData, 'gender') || null,
  });

  if (!parsed.success) {
    redirect(
      `/school/students?school=${encodeURIComponent(schoolId)}&error=${encodeURIComponent(
        parsed.error.errors.map((e) => e.message).join(', ')
      )}`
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

export async function linkGuardianToStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  await requireSchoolModule('M01', schoolId);
  const { db } = await requireSchoolPermission(schoolId, 'students.write', 'mutation');

  const parsed = guardianSchema.safeParse({
    school_id: schoolId,
    student_id: field(formData, 'student_id'),
    full_name: field(formData, 'full_name'),
    phone: field(formData, 'phone'),
    email: field(formData, 'email'),
    relationship: field(formData, 'relationship') || 'parent',
    is_primary: field(formData, 'is_primary') === 'on',
  });

  if (!parsed.success) {
    redirect(
      `/school/students?school=${encodeURIComponent(schoolId)}&error=${encodeURIComponent(
        parsed.error.errors.map((e) => e.message).join(', ')
      )}`
    );
  }

  const { data: student } = await db
    .from('students')
    .select('id')
    .eq('id', parsed.data.student_id)
    .eq('school_id', schoolId)
    .maybeSingle();

  if (!student) {
    redirect(`/school/students?school=${encodeURIComponent(schoolId)}&error=STUDENT_NOT_FOUND`);
  }

  const { data: existingGuardian } = await db
    .from('guardians')
    .select('id')
    .eq('school_id', schoolId)
    .eq('phone', parsed.data.phone)
    .maybeSingle();

  let guardianId = existingGuardian?.id;
  if (!guardianId) {
    const { data: created, error: gErr } = await db
      .from('guardians')
      .insert({
        school_id: schoolId,
        full_name: parsed.data.full_name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
      })
      .select('id')
      .single();
    if (gErr || !created) {
      redirect(`/school/students?school=${encodeURIComponent(schoolId)}&error=GUARDIAN_CREATE_FAILED`);
    }
    guardianId = created.id;
  }

  const { error: linkErr } = await db.from('student_guardians').upsert(
    {
      school_id: schoolId,
      student_id: parsed.data.student_id,
      guardian_id: guardianId,
      relationship: parsed.data.relationship,
      is_primary: parsed.data.is_primary,
    },
    { onConflict: 'student_id,guardian_id' }
  );

  revalidatePath('/school/students');
  redirect(
    `/school/students?school=${encodeURIComponent(schoolId)}${linkErr ? '&error=GUARDIAN_LINK_FAILED' : '&saved=1'}`
  );
}

export async function unlinkGuardianFromStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  const linkId = field(formData, 'link_id');
  await requireSchoolModule('M01', schoolId);
  const { db } = await requireSchoolPermission(schoolId, 'students.write', 'mutation');

  if (!z.string().uuid().safeParse(linkId).success) {
    redirect(`/school/students?school=${encodeURIComponent(schoolId)}&error=INVALID_LINK_ID`);
  }

  const { error } = await db
    .from('student_guardians')
    .delete()
    .eq('id', linkId)
    .eq('school_id', schoolId);

  revalidatePath('/school/students');
  redirect(
    `/school/students?school=${encodeURIComponent(schoolId)}${error ? '&error=UNLINK_FAILED' : '&saved=1'}`
  );
}
