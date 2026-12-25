import Link from 'next/link';
import { getParentPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

/** SF003-L12 : transport scolaire de l'enfant (circuit configuré, lecture famille). */
export default async function ParentTransportPage({ searchParams }: { searchParams: Promise<{ school?: string; student?: string }> }) {
  const q = await searchParams;
  const ctx = await getParentPortalContext(q.student, q.school);
  if (!ctx.selectedChild) return <main className="mx-auto max-w-4xl p-6"><div className="rounded-xl border bg-white p-8"><h1 className="text-xl font-bold">Transport scolaire</h1><p className="mt-2 text-sm text-slate-500">Aucun enfant rattaché à votre compte.</p></div></main>;
  const child = ctx.selectedChild;
  const { data: enrollments } = await ctx.db
    .from('transport_enrollments')
    .select('id,stop_name,active,transport_routes!inner(code,label,driver_name,vehicle_plate)')
    .eq('school_id', child.school_id)
    .eq('student_id', child.id);
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Parents &amp; Familles (M14)</p>
        <h1 className="text-2xl font-bold text-slate-900">Transport de {child.first_name} {child.last_name}</h1>
        <Link href={`/portal/parent?student=${child.id}`} className="text-sm text-teal-700 underline">← Retour au suivi</Link>
      </header>
      <section className="rounded-xl border bg-white p-5">
        {(enrollments ?? []).length === 0 ? <p className="text-sm text-slate-500">Aucune inscription au transport.</p> : (
          <ul className="divide-y text-sm">{(enrollments ?? []).map((e) => { const r = (Array.isArray(e.transport_routes) ? e.transport_routes[0] : e.transport_routes) as { code: string; label: string; driver_name: string | null; vehicle_plate: string | null } | null; return <li key={e.id} className="flex justify-between py-2"><span><strong>{r?.label ?? r?.code ?? 'Circuit'}</strong> · Arrêt : {e.stop_name}</span><span className="text-slate-500">{e.active ? 'Actif' : 'Inactif'}{r?.driver_name ? ` · ${r.driver_name}` : ''}</span></li>; })}</ul>
        )}
      </section>
    </main>
  );
}



