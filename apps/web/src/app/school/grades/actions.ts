'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireSchoolPermission } from '@/lib/rbac';
import { computeSubjectAverage, computeGeneralAverage, computeClassRankings, roundQuarterPoint, computeCanonicalContentHash } from '@sms-pro/domain';
import type { Evaluation, GradeEntry } from '@sms-pro/types';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const reportCardSchema = z.object({
  student_id: z.string().uuid(),
  class_id: z.string().uuid(),
  term: z.coerce.number().int().min(1).max(3),
  academic_year_id: z.string().uuid(),
});

type ReportCardArgs = {
  school_id: string;
  academic_year_id: string;
  student_id: string;
  class_id: string;
  term: number;
};

type ReportCardResult = { ok: boolean; error?: string };

type DbClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

type AuthUser = { id: string };

/**
 * Core report-card generation, shared by single and bulk flows.
 * Returns a result object instead of redirecting so bulk generation can
 * continue per student and report real success/failure counts.
 */
// PED-R17: SQL rows are snake_case while @sms-pro/domain expects camelCase inputs.
// Without this mapping every average/rank computation silently returns null.
// Mappers produce the real domain types and drop rows that cannot be represented.
function isGradeSpecialStatus(v: string): v is GradeEntry['specialStatus'] {
  return v === 'numeric' || v === 'absent' || v === 'exempt' || v === 'not_entered';
}

function toDomainGradeEntry(row: Record<string, unknown>): GradeEntry | null {
  const specialStatus = String(row.special_status ?? 'not_entered');
  if (!isGradeSpecialStatus(specialStatus)) return null;
  return {
    id: String(row.id),
    evaluationId: String(row.evaluation_id),
    studentId: String(row.student_id),
    score: row.score === null || row.score === undefined ? null : Number(row.score),
    specialStatus,
    comment: row.comment === null || row.comment === undefined ? null : String(row.comment),
  };
}

function toDomainEvaluation(row: Record<string, unknown>): Evaluation | null {
  if (row.subject_id === null || row.subject_id === undefined) return null;
  const parsedTerm = Number(String(row.term ?? '').replace(/[^0-9]/g, ''));
  const status = String(row.status ?? 'locked');
  return {
    id: String(row.id),
    schoolId: String(row.school_id ?? ''),
    academicYearId: String(row.academic_year_id ?? ''),
    classId: String(row.class_id ?? ''),
    subjectId: String(row.subject_id),
    teacherUserId: String(row.teacher_user_id ?? ''),
    term: parsedTerm === 1 || parsedTerm === 2 || parsedTerm === 3 ? parsedTerm : 1,
    title: String(row.title ?? ''),
    maxScore: Number(row.max_score ?? 0),
    weight: Number(row.weight ?? 0),
    isFormative: Boolean(row.is_formative),
    status: status === 'draft' || status === 'ready' || status === 'locked' ? status : 'locked',
  };
}

async function runReportCardGeneration(
  db: DbClient,
  user: AuthUser,
  args: ReportCardArgs
): Promise<ReportCardResult> {
  const { school_id, academic_year_id, student_id, class_id, term } = args;

  // Coherence guard: the student must be actively enrolled in this class,
  // so a bulletin can never be generated for a student of another class.
  // School isolation is enforced by RLS on enrollments + requireSchoolPermission.
  const { data: enrollment, error: enrollmentError } = await db
    .from('enrollments')
    .select('student_id')
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .eq('student_id', student_id)
    .eq('academic_year_id', academic_year_id)
    .eq('status', 'enrolled')
    .maybeSingle();

  if (enrollmentError) {
    return { ok: false, error: 'Failed to verify enrollment' };
  }

  if (!enrollment) {
    return { ok: false, error: 'STUDENT_NOT_ENROLLED_IN_CLASS' };
  }

  // Coherence guard: the academic year must belong to the same school,
  // preventing cross-school year injection via forged form data.
  const { data: academicYear, error: yearError } = await db
    .from('academic_years')
    .select('id')
    .eq('id', academic_year_id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (yearError) {
    return { ok: false, error: 'Failed to verify academic year' };
  }

  if (!academicYear) {
    return { ok: false, error: 'ACADEMIC_YEAR_MISMATCH' };
  }

  // Get all locked summative evaluations for this class/term
  const { data: evaluations, error: evalError } = await db
    .from('evaluations')
    .select('*')
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .eq('class_id', class_id)
    .in('term', ['Trimestre ' + term, String(term)])
    .eq('status', 'locked')
    .eq('is_formative', false);

  if (evalError) {
    return { ok: false, error: 'Failed to fetch evaluations' };
  }

  const evaluationIds = evaluations?.map(e => e.id) || [];

  // Single fetch for all grade entries of these evaluations (avoids N+1 queries)
  const { data: allEntries, error: gradeError } = await db
    .from('grade_entries')
    .select('*')
    .eq('school_id', school_id)
    .in('evaluation_id', evaluationIds);

  if (gradeError) {
    return { ok: false, error: 'Failed to fetch grades' };
  }

  const domainEvaluations = (evaluations ?? []).map(toDomainEvaluation).filter((e): e is Evaluation => e !== null);
  const domainEntries = (allEntries ?? []).map(toDomainGradeEntry).filter((e): e is GradeEntry => e !== null);

  const entriesFor = (sid: string) => domainEntries.filter(ge => ge.studentId === sid);

  // Get subject coefficients
  const { data: coefficients } = await db
    .from('class_subject_coefficients')
    .select('subject_id, coefficient')
    .eq('school_id', school_id)
    .eq('class_id', class_id);

  const coeffMap = new Map(coefficients?.map(c => [c.subject_id, c.coefficient]) || []);

  // Compute subject averages for the target student
  const gradeEntries = entriesFor(student_id);
  const subjectAverages: { subjectId: string; average: number | null; coefficient: number }[] = [];

  for (const evalItem of domainEvaluations) {
    const subjectEntries = gradeEntries.filter(ge => ge.evaluationId === evalItem.id);
    const avg = computeSubjectAverage(subjectEntries, [evalItem], student_id);
    if (avg !== null) {
      subjectAverages.push({
        subjectId: evalItem.subjectId,
        average: avg,
        coefficient: coeffMap.get(evalItem.subjectId) || 1,
      });
    }
  }

  // Compute general average
  const generalAverage = computeGeneralAverage(subjectAverages);

  // Get class students for ranking
  const { data: classStudents } = await db
    .from('enrollments')
    .select('student_id')
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  const studentIds = classStudents?.map(e => e.student_id) || [];

  // Compute all student averages for ranking (reuses the same fetched entries)
  const allAverages: { studentId: string; average: number | null }[] = [];

  for (const sid of studentIds) {
    const entries = entriesFor(sid);
    const subjAvgs: { subjectId: string; average: number | null; coefficient: number }[] = [];

    for (const evalItem of domainEvaluations) {
      const subjectEntries = entries.filter(ge => ge.evaluationId === evalItem.id);
      const avg = computeSubjectAverage(subjectEntries, [evalItem], sid);
      if (avg !== null) {
        subjAvgs.push({
          subjectId: evalItem.subjectId,
          average: avg,
          coefficient: coeffMap.get(evalItem.subjectId) || 1,
        });
      }
    }

    const genAvg = computeGeneralAverage(subjAvgs);
    allAverages.push({ studentId: sid, average: genAvg });
  }

  const rankings = computeClassRankings(allAverages);
  const rank = rankings.get(student_id) ?? null;
  const totalStudents = studentIds.length;

  // Build payload
  const payload = {
    student_id,
    class_id,
    term,
    academic_year_id,
    subjectAverages: subjectAverages.map(sa => ({
      subjectId: sa.subjectId,
      average: sa.average,
      coefficient: sa.coefficient,
    })),
    generalAverage,
    rank,
    totalStudents,
    generatedAt: new Date().toISOString(),
  };

  const contentHash = computeCanonicalContentHash(payload);

  // Persist atomically (EC-016): versioning, visa stamping and uniqueness are
  // handled by a single SQL function guarded by an advisory lock, so a failure
  // can never remove or corrupt the previous valid snapshot, and two concurrent
  // generations cannot produce duplicate versions.
  if (generalAverage === null) {
    return { ok: false, error: 'NO_NUMERIC_GRADES' };
  }

  const { data: nextVersion, error } = await db.rpc('sms_generate_report_card_snapshot', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id,
    p_student_id: student_id,
    p_class_id: class_id,
    p_term: 'Trimestre ' + term,
    p_general_average: generalAverage,
    p_class_rank: rank,
    p_total_students: totalStudents,
    p_payload: payload,
    p_payload_hash: contentHash,
    p_actor: user.id,
  });

  if (error || typeof nextVersion !== 'number') {
    return { ok: false, error: error?.message ?? 'SNAPSHOT_PERSIST_FAILED' };
  }

  return { ok: true };
}

export async function generateReportCard(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  await requireSchoolPermission(school_id, 'grades.write');
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const parsed = reportCardSchema.safeParse({
    student_id: field(formData, 'student_id'),
    class_id: field(formData, 'class_id'),
    term: field(formData, 'term'),
    academic_year_id,
  });

  if (!parsed.success) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const result = await runReportCardGeneration(db, user, {
    school_id,
    academic_year_id,
    student_id: parsed.data.student_id,
    class_id: parsed.data.class_id,
    term: parsed.data.term,
  });

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (result.ok ? '&saved=1' : '&error=' + encodeURIComponent(result.error ?? 'generation_failed')));
}

export async function publishReportCard(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  // The publish form sends snapshot_id; accept both to avoid silent no-op publication (PED-R9)
  const id = field(formData, 'id') || field(formData, 'snapshot_id');

  await requireSchoolPermission(school_id, 'grades.validate');
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  if (!id) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=SNAPSHOT_ID_REQUIRED');
  }

  const { error } = await db
    .from('report_card_snapshots')
    .update({
      visa_signed_by: user.id,
      visa_signed_at: new Date().toISOString(),
      is_published_to_family: true,
    })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkGenerateReportCards(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  // Same permission as single generation: bulk must not be a privilege bypass
  await requireSchoolPermission(school_id, 'grades.write');
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const class_id = field(formData, 'class_id');
  const bulkSchema = z.object({
    class_id: z.string().uuid(),
    term: z.coerce.number().int().min(1).max(3),
  });
  const parsed = bulkSchema.safeParse({ class_id, term: field(formData, 'term') });

  if (!class_id || !parsed.success) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent('Paramètres de génération invalides'));
  }

  const term = parsed.data.term;

  // Get all enrolled students in class
  const { data: enrollments } = await db
    .from('enrollments')
    .select('student_id')
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  if (!enrollments || enrollments.length === 0) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=No+students+enrolled');
  }

  let success = 0;
  let failed = 0;
  const failures: string[] = [];

  for (const enr of enrollments) {
    try {
      const result = await runReportCardGeneration(db, user, {
        school_id,
        academic_year_id,
        student_id: enr.student_id,
        class_id,
        term,
      });
      if (result.ok) {
        success++;
      } else {
        failed++;
        failures.push(result.error ?? 'unknown');
      }
    } catch {
      failed++;
      failures.push('exception');
    }
  }

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&saved=1&success=' + success + '&failed=' + failed);
}
