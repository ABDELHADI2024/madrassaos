import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function GovernancePage() {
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

  const canManageResponsibilities = hasEffectivePermission(
    effective,
    'responsibilities.manage'
  );
  const canManageDelegations = hasEffectivePermission(
    effective,
    'delegations.manage'
  );

  const [{ data: responsibilities }, { data: delegations }] = await Promise.all([
    canManageResponsibilities
      ? ctx.db
          .from('v4_school_responsibilities')
          .select('id, responsibility_code, role_code, created_at, created_by')
          .eq('school_id', ctx.school.id)
          .order('responsibility_code')
      : Promise.resolve({ data: [] as Array<{ id: string; responsibility_code: string; role_code: string; created_at: string; created_by: string | null }> }),
    canManageDelegations
      ? ctx.db
          .from('delegations')
          .select(
            'id, delegator_user_id, delegate_user_id, granted_permissions, starts_at, ends_at, status, reason, created_at'
          )
          .eq('school_id', ctx.school.id)
          .order('created_at', { ascending: false })
      : Promise.resolve({ data: [] as Array<{ id: string; delegator_user_id: string; delegate_user_id: string; granted_permissions: string[]; starts_at: string; ends_at: string | null; status: string; reason: string; created_at: string }> }),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gouvernance & Droits</h1>
          <p className="mt-1 text-slate-500">
            Responsabilités, délégations et circuits de décision de{' '}
            {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {canManageResponsibilities && (
          <div className="rounded-xl border bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-700">Responsabilités</h2>
            <p className="mt-2 text-sm text-slate-500">
              {(responsibilities ?? []).length} responsabilité(s) configurée(s)
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {(responsibilities ?? []).map((r) => (
                <li key={r.id} className="flex items-center gap-2">
                  <span className="font-medium">{r.responsibility_code}</span>
                  <span className="text-slate-400">→</span>
                  <span className="text-slate-500">{r.role_code}</span>
                </li>
              ))}
              {responsibilities?.length === 0 && (
                <li className="text-slate-400">Aucune responsabilité personnalisée</li>
              )}
            </ul>
          </div>
        )}
        {canManageDelegations && (
          <div className="rounded-xl border bg-white p-6">
            <h2 className="text-sm font-semibold text-slate-700">Délégations</h2>
            <p className="mt-2 text-sm text-slate-500">
              {(delegations ?? []).length} délégation(s) enregistrée(s)
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {(delegations ?? []).map((d) => (
                <li key={d.id} className="flex items-center gap-2">
                  <span className="font-medium">{d.reason}</span>
                  <span className={`text-xs rounded-full px-2 py-0.5 ${
                    d.status === 'active'
                      ? 'bg-emerald-100 text-emerald-700'
                      : d.status === 'pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-rose-100 text-rose-700'
                  }`}>
                    {d.status}
                  </span>
                </li>
              ))}
              {delegations?.length === 0 && (
                <li className="text-slate-400">Aucune délégation enregistrée</li>
              )}
            </ul>
          </div>
        )}
      </div>

      {canManageResponsibilities && (
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-700">Configurer une responsabilité</h2>
          <p className="mt-2 text-sm text-slate-500">
            Associer une responsabilité à un rôle pour définir qui peut l'exercer.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <input
              id="responsibility-code"
              type="text"
              placeholder="Code responsabilité (ex: attendance.justification.review)"
              className="rounded border border-slate-300 px-3 py-2 text-sm w-full md:w-80"
            />
            <select
              id="responsibility-role"
              className="rounded border border-slate-300 px-3 py-2 text-sm w-full md:w-64"
            >
              <option>Sélectionner un rôle</option>
            </select>
            <button
              className="rounded bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Enregistrer
            </button>
          </div>
        </div>
      )}

      {canManageDelegations && (
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-sm font-semibold text-slate-700">Créer une délégation</h2>
          <p className="mt-2 text-sm text-slate-500">
            Déléguer temporairement des permissions à un collaborateur.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <input
              id="delegation-reason"
              type="text"
              placeholder="Motif"
              className="rounded border border-slate-300 px-3 py-2 text-sm w-full md:w-72"
            />
            <select
              id="delegation-status"
              className="rounded border border-slate-300 px-3 py-2 text-sm w-full md:w-64"
            >
              <option value="active">Active</option>
              <option value="pending">En attente</option>
            </select>
            <button
              className="rounded bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Créer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
