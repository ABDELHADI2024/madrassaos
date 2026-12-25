import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createCanteenMenu, createCanteenReservation, recordConsumption } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LogisticsCanteenPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  if (!(ctx.school.enabled_modules ?? []).includes('M08')) {
    return <main className="p-6 text-sm text-slate-500">Module Cantine (M08) désactivé.</main>;
  }

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  const canManage = (hasEffectivePermission(effective, 'canteen.manage') || hasEffectivePermission(effective, 'logistics.manage'));
  const schoolId = ctx.school.id;

  const [{ data: menus }, { data: reservations }, { data: students }] = await Promise.all([
    ctx.db.from('canteen_menus').select('id, menu_date, title, items').eq('school_id', schoolId).order('menu_date', { ascending: false }).limit(30),
    ctx.db.from('canteen_reservations').select('id, student_id, service_date, status').eq('school_id', schoolId).order('service_date', { ascending: false }).limit(100),
    ctx.db.from('students').select('id, first_name, last_name').eq('school_id', schoolId).order('last_name').limit(300),
  ]);

  const studentMap = new Map((students ?? []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Cantine (M08)</p>
          <h1 className="text-2xl font-bold text-slate-900">Menus &amp; Réservations</h1>
        </div>
        <Link href={`/school/logistics?school=${schoolId}`} className="text-sm text-teal-700 underline">← Logistique</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <div className="grid gap-6 md:grid-cols-2">
          <form action={createCanteenMenu} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Menu du jour</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="date" name="menu_date" required className="rounded border px-3 py-2 text-sm" />
            <input name="title" required placeholder="Titre du menu" className="rounded border px-3 py-2 text-sm" />
            <input name="items" placeholder="Plats séparés par virgule" className="rounded border px-3 py-2 text-sm" />
            <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Enregistrer menu</button>
          </form>

          <form action={createCanteenReservation} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Réserver un repas</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <select name="student_id" required className="rounded border px-3 py-2 text-sm">
              <option value="">Élève…</option>
              {(students ?? []).map((s) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}
            </select>
            <input type="date" name="service_date" required className="rounded border px-3 py-2 text-sm" />
            <button className="rounded bg-slate-800 px-4 py-2 text-sm text-white">Réserver</button>
          </form>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Menus ({(menus ?? []).length})</div>
          {(menus ?? []).map((m) => (
            <div key={m.id} className="px-5 py-3 text-sm">
              <p className="font-semibold">{m.menu_date} · {m.title}</p>
              <p className="text-xs text-slate-500">{Array.isArray(m.items) ? m.items.join(', ') : ''}</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Réservations ({(reservations ?? []).length})</div>
          {(reservations ?? []).map((r) => (
            <div key={r.id} className="flex items-center justify-between px-5 py-3 text-sm">
              <span>{studentMap.get(r.student_id) ?? r.student_id} · {r.service_date} ({r.status})</span>
              {canManage && r.status === 'reserved' && (
                <form action={recordConsumption}>
                  <input type="hidden" name="school_id" value={schoolId} />
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="status" value="consumed" />
                  <button className="rounded bg-emerald-700 px-2.5 py-1 text-xs text-white">Servi</button>
                </form>
              )}
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}



