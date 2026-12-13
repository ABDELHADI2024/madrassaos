'use server';
import { startCircuitInstance } from '@/lib/workflows';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireSchoolPermission } from '@/lib/rbac';
import { computeSubjectAverage, computeGeneralAverage, computeClassRankings, computeCanonicalContentHash } from '@sms-pro/domain';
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

  const evaluationIds = evaluations?.map((e) => e.id) || [];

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

  const entriesFor = (sid: string) => domainEntries.filter((ge) => ge.studentId === sid);

  const { data: coefficients } = await db
    .from('class_subject_coefficients')
    .select('subject_id, coefficient')
    .eq('school_id', school_id)
    .eq('class_id', class_id);

  const coeffMap = new Map(coefficients?.map((c) => [c.subject_id, c.coefficient]) || []);

  const gradeEntries = entriesFor(student_id);
  const subjectAverages: { subjectId: string; average: number | null; coefficient: number }[] = [];

  for (const evalItem of domainEvaluations) {
    const subjectEntries = gradeEntries.filter((ge) => ge.evaluationId === evalItem.id);
    const avg = computeSubjectAverage(subjectEntries, [evalItem], student_id);
    if (avg !== null) {
      subjectAverages.push({
        subjectId: evalItem.subjectId,
        average: avg,
        coefficient: coeffMap.get(evalItem.subjectId) || 1,
      });
    }
  }

  const generalAverage = computeGeneralAverage(subjectAverages);

  const { data: classStudents } = await db
    .from('enrollments')
    .select('student_id')
    .eq('school_id', school_id)
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  const studentIds = classStudents?.map((e) => e.student_id) || [];

  const allAverages: { studentId: string; average: number | null }[] = [];

  for (const sid of studentIds) {
    const entries = entriesFor(sid);
    const subjAvgs: { subjectId: string; average: number | null; coefficient: number }[] = [];

    for (const evalItem of domainEvaluations) {
      const subjectEntries = entries.filter((ge) => ge.evaluationId === evalItem.id);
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

  const payload = {
    student_id,
    class_id,
    term,
    academic_year_id,
    subjectAverages: subjectAverages.map((sa) => ({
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
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const parsed = reportCardSchema.safeParse({
    student_id: field(formData, 'student_id'),
    class_id: field(formData, 'class_id'),
    term: field(formData, 'term'),
    academic_year_id,
  });

  if (!parsed.success) {
    redirect(
      '/school/grades/bulletins?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const result = await runReportCardGeneration(db, user, {
    school_id,
    academic_year_id,
    student_id: parsed.data.student_id,
    class_id: parsed.data.class_id,
    term: parsed.data.term,
  });

  if (result.ok) {
    await startCircuitInstance(db, school_id, 'bulletins', `Bulletin ${parsed.data.term} — élève ${parsed.data.student_id.slice(0, 8)}`, user.id, { student_id: parsed.data.student_id, term: parsed.data.term });
  }

  revalidatePath('/school/grades/bulletins');
  redirect(
    '/school/grades/bulletins?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (result.ok ? '&saved=1' : '&error=' + encodeURIComponent(result.error ?? 'generation_failed'))
  );
}

export async function publishReportCard(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id') || field(formData, 'snapshot_id');

  await requireSchoolPermission(school_id, 'grades.validate');
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  if (!id) {
    redirect(
      '/school/grades/bulletins?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=SNAPSHOT_ID_REQUIRED'
    );
  }

  const { error } = await db.rpc('sms_publish_report_card_snapshot', {
    p_school_id: school_id,
    p_snapshot_id: id,
    p_actor: user.id,
  });

  revalidatePath('/school/grades/bulletins');
  redirect(
    '/school/grades/bulletins?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}

export async function bulkGenerateReportCards(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  await requireSchoolPermission(school_id, 'grades.write');
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const class_id = field(formData, 'class_id');
  const bulkSchema = z.object({
    class_id: z.string().uuid(),
    term: z.coerce.number().int().min(1).max(3),
  });
  const parsed = bulkSchema.safeParse({ class_id, term: field(formData, 'term') });

  if (!class_id || !parsed.success) {
    redirect(
      '/school/grades/bulletins?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=' +
        encodeURIComponent('Paramètres de génération invalides')
    );
  }

  const term = parsed.data.term;

  const { data: enrollments } = await db
    .from('enrollments')
    .select('student_id')
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  if (!enrollments || enrollments.length === 0) {
    redirect(
      '/school/grades/bulletins?school=' +
        encodeURIComponent(school_id) +
        '&year=' +
        encodeURIComponent(academic_year_id) +
        '&error=No+students+enrolled'
    );
  }

  let success = 0;
  let failed = 0;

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
      }
    } catch {
      failed++;
    }
  }

  revalidatePath('/school/grades/bulletins');
  redirect(
    '/school/grades/bulletins?school=' +
      encodeURIComponent(school_id) +
      '&year=' +
      encodeURIComponent(academic_year_id) +
      '&saved=1&success=' +
      success +
      '&failed=' +
      failed
  );
}
