'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const admissionSchema = z.object({
  candidate_first_name: z.string().min(1).max(100),
  candidate_last_name: z.string().min(1).max(100),
  guardian_name: z.string().min(1).max(100),
  guardian_phone: z.string().min(5).max(30),
  target_level: z.string().min(1).max(50),
  documents_checklist: z.array(z.object({
    label: z.string(),
    required: z.boolean(),
    provided: z.boolean(),
  })).optional(),
  academic_year_id: z.string().uuid(),
});

const enrollmentSchema = z.object({
  student_id: z.string().uuid(),
  class_id: z.string().uuid().nullable().optional(),
  academic_year_id: z.string().uuid(),
  status: z.enum(['enrolled', 'promoted', 'retained', 'transferred', 'withdrawn']).default('enrolled'),
  decision_note: z.string().max(2000).nullable().optional(),
});

export async function createAdmission(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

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
    redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('admissions')
    .insert({ school_id, ...parsed.data, status: 'declared' });

  revalidatePath('/school/admissions');
  redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateAdmissionStatus(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') as 'declared' | 'reviewing' | 'waitlist' | 'admitted' | 'rejected' | 'enrolled';

  if (!['declared','reviewing','waitlist','admitted','rejected'].includes(status)) redirect('/school/admissions?error=invalid_status');
  const { data: updated, error } = await db
    .from('admissions')
    .update({ status, decided_by: user.id })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .neq('status', 'enrolled')
    .select('id').maybeSingle();

  revalidatePath('/school/admissions');
  redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error || !updated ? '&error=1' : '&saved=1'));
}

export async function enrollAdmittedStudent(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const admission_id = field(formData, 'admission_id');
  const student_id = field(formData, 'student_id');

  // Get admission details
  const { data: admission, error: admissionError } = await db
    .from('admissions')
    .select('*')
    .eq('id', admission_id)
    .eq('school_id', school_id)
    .single();

  if (admissionError || !admission) {
    redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Admission+not+found');
  }

  if (admission.status !== 'admitted' || admission.academic_year_id !== academic_year_id) redirect('/school/admissions?error=invalid_admission');

  // Create or update student
  let studentId = student_id;
  if (!studentId) {
    const { data: newStudent, error: studentError } = await db
      .from('students')
      .insert({
        school_id,
        student_number: `STU-${Date.now()}`,
        first_name: admission.candidate_first_name,
        last_name: admission.candidate_last_name,
      })
      .select('id')
      .single();

    if (studentError || !newStudent) {
      redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Failed+to+create+student');
    }
    studentId = newStudent.id;
  }

  // Create enrollment
  const { error } = await db
    .from('enrollments')
    .upsert({
      school_id,
      student_id: studentId,
      academic_year_id,
      class_id: field(formData, 'class_id') || null,
      status: 'enrolled',
      revision: 1,
    }, { onConflict: 'student_id,academic_year_id' });

  if (error) redirect('/school/admissions?error=enrollment_failed');

  // Update admission status
  await db
    .from('admissions')
    .update({ status: 'enrolled', decided_by: user.id })
    .eq('id', admission_id)
    .eq('school_id', school_id);

  // Create guardian if provided
  const guardianName = field(formData, 'guardian_name');
  const guardianPhone = field(formData, 'guardian_phone');
  if (guardianName && guardianPhone) {
    const { data: guardian } = await db
      .from('guardians')
      .insert({
        school_id,
        full_name: guardianName,
        phone: guardianPhone,
        email: field(formData, 'guardian_email') || null,
        relationship: 'parent',
      })
      .select('id')
      .single();

    if (guardian) {
      await db
        .from('student_guardians')
        .insert({
          student_id: studentId,
          guardian_id: guardian.id,
          is_primary: true,
        });
    }
  }

  revalidatePath('/school/admissions');
  redirect('/school/admissions?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createEnrollment(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = enrollmentSchema.safeParse({
    student_id: field(formData, 'student_id'),
    class_id: field(formData, 'class_id') || null,
    academic_year_id,
    status: field(formData, 'status') || 'enrolled',
    decision_note: field(formData, 'decision_note') || null,
  });

  if (!parsed.success) {
    redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('enrollments')
    .upsert({
      school_id,
      ...parsed.data,
      revision: 1,
    }, { onConflict: 'student_id,academic_year_id' });

  revalidatePath('/school/admissions/enrollments');
  redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateEnrollment(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('enrollments')
    .update({
      class_id: field(formData, 'class_id') || null,
      status: field(formData, 'status'),
      decision_note: field(formData, 'decision_note') || null,
      revision: 1, // In production, increment properly
    })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/admissions/enrollments');
  redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkEnrollStudents(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const studentIdsJson = field(formData, 'student_ids_json');

  let studentIds: string[];
  try {
    studentIds = JSON.parse(studentIdsJson);
  } catch {
    redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Invalid+JSON');
  }

  const enrollments = studentIds.map(student_id => ({
    school_id,
    student_id,
    academic_year_id,
    class_id: class_id || null,
    status: 'enrolled' as const,
    revision: 1,
  }));

  const { error } = await db
    .from('enrollments')
    .upsert(enrollments, { onConflict: 'student_id,academic_year_id' });

  revalidatePath('/school/admissions/enrollments');
  redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}