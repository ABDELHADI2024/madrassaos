import { requireSchoolPermission } from '@/lib/rbac';
import { createEvaluation, lockEvaluation } from '../actions';

export const dynamic = 'force-dynamic';

export default async function EvaluationsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'grades.read', 'read');
  const { db, school, activeYear, user } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: evaluations }, { data: classes }, { data: subjects }] = await Promise.all([
    db.from('evaluations').select('id, title, term, max_score, weight, is_formative, status, class_id, subject_id').eq('school_id', school.id).order('created_at', { ascending: false }),
    db.from('classes').select('id, name').eq('school_id', school.id).order('name'),
    db.from('subjects').select('id, name').eq('school_id', school.id).order('name'),
  ]);

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Évaluations C05 · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Contrôles sommatifs et formatifs (exclus des moyennes officielles), verrouillage avant bulletin.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Évaluation enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {activeYear && (
        <form action={createEvaluation} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-5">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={activeYear.id} />
          <label className="block text-xs font-medium">Classe<select required name="class_id" className={input}>{(classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <label className="block text-xs font-medium">Matière<select required name="subject_id" className={input}>{(subjects ?? []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
          <label className="block text-xs font-medium">Trimestre<select name="term" className={input}><option value="1">T1</option><option value="2">T2</option><option value="3">T3</option></select></label>
          <label className="block text-xs font-medium">Titre<input required name="title" className={input} placeholder="Contrôle 1" /></label>
          <label className="block text-xs font-medium">Barème max<input type="number" step="0.25" min="0.25" max="20" name="max_score" defaultValue={20} className={input} /></label>
          <label className="block text-xs font-medium">Coeff.<input type="number" step="0.5" name="weight" defaultValue={1} className={input} /></label>
          <div className="sm:col-span-5 flex items-center gap-4">
            <label className="flex items-center gap-2 text-xs font-medium"><input type="checkbox" name="is_formative" /> Évaluation formative (exclue du bulletin)</label>
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Créer l'évaluation</button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {(evaluations ?? []).map((ev) => (
          <div key={ev.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{ev.title} · T{ev.term} {ev.is_formative ? '(Formatif)' : ''}</p>
              <p className="text-xs text-slate-500">Barème /{ev.max_score} · Coeff {ev.weight} · Statut : {ev.status}</p>
            </div>
            {ev.status !== 'locked' && (
              <form action={lockEvaluation}>
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="academic_year_id" value={activeYear?.id ?? ''} />
                <input type="hidden" name="id" value={ev.id} />
                <button type="submit" className="rounded bg-[#10243A] px-3 py-1 text-xs font-semibold text-white">Verrouiller</button>
              </form>
            )}
          </div>
        ))}
        {(evaluations ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune évaluation.</p>}
      </div>
    </div>
  );
}
