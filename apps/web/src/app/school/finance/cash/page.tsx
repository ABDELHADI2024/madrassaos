import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { computeCashReconciliation } from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { closeCashRegister, openCashRegister } from '../actions';

export const dynamic = 'force-dynamic';

export default async function CashPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, q.year, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  if (!hasEffectivePermission(effective, 'finance.read')) {
    return <main className="p-6 text-sm text-amber-800">Accès refusé (finance.read requis).</main>;
  }

  const canWrite = hasEffectivePermission(effective, 'finance.write');
  const schoolId = ctx.school.id;
  const selectedYear = ctx.activeYear;

  const { data: registers, error } = await ctx.db
    .from('school_cash_registers')
    .select('id, status, opening_balance_cents, closing_balance_cents, theoretical_balance_cents, declared_balance_cents, discrepancy_cents, opened_at, closed_at')
    .eq('school_id', schoolId)
    .order('opened_at', { ascending: false })
    .limit(30);

  const openReg = (registers ?? []).find((r) => r.status === 'open') ?? null;

  let openCashInCents = 0;
  let openCashOutCents = 0;
  if (openReg) {
    const [{ data: cashPays }, { data: cashExps }] = await Promise.all([
      ctx.db
        .from('school_payments')
        .select('amount_cents')
        .eq('school_id', schoolId)
        .eq('cash_register_id', openReg.id)
        .eq('status', 'recorded')
        .eq('method', 'cash'),
      ctx.db
        .from('school_expenses')
        .select('amount_cents')
        .eq('school_id', schoolId)
        .eq('cash_register_id', openReg.id)
        .eq('status', 'paid'),
    ]);
    openCashInCents = (cashPays ?? []).reduce((s, p) => s + (p.amount_cents ?? 0), 0);
    openCashOutCents = (cashExps ?? []).reduce((s, e) => s + (e.amount_cents ?? 0), 0);
  }

  const liveTheoreticalCents = openReg
    ? computeCashReconciliation(openReg.opening_balance_cents ?? 0, openCashInCents, openCashOutCents, 0).theoreticalCents
    : 0;

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Caisse & Rapprochement</h1>
          <p className="mt-1 text-sm text-slate-500">Ouverture, mouvements espèces et clôture atomique</p>
        </div>
        <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
          ← Pilotage
        </Link>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Opération enregistrée.</p>}
      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error.message}</p>}

      <nav className="flex flex-wrap gap-2">
        {ctx.schools.map((s) => (
          <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 text-sm ${s.id === schoolId ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      {!openReg && selectedYear && canWrite && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Ouvrir la caisse</h2>
          <form action={openCashRegister} className="flex flex-wrap items-end gap-3">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Fond de caisse (MAD)</label>
              <input type="number" step="0.01" min="0" name="opening_balance_mad" defaultValue="0.00" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
              Ouvrir la caisse
            </button>
          </form>
        </section>
      )}

      {openReg && selectedYear && (
        <section className="rounded-xl border border-teal-200 bg-teal-50 p-5">
          <h2 className="mb-2 text-lg font-semibold text-teal-900">Caisse ouverte</h2>
          <div className="grid gap-2 text-sm text-teal-900 sm:grid-cols-4">
            <div>Fond initial : <strong>{formatMoneyCents(openReg.opening_balance_cents ?? 0)}</strong></div>
            <div>Entrées espèces : <strong>{formatMoneyCents(openCashInCents)}</strong></div>
            <div>Sorties caisse : <strong>{formatMoneyCents(openCashOutCents)}</strong></div>
            <div>Solde théorique : <strong>{formatMoneyCents(liveTheoreticalCents)}</strong></div>
          </div>
          {canWrite && (
            <form action={closeCashRegister} className="mt-4 flex flex-wrap items-end gap-3">
              <input type="hidden" name="school_id" value={schoolId} />
              <input type="hidden" name="academic_year_id" value={selectedYear.id} />
              <input type="hidden" name="id" value={openReg.id} />
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Solde compté à la clôture (MAD)</label>
                <input type="number" step="0.01" min="0" name="closing_balance_mad" required defaultValue={(liveTheoreticalCents / 100).toFixed(2)} className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" />
              </div>
              <button type="submit" className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-900">
                Clôturer la caisse
              </button>
            </form>
          )}
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Historique & Rapprochements de caisse</h2>
        </div>
        <div className="divide-y">
          {(registers ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun registre.</p>}
          {(registers ?? []).map((r) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
              <div>
                <span className={`rounded-full px-2 py-0.5 text-xs ${r.status === 'open' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-700'}`}>
                  {r.status === 'open' ? 'Ouverte' : 'Clôturée'}
                </span>
                <span className="ml-2">Ouverture {formatMoneyCents(r.opening_balance_cents ?? 0)}</span>
                {r.status === 'closed' && (
                  <>
                    <span className="ml-2">· Théorique {formatMoneyCents(r.theoretical_balance_cents ?? r.closing_balance_cents ?? 0)}</span>
                    <span className="ml-2">· Déclaré {formatMoneyCents(r.declared_balance_cents ?? r.closing_balance_cents ?? 0)}</span>
                    {r.discrepancy_cents != null && (
                      <span className={`ml-2 font-semibold ${r.discrepancy_cents === 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                        · Écart {formatMoneyCents(r.discrepancy_cents)}
                      </span>
                    )}
                  </>
                )}
              </div>
              <span className="text-xs text-slate-400">{r.opened_at ? new Date(r.opened_at).toLocaleString('fr-FR') : ''}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}



