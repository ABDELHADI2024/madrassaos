import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { upsertPolicyOverride, upsertSharedPolicy } from '../actions';
import {
  GroupPoliciesClient,
  type GroupOverrideRow,
  type GroupPolicyRow,
} from './group-policies-client';

export const dynamic = 'force-dynamic';

export default async function GroupPoliciesPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db } = await requireSchoolContext(undefined, undefined, 'read');

  const { data: groups } = await db
    .from('school_groups')
    .select('id, code, name, owner_user_id, shared_policies')
    .order('name');

  const groupList = groups ?? [];
  const activeGroup = (q.group ? groupList.find((g) => g.id === q.group) : undefined) ?? groupList[0] ?? null;

  const groupIds = groupList.map((g) => g.id);
  const { data: schools } =
    groupIds.length > 0
      ? await db.from('schools').select('id, name, commercial_name, group_id').in('group_id', groupIds)
      : { data: [] as Array<{ id: string; name: string; commercial_name: string | null; group_id: string | null }> };

  const schoolNameMap = new Map((schools ?? []).map((s) => [s.id, s.commercial_name ?? s.name]));

  const policies: GroupPolicyRow[] = [];
  for (const g of groupList) {
    const count = (schools ?? []).filter((s) => s.group_id === g.id).length;
    const raw = g.shared_policies;
    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
      for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
        policies.push({
          groupCode: g.code,
          groupName: g.name,
          key,
          value: typeof val === 'string' ? val : JSON.stringify(val),
          schoolCount: count,
        });
      }
    }
  }

  let overrides: GroupOverrideRow[] = [];
  if (activeGroup) {
    const { data: ovrRows } = await db
      .from('group_policy_overrides')
      .select('id, school_id, policy_key, status, custom_value, reason, effective_from, effective_to')
      .eq('group_id', activeGroup.id)
      .order('updated_at', { ascending: false });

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

  const groupSchools = activeGroup ? (schools ?? []).filter((s) => s.group_id === activeGroup.id) : [];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Politiques communes &amp; Autonomie locale</h1>
          <p className="text-sm text-slate-500">
            Référentiel groupe et dérogations locales datées par établissement.
          </p>
        </div>
        <Link
          href={activeGroup ? `/group?group=${encodeURIComponent(activeGroup.id)}` : '/group'}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Retour au tableau groupe
        </Link>
      </div>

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

      {activeGroup && (
        <div className="grid gap-4 lg:grid-cols-2">
          <form action={upsertSharedPolicy} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-xs">
            <h2 className="text-sm font-semibold text-[#10243A]">Ajouter / Modifier une politique groupe ({activeGroup.code})</h2>
            <input type="hidden" name="group_id" value={activeGroup.id} />
            <div className="grid gap-2 sm:grid-cols-2">
              <input required name="policy_key" placeholder="Clé (ex: POL-FIN-001)" className="rounded border border-[#DCE4ED] px-2.5 py-1.5" />
              <input required name="policy_value" placeholder="Règle / seuil" className="rounded border border-[#DCE4ED] px-2.5 py-1.5" />
            </div>
            <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 font-semibold text-white">
              Publier la politique
            </button>
          </form>

          {groupSchools.length > 0 && (
            <form action={upsertPolicyOverride} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-4 text-xs">
              <h2 className="text-sm font-semibold text-[#10243A]">Déclinaison / Dérogation locale</h2>
              <input type="hidden" name="group_id" value={activeGroup.id} />
              <div className="grid gap-2 sm:grid-cols-3">
                <select required name="school_id" className="rounded border border-[#DCE4ED] px-2 py-1.5">
                  {groupSchools.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.commercial_name ?? s.name}
                    </option>
                  ))}
                </select>
                <input required name="policy_key" placeholder="Clé politique" className="rounded border border-[#DCE4ED] px-2 py-1.5" />
                <select name="status" className="rounded border border-[#DCE4ED] px-2 py-1.5">
                  <option value="inherited">Héritée</option>
                  <option value="overridden">Dérogation</option>
                  <option value="exempted">Exemptée</option>
                </select>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input name="custom_value" placeholder="Valeur locale (si dérogation)" className="rounded border border-[#DCE4ED] px-2 py-1.5" />
                <input name="reason" placeholder="Motif" className="rounded border border-[#DCE4ED] px-2 py-1.5" />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input type="date" name="effective_from" className="rounded border border-[#DCE4ED] px-2 py-1.5" />
                <input type="date" name="effective_to" className="rounded border border-[#DCE4ED] px-2 py-1.5" />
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
        schoolCount={(schools ?? []).length}
      />
    </div>
  );
}
