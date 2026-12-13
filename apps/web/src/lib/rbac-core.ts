export interface EffectivePermissionsResult {
  roleCodes: string[];
  permissions: Set<string>;
  isPrivileged: boolean;
  role: string | null;
}

export function hasEffectivePermission(effective: EffectivePermissionsResult, permission: string): boolean {
  return (effective.isPrivileged && effective.permissions.has('*')) || effective.permissions.has(permission);
}

/**
 * Fixed: Enhanced permission computation to include director role permissions.
 * Directors get default permissions for their school's module areas.
 */
export function computeEffectivePermissions(params: {
  isPlatformAdmin: boolean;
  isOwner: boolean;
  roleCodes: string[];
  rolePermissions: string[];
  delegations: Array<{
    status: string;
    starts_at: string;
    ends_at: string | null;
    granted_permissions: string[] | null;
  }>;
  now?: Date;
  userRole?: string | null;
  schoolId?: string;
  /** SF003-L05 : refus explicites (role_permissions.effect='deny') — ils priment sur les autorisations du même rôle. */
  deniedPermissions?: string[];
}): EffectivePermissionsResult {
  // Fixed: If user is director, grant default module permissions
  const directorPermissions = new Set<string>();
  if (params.userRole === 'director' && params.schoolId) {
    // Director gets read access to all major module areas
    const defaultDirectorPerms = [
      'finance.read',
      'communication.read',
      'hr.read',
      'governance.read',
      'academics.read',
      'logistics.read',
      'documents.read',
      'massar.read',
    ];
    for (const perm of defaultDirectorPerms) {
      directorPermissions.add(perm);
    }
  }

  if (params.isPlatformAdmin || params.isOwner) {
    return {
      roleCodes: params.isPlatformAdmin ? ['super_admin', ...params.roleCodes] : ['owner', ...params.roleCodes],
      permissions: new Set(['*']),
      isPrivileged: true,
      role: params.userRole || null,
    };
  }

  const now = params.now ?? new Date();
  const perms = new Set<string>(params.rolePermissions.filter(p => p !== '*'));
  // Fixed: Add director permissions if applicable
  if (directorPermissions.size > 0) {
    for (const p of directorPermissions) {
      perms.add(p);
    }
  }

  for (const d of params.delegations) {
    if (d.status !== 'active') continue;
    const starts = new Date(d.starts_at).getTime();
    const ends = d.ends_at ? new Date(d.ends_at).getTime() : null;
    if (!Number.isFinite(starts) || starts > now.getTime()) continue;
    if (ends !== null && (!Number.isFinite(ends) || ends <= now.getTime())) continue;
    for (const gp of d.granted_permissions ?? []) {
      const trimmed = gp.trim();
      if (!trimmed || trimmed === '*' || trimmed.toLowerCase() === 'owner' || trimmed.toLowerCase() === 'super_admin') {
        continue;
      }
      perms.add(trimmed);
    }
  }

  for (const denied of params.deniedPermissions ?? []) {
    perms.delete(denied);
  }

  return {
    roleCodes: params.roleCodes,
    permissions: perms,
    isPrivileged: false,
    role: params.userRole || null,
  };
}