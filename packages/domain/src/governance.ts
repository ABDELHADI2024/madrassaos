import {
  PLATFORM_SWITCHES,
  type ApprovalRequest,
  type Delegation,
  type PlatformModuleCode,
  type School,
  type StableRole,
  type UserMembership,
} from '@sms-pro/types';

export interface AuthorizationContext {
  userId: string;
  school: School;
  membership: UserMembership;
  rolePermissions: string[];
  activeDelegations: Delegation[];
  requiredModule?: PlatformModuleCode;
  requiredPermission: string;
  targetClassId?: string;
  targetSubjectId?: string;
  now?: Date;
}

export interface AuthorizationResult {
  allowed: boolean;
  reason?: string;
}

/**
 * Checks whether a platform module and all its dependencies are enabled on the school.
 */
export function isModuleEnabledWithDependencies(
  enabledModules: readonly PlatformModuleCode[],
  targetModule: PlatformModuleCode
): boolean {
  const enabledSet = new Set(enabledModules);
  if (!enabledSet.has(targetModule)) return false;

  const def = PLATFORM_SWITCHES.find((m) => m.code === targetModule);
  if (!def) return false;

  return def.dependencies.every((dep) => isModuleEnabledWithDependencies(enabledModules, dep));
}

/**
 * Canonical MadrassaOS authorization rule (Section 5.2 of Master Reference):
 * Requires active membership, accessible school, enabled module + deps,
 * permission via role or non-expired delegation, and required class/subject assignment.
 */
export function canPerformAction(ctx: AuthorizationContext): AuthorizationResult {
  const now = ctx.now ?? new Date();

  if (ctx.membership.userId !== ctx.userId || ctx.membership.schoolId !== ctx.school.id) {
    return { allowed: false, reason: 'CROSS_TENANT_OR_ACTOR_MISMATCH' };
  }

  if (ctx.membership.status !== 'active') {
    return { allowed: false, reason: 'MEMBERSHIP_NOT_ACTIVE' };
  }

  if (ctx.school.status !== 'active' && ctx.school.status !== 'trial') {
    return { allowed: false, reason: 'SCHOOL_NOT_ACCESSIBLE' };
  }

  if (ctx.requiredModule && !isModuleEnabledWithDependencies(ctx.school.enabledModules, ctx.requiredModule)) {
    return { allowed: false, reason: `MODULE_DISABLED:${ctx.requiredModule}` };
  }

  const validDelegatedPermissions = ctx.activeDelegations
    .filter((d) => {
      if (d.schoolId !== ctx.school.id || d.delegateUserId !== ctx.userId) return false;
      if (d.status !== 'active') return false;
      const starts = new Date(d.startsAt);
      if (now < starts) return false;
      if (d.endsAt && now > new Date(d.endsAt)) return false;
      return true;
    })
    .flatMap((d) => d.permissions);

  const effectivePermissions = new Set([...ctx.rolePermissions, ...validDelegatedPermissions]);

  if (!effectivePermissions.has(ctx.requiredPermission) && !effectivePermissions.has('*')) {
    return { allowed: false, reason: `PERMISSION_DENIED:${ctx.requiredPermission}` };
  }

  if (
    ctx.targetClassId &&
    ctx.membership.classAssignments.length > 0 &&
    !ctx.membership.classAssignments.includes(ctx.targetClassId)
  ) {
    return { allowed: false, reason: 'CLASS_ASSIGNMENT_REQUIRED' };
  }

  if (
    ctx.targetSubjectId &&
    ctx.membership.subjectAssignments.length > 0 &&
    !ctx.membership.subjectAssignments.includes(ctx.targetSubjectId)
  ) {
    return { allowed: false, reason: 'SUBJECT_ASSIGNMENT_REQUIRED' };
  }

  return { allowed: true };
}

/**
 * Prevents privilege escalation: a delegator cannot delegate permissions they do not hold.
 */
export function validateDelegationBounds(
  delegatorPermissions: readonly string[],
  requestedPermissions: readonly string[],
  startsAt: string,
  endsAt: string | null
): { valid: boolean; reason?: string } {
  if (requestedPermissions.length === 0) {
    return { valid: false, reason: 'EMPTY_DELEGATION_PERMISSIONS' };
  }

  const held = new Set(delegatorPermissions);
  if (!held.has('*')) {
    const unauthorized = requestedPermissions.filter((p) => !held.has(p));
    if (unauthorized.length > 0) {
      return { valid: false, reason: `EXCEEDS_DELEGATOR_RIGHTS:${unauthorized.join(',')}` };
    }
  }

  if (endsAt && new Date(endsAt) <= new Date(startsAt)) {
    return { valid: false, reason: 'INVALID_DELEGATION_DATES' };
  }

  return { valid: true };
}

/**
 * Enforces separation of duties for sensitive operations (C04 / FIN-PAY-05).
 */
export function validateSeparationOfDuties(
  request: Pick<ApprovalRequest, 'requestedBy' | 'approvedBy' | 'executedBy'>,
  requireThreeDistinctActors = false
): { valid: boolean; reason?: string } {
  if (!request.approvedBy) {
    return { valid: false, reason: 'APPROVAL_MISSING' };
  }
  if (request.requestedBy === request.approvedBy) {
    return { valid: false, reason: 'REQUESTER_CANNOT_APPROVE' };
  }
  if (requireThreeDistinctActors) {
    if (!request.executedBy) {
      return { valid: false, reason: 'EXECUTOR_MISSING' };
    }
    if (request.executedBy === request.requestedBy || request.executedBy === request.approvedBy) {
      return { valid: false, reason: 'EXECUTOR_MUST_BE_DISTINCT' };
    }
  }
  return { valid: true };
}

/**
 * Decision C01: Renaming a role preserves id, code, origin, route, and permissions.
 */
export function renameRoleSafely(
  role: StableRole,
  newName: string,
  existingRoles: readonly StableRole[],
  expectedRevision: number
): StableRole {
  if (role.revision !== expectedRevision) {
    throw new Error('REVISION_CONFLICT');
  }
  const trimmed = newName.trim();
  if (trimmed.length < 2) {
    throw new Error('INVALID_ROLE_NAME');
  }
  const collision = existingRoles.some(
    (r) => r.id !== role.id && r.schoolId === role.schoolId && r.name.toLowerCase() === trimmed.toLowerCase()
  );
  if (collision) {
    throw new Error('ROLE_NAME_ALREADY_EXISTS');
  }
  return {
    ...role,
    name: trimmed,
    revision: role.revision + 1,
  };
}
