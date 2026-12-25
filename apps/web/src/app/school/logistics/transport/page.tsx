import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createTransportEnrollment, createTransportRoute } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LogisticsTransportPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  if (!(ctx.school.enabled_modules ?? []).includes('M07')) {
    return <main className="p-6 text-sm text-slate-500">Module Transport (M07) désactivé pour cet établissement.</main>;
  }

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  const canManage = (hasEffectivePermission(effective, 'transport.manage') || hasEffectivePermission(effective, 'logistics.manage'));
  const schoolId = ctx.school.id;

  const [{ data: routes }, { data: enrollments }, { data: students }] = await Promise.all([
    ctx.db.from('transport_routes').select('id, code, label, driver_name, vehicle_plate, capacity').eq('school_id', schoolId).order('code'),
    ctx.db.from('transport_enrollments').select('id, route_id, student_id, stop_name, active').eq('school_id', schoolId).limit(200),
    ctx.db.from('students').select('id, first_name, last_name').eq('school_id', schoolId).order('last_name').limit(300),
  ]);

  const studentMap = new Map((students ?? []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));
  const routeMap = new Map((routes ?? []).map((r) => [r.id, `${r.code} · ${r.label}`]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Transport (M07)</p>
          <h1 className="text-2xl font-bold text-slate-900">Circuits &amp; Inscriptions</h1>
        </div>
        <Link href={`/school/logistics?school=${schoolId}`} className="text-sm text-teal-700 underline">← Logistique</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <div className="grid gap-6 md:grid-cols-2">
          <form action={createTransportRoute} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Nouveau circuit</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input name="code" required placeholder="Code (ex: BUS-01)" className="rounded border px-3 py-2 text-sm" />
            <input name="label" required placeholder="Libellé trajet" className="rounded border px-3 py-2 text-sm" />
            <div className="grid grid-cols-3 gap-2">
              <input name="driver_name" placeholder="Chauffeur" className="rounded border px-3 py-2 text-sm" />
              <input name="vehicle_plate" placeholder="Immatriculation" className="rounded border px-3 py-2 text-sm" />
              <input type="number" min="1" name="capacity" defaultValue="30" className="rounded border px-3 py-2 text-sm" />
            </div>
            <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Créer circuit</button>
          </form>

          <form action={createTransportEnrollment} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Inscrire un élève</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <select name="route_id" required className="rounded border px-3 py-2 text-sm">
              <option value="">Circuit…</option>
              {(routes ?? []).map((r) => <option key={r.id} value={r.id}>{r.code} · {r.label}</option>)}
            </select>
            <select name="student_id" required className="rounded border px-3 py-2 text-sm">
              <option value="">Élève…</option>
              {(students ?? []).map((s) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}
            </select>
            <input name="stop_name" required placeholder="Arrêt" className="rounded border px-3 py-2 text-sm" />
            <button className="rounded bg-slate-800 px-4 py-2 text-sm text-white">Inscrire</button>
          </form>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Circuits ({(routes ?? []).length})</div>
          {(routes ?? []).length === 0 && <p className="p-5 text-sm text-slate-500">Aucun circuit.</p>}
          {(routes ?? []).map((r) => (
            <div key={r.id} className="px-5 py-3 text-sm">
              <p className="font-semibold">{r.code} · {r.label}</p>
              <p className="text-xs text-slate-500">Capacité {r.capacity} · {r.driver_name ?? '—'} · {r.vehicle_plate ?? '—'}</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Inscriptions ({(enrollments ?? []).length})</div>
          {(enrollments ?? []).length === 0 && <p className="p-5 text-sm text-slate-500">Aucune inscription.</p>}
          {(enrollments ?? []).map((e) => (
            <div key={e.id} className="flex justify-between px-5 py-3 text-sm">
              <span>{studentMap.get(e.student_id) ?? e.student_id}</span>
              <span className="text-xs text-slate-500">{routeMap.get(e.route_id) ?? '—'} · {e.stop_name}</span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}



