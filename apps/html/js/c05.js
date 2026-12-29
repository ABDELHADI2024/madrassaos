/**
 * C05 côté HTML : 0 est une note numérique, distincte d'absent / dispensé.
 * Reprend les règles déjà présentes dans packages/domain/src/academics.ts.
 * Aucun bulletin certifié n'est produit ici.
 */

export function roundQuarterPoint(value) {
  return Math.round(value * 4) / 4;
}

export function isNumericGrade(entry) {
  return entry?.special_status === 'numeric' && entry?.score !== null && entry?.score !== undefined && entry?.score !== '';
}

export function formatGradeDisplay(entry) {
  if (!entry) return '';
  if (entry.special_status === 'absent') return 'absent';
  if (entry.special_status === 'exempt') return 'dispensé';
  if (entry.special_status === 'not_entered') return 'non saisi';
  if (isNumericGrade(entry)) return String(entry.score);
  return entry.special_status || '';
}

export function computeSubjectAverage(entries, evaluations, studentId) {
  const evalMap = new Map((evaluations ?? []).map((row) => [row.id, row]));
  let weightedSum = 0;
  let totalWeight = 0;

  for (const entry of entries ?? []) {
    if (entry.student_id !== studentId && entry.studentId !== studentId) continue;
    const evaluationId = entry.evaluation_id || entry.evaluationId;
    const ev = evalMap.get(evaluationId);
    if (!ev) continue;
    const isFormative = ev.is_formative ?? ev.isFormative;
    const weight = Number(ev.weight ?? 1);
    const maxScore = Number(ev.max_score ?? ev.maxScore ?? 20);
    if (isFormative || weight <= 0 || maxScore <= 0) continue;
    const status = entry.special_status || entry.specialStatus;
    if (status !== 'numeric' || entry.score === null || entry.score === undefined || entry.score === '') continue;
    const score = Number(entry.score);
    if (!Number.isFinite(score)) continue;
    weightedSum += (score / maxScore) * 20 * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return null;
  return roundQuarterPoint(weightedSum / totalWeight);
}
