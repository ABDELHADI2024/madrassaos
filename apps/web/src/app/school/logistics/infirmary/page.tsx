import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createInfirmaryVisit } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LogisticsInfirmaryPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  const canManage = (hasEffectivePermission(effective, 'health.manage') || hasEffectivePermission(effective, 'logistics.manage'));
  if (!canManage && !effective.isPrivileged) {
    return <main className="p-6 text-sm text-amber-800">Accès restreint aux données médicales scolaires.</main>;
  }

  const schoolId = ctx.school.id;

  const [{ data: visits }, { data: students }] = await Promise.all([
    ctx.db.from('logistics_infirmary').select('id, student_id, visit_date, reason, treatment, status').eq('school_id', schoolId).order('visit_date', { ascending: false }).limit(50),
    ctx.db.from('students').select('id, first_name, last_name').eq('school_id', schoolId).order('last_name').limit(300),
  ]);

  const studentMap = new Map((students ?? []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Infirmerie (accès restreint)</p>
          <h1 className="text-2xl font-bold text-slate-900">Passages &amp; Soins</h1>
        </div>
        <Link href={`/school/logistics?school=${schoolId}`} className="text-sm text-teal-700 underline">← Logistique</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Passage enregistré.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <form action={createInfirmaryVisit} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-5">
          <input type="hidden" name="school_id" value={schoolId} />
          <select name="student_id" required className="rounded border px-3 py-2 text-sm">
            <option value="">Élève…</option>
            {(students ?? []).map((s) => <option key={s.id} value={s.id}>{s.last_name} {s.first_name}</option>)}
          </select>
          <input type="date" name="visit_date" defaultValue={new Date().toISOString().slice(0, 10)} required className="rounded border px-3 py-2 text-sm" />
          <input name="reason" required placeholder="Motif" className="rounded border px-3 py-2 text-sm" />
          <input name="treatment" placeholder="Soin / Orientation" className="rounded border px-3 py-2 text-sm" />
          <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Enregistrer</button>
        </form>
      )}

      <section className="rounded-xl border bg-white divide-y">
        {(visits ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun passage enregistré.</p>}
        {(visits ?? []).map((v) => (
          <div key={v.id} className="flex justify-between px-5 py-3 text-sm">
            <div>
              <p className="font-semibold">{v.student_id ? studentMap.get(v.student_id) ?? 'Élève' : 'Personnel'} · {v.reason}</p>
              {v.treatment && <p className="text-xs text-slate-500">{v.treatment}</p>}
            </div>
            <span className="text-xs text-slate-500">{v.visit_date} · {v.status}</span>
          </div>
        ))}
      </section>
    </main>
  );
}



