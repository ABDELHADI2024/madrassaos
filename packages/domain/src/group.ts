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

/** Canonical French labels for the seven group roles. */
export const GROUP_ROLE_LABELS: Record<GroupRoleCode, string> = {
  group_owner: 'Propriétaire du Groupe',
  group_director: 'Directeur Groupe',
  group_administration: 'Responsable Administratif Groupe',
  group_secretary: 'Secrétaire Groupe',
  group_finance: 'Responsable Financier Groupe',
  group_pedagogy: 'Responsable Pédagogique Groupe',
  group_auditor: 'Auditeur Groupe',
};

/** Fine-grained canonical permissions for the Group space (M02-F008). */
export type GroupPermission =
  | 'group.dashboard.read'
  | 'group.admissions.read'
  | 'group.admissions.export'
  | 'group.communication.read'
  | 'group.communication.create'
  | 'group.communication.publish'
  | 'group.finance.read'
  | 'group.finance.export'
  | 'group.finance.validate'
  | 'group.hr.read'
  | 'group.hr.export'
  | 'group.pedagogy.read'
  | 'group.pedagogy.export'
  | 'group.pedagogy.policies'
  | 'group.policies.read'
  | 'group.policies.manage'
  | 'group.policies.override'
  | 'group.members.read'
  | 'group.members.manage'
  | 'group.links.read'
  | 'group.links.request'
  | 'group.links.decide'
  | 'group.audit.read'
  | 'group.audit.export'
  | 'group.delegations.read'
  | 'group.delegations.manage';

export const ALL_GROUP_PERMISSIONS: readonly GroupPermission[] = [
  'group.dashboard.read',
  'group.admissions.read',
  'group.admissions.export',
  'group.communication.read',
  'group.communication.create',
  'group.communication.publish',
  'group.finance.read',
  'group.finance.export',
  'group.finance.validate',
  'group.hr.read',
  'group.hr.export',
  'group.pedagogy.read',
  'group.pedagogy.export',
  'group.pedagogy.policies',
  'group.policies.read',
  'group.policies.manage',
  'group.policies.override',
  'group.members.read',
  'group.members.manage',
  'group.links.read',
  'group.links.request',
  'group.links.decide',
  'group.audit.read',
  'group.audit.export',
  'group.delegations.read',
  'group.delegations.manage',
];

/**
 * Differentiated permission matrix for the seven canonical group roles.
 * Membership in a group never grants blanket access across all domains.
 */
export const GROUP_ROLE_PERMISSIONS: Record<GroupRoleCode, readonly GroupPermission[]> = {
  group_owner: ALL_GROUP_PERMISSIONS,
  group_director: [
    'group.dashboard.read',
    'group.admissions.read',
    'group.admissions.export',
    'group.communication.read',
    'group.communication.create',
    'group.communication.publish',
    'group.finance.read',
    'group.finance.export',
    'group.hr.read',
    'group.hr.export',
    'group.pedagogy.read',
    'group.pedagogy.export',
    'group.pedagogy.policies',
    'group.policies.read',
    'group.policies.override',
    'group.members.read',
    'group.links.read',
    'group.audit.read',
    'group.delegations.read',
  ],
  group_pedagogy: [
    'group.dashboard.read',
    'group.pedagogy.read',
    'group.pedagogy.export',
    'group.pedagogy.policies',
    'group.communication.read',
    'group.communication.create',
    'group.policies.read',
  ],
  group_finance: [
    'group.dashboard.read',
    'group.finance.read',
    'group.finance.export',
    'group.finance.validate',
    'group.policies.read',
  ],
  group_administration: [
    'group.dashboard.read',
    'group.admissions.read',
    'group.admissions.export',
    'group.hr.read',
    'group.hr.export',
    'group.communication.read',
    'group.communication.create',
    'group.members.read',
    'group.policies.read',
  ],
  group_auditor: [
    'group.dashboard.read',
    'group.admissions.read',
    'group.communication.read',
    'group.finance.read',
    'group.hr.read',
    'group.pedagogy.read',
    'group.policies.read',
    'group.members.read',
    'group.links.read',
    'group.audit.read',
    'group.audit.export',
    'group.delegations.read',
  ],
  group_secretary: [
    'group.dashboard.read',
    'group.admissions.read',
    'group.communication.read',
    'group.communication.create',
    'group.policies.read',
  ],
};

export type GroupRoutePath =
  | '/group'
  | '/group/admissions'
  | '/group/communication'
  | '/group/finance'
  | '/group/hr'
  | '/group/pedagogy'
  | '/group/policies';

export const GROUP_ROUTE_PERMISSIONS: Record<GroupRoutePath, GroupPermission> = {
  '/group': 'group.dashboard.read',
  '/group/admissions': 'group.admissions.read',
  '/group/communication': 'group.communication.read',
  '/group/finance': 'group.finance.read',
  '/group/hr': 'group.hr.read',
  '/group/pedagogy': 'group.pedagogy.read',
  '/group/policies': 'group.policies.read',
};

export interface GroupDomainLinkItem {
  href: Exclude<GroupRoutePath, '/group'>;
  label: string;
  requiredPermission: GroupPermission;
}

export const CANONICAL_GROUP_DOMAIN_LINKS: readonly GroupDomainLinkItem[] = [
  { href: '/group/admissions', label: 'Admissions', requiredPermission: 'group.admissions.read' },
  { href: '/group/finance', label: 'Finance', requiredPermission: 'group.finance.read' },
  { href: '/group/pedagogy', label: 'Pédagogie', requiredPermission: 'group.pedagogy.read' },
  { href: '/group/hr', label: 'Ressources humaines', requiredPermission: 'group.hr.read' },
  { href: '/group/communication', label: 'Communication', requiredPermission: 'group.communication.read' },
  { href: '/group/policies', label: 'Politiques communes', requiredPermission: 'group.policies.read' },
];

export function isGroupRoleCode(value: string | null | undefined): value is GroupRoleCode {
  return Boolean(value && (GROUP_ROLE_CODES as readonly string[]).includes(value));
}

/**
 * Resolves effective group permissions combining base role, ownership/platform admin,
 * supplementary delegated permissions, and explicit denials.
 */
export function resolveGroupPermissions(params: {
  roleCode: GroupRoleCode | null;
  isGroupOwner?: boolean;
  isPlatformAdmin?: boolean;
  membershipStatus?: string | null;
  extraPermissions?: readonly GroupPermission[];
  deniedPermissions?: readonly GroupPermission[];
}): Set<GroupPermission> {
  if (params.isPlatformAdmin || params.isGroupOwner) {
    return new Set(ALL_GROUP_PERMISSIONS);
  }
  if (params.membershipStatus && params.membershipStatus !== 'active') {
    return new Set();
  }
  const perms = new Set<GroupPermission>();
  if (params.roleCode && GROUP_ROLE_PERMISSIONS[params.roleCode]) {
    for (const p of GROUP_ROLE_PERMISSIONS[params.roleCode]) perms.add(p);
  }
  for (const p of params.extraPermissions ?? []) perms.add(p);
  for (const p of params.deniedPermissions ?? []) perms.delete(p);
  return perms;
}

export function hasGroupPermission(
  permissions: ReadonlySet<GroupPermission>,
  required: GroupPermission
): boolean {
  return permissions.has(required);
}

export function canAccessGroupRoute(
  permissions: ReadonlySet<GroupPermission>,
  route: GroupRoutePath
): boolean {
  return permissions.has(GROUP_ROUTE_PERMISSIONS[route]);
}

export function getVisibleGroupDomainLinks(
  permissions: ReadonlySet<GroupPermission>
): GroupDomainLinkItem[] {
  return CANONICAL_GROUP_DOMAIN_LINKS.filter((item) => permissions.has(item.requiredPermission));
}

/**
 * Guards mandate assignment against self-escalation and unauthorized role grants (M02-F011).
 */
export function canAssignGroupMandate(params: {
  actorIsGroupOwner: boolean;
  actorIsPlatformAdmin: boolean;
  actorUserId: string;
  targetUserId: string;
  targetRoleCode: GroupRoleCode;
}): { allowed: boolean; reason?: string } {
  if (!params.actorIsPlatformAdmin && !params.actorIsGroupOwner) {
    return { allowed: false, reason: 'FORBIDDEN_GROUP_MANAGER' };
  }
  if (params.targetRoleCode === 'group_owner' && !params.actorIsPlatformAdmin) {
    return { allowed: false, reason: 'FORBIDDEN_OWNER_ESCALATION' };
  }
  if (params.actorUserId === params.targetUserId && !params.actorIsPlatformAdmin) {
    return { allowed: false, reason: 'FORBIDDEN_SELF_MANDATE_CHANGE' };
  }
  return { allowed: true };
}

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
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

/**
 * Generic safe CSV builder with formula-injection neutralization (M02-F035).
 */
export function buildSafeDomainCsv(
  headers: readonly string[],
  rows: ReadonlyArray<readonly (string | number | null | undefined)[]>
): string {
  const headerLine = headers.map((h) => neutralizeCsvCell(String(h))).join(',');
  const dataLines = rows.map((row) =>
    row.map((cell) => neutralizeCsvCell(cell === null || cell === undefined ? '' : String(cell))).join(',')
  );
  return [headerLine, ...dataLines].join('\n');
}

export interface GroupFinanceSchoolRow {
  schoolId: string;
  invoicedCents: number;
  paidCents: number;
  expensesCents: number;
}

export interface GroupFinanceConsolidatedTotals {
  schoolCount: number;
  totalInvoicedCents: number;
  totalPaidCents: number;
  totalUnpaidCents: number;
  totalExpensesCents: number;
  netBalanceCents: number;
  collectionRatePercent: number | null;
}

/**
 * Computes consolidated school finance totals (strictly school finance, never SaaS)
 * without double counting and with zero-denominator guard (M02-F016/F023/F032).
 */
export function computeGroupFinanceTotals(
  rows: readonly GroupFinanceSchoolRow[]
): GroupFinanceConsolidatedTotals {
  let totalInvoicedCents = 0;
  let totalPaidCents = 0;
  let totalExpensesCents = 0;
  const seen = new Set<string>();

  for (const row of rows) {
    if (seen.has(row.schoolId)) continue;
    seen.add(row.schoolId);
    totalInvoicedCents += Math.max(0, row.invoicedCents);
    totalPaidCents += Math.max(0, row.paidCents);
    totalExpensesCents += Math.max(0, row.expensesCents);
  }

  const totalUnpaidCents = Math.max(0, totalInvoicedCents - totalPaidCents);
  const netBalanceCents = totalPaidCents - totalExpensesCents;
  const collectionRatePercent =
    totalInvoicedCents > 0 ? Math.round((totalPaidCents / totalInvoicedCents) * 1000) / 10 : null;

  return {
    schoolCount: seen.size,
    totalInvoicedCents,
    totalPaidCents,
    totalUnpaidCents,
    totalExpensesCents,
    netBalanceCents,
    collectionRatePercent,
  };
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
