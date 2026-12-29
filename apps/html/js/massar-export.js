/**
 * Export Massar minimisé. Aucune API Massar.
 * 7 colonnes. Neutralisation =+-@ (et tab / CR) par préfixe apostrophe.
 */

export const MASSAR_EXPORT_COLUMNS = Object.freeze([
  'studentId',
  'studentExternalId',
  'massar',
  'name',
  'academicYear',
  'classId',
  'enrollmentStatus',
]);

export function neutralizeSpreadsheetCell(value) {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.length === 0) return '';
  const first = str[0];
  if (first === '=' || first === '+' || first === '-' || first === '@' || first === '\t' || first === '\r') {
    return `'${str}`;
  }
  return str;
}

export function formatMinimizedStudentExport(students, enrollments, activeYearId, activeYearCode) {
  const enrollmentByStudent = new Map(
    (enrollments || [])
      .filter((row) => row.academic_year_id === activeYearId)
      .map((row) => [row.student_id, row]),
  );
  return (students || []).map((student) => {
    const enrollment = enrollmentByStudent.get(student.id);
    return {
      studentId: neutralizeSpreadsheetCell(student.id),
      studentExternalId: neutralizeSpreadsheetCell(student.external_id),
      massar: neutralizeSpreadsheetCell(student.massar_code),
      name: neutralizeSpreadsheetCell(`${student.last_name || ''} ${student.first_name || ''}`.trim()),
      academicYear: neutralizeSpreadsheetCell(activeYearCode),
      classId: neutralizeSpreadsheetCell(enrollment?.class_id ?? student.class_id ?? ''),
      enrollmentStatus: neutralizeSpreadsheetCell(enrollment?.status ?? 'unassigned'),
    };
  });
}

export function minimizedExportCsv(rows) {
  const header = MASSAR_EXPORT_COLUMNS.join(',');
  const lines = (rows || []).map((row) =>
    MASSAR_EXPORT_COLUMNS.map((column) => {
      const cell = neutralizeSpreadsheetCell(row[column]);
      return `"${String(cell).replaceAll('"', '""')}"`;
    }).join(','),
  );
  return [header, ...lines].join('\n');
}
