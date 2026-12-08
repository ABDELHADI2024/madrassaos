'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireSchoolPermission } from '@/lib/rbac';
import { computeSubjectAverage, computeGeneralAverage, computeClassRankings, roundQuarterPoint, computeCanonicalContentHash } from '@sms-pro/domain';
import type { GradeEntry, Evaluation } from '@sms-pro/types';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const reportCardSchema = z.object({
  student_id: z.string().uuid(),
  class_id: z.string().uuid(),
  term: z.coerce.number().int().min(1).max(3),
  academic_year_id: z.string().uuid(),
});

interface GradeEntryRow {
  id: string;
  evaluation_id: string;
  student_id: string;
  score: number | null;
  special_status: string;
  comment: string | null;
}

interface EvaluationRow {
  id: string;
  subject_id: string;
  max_score: number;
  weight: number;
  is_formative: boolean;
}

function mapGradeEntry(ge: GradeEntryRow): GradeEntry {
  return {
    id: ge.id,
    evaluationId: ge.evaluation_id,
    studentId: ge.student_id,
    score: ge.score,
    specialStatus: ge.special_status as 'numeric' | 'absent' | 'exempt' | 'not_entered',
    comment: ge.comment,
  };
}

function mapEvaluation(ev: EvaluationRow): Evaluation {
  return {
    id: ev.id,
    schoolId: '',
    academicYearId: '',
    classId: '',
    subjectId: ev.subject_id,
    teacherUserId: '',
    term: 1,
    title: '',
    maxScore: ev.max_score,
    weight: ev.weight,
    isFormative: ev.is_formative,
    status: 'locked',
  };
}

export async function generateReportCard(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  await requireSchoolPermission(school_id, 'grades.read');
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

  const { student_id, class_id, term } = parsed.data;

  // Get all evaluations for this class/term
  const { data: evaluations, error: evalError } = await db
    .from('evaluations')
    .select('id, subject_id, max_score, weight, is_formative')
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .eq('class_id', class_id)
    .eq('term', term)
    .eq('status', 'locked')
    .eq('is_formative', false);

  if (evalError) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Failed+to+fetch+evaluations');
  }

  // Get grade entries for this student
  const { data: gradeEntries, error: gradeError } = await db
    .from('grade_entries')
    .select('id, evaluation_id, student_id, score, special_status, comment')
    .eq('school_id', school_id)
    .eq('student_id', student_id)
    .in('evaluation_id', evaluations?.map(e => e.id) || []);

  if (gradeError) {
    redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Failed+to+fetch+grades');
  }

  // Get subject coefficients
  const { data: coefficients } = await db
    .from('class_subject_coefficients')
    .select('subject_id, coefficient')
    .eq('class_id', class_id);

  const coeffMap = new Map(coefficients?.map(c => [c.subject_id, c.coefficient]) || []);

  // Compute subject averages - group by subject
  const subjectAverages: { subjectId: string; average: number | null; coefficient: number }[] = [];
  const evalMap = new Map((evaluations || []).map(e => [e.id, mapEvaluation(e)]));
  
  // Group grade entries by subject
  const entriesBySubject = new Map<string, GradeEntryRow[]>();
  for (const ge of (gradeEntries || [])) {
    const evalItem = evalMap.get(ge.evaluation_id);
    if (evalItem) {
      const subjectId = evalItem.subjectId;
      if (!entriesBySubject.has(subjectId)) entriesBySubject.set(subjectId, []);
      entriesBySubject.get(subjectId)!.push(ge);
    }
  }

  for (const [subjectId, subjectEntries] of entriesBySubject) {
    const subjectEvaluations = (evaluations || []).filter(e => e.subject_id === subjectId).map(mapEvaluation);
    const mappedEntries = subjectEntries.map(mapGradeEntry);
    const avg = computeSubjectAverage(mappedEntries, subjectEvaluations, student_id);
    if (avg !== null) {
      subjectAverages.push({
        subjectId,
        average: avg,
        coefficient: coeffMap.get(subjectId) || 1,
      });
    }
  }

  // Compute general average
  const generalAverage = computeGeneralAverage(subjectAverages);

  // Get class students for ranking
  const { data: classStudents } = await db
    .from('enrollments')
    .select('student_id')
    .eq('class_id', class_id)
    .eq('status', 'enrolled');

  const studentIds = classStudents?.map(e => e.student_id) || [];

  // Compute all student averages for ranking
  const allAverages: { studentId: string; average: number | null }[] = [];
  
  for (const sid of studentIds) {
    const { data: entries } = await db
      .from('grade_entries')
      .select('id, evaluation_id, student_id, score, special_status, comment')
      .eq('school_id', school_id)
      .eq('student_id', sid)
      .in('evaluation_id', evaluations?.map(e => e.id) || []);

    const subjAvgs: { subjectId: string; average: number | null; coefficient: number }[] = [];
    
    const studentEntriesBySubject = new Map<string, GradeEntryRow[]>();
    for (const ge of (entries || [])) {
      const evalItem = evalMap.get(ge.evaluation_id);
      if (evalItem) {
        const subjectId = evalItem.subjectId;
        if (!studentEntriesBySubject.has(subjectId)) studentEntriesBySubject.set(subjectId, []);
        studentEntriesBySubject.get(subjectId)!.push(ge);
      }
    }

    for (const [subjectId, subjectEntries] of studentEntriesBySubject) {
      const subjectEvaluations = (evaluations || []).filter(e => e.subject_id === subjectId).map(mapEvaluation);
      const mappedEntries = subjectEntries.map(mapGradeEntry);
      const avg = computeSubjectAverage(mappedEntries, subjectEvaluations, sid);
      if (avg !== null) {
        subjAvgs.push({
          subjectId,
          average: avg,
          coefficient: coeffMap.get(subjectId) || 1,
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

  // Check for existing snapshot
  const { data: existing } = await db
    .from('report_card_snapshots')
    .select('id, version')
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .eq('student_id', student_id)
    .eq('term', term)
    .eq('is_published_to_family', false)
    .order('version', { ascending: false })
    .limit(1)
    .single();

  const nextVersion = (existing?.version || 0) + 1;

  // Create new snapshot (schema uses general_average, class_rank, payload_hash, visa_signed_by, visa_signed_at, is_published_to_family)
  const { error } = await db
    .from('report_card_snapshots')
    .insert({
      school_id,
      academic_year_id,
      student_id,
      class_id,
      term,
      version: nextVersion,
      general_average: generalAverage,
      class_rank: rank,
      total_students: totalStudents,
      payload_hash: contentHash,
      visa_signed_by: user.id,
      visa_signed_at: new Date().toISOString(),
      is_published_to_family: false,
      payload,
    });

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function publishReportCard(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  await requireSchoolPermission(school_id, 'grades.validate');
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { error } = await db
    .from('report_card_snapshots')
    .update({ is_published_to_family: true })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function bulkGenerateReportCards(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const term = Number(field(formData, 'term'));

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

  for (const enr of enrollments) {
    try {
      // Call generateReportCard logic inline for each student
      const { data: evaluations, error: evalError } = await db
        .from('evaluations')
        .select('id, subject_id, max_score, weight, is_formative')
        .eq('school_id', school_id)
        .eq('academic_year_id', academic_year_id)
        .eq('class_id', class_id)
        .eq('term', term)
        .eq('status', 'locked')
        .eq('is_formative', false);

      if (evalError || !evaluations || evaluations.length === 0) {
        failed++;
        continue;
      }

      const { data: gradeEntries, error: gradeError } = await db
        .from('grade_entries')
        .select('id, evaluation_id, student_id, score, special_status, comment')
        .eq('school_id', school_id)
        .eq('student_id', enr.student_id)
        .in('evaluation_id', evaluations.map(e => e.id));

      if (gradeError) {
        failed++;
        continue;
      }

      const { data: coefficients } = await db
        .from('class_subject_coefficients')
        .select('subject_id, coefficient')
        .eq('class_id', class_id);

      const coeffMap = new Map(coefficients?.map(c => [c.subject_id, c.coefficient]) || []);
      const evalMap = new Map(evaluations.map(e => [e.id, mapEvaluation(e)]));
      
      const entriesBySubject = new Map<string, GradeEntryRow[]>();
      for (const ge of (gradeEntries || [])) {
        const evalItem = evalMap.get(ge.evaluation_id);
        if (evalItem) {
          const subjectId = evalItem.subjectId;
          if (!entriesBySubject.has(subjectId)) entriesBySubject.set(subjectId, []);
          entriesBySubject.get(subjectId)!.push(ge);
        }
      }

      const subjectAverages: { subjectId: string; average: number | null; coefficient: number }[] = [];
      for (const [subjectId, subjectEntries] of entriesBySubject) {
        const subjectEvaluations = evaluations.filter(e => e.subject_id === subjectId).map(mapEvaluation);
        const mappedEntries = subjectEntries.map(ge => mapGradeEntry(ge));
        const avg = computeSubjectAverage(mappedEntries, subjectEvaluations, enr.student_id);
        if (avg !== null) {
          subjectAverages.push({
            subjectId,
            average: avg,
            coefficient: coeffMap.get(subjectId) || 1,
          });
        }
      }

      const generalAverage = computeGeneralAverage(subjectAverages);

      // Get class students for ranking
      const { data: classStudents } = await db
        .from('enrollments')
        .select('student_id')
        .eq('class_id', class_id)
        .eq('status', 'enrolled');

      const studentIds = classStudents?.map(e => e.student_id) || [];
      const allAverages: { studentId: string; average: number | null }[] = [];

      for (const sid of studentIds) {
        const { data: entries } = await db
          .from('grade_entries')
          .select('id, evaluation_id, student_id, score, special_status, comment')
          .eq('school_id', school_id)
          .eq('student_id', sid)
          .in('evaluation_id', evaluations.map(e => e.id));

        const studentEntriesBySubject = new Map<string, GradeEntryRow[]>();
        for (const ge of (entries || [])) {
          const evalItem = evalMap.get(ge.evaluation_id);
          if (evalItem) {
            const subjectId = evalItem.subjectId;
            if (!studentEntriesBySubject.has(subjectId)) studentEntriesBySubject.set(subjectId, []);
            studentEntriesBySubject.get(subjectId)!.push(ge);
          }
        }

        const subjAvgs: { subjectId: string; average: number | null; coefficient: number }[] = [];
        for (const [subjectId, subjectEntries] of studentEntriesBySubject) {
          const subjectEvaluations = evaluations.filter(e => e.subject_id === subjectId).map(mapEvaluation);
          const mappedEntries = subjectEntries.map(ge => mapGradeEntry(ge));
          const avg = computeSubjectAverage(mappedEntries, subjectEvaluations, sid);
          if (avg !== null) {
            subjAvgs.push({
              subjectId,
              average: avg,
              coefficient: coeffMap.get(subjectId) || 1,
            });
          }
        }
        const genAvg = computeGeneralAverage(subjAvgs);
        allAverages.push({ studentId: sid, average: genAvg });
      }

      const rankings = computeClassRankings(allAverages);
      const rank = rankings.get(enr.student_id) ?? null;
      const totalStudents = studentIds.length;

      const payload = {
        student_id: enr.student_id,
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

      const { data: existing } = await db
        .from('report_card_snapshots')
        .select('id, version')
        .eq('school_id', school_id)
        .eq('academic_year_id', academic_year_id)
        .eq('student_id', enr.student_id)
        .eq('term', term)
        .eq('is_published_to_family', false)
        .order('version', { ascending: false })
        .limit(1)
        .single();

      const nextVersion = (existing?.version || 0) + 1;

      if (existing) {
        await db
          .from('report_card_snapshots')
          .update({ is_published_to_family: false })
          .eq('id', existing.id);
      }

      const { error } = await db
        .from('report_card_snapshots')
        .insert({
          school_id,
          academic_year_id,
          student_id: enr.student_id,
          class_id,
          term,
          version: nextVersion,
          general_average: generalAverage,
          class_rank: rank,
          total_students: totalStudents,
          payload_hash: contentHash,
          visa_signed_by: user.id,
          visa_signed_at: new Date().toISOString(),
          is_published_to_family: false,
          payload,
        });

      if (error) {
        failed++;
      } else {
        success++;
      }
    } catch {
      failed++;
    }
  }

  revalidatePath('/school/grades/bulletins');
  redirect('/school/grades/bulletins?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&saved=1&success=' + success + '&failed=' + failed);
}