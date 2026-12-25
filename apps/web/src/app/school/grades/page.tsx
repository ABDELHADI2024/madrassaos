import { requireSchoolPermission } from '@/lib/rbac';
import { createGradeEntry } from '@/app/school/academics/actions';
import { generateReportCard, publishReportCard } from './actions';

export const dynamic = 'force-dynamic';

export default async function GradesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'grades.read', 'read');
  const { db, school, activeYear } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: evaluations }, { data: students }, { data: classes }, { data: snapshots }] = await Promise.all([
    db.from('evaluations').select('id, title, term, status, class_id').eq('school_id', school.id).order('created_at', { ascending: false }),
    db.from('students').select('id, first_name, last_name, student_number').eq('school_id', school.id).order('last_name'),
    db.from('classes').select('id, name').eq('school_id', school.id).order('name'),
    db.from('report_card_snapshots').select('id, student_id, term, version, general_average, class_rank, is_published_to_family, visa_signed_at').eq('school_id', school.id).order('created_at', { ascending: false }),
  ]);

  const studentMap = new Map((students ?? []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Notes C05 &amp; Bulletins Versionnés · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Saisie des notes (numérique / absent / dispensé), génération de clichés et visa direction.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <form action={createGradeEntry} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Saisir une note</h2>
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={activeYear?.id ?? ''} />
          <label className="block text-xs font-medium">Évaluation<select required name="evaluation_id" className={input}>{(evaluations ?? []).map((ev) => <option key={ev.id} value={ev.id}>{ev.title} (T{ev.term})</option>)}</select></label>
          <label className="block text-xs font-medium">Élève<select required name="student_id" className={input}>{(students ?? []).map((s) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}</select></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Statut<select name="special_status" className={input}><option value="numeric">Note numérique</option><option value="absent">Absent</option><option value="exempt">Dispensé</option></select></label>
            <label className="block text-xs font-medium">Note (/20)<input type="number" step="0.25" min="0" max="20" name="score" className={input} placeholder="15.5" /></label>
          </div>
          <label className="block text-xs font-medium">Appréciation<input name="comment" className={input} placeholder="Très bien" /></label>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Enregistrer la note</button>
        </form>

        {activeYear && (
          <form action={generateReportCard} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 className="font-semibold text-[#10243A]">Générer un cliché de bulletin</h2>
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={activeYear.id} />
            <label className="block text-xs font-medium">Classe<select required name="class_id" className={input}>{(classes ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label className="block text-xs font-medium">Élève<select required name="student_id" className={input}>{(students ?? []).map((s) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}</select></label>
            <label className="block text-xs font-medium">Trimestre<select name="term" className={input}><option value="1">Trimestre 1</option><option value="2">Trimestre 2</option><option value="3">Trimestre 3</option></select></label>
            <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white">Générer cliché V+</button>
          </form>
        )}
      </div>

      <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="font-semibold text-[#10243A]">Bulletins générés</h2>
        {(snapshots ?? []).map((sn) => (
          <div key={sn.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DCE4ED] p-3 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{studentMap.get(sn.student_id) ?? 'Élève'} · T{sn.term} (V{sn.version})</p>
              <p className="text-xs text-slate-500">Moyenne: {sn.general_average}/20 · Rang: {sn.class_rank ?? '—'} · {sn.is_published_to_family ? 'Publié famille' : 'Brouillon'}</p>
            </div>
            {!sn.visa_signed_at && (
              <form action={publishReportCard}>
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="academic_year_id" value={activeYear?.id ?? ''} />
                <input type="hidden" name="snapshot_id" value={sn.id} />
                <button type="submit" className="rounded bg-[#087F78] px-3 py-1 text-xs font-semibold text-white">Signer Visa &amp; Publier</button>
              </form>
            )}
          </div>
        ))}
        {(snapshots ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun bulletin généré.</p>}
      </section>
    </div>
  );
}



