import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function createHomework(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const class_id = String(formData.get('class_id') ?? '');
  const subject_id = String(formData.get('subject_id') ?? '');
  const title = String(formData.get('title') ?? '').trim();
  const instructions = String(formData.get('instructions') ?? '').trim();
  const due_at = String(formData.get('due_at') ?? '');

  const ctx = await requireSchoolPermission(school_id, 'homework.manage');
  const { db, user } = ctx;

  const { error } = await db.from('homework_assignments').insert({
    school_id,
    class_id,
    subject_id,
    teacher_user_id: user.id,
    title,
    instructions,
    due_at,
  });

  revalidatePath('/school/homework');
  redirect('/school/homework?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function HomeworkPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'homework.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: assignments }, { data: classes }, { data: subjects }] = await Promise.all([
    db.from('homework_assignments').select('id, title, instructions, due_at, class_id, subject_id').eq('school_id', school.id).order('due_at', { ascending: false }),
    db.from('classes').select('id, name').eq('school_id', school.id).order('name'),
    db.from('subjects').select('id, name').eq('school_id', school.id).order('name'),
  ]);

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Devoirs &amp; Cahier de texte · {school.commercial_name ?? school.name}</h1>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Devoir publié.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={createHomework} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-2">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Classe<select required name="class_id" className={input}>{(classes ?? []).map((c: { id: string; name: string }) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="block text-xs font-medium">Matière<select required name="subject_id" className={input}>{(subjects ?? []).map((s: { id: string; name: string }) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <label className="block text-xs font-medium">Titre<input required name="title" className={input} placeholder="Exercices chapitre 3" /></label>
        <label className="block text-xs font-medium">Échéance<input required type="datetime-local" name="due_at" className={input} /></label>
        <label className="block text-xs font-medium sm:col-span-2">Consignes<textarea required name="instructions" rows={2} className={input} /></label>
        <div className="sm:col-span-2">
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Publier le devoir</button>
        </div>
      </form>

      <div className="space-y-2">
        {(assignments ?? []).map((a: { id: string; title: string; due_at: string; instructions: string }) => (
          <div key={a.id} className="rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[#10243A]">{a.title}</p>
              <span className="text-xs text-slate-500">Pour le {new Date(a.due_at).toLocaleString('fr-FR')}</span>
            </div>
            <p className="mt-1 text-xs text-slate-600">{a.instructions}</p>
          </div>
        ))}
        {(assignments ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun devoir publié.</p>}
      </div>
    </div>
  );
}



