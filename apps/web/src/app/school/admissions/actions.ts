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
  class_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  status: z.enum(['enrolled', 'promoted', 'retained', 'transferred', 'withdrawn']).default('enrolled'),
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
    .insert({ school_id, target_academic_year_id: academic_year_id, desired_level: parsed.data.target_level, candidate_first_name: parsed.data.candidate_first_name, candidate_last_name: parsed.data.candidate_last_name, guardian_name: parsed.data.guardian_name, guardian_phone: parsed.data.guardian_phone, documents_checklist: parsed.data.documents_checklist ?? [], stage: 'submitted' });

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
    .update({ stage: status === 'declared' ? 'submitted' : status === 'admitted' ? 'accepted' : status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('target_academic_year_id', academic_year_id)
    .neq('stage', 'converted')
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

  const class_id = field(formData, 'class_id');
  if (![school_id, academic_year_id, admission_id, class_id].every(v => z.string().uuid().safeParse(v).success) || (student_id && !z.string().uuid().safeParse(student_id).success)) redirect('/school/admissions?error=invalid_identifiers');
  const { error } = await db.rpc('sms_convert_admission', {
    p_school: school_id, p_year: academic_year_id, p_admission: admission_id,
    p_class: class_id, p_student: student_id || null,
  });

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
  });

  if (!parsed.success) {
    redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('enrollments')
    .insert({ school_id, ...parsed.data });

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

  const parsed = z.object({class_id:z.string().uuid(),status:z.enum(['enrolled','promoted','retained','transferred','withdrawn'])}).safeParse({class_id:field(formData,'class_id'),status:field(formData,'status')});
  if (!parsed.success || ![id,school_id,academic_year_id].every(v=>z.string().uuid().safeParse(v).success)) redirect('/school/admissions/enrollments?error=invalid_identifiers');
  const {data:updated,error}=await db.from('enrollments').update(parsed.data).eq('id',id).eq('school_id',school_id).eq('academic_year_id',academic_year_id).select('id').maybeSingle();

  revalidatePath('/school/admissions/enrollments');
  redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error || !updated ? '&error=1' : '&saved=1'));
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

  const ids = z.array(z.string().uuid()).min(1).max(500).safeParse(studentIds);
  if (!ids.success || ![school_id, academic_year_id, class_id].every(v => z.string().uuid().safeParse(v).success)) redirect('/school/admissions/enrollments?error=invalid_identifiers');
  const enrollments = [...new Set(ids.data)].map(student_id => ({
    school_id,
    student_id,
    academic_year_id,
    class_id,
    status: 'enrolled' as const,
  }));

  const { error } = await db
    .from('enrollments')
    .insert(enrollments);

  revalidatePath('/school/admissions/enrollments');
  redirect('/school/admissions/enrollments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}