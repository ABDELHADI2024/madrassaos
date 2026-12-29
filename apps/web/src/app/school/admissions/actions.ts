'use server';
import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { startCircuitInstance } from '@/lib/workflows';
import { canTransitionAdmissionStage, hasClassCapacity } from '@sms-pro/domain';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { collectAdmissionChecklistFromForm, parseAdmissionChecklist } from './checklist';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function admissionListPath(schoolId: string, yearId: string | null, extra: string) {
  return (
    '/school/admissions?school=' +
    encodeURIComponent(schoolId) +
    (yearId ? '&year=' + encodeURIComponent(yearId) : '') +
    extra
  );
}

function admissionActionPath(
  formData: FormData,
  schoolId: string,
  yearId: string,
  admissionId: string,
  extra: string
) {
  if (field(formData, 'return_to') === 'detail' && z.string().uuid().safeParse(admissionId).success) {
    return (
      '/school/admissions/' +
      encodeURIComponent(admissionId) +
      '?school=' +
      encodeURIComponent(schoolId) +
      '&year=' +
      encodeURIComponent(yearId) +
      extra
    );
  }
  return admissionListPath(schoolId, yearId, extra);
}

const admissionSchema = z.object({
  candidate_first_name: z.string().min(1).max(100),
  candidate_last_name: z.string().min(1).max(100),
  guardian_name: z.string().min(1).max(100),
  guardian_phone: z.string().min(5).max(30),
  target_level: z.string().min(1).max(50),
  documents_checklist: z
    .array(
      z.object({
        label: z.string(),
        required: z.boolean(),
        provided: z.boolean(),
      })
    )
    .optional(),
  academic_year_id: z.string().uuid(),
});

const enrollmentSchema = z.object({
  student_id: z.string().uuid(),
  class_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  status: z.enum(['enrolled', 'promoted', 'retained', 'transferred', 'withdrawn']).default('enrolled'),
});

async function assertClassCapacityAvailable(
  db: Awaited<ReturnType<typeof requireSchoolPermission>>['db'],
  schoolId: string,
  academicYearId: string,
  classId: string,
  additionalCount = 1
): Promise<boolean> {
  const [{ data: cls }, { count }] = await Promise.all([
    db
      .from('classes')
      .select('id, capacity, max_students')
      .eq('id', classId)
      .eq('school_id', schoolId)
      .eq('academic_year_id', academicYearId)
      .maybeSingle(),
    db
      .from('enrollments')
      .select('id', { count: 'exact', head: true })
      .eq('school_id', schoolId)
      .eq('academic_year_id', academicYearId)
      .eq('class_id', classId)
      .in('status', ['enrolled', 'active']),
  ]);

  if (!cls) return false;
  const cap = cls.capacity ?? cls.max_students ?? 30;
  return hasClassCapacity((count ?? 0) + additionalCount - 1, cap);
}

export async function createAdmission(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  let documents_checklist;
  try {
    documents_checklist = JSON.parse(field(formData, 'documents_checklist') || '[]');
  } catch {
    documents_checklist = [];
  }

  const parsed = admissionSchema.safeParse({
    candidate_first_name: field(formData, 'candidate_first_name'),
    candidate_last_name: field(formData, 'candidate_last_name'),
    guardian_name: field(formData, 'guardian_name'),
    guardian_phone: field(formData, 'guardian_phone'),
    target_level: field(formData, 'target_level'),
    documents_checklist,
    academic_year_id,
  });

  if (!parsed.success) {
    redirect(
      '/school/admissions?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const { error } = await db.from('admissions').insert({
    school_id,
    target_academic_year_id: academic_year_id,
    desired_level: parsed.data.target_level,
    candidate_first_name: parsed.data.candidate_first_name,
    candidate_last_name: parsed.data.candidate_last_name,
    guardian_name: parsed.data.guardian_name,
    guardian_phone: parsed.data.guardian_phone,
    documents_checklist: parsed.data.documents_checklist ?? [],
    stage: 'submitted',
  });

  revalidatePath('/school/admissions');
  redirect(
    '/school/admissions?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (error ? '&error=1' : '&saved=1')
  );
}

export async function updateAdmissionStatus(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const rawStatus = field(formData, 'status');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  if (![school_id, academic_year_id, id].every((v) => z.string().uuid().safeParse(v).success)) {
    redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&error=INVALID_IDENTIFIERS');
  }

  if (!['declared', 'reviewing', 'waitlist', 'admitted', 'rejected'].includes(rawStatus)) {
    redirect(admissionActionPath(formData, school_id, academic_year_id, id, '&error=invalid_status'));
  }

  const nextStage = rawStatus === 'declared' ? 'submitted' : rawStatus === 'admitted' ? 'accepted' : rawStatus;

  const { data: existing } = await db
    .from('admissions')
    .select('id, stage')
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('target_academic_year_id', academic_year_id)
    .maybeSingle();

  if (!existing || !canTransitionAdmissionStage(existing.stage, nextStage)) {
    redirect(admissionActionPath(formData, school_id, academic_year_id, id, '&error=INVALID_STAGE_TRANSITION'));
  }

  const { data: updated, error } = await db
    .from('admissions')
    .update({ stage: nextStage, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('target_academic_year_id', academic_year_id)
    .eq('stage', existing.stage)
    .select('id')
    .maybeSingle();

  revalidatePath('/school/admissions');
  revalidatePath(`/school/admissions/${id}`);
  redirect(
    admissionActionPath(formData, school_id, academic_year_id, id, error || !updated ? '&error=1' : '&saved=1')
  );
}

export async function updateAdmissionChecklist(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  const detailPath =
    '/school/admissions/' +
    encodeURIComponent(id) +
    '?school=' +
    encodeURIComponent(school_id) +
    '&year=' +
    encodeURIComponent(academic_year_id);

  if (![school_id, academic_year_id, id].every((v) => z.string().uuid().safeParse(v).success)) {
    redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&error=INVALID_IDENTIFIERS');
  }

  const nextChecklist = collectAdmissionChecklistFromForm(formData);
  if (!nextChecklist) {
    redirect(detailPath + '&error=' + encodeURIComponent('INVALID_CHECKLIST'));
  }

  const { data: existing } = await db
    .from('admissions')
    .select('id, documents_checklist')
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('target_academic_year_id', academic_year_id)
    .maybeSingle();

  if (!existing) {
    redirect(detailPath + '&error=' + encodeURIComponent('ADMISSION_NOT_FOUND'));
  }

  if (parseAdmissionChecklist(existing.documents_checklist) === null) {
    redirect(detailPath + '&error=' + encodeURIComponent('CHECKLIST_READ_ONLY'));
  }

  const { data: updated, error } = await db
    .from('admissions')
    .update({ documents_checklist: nextChecklist, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('target_academic_year_id', academic_year_id)
    .select('id')
    .maybeSingle();

  revalidatePath('/school/admissions');
  revalidatePath('/school/admissions/' + id);
  redirect(detailPath + (error || !updated ? '&error=1' : '&saved=1'));
}

export async function enrollAdmittedStudent(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const admission_id = field(formData, 'admission_id');
  const student_id = field(formData, 'student_id');
  const class_id = field(formData, 'class_id');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  if (
    ![school_id, academic_year_id, admission_id, class_id].every((v) => z.string().uuid().safeParse(v).success) ||
    (student_id && !z.string().uuid().safeParse(student_id).success)
  ) {
    redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&error=invalid_identifiers');
  }

  const hasCapacity = await assertClassCapacityAvailable(db, school_id, academic_year_id, class_id, 1);
  if (!hasCapacity) {
    redirect(admissionActionPath(formData, school_id, academic_year_id, admission_id, '&error=CLASS_CAPACITY_FULL'));
  }

  const { error } = await db.rpc('sms_convert_admission', {
    p_school: school_id,
    p_year: academic_year_id,
    p_admission: admission_id,
    p_class: class_id,
    p_student: student_id || null,
  });

  // Circuit Admission déclenché par l'inscription réussie (SF003-L06).
  if (!error) {
    const { data: adm } = await db.from('admissions').select('candidate_first_name, candidate_last_name').eq('id', admission_id).maybeSingle();
    await startCircuitInstance(db, school_id, 'admission', `Admission ${adm?.candidate_first_name ?? ''} ${adm?.candidate_last_name ?? ''}`.trim(), null, { admission_id, class_id });
  }

  revalidatePath('/school/admissions');
  revalidatePath(`/school/admissions/${admission_id}`);
  revalidatePath('/school/students');
  redirect(
    admissionActionPath(
      formData,
      school_id,
      academic_year_id,
      admission_id,
      error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'
    )
  );
}

export async function createEnrollment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  const parsed = enrollmentSchema.safeParse({
    student_id: field(formData, 'student_id'),
    class_id: field(formData, 'class_id'),
    academic_year_id,
    status: field(formData, 'status') || 'enrolled',
  });

  if (!parsed.success) {
    redirect(
      '/school/admissions/enrollments?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const hasCapacity = await assertClassCapacityAvailable(db, school_id, academic_year_id, parsed.data.class_id, 1);
  if (!hasCapacity) {
    redirect(
      '/school/admissions/enrollments?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=CLASS_CAPACITY_FULL'
    );
  }

  const { error } = await db.from('enrollments').insert({
    school_id,
    ...parsed.data,
    enrolled_at: new Date().toISOString(),
  });

  if (!error) {
    await db
      .from('students')
      .update({ class_id: parsed.data.class_id })
      .eq('id', parsed.data.student_id)
      .eq('school_id', school_id);
  }

  revalidatePath('/school/admissions/enrollments');
  revalidatePath('/school/students');
  redirect(
    '/school/admissions/enrollments?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (error ? '&error=1' : '&saved=1')
  );
}

export async function updateEnrollment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  const parsed = z
    .object({
      class_id: z.string().uuid(),
      status: z.enum(['enrolled', 'promoted', 'retained', 'transferred', 'withdrawn']),
    })
    .safeParse({ class_id: field(formData, 'class_id'), status: field(formData, 'status') });
  if (!parsed.success || ![id, school_id, academic_year_id].every((v) => z.string().uuid().safeParse(v).success)) {
    redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&error=invalid_identifiers');
  }

  const { data: existing } = await db
    .from('enrollments')
    .select('id, student_id, class_id, status')
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .maybeSingle();

  if (!existing) {
    redirect(
      '/school/admissions/enrollments?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=ENROLLMENT_NOT_FOUND'
    );
  }

  const occupiesSeat = ['enrolled', 'active'].includes(parsed.data.status);
  const alreadySeated =
    existing.class_id === parsed.data.class_id && ['enrolled', 'active'].includes(existing.status);
  if (occupiesSeat && !alreadySeated) {
    const hasCapacity = await assertClassCapacityAvailable(
      db,
      school_id,
      academic_year_id,
      parsed.data.class_id,
      1
    );
    if (!hasCapacity) {
      redirect(
        '/school/admissions/enrollments?school=' +
          encodeURIComponent(school_id) +
          '&year=' +
          encodeURIComponent(academic_year_id) +
          '&error=CLASS_CAPACITY_FULL'
      );
    }
  } else if (existing.class_id !== parsed.data.class_id) {
    const { data: targetClass } = await db
      .from('classes')
      .select('id')
      .eq('id', parsed.data.class_id)
      .eq('school_id', school_id)
      .eq('academic_year_id', academic_year_id)
      .maybeSingle();
    if (!targetClass) {
      redirect(
        '/school/admissions/enrollments?school=' +
          encodeURIComponent(school_id) +
          '&year=' +
          encodeURIComponent(academic_year_id) +
          '&error=TARGET_CLASS_INVALID'
      );
    }
  }

  const { data: updated, error } = await db
    .from('enrollments')
    .update(parsed.data)
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .select('id')
    .maybeSingle();

  if (!error && updated && existing.student_id && existing.class_id !== parsed.data.class_id) {
    await db
      .from('students')
      .update({ class_id: parsed.data.class_id })
      .eq('id', existing.student_id)
      .eq('school_id', school_id);
  }

  revalidatePath('/school/admissions/enrollments');
  revalidatePath('/school/students');
  redirect(
    '/school/admissions/enrollments?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (error || !updated ? '&error=1' : '&saved=1')
  );
}

export async function bulkEnrollStudents(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const studentIdsJson = field(formData, 'student_ids_json');
  await requireSchoolModule('M02', school_id);
  const { db } = await requireSchoolPermission(school_id, 'admissions.manage', 'mutation');

  let studentIds: string[];
  try {
    studentIds = JSON.parse(studentIdsJson);
  } catch {
    redirect(
      '/school/admissions/enrollments?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=Invalid+JSON'
    );
  }

  const ids = z.array(z.string().uuid()).min(1).max(500).safeParse(studentIds);
  if (!ids.success || ![school_id, academic_year_id, class_id].every((v) => z.string().uuid().safeParse(v).success)) {
    redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&error=invalid_identifiers');
  }

  const uniqueIds = [...new Set(ids.data)];
  const hasCapacity = await assertClassCapacityAvailable(db, school_id, academic_year_id, class_id, uniqueIds.length);
  if (!hasCapacity) {
    redirect(
      '/school/admissions/enrollments?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=CLASS_CAPACITY_FULL'
    );
  }

  const enrolledAt = new Date().toISOString();
  const enrollments = uniqueIds.map((student_id) => ({
    school_id,
    student_id,
    academic_year_id,
    class_id,
    status: 'enrolled' as const,
    enrolled_at: enrolledAt,
  }));

  const { error } = await db.from('enrollments').insert(enrollments);

  revalidatePath('/school/admissions/enrollments');
  redirect(
    '/school/admissions/enrollments?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (error ? '&error=1' : '&saved=1')
  );
}
