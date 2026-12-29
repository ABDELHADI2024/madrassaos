/**
 * Dates scolaires saisies par l’écran HTML.
 * Chromium accepte une année à 5 ou 6 chiffres si min/max sont absents.
 * Les nouvelles écritures n’acceptent que AAAA-MM-JJ entre 1990 et 2100.
 * Les lignes déjà en base ne sont pas supprimées.
 */

export const SCHOOL_DATE_MIN = '1990-01-01';
export const SCHOOL_DATE_MAX = '2100-12-31';

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function isSchoolIsoDate(value) {
  const text = String(value || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const year = Number(text.slice(0, 4));
  const month = Number(text.slice(5, 7));
  const day = Number(text.slice(8, 10));
  if (year < 1990 || year > 2100) return false;
  const utc = new Date(Date.UTC(year, month - 1, day));
  return utc.getUTCFullYear() === year && utc.getUTCMonth() === month - 1 && utc.getUTCDate() === day;
}

export function requireSchoolIsoDate(value, label = 'Date') {
  const text = String(value || '').trim();
  if (!isSchoolIsoDate(text)) {
    return {
      ok: false,
      error: `${label} invalide. Une date AAAA-MM-JJ entre ${SCHOOL_DATE_MIN} et ${SCHOOL_DATE_MAX} est requise.`,
    };
  }
  return { ok: true, value: text };
}

export function dateInputAttrs({ id, name, required = true, value } = {}) {
  return {
    ...(id ? { id } : {}),
    ...(name ? { name } : {}),
    type: 'date',
    min: SCHOOL_DATE_MIN,
    max: SCHOOL_DATE_MAX,
    ...(required ? { required: 'required' } : {}),
    ...(value ? { value } : {}),
  };
}
