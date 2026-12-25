import { requireGroupContext } from '@/lib/group-context';
import { hasGroupPermission } from '@sms-pro/domain';
import { deleteSharedPolicy, upsertPolicyOverride, upsertSharedPolicy } from '../actions';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import {
  GroupPoliciesClient,
  type GroupOverrideRow,
  type GroupPolicyRow,
} from './group-policies-client';

export const dynamic = 'force-dynamic';

/** M02-F013 / M02-F014 / M02-F026 : Politiques communes & dérogations locales (permissions différenciées). */
export default async function GroupPoliciesPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.policies.read',
  });

  const { db, groups, activeGroup, permissions, groupSchools, selectedSchoolId, accessDenied, roleLabel } = ctx;
  const canManagePolicies = hasGroupPermission(permissions, 'group.policies.manage');
  const canManageOverrides = hasGroupPermission(permissions, 'group.policies.override');

  const schoolNameMap = new Map(groupSchools.map((s) => [s.id, s.commercial_name ?? s.name]));

  const policies: GroupPolicyRow[] = [];
  if (!accessDenied && activeGroup) {
    const raw = activeGroup.shared_policies;
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
        policies.push({
          groupCode: activeGroup.code,
          groupName: activeGroup.name,
          key,
          value: typeof val === 'string' ? val : JSON.stringify(val),
          schoolCount: groupSchools.length,
        });
      }
    }
  }

  let overrides: GroupOverrideRow[] = [];
  if (!accessDenied && activeGroup) {
    let query = db
      .from('group_policy_overrides')
      .select('id, school_id, policy_key, status, custom_value, reason, effective_from, effective_to')
      .eq('group_id', activeGroup.id)
      .order('updated_at', { ascending: false });
    if (selectedSchoolId) query = query.eq('school_id', selectedSchoolId);
    const { data: ovrRows } = await query;

    overrides = (ovrRows ?? []).map((o) => ({
      id: o.id,
      schoolId: o.school_id,
      schoolName: schoolNameMap.get(o.school_id) ?? o.school_id,
      policyKey: o.policy_key,
      status: o.status,
      customValue: o.custom_value,
      reason: o.reason,
      effectiveFrom: o.effective_from,
      effectiveTo: o.effective_to,
    }));
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Politiques communes & Autonomie locale"
        subtitle="Référentiel groupe et dérogations locales datées par établissement."
        activePath="/group/policies"
      />

      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Enregistrement effectué ({q.saved}).
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Politiques groupe" />
      ) : (
        <>
          {activeGroup && (canManagePolicies || canManageOverrides) && (
            <div className="grid gap-4 lg:grid-cols-2">
              {canManagePolicies && (
                <div className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-xs">
                  <form action={upsertSharedPolicy} className="space-y-3">
                    <h2 className="text-sm font-semibold text-[#10243A]">
                      Ajouter / Modifier une politique groupe ({activeGroup.code})
                    </h2>
                    <input type="hidden" name="group_id" value={activeGroup.id} />
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        required
                        name="policy_key"
                        placeholder="Clé (ex: POL-FIN-001)"
                        className="rounded border border-[#DCE4ED] px-2.5 py-1.5"
                      />
                      <input
                        required
                        name="policy_value"
                        placeholder="Règle / seuil"
                        className="rounded border border-[#DCE4ED] px-2.5 py-1.5"
                      />
                    </div>
                    <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 font-semibold text-white">
                      Publier la politique
                    </button>
                  </form>

                  {policies.length > 0 && (
                    <form action={deleteSharedPolicy} className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                      <input type="hidden" name="group_id" value={activeGroup.id} />
                      <select name="policy_key" className="flex-1 rounded border border-[#DCE4ED] px-2 py-1.5">
                        {policies.map((p) => (
                          <option key={p.key} value={p.key}>
                            {p.key}
                          </option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="rounded border border-red-300 px-2.5 py-1.5 font-semibold text-red-700 hover:bg-red-50"
                      >
                        Révoquer politique
                      </button>
                    </form>
                  )}
                </div>
              )}

              {canManageOverrides && groupSchools.length > 0 && (
                <form action={upsertPolicyOverride} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-xs">
                  <h2 className="text-sm font-semibold text-[#10243A]">Déclinaison / Dérogation locale</h2>
                  <input type="hidden" name="group_id" value={activeGroup.id} />
                  <div className="grid gap-2 sm:grid-cols-3">
                    <select
                      required
                      name="school_id"
                      defaultValue={selectedSchoolId ?? groupSchools[0]?.id}
                      className="rounded border border-[#DCE4ED] px-2 py-1.5"
                    >
                      {groupSchools.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.commercial_name ?? s.name}
                        </option>
                      ))}
                    </select>
                    <input
                      required
                      name="policy_key"
                      placeholder="Clé politique"
                      className="rounded border border-[#DCE4ED] px-2.5 py-1.5"
                    />
                    <select name="status" className="rounded border border-[#DCE4ED] px-2 py-1.5">
                      <option value="inherited">Héritée</option>
                      <option value="overridden">Dérogation</option>
                      <option value="exempted">Exemptée</option>
                    </select>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      name="custom_value"
                      placeholder="Valeur locale (si dérogation)"
                      className="rounded border border-[#DCE4ED] px-2.5 py-1.5"
                    />
                    <input
                      name="reason"
                      placeholder="Motif"
                      className="rounded border border-[#DCE4ED] px-2.5 py-1.5"
                    />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input type="date" name="effective_from" className="rounded border border-[#DCE4ED] px-2.5 py-1.5" />
                    <input type="date" name="effective_to" className="rounded border border-[#DCE4ED] px-2.5 py-1.5" />
                  </div>
                  <button type="submit" className="rounded bg-[#10243A] px-3 py-1.5 font-semibold text-white">
                    Enregistrer dérogation
                  </button>
                </form>
              )}
            </div>
          )}

          <GroupPoliciesClient
            policies={policies}
            overrides={overrides}
            schoolCount={groups.length > 0 ? groupSchools.length : 0}
          />
        </>
      )}
    </div>
  );
}



