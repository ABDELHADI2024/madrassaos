import { requireSchoolContext } from '@/lib/school-context';
import { sendMessage, createTask, updateTaskStatus } from './actions';

export const dynamic = 'force-dynamic';

export default async function CommunicationPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, school } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const [{ data: messages }, { data: tasks }] = await Promise.all([
    db.from('messages').select('id, subject, body, is_announcement, created_at').eq('school_id', school.id).order('created_at', { ascending: false }).limit(20),
    db.from('school_tasks').select('id, title, due_date, status').eq('school_id', school.id).order('created_at', { ascending: false }).limit(20),
  ]);

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Communication &amp; Tâches · {school.commercial_name ?? school.name}</h1>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <form action={sendMessage} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Nouvelle annonce / message</h2>
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="is_announcement" value="true" />
          <label className="block text-xs font-medium">Objet<input required name="subject" className={input} placeholder="Réunion parents-professeurs" /></label>
          <label className="block text-xs font-medium">Message<textarea required name="body" rows={3} className={input} /></label>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Publier</button>
        </form>

        <form action={createTask} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Nouvelle tâche interne</h2>
          <input type="hidden" name="school_id" value={school.id} />
          <label className="block text-xs font-medium">Titre<input required name="title" className={input} placeholder="Préparer conseils de classe" /></label>
          <label className="block text-xs font-medium">Échéance<input type="date" name="due_date" className={input} /></label>
          <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white">Créer la tâche</button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Annonces &amp; Messages</h2>
          {(messages ?? []).map((m) => (
            <div key={m.id} className="rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <p className="font-semibold text-[#10243A]">{m.subject}</p>
              <p className="mt-1 text-xs text-slate-600">{m.body}</p>
            </div>
          ))}
          {(messages ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun message.</p>}
        </section>

        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Tâches</h2>
          {(tasks ?? []).map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <div>
                <p className="font-semibold text-[#10243A]">{t.title}</p>
                <p className="text-xs text-slate-500">Statut : {t.status}</p>
              </div>
              {t.status !== 'done' && (
                <form action={updateTaskStatus}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="id" value={t.id} />
                  <input type="hidden" name="status" value="done" />
                  <button type="submit" className="rounded bg-[#087F78] px-2.5 py-1 text-xs text-white">Terminer</button>
                </form>
              )}
            </div>
          ))}
          {(tasks ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune tâche.</p>}
        </section>
      </div>
    </div>
  );
}
