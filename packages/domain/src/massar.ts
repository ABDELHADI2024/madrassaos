import type { Enrollment, Student } from '@sms-pro/types';

/**
 * C06-2C & Matrix Rule 5: Neutralize spreadsheet formula injection (=, +, -, @, tab, CR).
 */
export function neutralizeSpreadsheetCell(value: string | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.length === 0) return '';
  const first = str[0];
  if (first === '=' || first === '+' || first === '-' || first === '@' || first === '\t' || first === '\r') {
    return `'${str}`;
  }
  return str;
}

export interface MinimizedStudentExportRow {
  studentId: string;
  studentExternalId: string;
  massar: string;
  name: string;
  academicYear: string;
  classId: string;
  enrollmentStatus: string;
}

/**
 * C06-2C V2 Rule: Strict 7-column minimized export for active year.
 * Excludes emails, phones, birthDate, health, finance, and grades.
 */
export function formatMinimizedStudentExport(
  students: readonly Student[],
  enrollments: readonly Enrollment[],
  activeYearId: string,
  activeYearCode: string
): MinimizedStudentExportRow[] {
  const enrollmentByStudent = new Map(
    enrollments.filter((e) => e.academicYearId === activeYearId).map((e) => [e.studentId, e])
  );

  return students.map((s) => {
    const enr = enrollmentByStudent.get(s.id);
    return {
      studentId: neutralizeSpreadsheetCell(s.id),
      studentExternalId: neutralizeSpreadsheetCell(s.externalId),
      massar: neutralizeSpreadsheetCell(s.massarCode),
      name: neutralizeSpreadsheetCell(`${s.lastName} ${s.firstName}`.trim()),
      academicYear: neutralizeSpreadsheetCell(activeYearCode),
      classId: neutralizeSpreadsheetCell(enr?.classId ?? ''),
      enrollmentStatus: neutralizeSpreadsheetCell(enr?.status ?? 'unassigned'),
    };
  });
}

export interface MassarImportRowInput {
  rowNumber: number;
  externalId: string;
  massarCode: string;
  firstName: string;
  lastName: string;
  classCode: string;
  parentRef: string;
}

export interface MassarImportPreviewResult {
  mode: 'strict' | 'partial';
  canCommit: boolean;
  validRows: MassarImportRowInput[];
  errors: { rowNumber: number; code: string; message: string }[];
}

/**
 * C06-2B Rules:
 * - External ID or Massar code mandatory (never match on name alone)
 * - Divergent parent reference blocks the row
 * - Strict mode requires 0 errors; Partial mode requires >= 1 valid row
 */
export function previewMassarImport(
  rows: readonly MassarImportRowInput[],
  existingByExternalId: ReadonlyMap<string, { parentRef: string | null }>,
  mode: 'strict' | 'partial'
): MassarImportPreviewResult {
  const validRows: MassarImportRowInput[] = [];
  const errors: { rowNumber: number; code: string; message: string }[] = [];
  const seenIds = new Set<string>();

  for (const row of rows) {
    const extId = row.externalId.trim() || row.massarCode.trim();
    if (!extId) {
      errors.push({ rowNumber: row.rowNumber, code: 'MISSING_EXTERNAL_ID', message: 'Identifiant externe ou Massar obligatoire' });
      continue;
    }
    if (seenIds.has(extId)) {
      errors.push({ rowNumber: row.rowNumber, code: 'DUPLICATE_IN_FILE', message: `Doublon dans le fichier: ${extId}` });
      continue;
    }
    seenIds.add(extId);

    if (!row.firstName.trim() || !row.lastName.trim() || !row.classCode.trim()) {
      errors.push({ rowNumber: row.rowNumber, code: 'MISSING_REQUIRED_FIELDS', message: 'Nom, prénom et classe requis' });
      continue;
    }

    const existing = existingByExternalId.get(extId);
    if (existing && existing.parentRef && row.parentRef.trim() && existing.parentRef !== row.parentRef.trim()) {
      errors.push({
        rowNumber: row.rowNumber,
        code: 'DIVERGENT_PARENT_REF',
        message: 'Référence parent divergente de la base — ligne bloquée',
      });
      continue;
    }

    validRows.push(row);
  }

  const canCommit = mode === 'strict' ? errors.length === 0 && validRows.length > 0 : validRows.length > 0;
  return { mode, canCommit, validRows, errors };
}
