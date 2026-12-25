import { requireSchoolContext } from '@/lib/school-context';
import { getDefaultPermissionsForRole, SCHOOL_ROLE_DEFINITIONS } from '@sms-pro/domain';
import { PermissionsMatrixClient, type RolePermissionView } from './permissions-matrix-client';

export const dynamic = 'force-dynamic';

export default async function GovernancePermissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const q = await searchParams;
  const { db, school } = await requireSchoolContext(q.school, undefined, 'read');

  if (!school) {
    return <p className="p-6 text-sm text-slate-600">Aucun établissement accessible.</p>;
  }

  const { data: dbRoles } = await db
    .from('school_roles')
    .select('id, code, label, is_sensitive')
    .eq('school_id', school.id)
    .order('code');

  const roleIds = (dbRoles ?? []).map((r) => r.id);
  const { data: dbPerms } =
    roleIds.length > 0
      ? await db.from('role_permissions').select('role_id, permission_code').in('role_id', roleIds)
      : { data: [] as Array<{ role_id: string; permission_code: string }> };

  const permMap = new Map<string, string[]>();
  for (const row of dbPerms ?? []) {
    const list = permMap.get(row.role_id) ?? [];
    list.push(row.permission_code);
    permMap.set(row.role_id, list);
  }

  const hasDbPerms = (dbPerms ?? []).length > 0;
  const roles: RolePermissionView[] =
    (dbRoles ?? []).length > 0
      ? (dbRoles ?? []).map((r) => ({
          id: r.id,
          code: r.code,
          label: r.label,
          isSensitive: Boolean(r.is_sensitive),
          permissions: hasDbPerms
            ? (permMap.get(r.id) ?? [])
            : getDefaultPermissionsForRole(r.code).map((p) => p.code),
        }))
      : SCHOOL_ROLE_DEFINITIONS.map((r) => ({
          id: r.code,
          code: r.code,
          label: r.label,
          isSensitive: r.isSensitive,
          permissions: r.permissions.map((p) => p.code),
        }));

  return (
    <PermissionsMatrixClient
      schoolName={school.commercial_name ?? school.name}
      roles={roles}
      source={hasDbPerms ? 'database' : 'canonical_fallback'}
    />
  );
}



