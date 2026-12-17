export type GroupRoleCode =
  | 'group_owner'
  | 'group_director'
  | 'group_administration'
  | 'group_secretary'
  | 'group_finance'
  | 'group_pedagogy'
  | 'group_auditor';

/** Canonical MACV seven group roles (mirrors group_memberships CHECK constraint). */
export const GROUP_ROLE_CODES: readonly GroupRoleCode[] = [
  'group_owner',
  'group_director',
  'group_administration',
  'group_secretary',
  'group_finance',
  'group_pedagogy',
  'group_auditor',
];

export interface GroupSchoolAggregate {
  schoolId: string;
  schoolCode: string | null;
  schoolName: string;
  schoolStatus: string;
  studentCount: number;
  activeEnrollmentCount: number;
  attendancePresentCount: number;
  attendanceTotalCount: number;
  schoolInvoicedCents: number;
  schoolPaidCents: number;
}

export interface GroupConsolidatedTotals {
  schoolCount: number;
  totalStudents: number;
  totalActiveEnrollments: number;
  attendancePresentCount: number;
  attendanceTotalCount: number;
  attendanceRatePercent: number | null;
  totalInvoicedCents: number;
  totalPaidCents: number;
  collectionRatePercent: number | null;
}

/**
 * Computes consolidated group totals without double counting and with zero-denominator guards.
 */
export function computeGroupConsolidatedTotals(
  rows: readonly GroupSchoolAggregate[]
): GroupConsolidatedTotals {
  let totalStudents = 0;
  let totalActiveEnrollments = 0;
  let attendancePresentCount = 0;
  let attendanceTotalCount = 0;
  let totalInvoicedCents = 0;
  let totalPaidCents = 0;

  const seenSchoolIds = new Set<string>();
  for (const row of rows) {
    if (seenSchoolIds.has(row.schoolId)) continue;
    seenSchoolIds.add(row.schoolId);

    totalStudents += Math.max(0, row.studentCount);
    totalActiveEnrollments += Math.max(0, row.activeEnrollmentCount);
    attendancePresentCount += Math.max(0, row.attendancePresentCount);
    attendanceTotalCount += Math.max(0, row.attendanceTotalCount);
    totalInvoicedCents += Math.max(0, row.schoolInvoicedCents);
    totalPaidCents += Math.max(0, row.schoolPaidCents);
  }

  const attendanceRatePercent =
    attendanceTotalCount > 0 ? Math.round((attendancePresentCount / attendanceTotalCount) * 1000) / 10 : null;
  const collectionRatePercent =
    totalInvoicedCents > 0 ? Math.round((totalPaidCents / totalInvoicedCents) * 1000) / 10 : null;

  return {
    schoolCount: seenSchoolIds.size,
    totalStudents,
    totalActiveEnrollments,
    attendancePresentCount,
    attendanceTotalCount,
    attendanceRatePercent,
    totalInvoicedCents,
    totalPaidCents,
    collectionRatePercent,
  };
}

export function canAccessGroup(params: {
  userId: string;
  isPlatformAdmin: boolean;
  groupOwnerUserId: string;
  memberships: ReadonlyArray<{ userId: string; status: string }>;
}): boolean {
  if (params.isPlatformAdmin) return true;
  if (params.groupOwnerUserId === params.userId) return true;
  return params.memberships.some((m) => m.userId === params.userId && m.status === 'active');
}

function neutralizeCsvCell(raw: string): string {
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Exports strictly aggregated school-level indicators (no personal PII).
 */
export function buildSafeGroupExportCsv(rows: readonly GroupSchoolAggregate[]): string {
  const header = [
    'school_code',
    'school_name',
    'status',
    'student_count',
    'active_enrollments',
    'attendance_rate_percent',
    'invoiced_cents',
    'paid_cents',
  ].join(',');

  const lines = rows.map((r) => {
    const rate =
      r.attendanceTotalCount > 0
        ? (Math.round((r.attendancePresentCount / r.attendanceTotalCount) * 1000) / 10).toFixed(1)
        : '';
    return [
      neutralizeCsvCell(r.schoolCode ?? ''),
      neutralizeCsvCell(r.schoolName),
      neutralizeCsvCell(r.schoolStatus),
      String(r.studentCount),
      String(r.activeEnrollmentCount),
      rate,
      String(r.schoolInvoicedCents),
      String(r.schoolPaidCents),
    ].join(',');
  });

  return [header, ...lines].join('\n');
}
