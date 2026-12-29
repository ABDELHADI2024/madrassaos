'use server';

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

export async function createClass(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  const parsed = classInputSchema.safeParse({
    school_id,
    academic_year_id: String(formData.get('academic_year_id') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    level_name: String(formData.get('level_name') ?? '').trim(),
    capacity: formData.get('capacity') ?? 30,
  });

  if (!parsed.success) {
    redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + '&error=INVALID_CLASS_DATA');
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

  revalidatePath('/school/academics/classes');
  redirect(
    '/school/academics/classes?school=' +
      encodeURIComponent(school_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}

export async function updateClassCapacity(formData: FormData) {
  const school_id = String(formData.get('school_id') ?? '').trim();
  const class_id = String(formData.get('class_id') ?? '').trim();
  const capacity = z.coerce.number().int().min(1).max(500).safeParse(formData.get('capacity'));
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  if (!z.string().uuid().safeParse(class_id).success || !capacity.success) {
    redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + '&error=INVALID_CLASS_CAPACITY');
  }

  const { count } = await db
    .from('enrollments')
    .select('id', { count: 'exact', head: true })
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .in('status', ['enrolled', 'active']);

  if ((count ?? 0) > capacity.data) {
    redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + '&error=CAPACITY_BELOW_ENROLLMENT');
  }

  const { error } = await db
    .from('classes')
    .update({ capacity: capacity.data, max_students: capacity.data })
    .eq('id', class_id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/classes');
  redirect(
    '/school/academics/classes?school=' +
      encodeURIComponent(school_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}
