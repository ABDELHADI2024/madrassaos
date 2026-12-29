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

const updateStudentSchema = studentSchema.extend({
  id: z.string().uuid(),
  address: z.string().max(300).optional().nullable(),
  medical_notes: z.string().max(2000).optional().nullable(),
  remarks: z.string().max(2000).optional().nullable(),
  parent_name: z.string().max(150).optional().nullable(),
  parent_phone: z.string().max(50).optional().nullable(),
  parent_email: z.union([z.string().email(), z.literal('')]).optional().nullable(),
  status: z.enum(['active', 'suspended', 'inactive']).optional().nullable(),
});

function studentDetailPath(schoolId: string, studentId: string, query: string) {
  return `/school/students/${encodeURIComponent(studentId)}?school=${encodeURIComponent(schoolId)}${query}`;
}

export async function updateStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  const studentId = field(formData, 'id');
  await requireSchoolModule('M01', schoolId);
  const { db } = await requireSchoolPermission(schoolId, 'students.write', 'mutation');

  const parsed = updateStudentSchema.safeParse({
    id: studentId,
    school_id: schoolId,
    first_name: field(formData, 'first_name'),
    last_name: field(formData, 'last_name'),
    student_number: field(formData, 'student_number') || null,
    birth_date: field(formData, 'birth_date') || null,
    gender: field(formData, 'gender') || null,
    address: field(formData, 'address') || null,
    medical_notes: field(formData, 'medical_notes') || null,
    remarks: field(formData, 'remarks') || null,
    parent_name: field(formData, 'parent_name') || null,
    parent_phone: field(formData, 'parent_phone') || null,
    parent_email: field(formData, 'parent_email') || null,
    status: field(formData, 'status') || null,
  });

  if (!parsed.success) {
    redirect(
      studentDetailPath(
        schoolId,
        studentId || 'invalid',
        `&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`
      )
    );
  }

  const { data: existing } = await db
    .from('students')
    .select('id, matricule, student_number')
    .eq('id', parsed.data.id)
    .eq('school_id', schoolId)
    .maybeSingle();

  if (!existing) {
    redirect(studentDetailPath(schoolId, parsed.data.id, '&error=STUDENT_NOT_FOUND'));
  }

  const nextNumber = parsed.data.student_number || existing.student_number || existing.matricule;
  const payload = {
    first_name: parsed.data.first_name,
    last_name: parsed.data.last_name,
    student_number: nextNumber,
    matricule: nextNumber,
    birth_date: parsed.data.birth_date || null,
    gender: parsed.data.gender || null,
    address: parsed.data.address || null,
    medical_notes: parsed.data.medical_notes || null,
    remarks: parsed.data.remarks || null,
    parent_name: parsed.data.parent_name || null,
    parent_phone: parsed.data.parent_phone || null,
    parent_email: parsed.data.parent_email || null,
    status: parsed.data.status || 'active',
    updated_at: new Date().toISOString(),
  };

  const { data: updated, error } = await db
    .from('students')
    .update(payload)
    .eq('id', parsed.data.id)
    .eq('school_id', schoolId)
    .select('id')
    .maybeSingle();

  revalidatePath('/school/students');
  revalidatePath(`/school/students/${parsed.data.id}`);
  redirect(
    studentDetailPath(schoolId, parsed.data.id, error || !updated ? '&error=update_failed' : '&saved=1')
  );
}

function guardianReturnPath(schoolId: string, studentId: string | null, returnToDetail: boolean, query: string) {
  if (returnToDetail && studentId && z.string().uuid().safeParse(studentId).success) {
    return studentDetailPath(schoolId, studentId, query);
  }
  return `/school/students?school=${encodeURIComponent(schoolId)}${query}`;
}

export async function linkGuardianToStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  const returnToDetail = field(formData, 'return_to') === 'detail';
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
      guardianReturnPath(
        schoolId,
        field(formData, 'student_id'),
        returnToDetail,
        `&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`
      )
    );
  }

  const { data: student } = await db
    .from('students')
    .select('id')
    .eq('id', parsed.data.student_id)
    .eq('school_id', schoolId)
    .maybeSingle();

  if (!student) {
    redirect(guardianReturnPath(schoolId, parsed.data.student_id, returnToDetail, '&error=STUDENT_NOT_FOUND'));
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
      redirect(guardianReturnPath(schoolId, parsed.data.student_id, returnToDetail, '&error=GUARDIAN_CREATE_FAILED'));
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
  revalidatePath(`/school/students/${parsed.data.student_id}`);
  redirect(
    guardianReturnPath(
      schoolId,
      parsed.data.student_id,
      returnToDetail,
      linkErr ? '&error=GUARDIAN_LINK_FAILED' : '&saved=1'
    )
  );
}

export async function unlinkGuardianFromStudent(formData: FormData) {
  const schoolId = field(formData, 'school_id');
  const linkId = field(formData, 'link_id');
  const studentId = field(formData, 'student_id') || null;
  const returnToDetail = field(formData, 'return_to') === 'detail';
  await requireSchoolModule('M01', schoolId);
  const { db } = await requireSchoolPermission(schoolId, 'students.write', 'mutation');

  if (!z.string().uuid().safeParse(linkId).success) {
    redirect(guardianReturnPath(schoolId, studentId, returnToDetail, '&error=INVALID_LINK_ID'));
  }

  let query = db.from('student_guardians').delete().eq('id', linkId).eq('school_id', schoolId);
  if (studentId && z.string().uuid().safeParse(studentId).success) {
    query = query.eq('student_id', studentId);
  }
  const { error } = await query;

  revalidatePath('/school/students');
  if (studentId) revalidatePath(`/school/students/${studentId}`);
  redirect(guardianReturnPath(schoolId, studentId, returnToDetail, error ? '&error=UNLINK_FAILED' : '&saved=1'));
}
