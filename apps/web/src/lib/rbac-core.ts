export interface EffectivePermissionsResult {
  roleCodes: string[];
  permissions: Set<string>;
  isPrivileged: boolean;
}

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
}): EffectivePermissionsResult {
  if (params.isPlatformAdmin || params.isOwner) {
    return {
      roleCodes: params.isPlatformAdmin ? ['super_admin', ...params.roleCodes] : ['owner', ...params.roleCodes],
      permissions: new Set(['*']),
      isPrivileged: true,
    };
  }

  const now = params.now ?? new Date();
  const perms = new Set<string>(params.rolePermissions);

  for (const d of params.delegations) {
    if (d.status !== 'active') continue;
    if (new Date(d.starts_at) > now) continue;
    if (d.ends_at && new Date(d.ends_at) <= now) continue;
    for (const gp of d.granted_permissions ?? []) {
      const trimmed = gp.trim();
      if (!trimmed || trimmed === '*' || trimmed.toLowerCase() === 'owner' || trimmed.toLowerCase() === 'super_admin') {
        continue;
      }
      perms.add(trimmed);
    }
  }

  return {
    roleCodes: params.roleCodes,
    permissions: perms,
    isPrivileged: false,
  };
}

export function hasEffectivePermission(effective: EffectivePermissionsResult, requiredPermission: string): boolean {
  return effective.isPrivileged || effective.permissions.has('*') || effective.permissions.has(requiredPermission);
}
