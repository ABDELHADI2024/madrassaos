import Link from 'next/link';
import { sendMessage } from '../actions';
import { getTeacherPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

export default async function TeacherMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);

  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <main className="p-6 text-sm text-amber-800">Accès enseignant requis.</main>;

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;
  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;

  const [{ data: members }, { data: messages }] = await Promise.all([
    ctx.db
      .from('memberships')
      .select('user_id, profiles!inner(id, full_name, email), school_roles!memberships_role_id_fkey!inner(label)')
      .eq('school_id', schoolId)
      .eq('status', 'active')
      .neq('user_id', ctx.user.id)
      .limit(100),
    ctx.db
      .from('messages')
      .select('id, sender_user_id, recipient_user_id, subject, body, created_at')
      .eq('school_id', schoolId)
      .or(`sender_user_id.eq.${ctx.user.id},recipient_user_id.eq.${ctx.user.id}`)
      .order('created_at', { ascending: false })
      .limit(50),
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">Portail Enseignant · COM-TPO-04</p>
          <h1 className="text-2xl font-bold text-slate-900">Messagerie autorisée</h1>
        </div>
        <Link href={`/portal/teacher?${qs}`} className="text-sm text-teal-700 underline">
          ← Tableau de bord enseignant
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">Message envoyé.</p>}
      {q.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Nouveau message</h2>
        <form action={sendMessage} className="grid gap-3">
          <input type="hidden" name="school_id" value={schoolId} />
          <select name="recipient_user_id" required className="rounded-md border border-slate-300 px-3 py-2 text-sm">
            <option value="">Choisir un destinataire de l’établissement…</option>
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
          <input name="subject" required minLength={2} placeholder="Sujet" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
          <textarea name="body" required minLength={2} rows={3} placeholder="Votre message…" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
          <div>
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
              Envoyer
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Échanges ({(messages ?? []).length})</h2>
        </div>
        <div className="divide-y">
          {(messages ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun message.</p>}
          {(messages ?? []).map((msg) => (
            <div key={msg.id} className="px-5 py-3 text-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-slate-900">{msg.subject}</p>
                <span className="text-xs text-slate-400">
                  {msg.sender_user_id === ctx.user.id ? 'Envoyé' : 'Reçu'} · {new Date(msg.created_at).toLocaleString('fr-FR')}
                </span>
              </div>
              <p className="mt-1 text-slate-700">{msg.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}



