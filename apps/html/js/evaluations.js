/**
 * Écriture et relecture evaluations sous RLS.
 * Aucune évaluation n'est inventée.
 */

export async function loadEvaluations(client, schoolId, classIds = null) {
  let query = client
    .from('evaluations')
    .select('id, school_id, class_id, title, type, evaluation_date, academic_year_id, teacher_user_id, status, max_score')
    .eq('school_id', schoolId)
    .order('evaluation_date', { ascending: false });
  if (Array.isArray(classIds)) {
    if (!classIds.length) return { error: null, data: [] };
    query = query.in('class_id', classIds);
  }
  return query;
}

export async function insertEvaluation(client, payload) {
  return client
    .from('evaluations')
    .insert(payload)
    .select('id, school_id, class_id, title, evaluation_date, status')
    .maybeSingle();
}

export async function rereadEvaluation(client, evaluationId) {
  return client
    .from('evaluations')
    .select('id, school_id, class_id, title, type, evaluation_date, status')
    .eq('id', evaluationId)
    .maybeSingle();
}

export function evaluationPayload({ schoolId, classId, academicYearId, title, teacherUserId }) {
  return {
    school_id: schoolId,
    class_id: classId,
    academic_year_id: academicYearId || null,
    title: String(title || '').trim(),
    type: 'devoir',
    evaluation_date: new Date().toISOString().slice(0, 10),
    teacher_user_id: teacherUserId || null,
    max_score: 20,
    coefficient: 1,
    is_formative: false,
    status: 'draft',
  };
}
