import { requireSchoolContext } from './school-context';
import {
  computeEffectivePermissions,
  hasEffectivePermission,
  type EffectivePermissionsResult,
} from './rbac-core';

export { computeEffectivePermissions, hasEffectivePermission, type EffectivePermissionsResult };

export async function getEffectivePermissionsForUser(
  db: Awaited<ReturnType<typeof requireSchoolContext>>['db'],
  schoolId: string,
  userId: string,
  isPlatformAdmin: boolean,
  isOwner: boolean
): Promise<EffectivePermissionsResult> {
  if (isPlatformAdmin || isOwner) {
    return computeEffectivePermissions({
      isPlatformAdmin,
      isOwner,
      roleCodes: [],
      rolePermissions: [],
      delegations: [],
    });
  }

  const [{ data: memberships, error: membershipError }, { data: delegations, error: delegationError }] = await Promise.all([
    db
      .from('memberships')
      .select('role_id, individual_permissions, denied_permissions, school_roles!memberships_role_id_fkey!inner(code)')
      .eq('school_id', schoolId)
      .eq('user_id', userId)
      .eq('status', 'active'),
    db
      .from('delegations')
      .select('status, starts_at, ends_at, granted_permissions')
      .eq('school_id', schoolId)
      .eq('delegate_user_id', userId)
      .eq('status', 'active'),
  ]);

  if (membershipError || delegationError) throw new Error('RBAC_LOOKUP_FAILED');
  const rawRole = memberships?.[0]?.school_roles;
  const profileRole = (typeof rawRole === 'object' && rawRole && 'code' in rawRole ? (rawRole as { code: string }) : { code: '' }).code || null;

  const roleIds = (memberships ?? []).map((m) => String(m.role_id));
  const roleCodes = (memberships ?? []).flatMap((m) => {
    const raw = m.school_roles as unknown as { code: string } | { code: string }[] | null;
    if (!raw) return [];
    return Array.isArray(raw) ? raw.map((r) => r.code) : [raw.code];
  });

  let rolePermissions: string[] = [];
  let deniedPermissions: string[] = [];
  if (roleIds.length > 0) {
    const { data: rpRows, error: permissionError } = await db
      .from('role_permissions')
      .select('permission_code, effect')
      .in('role_id', roleIds);
    if (permissionError) throw new Error('RBAC_PERMISSION_LOOKUP_FAILED');
    rolePermissions = (rpRows ?? []).filter((r) => (r as { effect?: string }).effect !== 'deny').map((r) => String(r.permission_code));
    deniedPermissions = (rpRows ?? []).filter((r) => (r as { effect?: string }).effect === 'deny').map((r) => String(r.permission_code));
  }

  // SF003-L05 : autorisations individuelles (cumul multi-affectations inclus)
  for (const m of memberships ?? []) {
    const row = m as unknown as { individual_permissions?: string[] | null; denied_permissions?: string[] | null };
    for (const p of row.individual_permissions ?? []) if (!rolePermissions.includes(p)) rolePermissions.push(p);
    for (const p of row.denied_permissions ?? []) if (!deniedPermissions.includes(p)) deniedPermissions.push(p);
  }

  return computeEffectivePermissions({
    isPlatformAdmin,
    isOwner,
    roleCodes,
    rolePermissions,
    delegations: (delegations ?? []) as Array<{
      status: string;
      starts_at: string;
      ends_at: string | null;
      granted_permissions: string[] | null;
    }>,
    userRole: profileRole,
    schoolId,
    deniedPermissions,
  });
}

/**
 * SF003 (PR #23 chantier 2) : autorise si l'utilisateur détient AU MOINS une des permissions.
 * Utilisé pour les domaines spécialisés (library/transport/canteen/health) afin de ne pas
 * accorder le large `logistics.manage` aux profils spécialistes.
 */
export async function requireAnySchoolPermission(
  selectedSchoolId: string | undefined,
  requiredPermissions: string[],
  mode: 'read' | 'mutation' = 'mutation',
) {
  const ctx = await requireSchoolContext(selectedSchoolId, undefined, mode);
  if (!ctx.school) {
    throw new Error('Explicit authorized school required');
  }
  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  if (!requiredPermissions.some((p) => hasEffectivePermission(effective, p))) {
    throw new Error(`PERMISSION_DENIED:${requiredPermissions.join('|')}`);
  }
  return { ...ctx, school: ctx.school, effectivePermissions: effective };
}

export async function requireSchoolPermission(
  selectedSchoolId: string | undefined,
  requiredPermission: string,
  mode: 'read' | 'mutation' = 'mutation'
) {
  const ctx = await requireSchoolContext(selectedSchoolId, undefined, mode);
  if (!ctx.school) {
    throw new Error('Explicit authorized school required');
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  if (!hasEffectivePermission(effective, requiredPermission)) {
    throw new Error(`PERMISSION_DENIED:${requiredPermission}`);
  }

  return {
    ...ctx,
    school: ctx.school,
    effectivePermissions: effective,
  };
}