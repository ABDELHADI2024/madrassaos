import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { approveDelegation, createDelegation, revokeDelegation } from '../actions';

export const dynamic = 'force-dynamic';

type MembershipOption = {
  user_id: string;
  profiles: { full_name: string | null; email: string | null }[] | null;
};

export default async function DelegationsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user, school, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canManageDelegations = hasEffectivePermission(effective, 'delegations.manage');

  const [{ data: delegations }, { data: members }] = await Promise.all([
    db
      .from('delegations')
      .select('id, delegator_user_id, delegate_user_id, granted_permissions, starts_at, ends_at, status, reason')
      .eq('school_id', school.id)
      .order('created_at', { ascending: false }),
    db
      .from('memberships')
      .select('user_id, profiles!inner(id, full_name, email)')
      .eq('school_id', school.id)
      .eq('status', 'active'),
  ]);

  const memberNameMap = new Map<string, string>();
  for (const m of (members ?? []) as MembershipOption[]) {
    const label = m.profiles?.[0]?.full_name ?? m.profiles?.[0]?.email ?? m.user_id;
    memberNameMap.set(m.user_id, label);
  }

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">
          Délégations temporaires · {school.commercial_name ?? school.name}
        </h1>
        <p className="text-sm text-slate-500">Octroi borné dans le temps, approbation et révocation à tout moment.</p>
      </header>

      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Délégation mise à jour.
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {canManageDelegations && (
        <form action={createDelegation} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-2">
          <input type="hidden" name="school_id" value={school.id} />
          <label className="block text-xs font-medium">
            Délégataire
            <select required name="delegate_user_id" className={input}>
              {(members ?? [])
                .filter((m: MembershipOption) => m.user_id !== user.id)
                .map((m: MembershipOption) => (
                  <option key={m.user_id} value={m.user_id}>
                    {m.profiles?.[0]?.full_name ?? m.profiles?.[0]?.email ?? '—'}
                  </option>
                ))}
            </select>
          </label>
          <label className="block text-xs font-medium">
            Permissions (JSON)
            <input
              required
              name="permissions"
              className={input}
              defaultValue='["attendance.manage","grades.read"]'
            />
          </label>
          <label className="block text-xs font-medium">
            Début
            <input required type="datetime-local" name="starts_at" className={input} />
          </label>
          <label className="block text-xs font-medium">
            Fin
            <input required type="datetime-local" name="ends_at" className={input} />
          </label>
          <label className="block text-xs font-medium sm:col-span-2">
            Motif
            <input required name="reason" className={input} placeholder="Remplacement congé direction" />
          </label>
          <div>
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Créer la délégation
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {(delegations ?? []).map((d) => (
          <div
            key={d.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm"
          >
            <div>
              <p className="font-semibold text-[#10243A]">
                {d.reason} · <span className="text-xs text-[#087F78]">{d.status}</span>
              </p>
              <p className="text-xs text-slate-500">
                Délégataire : {memberNameMap.get(d.delegate_user_id) ?? d.delegate_user_id} · Permissions :{' '}
                {(d.granted_permissions ?? []).join(', ')} · Du{' '}
                {new Date(d.starts_at).toLocaleDateString('fr-FR')} au {new Date(d.ends_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
            {canManageDelegations && (
              <div className="flex flex-wrap gap-2">
                {d.status === 'pending' && d.delegate_user_id !== user.id && (
                  <form action={approveDelegation}>
                    <input type="hidden" name="school_id" value={school.id} />
                    <input type="hidden" name="id" value={d.id} />
                    <button
                      type="submit"
                      className="rounded border border-emerald-600 bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Approuver
                    </button>
                  </form>
                )}
                {(d.status === 'pending' || d.status === 'active') && (
                  <form action={revokeDelegation}>
                    <input type="hidden" name="school_id" value={school.id} />
                    <input type="hidden" name="id" value={d.id} />
                    <button
                      type="submit"
                      className="rounded border border-red-300 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Révoquer
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        ))}
        {(delegations ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune délégation enregistrée.</p>}
      </div>
    </div>
  );
}



