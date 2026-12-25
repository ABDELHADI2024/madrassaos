import { saveCalendarEvent } from './ph3-actions';
import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createTask, publishAnnouncement, sendMessage, updateTaskStatus } from './actions';

export const dynamic = 'force-dynamic';

export default async function CommunicationPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <p className="p-6">Aucun établissement accessible.</p>;

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  if (!hasEffectivePermission(effective, 'communication.read')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé (communication.read requis).</main>;
  }

  const canSend = hasEffectivePermission(effective, 'communication.send');
  const schoolId = ctx.school.id;

  const [{ data: announcements }, { data: tasks }, { data: classes }] = await Promise.all([
    ctx.db
      .from('messages')
      .select('id, subject, body, audience_scope, target_class_id, status, expires_at, created_at')
      .eq('school_id', schoolId)
      .eq('is_announcement', true)
      .order('created_at', { ascending: false })
      .limit(25),
    ctx.db
      .from('school_tasks')
      .select('id, title, due_date, status')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(20),
    ctx.db.from('classes').select('id, name').eq('school_id', schoolId).order('name'),
  ]);

  const calendar=await ctx.db.from('school_calendar_events').select('id,title,event_date,description,cancelled').eq('school_id',schoolId).order('event_date');
  const classMap = new Map((classes ?? []).map((c) => [c.id, c.name]));
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Communication &amp; Notifications</p>
          <h1 className="text-2xl font-bold text-[#10243A]">
            Annonces ciblées &amp; Tâches · {ctx.school.commercial_name ?? ctx.school.name}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/school/communication/messages?school=${schoolId}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Messagerie interne
          </Link>
          <Link href={`/school/communication/notifications?school=${schoolId}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Notifications &amp; Préférences
          </Link>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2">
        {ctx.schools.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${s.id === schoolId ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {canSend && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form action={sendMessage} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 className="font-semibold text-[#10243A]">Nouvelle annonce ciblée</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="return_path" value="/school/communication" />
            <input type="hidden" name="is_announcement" value="true" />
            <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
            <input type="hidden" name="recipient_user_id" />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-medium">
                Audience
                <select name="audience_scope" className={input}>
                  <option value="school">Tout l’établissement</option>
                  <option value="class">Classe spécifique</option>
                </select>
              </label>
              <label className="block text-xs font-medium">
                Classe (si ciblée)
                <select name="target_class_id" className={input}>
                  <option value="">—</option>
                  {(classes ?? []).map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-xs font-medium">
                Statut
                <select name="status" className={input}>
                  <option value="published">Publier immédiatement</option>
                  <option value="draft">Brouillon</option>
                </select>
              </label>
              <label className="block text-xs font-medium">
                Expiration (optionnelle)
                <input type="date" name="expires_at" className={input} />
              </label>
            </div>
            <label className="block text-xs font-medium">
              Objet
              <input required name="subject" className={input} placeholder="Réunion parents-professeurs" />
            </label>
            <label className="block text-xs font-medium">
              Message
              <textarea required name="body" rows={3} className={input} />
            </label>
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Enregistrer l’annonce
            </button>
          </form>

          <form action={createTask} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 className="font-semibold text-[#10243A]">Nouvelle tâche interne</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <label className="block text-xs font-medium">
              Titre
              <input required name="title" className={input} placeholder="Préparer conseils de classe" />
            </label>
            <label className="block text-xs font-medium">
              Échéance
              <input type="date" name="due_date" className={input} />
            </label>
            <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white">
              Créer la tâche
            </button>
          </form>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Annonces ({(announcements ?? []).length})</h2>
          {(announcements ?? []).map((m) => (
            <div key={m.id} className="space-y-1 rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[#10243A]">{m.subject}</p>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs">
                  {m.audience_scope === 'class' ? `Classe ${classMap.get(m.target_class_id ?? '') ?? ''}` : 'École'} · {m.status}
                </span>
              </div>
              <p className="text-xs text-slate-600">{m.body}</p>
              {m.status === 'draft' && canSend && (
                <form action={publishAnnouncement} className="pt-1">
                  <input type="hidden" name="school_id" value={schoolId} />
                  <input type="hidden" name="id" value={m.id} />
                  <button className="rounded bg-amber-600 px-2.5 py-1 text-xs text-white">Publier</button>
                </form>
              )}
            </div>
          ))}
          {(announcements ?? []).length === 0 && <p className="text-sm text-slate-400">Aucune annonce.</p>}
        </section>

        <section className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Tâches ({(tasks ?? []).length})</h2>
          {(tasks ?? []).map((t) => (
            <div key={t.id} className="flex items-center justify-between rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <div>
                <p className="font-semibold text-[#10243A]">{t.title}</p>
                <p className="text-xs text-slate-500">Statut : {t.status}</p>
              </div>
              {t.status !== 'done' && canSend && (
                <form action={updateTaskStatus}>
                  <input type="hidden" name="school_id" value={schoolId} />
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
      <section className="rounded-xl border bg-white p-5 space-y-3"><h2 className="font-semibold">Calendrier interne de l’établissement</h2>{calendar.error&&<p role="alert">Calendrier indisponible.</p>}
{canSend&&<form action={saveCalendarEvent} className="grid gap-2 sm:grid-cols-2"><input type="hidden" name="school_id" value={schoolId}/><label>Titre<input name="title" required maxLength={160} className={input}/></label><label>Date<input name="date" type="date" required className={input}/></label><label>Description<textarea name="description" maxLength={2000} className={input}/></label><button className="rounded bg-[#087F78] text-white p-2">Créer l’événement</button></form>}
{(calendar.data??[]).map(e=><div key={e.id} className="rounded border p-3"><p>{e.event_date} · {e.title} {e.cancelled?'— Annulé':''}</p><p>{e.description}</p>{canSend&&!e.cancelled&&<form action={saveCalendarEvent}><input type="hidden" name="school_id" value={schoolId}/><input type="hidden" name="id" value={e.id}/><button className="underline">Annuler</button></form>}</div>)}</section>
    </div>
  );
}



