import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

type SchoolRole = {
  id: string;
  code: string;
  label: string;
  origin: string;
  route: string;
  is_sensitive: boolean;
};

type RolePermission = {
  role_id: string;
  permission_code: string;
  effect: string;
};

export default async function RolesPage() {
  const ctx = await requireSchoolContext(undefined, undefined, 'read');
  if (!ctx.school) {
    redirect('/owner');
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  if (!hasEffectivePermission(effective, 'roles.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les rôles de cet établissement.
        </p>
      </div>
    );
  }

  const [rolesResult, rolePermissionsResult] = await Promise.all([
    ctx.db
      .from('school_roles')
      .select('id, code, label, origin, route, is_sensitive')
      .eq('school_id', ctx.school.id)
      .order('code'),
    ctx.db.from('role_permissions').select('role_id, permission_code, effect'),
  ]);

  const roles: SchoolRole[] = (rolesResult?.data ?? []) as SchoolRole[];
  const rolePermissions: RolePermission[] =
    (rolePermissionsResult?.data ?? []) as RolePermission[];

  const permMap = new Map<string, { code: string; effect: string }[]>();
  rolePermissions.forEach((rp) => {
    if (!permMap.has(rp.role_id)) permMap.set(rp.role_id, []);
    permMap.get(rp.role_id)!.push({ code: rp.permission_code, effect: rp.effect });
  });

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rôles & Permissions</h1>
          <p className="mt-1 text-slate-500">
            Consulter et configurer les rôles canoniques de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Code</th>
              <th className="py-3">Libellé</th>
              <th className="py-3">Origine</th>
              <th className="py-3">Route</th>
              <th className="py-3">Permissions</th>
              <th className="py-3 text-right">Sensible</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => {
              const perms = permMap.get(role.id) ?? [];
              return (
                <tr key={role.id} className="border-b hover:bg-slate-50">
                  <td className="py-3">
                    <code className="text-slate-700">{role.code}</code>
                  </td>
                  <td className="py-3 font-medium text-slate-900">{role.label}</td>
                  <td className="py-3 text-slate-500">{role.origin}</td>
                  <td className="py-3">
                    <code className="text-xs text-slate-500">{role.route}</code>
                  </td>
                  <td className="py-3">
                    {perms.length > 0 ? (
                      <span className="text-xs text-slate-600">
                        {perms
                          .map((p) => (p.effect === 'deny' ? `❌ ${p.code}` : `✅ ${p.code}`))
                          .join(', ')}
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    {role.is_sensitive ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-700">
                        Oui
                      </span>
                    ) : (
                      <span className="text-slate-400">Non</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {roles.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucun rôle configuré pour cet établissement.
        </div>
      )}
    </div>
  );
}
