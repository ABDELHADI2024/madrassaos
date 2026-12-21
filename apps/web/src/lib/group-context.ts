import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import {
  getVisibleGroupDomainLinks,
  GROUP_ROLE_LABELS,
  hasGroupPermission,
  isGroupRoleCode,
  resolveGroupPermissions,
  type GroupDomainLinkItem,
  type GroupPermission,
  type GroupRoleCode,
  type GroupSchoolAggregate,
} from '@sms-pro/domain';

export interface GroupSummary {
  id: string;
  code: string;
  name: string;
  owner_user_id: string | null;
  shared_policies?: Record<string, unknown> | null;
  created_at?: string;
}

export interface GroupSchoolScope {
  id: string;
  code: string | null;
  name: string;
  commercial_name: string | null;
  status: string;
  enabled_modules: string[] | null;
}

export interface GroupContextResult {
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>;
  user: { id: string; email?: string | null };
  isPlatformAdmin: boolean;
  isGroupOwner: boolean;
  groups: GroupSummary[];
  activeGroup: GroupSummary | null;
  roleCode: GroupRoleCode | null;
  roleLabel: string;
  permissions: Set<GroupPermission>;
  visibleLinks: GroupDomainLinkItem[];
  groupSchools: GroupSchoolScope[];
  selectedSchoolId: string | null;
  invalidGroupRequested: boolean;
  invalidSchoolRequested: boolean;
  accessDenied: boolean;
  aggregates: GroupSchoolAggregate[];
  aggregateError: boolean;
}

/**
 * Resolves the active group context, differentiated role permissions, and
 * validated school scope for any /group/** page or server handler (M02-F005/F008/F009/F012).
 */
export async function requireGroupContext(options?: {
  requestedGroupId?: string;
  requestedSchoolId?: string;
  requiredPermission?: GroupPermission;
}): Promise<GroupContextResult> {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const [{ data: isAdminData }, { data: groupRows }, { data: membershipRows }] = await Promise.all([
    db.rpc('is_platform_admin'),
    db.from('school_groups').select('id, code, name, owner_user_id, shared_policies, created_at').order('name'),
    db.from('group_memberships').select('group_id, role_code, status').eq('user_id', user.id),
  ]);

  const isPlatformAdmin = isAdminData === true;
  const groups = (groupRows ?? []) as GroupSummary[];
  const memberships = (membershipRows ?? []) as Array<{
    group_id: string;
    role_code: string;
    status: string;
  }>;

  const requestedGroupId = options?.requestedGroupId?.trim() || undefined;
  let invalidGroupRequested = false;
  let activeGroup: GroupSummary | null = null;

  if (requestedGroupId) {
    const matched = groups.find((g) => g.id === requestedGroupId) ?? null;
    if (matched) {
      activeGroup = matched;
    } else {
      invalidGroupRequested = true;
      activeGroup = null;
    }
  } else {
    activeGroup = groups[0] ?? null;
  }

  const activeMembership = activeGroup
    ? memberships.find((m) => m.group_id === activeGroup.id && m.status === 'active') ?? null
    : null;

  const isGroupOwner = Boolean(
    activeGroup &&
      (isPlatformAdmin ||
        activeGroup.owner_user_id === user.id ||
        activeMembership?.role_code === 'group_owner')
  );

  const roleCode: GroupRoleCode | null = isGroupOwner
    ? 'group_owner'
    : activeMembership && isGroupRoleCode(activeMembership.role_code)
      ? activeMembership.role_code
      : null;

  const roleLabel = isPlatformAdmin
    ? 'Super Admin SaaS (Vue Groupe)'
    : roleCode
      ? GROUP_ROLE_LABELS[roleCode]
      : 'Aucun mandat actif';

  const permissions = activeGroup
    ? resolveGroupPermissions({
        roleCode,
        isGroupOwner,
        isPlatformAdmin,
        membershipStatus: activeMembership?.status ?? (isGroupOwner ? 'active' : 'none'),
      })
    : new Set<GroupPermission>();

  const visibleLinks = getVisibleGroupDomainLinks(permissions);

  let groupSchools: GroupSchoolScope[] = [];
  let aggregates: GroupSchoolAggregate[] = [];
  let aggregateError = false;

  if (activeGroup && permissions.size > 0) {
    const [{ data: kpiRows, error: rpcErr }, { data: schoolRows }] = await Promise.all([
      db.rpc('get_group_consolidated_kpis', { p_group_id: activeGroup.id }),
      db
        .from('schools')
        .select('id, code, name, commercial_name, status, enabled_modules')
        .eq('group_id', activeGroup.id)
        .order('name'),
    ]);

    if (!rpcErr && Array.isArray(kpiRows)) {
      aggregates = kpiRows.map((r) => ({
        schoolId: String(r.school_id),
        schoolCode: r.school_code ? String(r.school_code) : null,
        schoolName: String(r.school_name ?? '—'),
        schoolStatus: String(r.school_status ?? '—'),
        studentCount: Number(r.student_count ?? 0),
        activeEnrollmentCount: Number(r.active_enrollment_count ?? 0),
        attendancePresentCount: Number(r.attendance_present_count ?? 0),
        attendanceTotalCount: Number(r.attendance_total_count ?? 0),
        schoolInvoicedCents: Number(r.school_invoiced_cents ?? 0),
        schoolPaidCents: Number(r.school_paid_cents ?? 0),
      }));
    } else {
      aggregateError = true;
    }

    const schoolMap = new Map<string, GroupSchoolScope>();
    for (const s of (schoolRows ?? []) as GroupSchoolScope[]) {
      schoolMap.set(s.id, s);
    }
    for (const a of aggregates) {
      if (!schoolMap.has(a.schoolId)) {
        schoolMap.set(a.schoolId, {
          id: a.schoolId,
          code: a.schoolCode,
          name: a.schoolName,
          commercial_name: a.schoolName,
          status: a.schoolStatus,
          enabled_modules: null,
        });
      }
    }
    groupSchools = [...schoolMap.values()];
  }

  const requestedSchoolId = options?.requestedSchoolId?.trim() || undefined;
  let invalidSchoolRequested = false;
  let selectedSchoolId: string | null = null;

  if (requestedSchoolId) {
    if (groupSchools.some((s) => s.id === requestedSchoolId)) {
      selectedSchoolId = requestedSchoolId;
    } else {
      invalidSchoolRequested = true;
      selectedSchoolId = null;
    }
  }

  const scopedAggregates = invalidSchoolRequested
    ? []
    : selectedSchoolId
      ? aggregates.filter((a) => a.schoolId === selectedSchoolId)
      : aggregates;

  const accessDenied = Boolean(
    activeGroup &&
      options?.requiredPermission &&
      !hasGroupPermission(permissions, options.requiredPermission)
  );

  return {
    db,
    user,
    isPlatformAdmin,
    isGroupOwner,
    groups,
    activeGroup,
    roleCode,
    roleLabel,
    permissions,
    visibleLinks,
    groupSchools,
    selectedSchoolId,
    invalidGroupRequested,
    invalidSchoolRequested,
    accessDenied,
    aggregates: scopedAggregates,
    aggregateError,
  };
}

/**
 * Helper to build group-scoped URLs preserving ?group= and optional ?school=.
 */
export function buildGroupHref(
  basePath: string,
  groupId?: string | null,
  schoolId?: string | null
): string {
  const params = new URLSearchParams();
  if (groupId) params.set('group', groupId);
  if (schoolId) params.set('school', schoolId);
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
