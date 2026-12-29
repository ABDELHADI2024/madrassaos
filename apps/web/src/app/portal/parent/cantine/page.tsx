import Link from 'next/link';
import { ParentChildSwitcher, ParentPortalEmptyState, ParentUnauthorizedBanner } from '../child-switcher';
import { getParentPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

/** SF003-L12 : cantine — menus à venir et réservations de l'enfant. */
export default async function ParentCanteenPage({ searchParams }: { searchParams: Promise<{ student?: string }> }) {
  const q = await searchParams;
  const ctx = await getParentPortalContext(q.student);
  if (!ctx.selectedChild) {
    return (
      <ParentPortalEmptyState
        title="Cantine"
        moduleBlocked={ctx.moduleBlocked}
        unauthorizedRequest={ctx.unauthorizedRequest}
      />
    );
  }
  const child = ctx.selectedChild;
  const today = new Date().toISOString().slice(0, 10);
  const [{ data: menus, error: menusError }, { data: reservations, error: reservationsError }] = await Promise.all([
    ctx.db.from('canteen_menus').select('id,menu_date,title,items').eq('school_id', child.school_id).gte('menu_date', today).order('menu_date').limit(10),
    ctx.db.from('canteen_reservations').select('id,service_date,status').eq('school_id', child.school_id).eq('student_id', child.id).order('service_date', { ascending: false }).limit(15),
  ]);
  const menuRows = menusError ? [] : (menus ?? []);
  const reservationRows = reservationsError ? [] : (reservations ?? []);
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Parents &amp; Familles (M14)</p>
        <h1 className="text-2xl font-bold text-slate-900">Cantine de {child.first_name} {child.last_name}</h1>
        <Link href={`/portal/parent?student=${child.id}`} className="text-sm text-teal-700 underline">← Retour au suivi</Link>
      </header>
      <ParentUnauthorizedBanner unauthorizedRequest={ctx.unauthorizedRequest} />
      <ParentChildSwitcher
        items={ctx.children}
        selectedId={child.id}
        hrefFor={(studentId) => `/portal/parent/cantine?student=${studentId}`}
      />
      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">Menus à venir</h2>
        {menuRows.length === 0 ? <p className="mt-2 text-sm text-slate-500">Aucun menu publié.</p> : (
          <ul className="mt-2 divide-y text-sm">{menuRows.map((m) => <li key={m.id} className="py-2"><strong>{m.menu_date}</strong> — {m.title} <span className="text-slate-500">{m.items}</span></li>)}</ul>
        )}
      </section>
      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-semibold">Réservations</h2>
        {reservationRows.length === 0 ? <p className="mt-2 text-sm text-slate-500">Aucune réservation.</p> : (
          <ul className="mt-2 divide-y text-sm">{reservationRows.map((r) => <li key={r.id} className="flex justify-between py-2"><span>{r.service_date}</span><span className="rounded bg-slate-100 px-2 py-0.5 text-xs">{r.status}</span></li>)}</ul>
        )}
      </section>
    </main>
  );
}
