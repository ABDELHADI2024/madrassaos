import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { markNotificationRead, queueNotification, updateNotificationPreference } from '../actions';

export const dynamic = 'force-dynamic';

const CHANNELS = ['in_app', 'email', 'sms', 'push'] as const;
const CATEGORIES = ['absence_late', 'finance_due', 'payment_receipt', 'announcement', 'homework', 'info'] as const;

export default async function CommunicationNotificationsPage({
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
  const schoolId = ctx.school.id;

  const [{ data: logs }, { data: reads }, { data: prefs }] = await Promise.all([
    ctx.db
      .from('notifications_log')
      .select('id, type, channel, delivery_status, retry_count, message, created_at')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(50),
    ctx.db
      .from('notification_reads')
      .select('notification_id')
      .eq('user_id', ctx.user.id),
    ctx.db
      .from('notification_preferences')
      .select('channel, category, enabled')
      .eq('school_id', schoolId)
      .eq('user_id', ctx.user.id),
  ]);

  const readIds = new Set((reads ?? []).map((r) => r.notification_id));
  const prefMap = new Map((prefs ?? []).map((p) => [`${p.channel}:${p.category}`, p.enabled]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Notifications (COM-NTF)</p>
          <h1 className="text-2xl font-bold text-slate-900">Journal d’envoi &amp; Préférences</h1>
          <p className="text-xs text-slate-500">Mode sandbox sans envoi SMS/Email externe réel · Respect opt-out</p>
        </div>
        <Link href={`/school/communication?school=${schoolId}`} className="text-sm text-teal-700 underline">
          ← Communication
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Mes préférences de notification</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((ch) => (
            <div key={ch} className="space-y-2 rounded-lg border p-3 text-xs">
              <p className="font-semibold uppercase text-slate-800">Canal : {ch}</p>
              {CATEGORIES.map((cat) => {
                const enabled = prefMap.get(`${ch}:${cat}`) ?? true;
                return (
                  <form key={`${ch}-${cat}`} action={updateNotificationPreference} className="flex items-center justify-between gap-2">
                    <input type="hidden" name="school_id" value={schoolId} />
                    <input type="hidden" name="channel" value={ch} />
                    <input type="hidden" name="category" value={cat} />
                    <input type="hidden" name="enabled" value={enabled ? 'false' : 'true'} />
                    <span>{cat}</span>
                    <button
                      type="submit"
                      className={`rounded px-2 py-0.5 font-medium ${enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}
                    >
                      {enabled ? 'Activé' : 'Désactivé'}
                    </button>
                  </form>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {canSend && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Émettre une notification (sandbox)</h2>
          <form action={queueNotification} className="grid gap-3 sm:grid-cols-4">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
            <select name="channel" className="rounded border border-slate-300 px-3 py-2 text-sm">
              <option value="in_app">In-App</option>
              <option value="email">Email (sandbox)</option>
              <option value="sms">SMS (sandbox)</option>
              <option value="push">Push (sandbox)</option>
            </select>
            <select name="category" className="rounded border border-slate-300 px-3 py-2 text-sm">
              <option value="announcement">Annonce</option>
              <option value="absence_late">Absence / Retard</option>
              <option value="finance_due">Échéance finance</option>
              <option value="info">Information</option>
            </select>
            <input name="message" required minLength={2} placeholder="Contenu notification" className="rounded border border-slate-300 px-3 py-2 text-sm sm:col-span-2" />
            <div className="sm:col-span-4">
              <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white">
                Journaliser / Envoyer
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Journal des notifications ({(logs ?? []).length})</h2>
        </div>
        <div className="divide-y">
          {(logs ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune notification journalisée.</p>}
          {(logs ?? []).map((n) => {
            const isRead = readIds.has(n.id);
            return (
              <div key={n.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                <div>
                  <p className="font-medium text-slate-900">{n.message}</p>
                  <p className="text-xs text-slate-500">
                    {n.type} · canal {n.channel} · statut <strong>{n.delivery_status}</strong> · tentatives {n.retry_count} ·{' '}
                    {new Date(n.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
                {!isRead ? (
                  <form action={markNotificationRead}>
                    <input type="hidden" name="school_id" value={schoolId} />
                    <input type="hidden" name="notification_id" value={n.id} />
                    <button className="rounded bg-slate-800 px-2.5 py-1 text-xs text-white">Marquer lu</button>
                  </form>
                ) : (
                  <span className="text-xs text-emerald-700">Lu</span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}



