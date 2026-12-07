import { requireSchoolContext } from '@/lib/school-context';
import { createEmployee, createLeave, approveLeave } from './actions';

export const dynamic = 'force-dynamic';

export default async function HrPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, school } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const hrEnabled = (school.enabled_modules ?? []).includes('M12');
  if (!hrEnabled) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        <h1 className="text-2xl font-bold text-slate-900">Ressources Humaines</h1>
        <p className="text-sm text-slate-500">Le module Ressources Humaines (M12) n'est pas activé pour cet établissement.</p>
      </div>
    );
  }

  const [{ data: employees }, { data: leaves }] = await Promise.all([
    db.from('hr_employees').select('id, employee_code, full_name, job_title, contract_type, hired_on, status').eq('school_id', school.id).order('full_name'),
    db.from('hr_leaves').select('id, employee_id, starts_on, ends_on, reason, status').eq('school_id', school.id).order('starts_on', { ascending: false }),
  ]);

  const empMap = new Map((employees ?? []).map((e) => [e.id, e.full_name]));
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Ressources Humaines &amp; Enseignants · {school.commercial_name ?? school.name}</h1>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <form action={createEmployee} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Ajouter un collaborateur / enseignant</h2>
          <input type="hidden" name="school_id" value={school.id} />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Matricule<input required name="employee_code" className={input} placeholder="EMP-001" /></label>
            <label className="block text-xs font-medium">Nom complet<input required name="full_name" className={input} placeholder="Nadia Tazi" /></label>
            <label className="block text-xs font-medium">Fonction<input required name="job_title" className={input} placeholder="Professeur Mathématiques" /></label>
            <label className="block text-xs font-medium">Contrat<select name="contract_type" className={input}><option value="CDI">CDI</option><option value="CDD">CDD</option><option value="Vacataire">Vacataire</option><option value="Stage">Stage</option></select></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Enregistrer</button>
        </form>

        <form action={createLeave} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Demande de congé</h2>
          <input type="hidden" name="school_id" value={school.id} />
          <label className="block text-xs font-medium">Collaborateur<select required name="employee_id" className={input}>{(employees ?? []).map((e) => <option key={e.id} value={e.id}>{e.full_name}</option>)}</select></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Du<input required type="date" name="starts_on" className={input} /></label>
            <label className="block text-xs font-medium">Au<input required type="date" name="ends_on" className={input} /></label>
          </div>
          <label className="block text-xs font-medium">Motif<input required name="reason" className={input} /></label>
          <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white">Soumettre</button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Personnel ({employees?.length ?? 0})</h2>
          {(employees ?? []).map((e) => (
            <div key={e.id} className="flex justify-between rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <span className="font-semibold text-[#10243A]">{e.full_name} ({e.employee_code})</span>
              <span className="text-xs text-slate-500">{e.job_title} · {e.contract_type} · {e.status}</span>
            </div>
          ))}
        </section>

        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Congés ({leaves?.length ?? 0})</h2>
          {(leaves ?? []).map((l) => (
            <div key={l.id} className="flex items-center justify-between rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <div>
                <p className="font-semibold text-[#10243A]">{empMap.get(l.employee_id) ?? '—'} · {l.status}</p>
                <p className="text-xs text-slate-500">{l.starts_on} → {l.ends_on} · {l.reason}</p>
              </div>
              {l.status === 'pending' && (
                <form action={approveLeave} className="flex gap-1">
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="id" value={l.id} />
                  <button name="status" value="approved" className="rounded bg-[#087F78] px-2 py-1 text-xs text-white">Approuver</button>
                  <button name="status" value="rejected" className="rounded border border-red-300 px-2 py-1 text-xs text-red-700">Rejeter</button>
                </form>
              )}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
