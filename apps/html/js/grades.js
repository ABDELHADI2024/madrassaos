/**
 * Notes : table réelle grade_entries (équivalent C05 de grades).
 * grades reste une table historique sans special_status ni GRANT INSERT authentifié.
 * Aucune note n'est inventée. 0 reste distinct d'absent / dispensé.
 */

import { formatGradeDisplay } from './c05.js';

export const GRADE_TABLE = 'grade_entries';

export async function loadGradeEntries(client, schoolId, evaluationIds = null) {
  let query = client
    .from(GRADE_TABLE)
    .select('id, school_id, evaluation_id, student_id, special_status, score, comment, entered_by, updated_at')
    .eq('school_id', schoolId)
    .order('updated_at', { ascending: false });
  if (Array.isArray(evaluationIds)) {
    if (!evaluationIds.length) return { error: null, data: [] };
    query = query.in('evaluation_id', evaluationIds);
  }
  return query;
}

export async function insertGradeEntry(client, payload) {
  return client
    .from(GRADE_TABLE)
    .insert(payload)
    .select('id, school_id, evaluation_id, student_id, special_status, score, entered_by')
    .maybeSingle();
}

export async function rereadGradeEntry(client, gradeId) {
  return client
    .from(GRADE_TABLE)
    .select('id, school_id, evaluation_id, student_id, special_status, score, comment, entered_by')
    .eq('id', gradeId)
    .maybeSingle();
}

export function gradePayload({ schoolId, evaluationId, studentId, specialStatus, score, enteredBy, comment }) {
  const status = String(specialStatus || 'numeric');
  const numeric = status === 'numeric';
  const parsed = score === '' || score === null || score === undefined ? null : Number(score);
  return {
    school_id: schoolId,
    evaluation_id: evaluationId,
    student_id: studentId,
    special_status: status,
    score: numeric ? parsed : null,
    comment: comment ? String(comment).trim() : null,
    entered_by: enteredBy || null,
  };
}

export function describeGradeRow(row) {
  return `${formatGradeDisplay(row)} · statut ${row.special_status} · élève ${row.student_id} · évaluation ${row.evaluation_id} · id ${row.id}`;
}
