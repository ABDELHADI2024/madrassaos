'use server';

import { hasClassCapacity } from '@sms-pro/domain';
import { requireSchoolModule } from '@/lib/module-guard';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const classInputSchema = z.object({
  school_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  name: z.string().min(1).max(60),
  level_name: z.string().min(1).max(80),
  capacity: z.coerce.number().int().min(1).max(500),
});

const classIdentitySchema = z.object({
  class_id: z.string().uuid(),
  name: z.string().min(1).max(60),
  level_name: z.string().min(1).max(80),
});

const uuid = z.string().uuid();
const enrolledStatuses = ['enrolled', 'active'] as const;

function classesListUrl(schoolId: string, extra = '') {
  return '/school/academics/classes?school=' + encodeURIComponent(schoolId) + extra;
}

function classDetailUrl(schoolId: string, classId: string, extra = '') {
  return (
    '/school/academics/classes/' +
    encodeURIComponent(classId) +
    '?school=' +
    encodeURIComponent(schoolId) +
    extra
  );
}

function revalidateClassPaths(classId?: string) {
  revalidatePath('/school/academics/classes');
  if (classId) revalidatePath('/school/academics/classes/' + classId);
}

export async function createClass(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  await requireSchoolModule('M03', school_id);
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  const parsed = classInputSchema.safeParse({
    school_id,
    academic_year_id: String(formData.get('academic_year_id') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    level_name: String(formData.get('level_name') ?? '').trim(),
    capacity: formData.get('capacity') ?? 30,
  });

  if (!parsed.success) {
    redirect(classesListUrl(school_id, '&error=INVALID_CLASS_DATA'));
  }

  const { error } = await db.from('classes').insert({
    school_id: parsed.data.school_id,
    academic_year_id: parsed.data.academic_year_id,
    name: parsed.data.name,
    level: parsed.data.level_name,
    level_name: parsed.data.level_name,
    capacity: parsed.data.capacity,
    max_students: parsed.data.capacity,
  });

  revalidateClassPaths();
  redirect(classesListUrl(school_id, error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function updateClassCapacity(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  const class_id = String(formData.get('class_id') ?? '').trim();
  const capacity = z.coerce.number().int().min(1).max(500).safeParse(formData.get('capacity'));
  await requireSchoolModule('M03', school_id);
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  if (!uuid.safeParse(class_id).success || !capacity.success) {
    redirect(classesListUrl(school_id, '&error=INVALID_CLASS_CAPACITY'));
  }

  const { count } = await db
    .from('enrollments')
    .select('id', { count: 'exact', head: true })
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .in('status', [...enrolledStatuses]);

  if ((count ?? 0) > capacity.data) {
    redirect(classesListUrl(school_id, '&error=CAPACITY_BELOW_ENROLLMENT'));
  }

  const { error } = await db
    .from('classes')
    .update({ capacity: capacity.data, max_students: capacity.data })
    .eq('id', class_id)
    .eq('school_id', school_id);

  revalidateClassPaths(class_id);
  redirect(classesListUrl(school_id, error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function updateClass(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  const class_id = String(formData.get('class_id') ?? '').trim();
  await requireSchoolModule('M03', school_id);
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  const parsed = classIdentitySchema.safeParse({
    class_id,
    name: String(formData.get('name') ?? '').trim(),
    level_name: String(formData.get('level_name') ?? '').trim(),
  });

  if (!parsed.success) {
    redirect(
      uuid.safeParse(class_id).success
        ? classDetailUrl(school_id, class_id, '&error=INVALID_CLASS_DATA')
        : classesListUrl(school_id, '&error=INVALID_CLASS_DATA')
    );
  }

  const { data: updated, error } = await db
    .from('classes')
    .update({
      name: parsed.data.name,
      level: parsed.data.level_name,
      level_name: parsed.data.level_name,
    })
    .eq('id', parsed.data.class_id)
    .eq('school_id', school_id)
    .select('id')
    .maybeSingle();

  revalidateClassPaths(parsed.data.class_id);
  redirect(
    classDetailUrl(
      school_id,
      parsed.data.class_id,
      error || !updated ? '&error=' + encodeURIComponent(error?.message ?? 'CLASS_NOT_FOUND') : '&saved=1'
    )
  );
}

export async function changeStudentClass(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  const class_id = String(formData.get('class_id') ?? '').trim();
  const enrollment_id = String(formData.get('enrollment_id') ?? '').trim();
  const target_class_id = String(formData.get('target_class_id') ?? '').trim();
  await requireSchoolModule('M03', school_id);
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  const detailOrList = (extra: string) =>
    uuid.safeParse(class_id).success ? classDetailUrl(school_id, class_id, extra) : classesListUrl(school_id, extra);

  if (![school_id, class_id, enrollment_id, target_class_id].every((value) => uuid.safeParse(value).success)) {
    redirect(detailOrList('&error=INVALID_CLASS_CHANGE'));
  }

  if (class_id === target_class_id) {
    redirect(classDetailUrl(school_id, class_id, '&error=SAME_CLASS'));
  }

  const { data: sourceClass } = await db
    .from('classes')
    .select('id, academic_year_id')
    .eq('id', class_id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!sourceClass?.academic_year_id) {
    redirect(classDetailUrl(school_id, class_id, '&error=CLASS_NOT_FOUND'));
  }

  const { data: enrollment } = await db
    .from('enrollments')
    .select('id, student_id, class_id, academic_year_id, status')
    .eq('id', enrollment_id)
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .eq('academic_year_id', sourceClass.academic_year_id)
    .in('status', [...enrolledStatuses])
    .maybeSingle();

  if (!enrollment) {
    redirect(classDetailUrl(school_id, class_id, '&error=ENROLLMENT_NOT_FOUND'));
  }

  const { data: targetClass } = await db
    .from('classes')
    .select('id, capacity, max_students, academic_year_id')
    .eq('id', target_class_id)
    .eq('school_id', school_id)
    .eq('academic_year_id', sourceClass.academic_year_id)
    .maybeSingle();

  if (!targetClass) {
    redirect(classDetailUrl(school_id, class_id, '&error=TARGET_CLASS_INVALID'));
  }

  const { count } = await db
    .from('enrollments')
    .select('id', { count: 'exact', head: true })
    .eq('school_id', school_id)
    .eq('academic_year_id', sourceClass.academic_year_id)
    .eq('class_id', target_class_id)
    .in('status', [...enrolledStatuses]);

  const cap = targetClass.capacity ?? targetClass.max_students ?? 30;
  if (!hasClassCapacity(count ?? 0, cap)) {
    redirect(classDetailUrl(school_id, class_id, '&error=CLASS_AT_CAPACITY'));
  }

  const { data: updated, error } = await db
    .from('enrollments')
    .update({ class_id: target_class_id })
    .eq('id', enrollment_id)
    .eq('school_id', school_id)
    .eq('academic_year_id', sourceClass.academic_year_id)
    .eq('class_id', class_id)
    .select('id')
    .maybeSingle();

  if (!error && updated) {
    await db
      .from('students')
      .update({ class_id: target_class_id })
      .eq('id', enrollment.student_id)
      .eq('school_id', school_id);
  }

  revalidateClassPaths(class_id);
  revalidateClassPaths(target_class_id);
  revalidatePath('/school/students');
  revalidatePath(`/school/students/${enrollment.student_id}`);
  redirect(
    classDetailUrl(
      school_id,
      class_id,
      error || !updated ? '&error=' + encodeURIComponent(error?.message ?? 'CLASS_CHANGE_FAILED') : '&saved=1'
    )
  );
}
