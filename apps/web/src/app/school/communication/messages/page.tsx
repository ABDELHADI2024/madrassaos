import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { markMessageRead, reportMessage, reviewMessageReport, sendMessage } from '../actions';

export const dynamic = 'force-dynamic';

export default async function CommunicationMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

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
  const isMgmt =
    effective.isPrivileged ||
    effective.roleCodes.some((c) => ['director', 'pedagogic_director', 'school_admin'].includes(c));
  const schoolId = ctx.school.id;

  const [{ data: members }, { data: messages }, { data: reports }] = await Promise.all([
    ctx.db
      .from('memberships')
      .select('user_id, profiles!inner(id, full_name, email), school_roles!memberships_role_id_fkey!inner(label)')
      .eq('school_id', schoolId)
      .eq('status', 'active')
      .neq('user_id', ctx.user.id)
      .limit(100),
    ctx.db
      .from('messages')
      .select('id, sender_user_id, recipient_user_id, subject, body, read_at, created_at')
      .eq('school_id', schoolId)
      .eq('is_announcement', false)
      .or(`sender_user_id.eq.${ctx.user.id},recipient_user_id.eq.${ctx.user.id}`)
      .order('created_at', { ascending: false })
      .limit(50),
    isMgmt
      ? ctx.db
          .from('message_reports')
          .select('id, message_id, reason, status, created_at')
          .eq('school_id', schoolId)
          .order('created_at', { ascending: false })
          .limit(30)
      : Promise.resolve({ data: [] }),
  ]);

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Messagerie interne (COM-MSG)</p>
          <h1 className="text-2xl font-bold text-slate-900">Messages privés &amp; Modération</h1>
        </div>
        <Link href={`/school/communication?school=${schoolId}`} className="text-sm text-teal-700 underline">
          ← Communication
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {canSend && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Envoyer un message privé</h2>
          <form action={sendMessage} className="grid gap-3">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="return_path" value="/school/communication/messages" />
            <input type="hidden" name="is_announcement" value="false" />
            <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
            <select name="recipient_user_id" required className="rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="">Choisir un membre actif de l’établissement…</option>
              {(members ?? []).map((m) => {
                const p = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
                const r = Array.isArray(m.school_roles) ? m.school_roles[0] : m.school_roles;
                return (
                  <option key={m.user_id} value={m.user_id}>
                    {p?.full_name || p?.email || m.user_id} ({(r as { label?: string } | undefined)?.label ?? 'Membre'})
                  </option>
                );
              })}
            </select>
            <input name="subject" required minLength={2} placeholder="Objet" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <textarea name="body" required rows={3} placeholder="Votre message…" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <div>
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white">
                Envoyer
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Boîte de réception &amp; envoyés ({(messages ?? []).length})</h2>
        </div>
        <div className="divide-y">
          {(messages ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun message privé.</p>}
          {(messages ?? []).map((msg) => {
            const isRecipient = msg.recipient_user_id === ctx.user.id;
            return (
              <div key={msg.id} className="space-y-2 px-5 py-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900">
                    {msg.subject}
                    {isRecipient && !msg.read_at && (
                      <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Non lu</span>
                    )}
                  </p>
                  <span className="text-xs text-slate-400">
                    {isRecipient ? 'Reçu' : 'Envoyé'} · {new Date(msg.created_at).toLocaleString('fr-FR')}
                  </span>
                </div>
                <p className="text-slate-700">{msg.body}</p>
                <div className="flex flex-wrap items-center gap-3">
                  {isRecipient && !msg.read_at && (
                    <form action={markMessageRead}>
                      <input type="hidden" name="school_id" value={schoolId} />
                      <input type="hidden" name="id" value={msg.id} />
                      <button className="rounded bg-slate-800 px-2.5 py-1 text-xs text-white">Marquer comme lu</button>
                    </form>
                  )}
                  <form action={reportMessage} className="flex gap-1">
                    <input type="hidden" name="school_id" value={schoolId} />
                    <input type="hidden" name="message_id" value={msg.id} />
                    <input name="reason" required minLength={3} placeholder="Motif signalement" className="w-36 rounded border px-2 py-1 text-xs" />
                    <button className="rounded border border-red-300 px-2 py-1 text-xs text-red-700">Signaler</button>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {isMgmt && (reports ?? []).length > 0 && (
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="border-b px-5 py-3">
            <h2 className="text-lg font-semibold">File de modération ({(reports ?? []).length})</h2>
          </div>
          <div className="divide-y">
            {(reports ?? []).map((rep) => (
              <div key={rep.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                <div>
                  <p className="font-medium">Signalement : {rep.reason}</p>
                  <p className="text-xs text-slate-500">Statut : {rep.status}</p>
                </div>
                {rep.status === 'pending' && (
                  <div className="flex gap-2">
                    <form action={reviewMessageReport}>
                      <input type="hidden" name="school_id" value={schoolId} />
                      <input type="hidden" name="id" value={rep.id} />
                      <input type="hidden" name="status" value="reviewed" />
                      <button className="rounded bg-teal-700 px-3 py-1 text-xs text-white">Traiter</button>
                    </form>
                    <form action={reviewMessageReport}>
                      <input type="hidden" name="school_id" value={schoolId} />
                      <input type="hidden" name="id" value={rep.id} />
                      <input type="hidden" name="status" value="dismissed" />
                      <button className="rounded bg-slate-200 px-3 py-1 text-xs text-slate-800">Classer</button>
                    </form>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}



