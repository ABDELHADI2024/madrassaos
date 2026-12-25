import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function addCompetency(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const student_id = String(formData.get('student_id') ?? '');
  const subject_id = String(formData.get('subject_id') ?? '');
  const term = String(formData.get('term') ?? 'T1');
  const competency_label = String(formData.get('competency_label') ?? '').trim();
  const level = String(formData.get('level') ?? 'acquired');

  const ctx = await requireSchoolPermission(school_id, 'grades.write');
  const { db, user } = ctx;

  const { error } = await db.from('competency_assessments').insert({
    school_id,
    student_id,
    subject_id,
    term,
    competency_label,
    level,
    assessed_by: user.id,
  });

  revalidatePath('/school/academics/competencies');
  redirect('/school/academics/competencies?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function CompetenciesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'grades.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: items }, { data: students }, { data: subjects }] = await Promise.all([
    db.from('competency_assessments').select('id, term, competency_label, level, student_id, subject_id, created_at').eq('school_id', school.id).order('created_at', { ascending: false }),
    db.from('students').select('id, first_name, last_name').eq('school_id', school.id).order('last_name'),
    db.from('subjects').select('id, name').eq('school_id', school.id).order('name'),
  ]);

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Évaluation par compétences · {school.commercial_name ?? school.name}</h1>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Compétence enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={addCompetency} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-5">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Élève<select required name="student_id" className={input}>{(students ?? []).map((s: { id: string; last_name: string; first_name: string }) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}</select></label>
        <label className="block text-xs font-medium">Matière<select required name="subject_id" className={input}>{(subjects ?? []).map((s: { id: string; name: string }) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <label className="block text-xs font-medium">Trimestre<select name="term" className={input}><option value="T1">T1</option><option value="T2">T2</option><option value="T3">T3</option></select></label>
        <label className="block text-xs font-medium">Compétence<input required name="competency_label" className={input} placeholder="Résolution de problèmes" /></label>
        <label className="block text-xs font-medium">Niveau<select name="level" className={input}><option value="not_acquired">Non acquise</option><option value="in_progress">En cours</option><option value="acquired">Acquise</option><option value="mastered">Maîtrisée</option></select></label>
        <div className="sm:col-span-5">
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Enregistrer</button>
        </div>
      </form>

      <div className="space-y-2">
        {(items ?? []).map((c: { id: string; term: string; competency_label: string; level: string }) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <span className="font-medium text-[#10243A]">{c.term} · {c.competency_label}</span>
            <span className="rounded-full bg-[#F4F7FB] px-2.5 py-0.5 text-xs font-semibold text-[#087F78]">{c.level}</span>
          </div>
        ))}
        {(items ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune évaluation par compétence.</p>}
      </div>
    </div>
  );
}



