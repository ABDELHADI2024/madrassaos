import { requireSchoolPermission } from '@/lib/rbac';
import { updateWorkflowStep, startWorkflowInstance, advanceWorkflowInstance } from './actions';

export const dynamic = 'force-dynamic';

/** SF003-L06 : circuits métier configurables (20 modèles par défaut, responsables choisis par l'école). */
export default async function GovernanceWorkflowsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'settings.write', 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;
  const school = ctx.school;

  const [{ data: definitions }, { data: steps }, { data: roles }, { data: instances }] = await Promise.all([
    ctx.db.from('workflow_definitions').select('id,code,label,version,trigger_type,is_active').eq('school_id', school.id).order('code'),
    ctx.db.from('workflow_steps').select('id,definition_id,step_order,label,executor_role_id,validator_role_id,substitute_user_id,delay_hours,notify_channels,workflow_definitions!inner(school_id)').eq('workflow_definitions.school_id',school.id).order('step_order'),
    ctx.db.from('school_roles').select('id,code,label').eq('school_id', school.id).order('code'),
    ctx.db.from('workflow_instances').select('id,definition_id,status,current_step_order,subject,created_at').eq('school_id', school.id).order('created_at', { ascending: false }).limit(20),
  ]);
  const defLabel = new Map((definitions ?? []).map((d) => [d.id, d.label]));
  const { data: memberRows } = await ctx.db
    .from('memberships')
    .select('user_id, profiles!inner(full_name, email)')
    .eq('school_id', school.id)
    .eq('status', 'active')
    .limit(200);
  const memberOptions = (memberRows ?? []).map((m) => {
    const p = (Array.isArray(m.profiles) ? m.profiles[0] : m.profiles) as { full_name: string | null; email: string | null } | null;
    return { userId: m.user_id, label: p?.full_name ?? p?.email ?? m.user_id };
  });
  const roleLabel = new Map((roles ?? []).map((r) => [r.id, `${r.label} (${r.code})`]));
  const stepsByDef = new Map<string, NonNullable<typeof steps>>();
  for (const s of steps ?? []) {
    if (!stepsByDef.has(s.definition_id)) stepsByDef.set(s.definition_id, []);
    stepsByDef.get(s.definition_id)!.push(s);
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Gouvernance</p>
        <h1 className="mt-1 text-3xl font-bold">Circuits métier</h1>
        <p className="mt-1 text-sm text-slate-500">
          {school.commercial_name ?? school.name} — {(definitions ?? []).length} circuit(s) configuré(s).
          Choisissez l&apos;exécutant et le validateur de chaque étape : aucun rôle métier n&apos;est imposé par le code.
        </p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">{q.saved==='instance_started'?'Circuit démarré.':q.saved==='step_advanced'?'Transition enregistrée.':'Responsabilités enregistrées.'}</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error==='missing_step'?'Étapes incomplètes. Vérifiez la configuration.':q.error==='invalid_assignment'?'Affectation non valide pour cet établissement.':'Action refusée ou état modifié. Actualisez la page avant de réessayer.'}</p>}

      {(definitions ?? []).length === 0 && <p className="text-sm text-slate-500">Aucun circuit configuré pour cet établissement.</p>}
      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">Instances récentes</h2>
        {(instances ?? []).length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucune instance démarrée.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {(instances ?? []).map((i) => (
              <li key={i.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
                <span><strong>{defLabel.get(i.definition_id) ?? 'Circuit'}</strong> — {i.subject ?? ''} <span className="text-xs text-slate-500">· {i.status} · étape {i.current_step_order} · {new Date(i.created_at).toLocaleString('fr-FR')}</span></span>
                {i.status === 'running' && (
                  <form action={advanceWorkflowInstance}>
                    <input type="hidden" name="school_id" value={school.id} />
                    <input type="hidden" name="instance_id" value={i.id} />
                    <input type="hidden" name="expected_step" value={i.current_step_order} />
                    <button type="submit" className="rounded bg-teal-700 px-3 py-1.5 text-xs text-white">Étape suivante / Terminer</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {(definitions ?? []).map((d) => (
        <section key={d.id} className="rounded-xl border bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold">{d.label} <span className="font-mono text-xs text-slate-500">{d.code} · v{d.version} · {d.trigger_type}</span></h2>
            {d.is_active ? <form action={startWorkflowInstance} className="flex items-center gap-2">
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="definition_id" value={d.id} />
              <input name="subject" placeholder="Objet de l'instance" className="rounded border px-2 py-1.5 text-sm" />
              <button type="submit" className="rounded bg-slate-800 px-3 py-1.5 text-xs text-white">Démarrer</button>
            </form> : <span>Inactif</span>}
          </div>
          <div className="mt-3 space-y-3">
            {(stepsByDef.get(d.id) ?? []).map((s) => (
              <form key={s.id} action={updateWorkflowStep} className="flex flex-wrap items-end gap-3 rounded-lg border p-3 text-sm">
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="step_id" value={s.id} />
                <input type="hidden" name="definition_id" value={d.id} />
                <div>
                  <p className="font-medium">Étape {s.step_order} — {s.label}</p>
                  <p className="text-xs text-slate-500">
                    Actuel : exécutant {s.executor_role_id ? roleLabel.get(s.executor_role_id) ?? '—' : '—'}
                    {' · '}validateur {s.validator_role_id ? roleLabel.get(s.validator_role_id) ?? '—' : '—'}
                    {s.delay_hours ? ` · délai ${s.delay_hours} h` : ''}
                    {s.notify_channels?.length ? ` · notifications ${s.notify_channels.join(', ')}` : ''}
                  </p>
                </div>
                <label className="block text-xs">Exécutant (rôle)
                  <select name="executor_role_id" defaultValue={s.executor_role_id ?? ''} className="mt-1 block rounded border px-2 py-1.5 text-sm">
                    <option value="">— personne/rôle libre —</option>
                    {(roles ?? []).map((r) => <option key={r.id} value={r.id}>{r.label} ({r.code})</option>)}
                  </select>
                </label>
                <label className="block text-xs">Validateur (rôle)
                  <select name="validator_role_id" defaultValue={s.validator_role_id ?? ''} className="mt-1 block rounded border px-2 py-1.5 text-sm">
                    <option value="">— aucun —</option>
                    {(roles ?? []).map((r) => <option key={r.id} value={r.id}>{r.label} ({r.code})</option>)}
                  </select>
                </label>
                <label className="block text-xs">Suppléant (personne)
                  <select name="substitute_user_id" defaultValue={s.substitute_user_id ?? ''} className="mt-1 block rounded border px-2 py-1.5 text-sm">
                    <option value="">— aucun —</option>
                    {memberOptions.map((u) => <option key={u.userId} value={u.userId}>{u.label}</option>)}
                  </select>
                </label>
                <label className="block text-xs">Délai (heures)
                  <input type="number" min="0" name="delay_hours" defaultValue={s.delay_hours ?? ''} placeholder="0 = sans délai" className="mt-1 block w-28 rounded border px-2 py-1.5 text-sm" />
                </label>
                <button type="submit" className="rounded bg-teal-700 px-3 py-1.5 text-sm text-white">Enregistrer</button>
              </form>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}



