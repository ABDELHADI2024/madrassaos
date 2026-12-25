import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createQualification } from '../actions';

export const dynamic = 'force-dynamic';

export default async function HrQualificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  if (!hasEffectivePermission(effective, 'hr.read') && !hasEffectivePermission(effective, 'hr.manage')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé.</main>;
  }
  if (!(ctx.school.enabled_modules ?? []).includes('M12')) {
    return <main className="p-6 text-sm text-slate-500">Module RH (M12) désactivé.</main>;
  }

  const canManage = hasEffectivePermission(effective, 'hr.manage');
  const schoolId = ctx.school.id;

  const [{ data: employees }, { data: qualifications }] = await Promise.all([
    ctx.db.from('hr_employees').select('id, full_name').eq('school_id', schoolId).order('full_name'),
    ctx.db.from('hr_qualifications').select('id, employee_id, title, issuer, obtained_on, expiry_date').eq('school_id', schoolId).order('created_at', { ascending: false }),
  ]);

  const empMap = new Map((employees ?? []).map((e) => [e.id, e.full_name]));

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Qualifications &amp; Habilitations</h1>
        <Link href={`/school/hr?school=${schoolId}`} className="text-sm text-teal-700 underline">← RH</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistré.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <form action={createQualification} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-5">
          <input type="hidden" name="school_id" value={schoolId} />
          <select name="employee_id" required className="rounded border px-3 py-2 text-sm">
            <option value="">Collaborateur…</option>
            {(employees ?? []).map((e) => <option key={e.id} value={e.id}>{e.full_name}</option>)}
          </select>
          <input name="title" required placeholder="Titre / Diplôme" className="rounded border px-3 py-2 text-sm" />
          <input name="issuer" required placeholder="Organisme" className="rounded border px-3 py-2 text-sm" />
          <input type="date" name="obtained_on" className="rounded border px-3 py-2 text-sm" />
          <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Ajouter</button>
        </form>
      )}

      <section className="rounded-xl border bg-white divide-y">
        {(qualifications ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune qualification enregistrée.</p>}
        {(qualifications ?? []).map((item) => (
          <div key={item.id} className="flex justify-between px-5 py-3 text-sm">
            <span><strong>{empMap.get(item.employee_id) ?? '—'}</strong> · {item.title} ({item.issuer})</span>
            <span className="text-xs text-slate-500">{item.obtained_on ?? '—'}</span>
          </div>
        ))}
      </section>
    </main>
  );
}



