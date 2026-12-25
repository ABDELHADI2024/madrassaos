import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { saveMaintenance } from './maintenance-actions';
import { createFacility, createInventoryItem, recordStockMovement } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LogisticsFacilitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  const canManage = hasEffectivePermission(effective, 'logistics.manage');
  const schoolId = ctx.school.id;

  const [{ data: facilities }, { data: inventory }, { data: movements }] = await Promise.all([
    ctx.db.from('logistics_facilities').select('id, name, type, capacity, condition_status, location').eq('school_id', schoolId).order('name'),
    ctx.db.from('logistics_inventory').select('id, item_code, label, category, quantity_on_hand, min_alert_threshold, location').eq('school_id', schoolId).order('label'),
    ctx.db.from('logistics_movements').select('id, inventory_id, movement_type, quantity, notes, created_at').eq('school_id', schoolId).order('created_at', { ascending: false }).limit(30),
  ]);

  const maintenance = await ctx.db.from('facility_maintenance_requests').select('id,facility_id,description,priority,status,created_at,resolved_at').eq('school_id',schoolId).order('created_at',{ascending:false});
  const invMap = new Map((inventory ?? []).map((i) => [i.id, i.label]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Logistique</p>
          <h1 className="text-2xl font-bold text-slate-900">Installations, Inventaire &amp; Mouvements</h1>
        </div>
        <Link href={`/school/logistics?school=${schoolId}`} className="text-sm text-teal-700 underline">← Logistique</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <div className="grid gap-6 md:grid-cols-3">
          <form action={createFacility} className="grid gap-2 rounded-xl border bg-white p-4 text-sm">
            <h2 className="font-semibold">Nouvelle installation</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input name="name" required placeholder="Nom (ex: Labo Physique)" className="rounded border px-2 py-1.5" />
            <input name="type" required placeholder="Type (salle, terrain…)" className="rounded border px-2 py-1.5" />
            <input type="number" name="capacity" placeholder="Capacité" className="rounded border px-2 py-1.5" />
            <button className="rounded bg-teal-700 px-3 py-1.5 text-white">Ajouter</button>
          </form>

          <form action={createInventoryItem} className="grid gap-2 rounded-xl border bg-white p-4 text-sm">
            <h2 className="font-semibold">Nouvel article stock</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input name="item_code" required placeholder="Code (ex: MAT-01)" className="rounded border px-2 py-1.5" />
            <input name="label" required placeholder="Désignation" className="rounded border px-2 py-1.5" />
            <input type="number" min="0" name="quantity_on_hand" defaultValue="0" placeholder="Stock initial" className="rounded border px-2 py-1.5" />
            <button className="rounded bg-teal-700 px-3 py-1.5 text-white">Créer article</button>
          </form>

          <form action={recordStockMovement} className="grid gap-2 rounded-xl border bg-white p-4 text-sm">
            <h2 className="font-semibold">Mouvement de stock</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <select name="inventory_id" required className="rounded border px-2 py-1.5">
              <option value="">Article…</option>
              {(inventory ?? []).map((i) => <option key={i.id} value={i.id}>{i.label} ({i.quantity_on_hand})</option>)}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select name="movement_type" className="rounded border px-2 py-1.5">
                <option value="in">Entrée</option>
                <option value="out">Sortie</option>
              </select>
              <input type="number" min="1" name="quantity" required placeholder="Qté" className="rounded border px-2 py-1.5" />
            </div>
            <input name="notes" placeholder="Motif" className="rounded border px-2 py-1.5" />
            <button className="rounded bg-slate-800 px-3 py-1.5 text-white">Valider</button>
          </form>
        </div>
      )}

      <section className="rounded-xl border bg-white p-4 space-y-3">
        <h2 className="font-semibold">Maintenance des installations</h2>
        {maintenance.error ? <p role="alert">Impossible de charger les demandes.</p> : <>
        {canManage && <form action={saveMaintenance} className="grid gap-2 md:grid-cols-2">
          <input type="hidden" name="school_id" value={schoolId}/>
          <label>Installation<select name="facility_id" required className="w-full rounded border p-2"><option value="">Choisir</option>{(facilities??[]).map(f=><option key={f.id} value={f.id}>{f.name}</option>)}</select></label>
          <label>Priorité<select name="priority" className="w-full rounded border p-2"><option value="normal">Normale</option><option value="urgent">Urgente</option></select></label>
          <label>Description<textarea name="description" required minLength={5} maxLength={2000} className="w-full rounded border p-2"/></label>
          <button className="rounded bg-teal-700 px-3 py-1.5 text-white">Créer la demande</button>
        </form>}
        {(maintenance.data??[]).length===0&&<p>Aucune demande.</p>}
        {(maintenance.data??[]).map(m=><div key={m.id} className="rounded border p-3">
          <p className="font-medium">{(facilities??[]).find(f=>f.id===m.facility_id)?.name??m.facility_id} · {m.priority} · {m.status}</p><p>{m.description}</p><p>{m.created_at} {m.resolved_at??''}</p>
          {canManage&&m.status!=='resolved'&&<form action={saveMaintenance}><input type="hidden" name="school_id" value={schoolId}/><input type="hidden" name="id" value={m.id}/><input type="hidden" name="status" value={m.status==='open'?'in_progress':'resolved'}/><button className="rounded border px-3 py-1.5">{m.status==='open'?'Prendre en charge':'Résoudre'}</button></form>}
        </div>)}</>}
      </section>
      <div className="grid gap-6 md:grid-cols-3">
        <section className="rounded-xl border bg-white divide-y">
          <div className="px-4 py-3 font-semibold">Installations ({(facilities ?? []).length})</div>
          {(facilities ?? []).map((f) => (
            <div key={f.id} className="px-4 py-2.5 text-sm">
              <p className="font-medium">{f.name}</p>
              <p className="text-xs text-slate-500">{f.type} · {f.condition_status}</p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white divide-y">
          <div className="px-4 py-3 font-semibold">Inventaire ({(inventory ?? []).length})</div>
          {(inventory ?? []).map((i) => (
            <div key={i.id} className="flex justify-between px-4 py-2.5 text-sm">
              <span>{i.label} ({i.item_code})</span>
              <span className="font-semibold">{i.quantity_on_hand}</span>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white divide-y">
          <div className="px-4 py-3 font-semibold">Mouvements ({(movements ?? []).length})</div>
          {(movements ?? []).map((m) => (
            <div key={m.id} className="px-4 py-2.5 text-sm">
              <p>{invMap.get(m.inventory_id) ?? '—'} · {m.movement_type} ({m.quantity})</p>
              {m.notes && <p className="text-xs text-slate-500">{m.notes}</p>}
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}



