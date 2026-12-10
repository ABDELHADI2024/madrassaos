import type { MobileRole } from './types';

export interface MembershipRow {
  school_id: string;
  role_id: string;
  status: string;
}

export interface SchoolRoleRow {
  id: string;
  school_id: string;
  code: string;
}

export function mapRoleCode(code: string): MobileRole {
  if (code === 'parent') return 'parent';
  if (code === 'teacher') return 'teacher';
  if (code === 'student') return 'student';
  if (code === 'director') return 'staff';
  return 'staff';
}

/**
 * Résout les rôles mobiles à partir du modèle canonique `memberships` (role_id) + `school_roles` (code).
 * Un rôle n'est retenu que s'il appartient au même établissement que le membership
 * (même contrôle que la résolution de session Web), sans jointure imbriquée.
 */
export function resolveMembershipRoles(
  memberships: MembershipRow[],
  roles: SchoolRoleRow[]
): Array<{ school_id: string; role: MobileRole }> {
  const byId = new Map(roles.map((r) => [r.id, r]));
  const out: Array<{ school_id: string; role: MobileRole }> = [];
  for (const m of memberships) {
    if (m.status !== 'active') continue;
    const role = byId.get(m.role_id);
    if (!role || role.school_id !== m.school_id) continue;
    out.push({ school_id: m.school_id, role: mapRoleCode(role.code) });
  }
  return out;
}
