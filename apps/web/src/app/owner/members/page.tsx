import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function MembersPage() {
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

  if (!hasEffectivePermission(effective, 'members.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les membres de cet établissement.
        </p>
      </div>
    );
  }

  const [{ data: memberships }] = await Promise.all([
    ctx.db
      .from('memberships')
      .select(
        'id, user_id, role_id, status, created_at, profiles!inner(id, full_name, email), school_roles!inner(id, code, label)'
      )
      .eq('school_id', ctx.school.id)
      .order('created_at', { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Membres et affectations</h1>
          <p className="mt-1 text-slate-500">
            Gérer les collaborateurs de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Collaborateur</th>
              <th className="py-3">Rôle</th>
              <th className="py-3">Statut</th>
              <th className="py-3">Depuis</th>
            </tr>
          </thead>
          <tbody>
            {(memberships ?? []).map((m) => {
              const profile = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
              const role = Array.isArray(m.school_roles) ? m.school_roles[0] : m.school_roles;
              return (
                <tr key={m.id} className="border-b hover:bg-slate-50">
                  <td className="py-3">
                    <div className="font-medium text-slate-900">
                      {profile?.full_name ?? profile?.email}
                    </div>
                    <div className="text-xs text-slate-500">{profile?.email}</div>
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {role?.code}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      m.status === 'active'
                        ? 'bg-emerald-100 text-emerald-700'
                        : m.status === 'suspended'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-rose-100 text-rose-700'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-500">
                    {new Date(m.created_at).toLocaleDateString('fr-FR')}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {memberships?.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucun collaborateur enregistré pour cet établissement.
        </div>
      )}
    </div>
  );
}
