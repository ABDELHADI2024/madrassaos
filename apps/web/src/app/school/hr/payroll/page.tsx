import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { createPayrollEntry, validatePayrollEntry } from '../actions';

export const dynamic = 'force-dynamic';

export default async function HrPayrollPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  if (!hasEffectivePermission(effective, 'hr.manage') && !hasEffectivePermission(effective, 'hr.read')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé (permission RH requise).</main>;
  }
  if (!(ctx.school.enabled_modules ?? []).includes('M12')) {
    return <main className="p-6 text-sm text-slate-500">Module RH (M12) désactivé.</main>;
  }

  const canManage = hasEffectivePermission(effective, 'hr.manage');
  const schoolId = ctx.school.id;

  const [{ data: employees }, { data: payroll }] = await Promise.all([
    ctx.db.from('hr_employees').select('id, full_name').eq('school_id', schoolId).order('full_name'),
    ctx.db
      .from('hr_payroll')
      .select('id, employee_id, period_month, period_year, base_salary_cents, allowances_cents, deductions_cents, net_salary_cents, status, created_by')
      .eq('school_id', schoolId)
      .order('period_year', { ascending: false })
      .order('period_month', { ascending: false }),
  ]);

  const empMap = new Map((employees ?? []).map((e) => [e.id, e.full_name]));

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Paie interne (M12)</p>
          <h1 className="text-2xl font-bold text-slate-900">Éléments &amp; Bulletins internes</h1>
          <p className="text-xs text-slate-500">Saisie et validation séparée (sans calcul fiscal/CNSS externe automatisé)</p>
        </div>
        <Link href={`/school/hr?school=${schoolId}`} className="text-sm text-teal-700 underline">← RH</Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {canManage && (
        <form action={createPayrollEntry} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-6">
          <input type="hidden" name="school_id" value={schoolId} />
          <select name="employee_id" required className="rounded border px-3 py-2 text-sm sm:col-span-2">
            <option value="">Collaborateur…</option>
            {(employees ?? []).map((e) => <option key={e.id} value={e.id}>{e.full_name}</option>)}
          </select>
          <input type="number" name="period_month" min={1} max={12} defaultValue={new Date().getMonth() + 1} required className="rounded border px-3 py-2 text-sm" />
          <input type="number" name="period_year" min={2020} max={2100} defaultValue={new Date().getFullYear()} required className="rounded border px-3 py-2 text-sm" />
          <input type="number" step="0.01" min="0" name="base_salary_mad" required placeholder="Base (MAD)" className="rounded border px-3 py-2 text-sm" />
          <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Créer brouillon</button>
          <input type="number" step="0.01" min="0" name="allowances_mad" defaultValue="0" placeholder="Primes (MAD)" className="rounded border px-3 py-2 text-sm" />
          <input type="number" step="0.01" min="0" name="deductions_mad" defaultValue="0" placeholder="Retenues (MAD)" className="rounded border px-3 py-2 text-sm" />
        </form>
      )}

      <section className="rounded-xl border bg-white divide-y">
        {(payroll ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun bulletin enregistré.</p>}
        {(payroll ?? []).map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
            <div>
              <p className="font-semibold">
                {empMap.get(p.employee_id) ?? p.employee_id} · {String(p.period_month).padStart(2, '0')}/{p.period_year}
              </p>
              <p className="text-xs text-slate-500">
                Base {formatMoneyCents(p.base_salary_cents)} + Primes {formatMoneyCents(p.allowances_cents)} − Retenues {formatMoneyCents(p.deductions_cents)} · Statut : {p.status}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-teal-700">Net {formatMoneyCents(p.net_salary_cents)}</span>
              {canManage && p.status === 'draft' && p.created_by !== ctx.user.id && (
                <form action={validatePayrollEntry}>
                  <input type="hidden" name="school_id" value={schoolId} />
                  <input type="hidden" name="id" value={p.id} />
                  <button className="rounded bg-slate-800 px-3 py-1 text-xs text-white">Valider</button>
                </form>
              )}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}



