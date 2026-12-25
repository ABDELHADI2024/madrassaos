import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { createContract } from '../actions';

export const dynamic = 'force-dynamic';

export default async function HrCareerPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  if (!hasEffectivePermission(effective, 'hr.read') && !hasEffectivePermission(effective, 'hr.manage')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé (permission RH requise).</main>;
  }
  if (!(ctx.school.enabled_modules ?? []).includes('M12')) {
    return <main className="p-6 text-sm text-slate-500">Module RH (M12) désactivé.</main>;
  }

  const canManage = hasEffectivePermission(effective, 'hr.manage');
  const schoolId = ctx.school.id;

  const [{ data: employees }, { data: contracts }] = await Promise.all([
    ctx.db.from('hr_employees').select('id, full_name, employee_code').eq('school_id', schoolId).order('full_name'),
    ctx.db.from('hr_contracts').select('id, employee_id, contract_type, starts_on, ends_on, salary_cents, status').eq('school_id', schoolId).order('starts_on', { ascending: false }),
  ]);

  const empMap = new Map((employees ?? []).map((e) => [e.id, e.full_name]));

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · RH (M12)</p>
          <h1 className="text-2xl font-bold text-slate-900">Contrats &amp; Parcours</h1>
        </div>
        <Link href={`/school/hr?school=${schoolId}`} className="text-sm text-teal-700 underline">← RH</Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Contrat enregistré.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {canManage && (
        <form action={createContract} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-5">
          <input type="hidden" name="school_id" value={schoolId} />
          <select name="employee_id" required className="rounded border px-3 py-2 text-sm">
            <option value="">Collaborateur…</option>
            {(employees ?? []).map((e) => <option key={e.id} value={e.id}>{e.full_name}</option>)}
          </select>
          <select name="contract_type" className="rounded border px-3 py-2 text-sm">
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="Vacataire">Vacataire</option>
            <option value="Stage">Stage</option>
          </select>
          <input type="date" name="starts_on" required className="rounded border px-3 py-2 text-sm" />
          <input type="number" step="0.01" min="0" name="salary_mad" required placeholder="Salaire (MAD)" className="rounded border px-3 py-2 text-sm" />
          <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Créer contrat</button>
        </form>
      )}

      <section className="rounded-xl border bg-white divide-y">
        {(contracts ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun contrat enregistré.</p>}
        {(contracts ?? []).map((c) => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
            <div>
              <p className="font-semibold">{empMap.get(c.employee_id) ?? c.employee_id} · {c.contract_type}</p>
              <p className="text-xs text-slate-500">Début {c.starts_on} {c.ends_on ? `→ ${c.ends_on}` : ''} · {c.status}</p>
            </div>
            <span className="font-semibold text-teal-700">{formatMoneyCents(c.salary_cents)}</span>
          </div>
        ))}
      </section>
    </main>
  );
}



