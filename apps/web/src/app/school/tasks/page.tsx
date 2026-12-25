import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createTask, updateTaskStatus } from './actions';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  open: 'Ouverte',
  in_progress: 'En cours',
  blocked: 'Bloquée',
  done: 'Terminée',
  cancelled: 'Annulée',
};

const PRIORITY_LABELS: Record<string, string> = {
  low: 'Basse',
  normal: 'Normale',
  high: 'Haute',
  urgent: 'Urgente',
};

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db
    .from('schools')
    .select('id, commercial_name')
    .order('commercial_name');

  const school = schools?.find((s) => s.id === q.school) ?? schools?.[0];
  if (!school) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun établissement accessible.</p>
      </main>
    );
  }

  const { data: tasks, error: tasksError } = await db
    .from('school_tasks')
    .select('id, title, description, status, priority, due_at, assignee_user_id, created_at, completed_at, escalated_at')
    .eq('school_id', school.id)
    .order('created_at', { ascending: false })
    .limit(100);

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Gouvernance</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Tâches & workflows</h1>
        <p className="mt-1 text-sm text-slate-500">
          GOV-TSK — Tâches manuelles, échéances, escalades (workflows configurables : évolution progressive)
        </p>
      </header>

      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {q.error}
        </p>
      )}
      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Enregistrement effectué.
        </p>
      )}
      {tasksError && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Table <code>school_tasks</code> indisponible ou non migrée : {tasksError.message}. Appliquer la migration
          <code className="mx-1">20261202093000_school_tasks_workflows.sql</code> sur DEV.
        </p>
      )}

      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${
              s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white hover:bg-slate-50'
            }`}
          >
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Nouvelle tâche</h2>
        <form action={createTask} className="grid gap-3 md:grid-cols-2">
          <input type="hidden" name="school_id" value={school.id} />
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-500">Titre</label>
            <input
              name="title"
              required
              minLength={3}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              placeholder="Ex. Valider les bulletins du trimestre"
            />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-medium text-slate-500">Description</label>
            <textarea
              name="description"
              rows={2}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Priorité</label>
            <select name="priority" defaultValue="normal" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="low">Basse</option>
              <option value="normal">Normale</option>
              <option value="high">Haute</option>
              <option value="urgent">Urgente</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Échéance</label>
            <input type="datetime-local" name="due_at" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
              Créer la tâche
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-3">
          <h2 className="text-lg font-semibold">Liste des tâches</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {(tasks || []).length === 0 && (
            <p className="p-6 text-sm text-slate-500">Aucune tâche pour cet établissement.</p>
          )}
          {(tasks || []).map((t) => (
            <div key={t.id} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
              <div>
                <p className="font-medium text-slate-900">{t.title}</p>
                {t.description && <p className="mt-0.5 text-sm text-slate-600">{t.description}</p>}
                <p className="mt-1 text-xs text-slate-400">
                  Priorité : {PRIORITY_LABELS[t.priority] || t.priority}
                  {t.due_at ? ` · Échéance : ${new Date(t.due_at).toLocaleString('fr-FR')}` : ''}
                  {t.escalated_at ? ' · Escaladée' : ''}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                  {STATUS_LABELS[t.status] || t.status}
                </span>
                {t.status !== 'done' && t.status !== 'cancelled' && (
                  <div className="flex gap-1">
                    {t.status === 'open' && (
                      <form action={updateTaskStatus}>
                        <input type="hidden" name="school_id" value={school.id} />
                        <input type="hidden" name="id" value={t.id} />
                        <input type="hidden" name="status" value="in_progress" />
                        <button type="submit" className="rounded border px-2 py-1 text-xs hover:bg-slate-50">Démarrer</button>
                      </form>
                    )}
                    <form action={updateTaskStatus}>
                      <input type="hidden" name="school_id" value={school.id} />
                      <input type="hidden" name="id" value={t.id} />
                      <input type="hidden" name="status" value="blocked" />
                      <button type="submit" className="rounded border px-2 py-1 text-xs hover:bg-amber-50">Bloquer</button>
                    </form>
                    <form action={updateTaskStatus}>
                      <input type="hidden" name="school_id" value={school.id} />
                      <input type="hidden" name="id" value={t.id} />
                      <input type="hidden" name="status" value="done" />
                      <button type="submit" className="rounded border border-green-600 px-2 py-1 text-xs text-green-700 hover:bg-green-50">Terminer</button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}



