import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function SchoolFinanceDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, q.year, 'read');
  if (!ctx.school) {
    return <main className="p-6 text-sm text-slate-600">Aucun établissement accessible.</main>;
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );
  if (!hasEffectivePermission(effective, 'finance.read')) {
    return (
      <main className="mx-auto max-w-4xl p-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Accès refusé : permission <code>finance.read</code> requise pour consulter la finance scolaire.
        </div>
      </main>
    );
  }

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;

  const [{ data: invoices }, { data: payments }, { data: openRegister }, { data: pendingExpenses }] = await Promise.all([
    yearId
      ? ctx.db
          .from('school_invoices')
          .select('id, total_cents, paid_cents, credit_cents, status')
          .eq('school_id', schoolId)
          .eq('academic_year_id', yearId)
      : Promise.resolve({ data: [] }),
    ctx.db
      .from('school_payments')
      .select('id, amount_cents, method, status')
      .eq('school_id', schoolId)
      .eq('status', 'recorded'),
    ctx.db
      .from('school_cash_registers')
      .select('id, opening_balance_cents, opened_at')
      .eq('school_id', schoolId)
      .eq('status', 'open')
      .maybeSingle(),
    ctx.db
      .from('school_expenses')
      .select('id, amount_cents')
      .eq('school_id', schoolId)
      .eq('status', 'pending'),
  ]);

  const activeInvoices = (invoices ?? []).filter((i) => i.status !== 'cancelled');
  const totalInvoicedCents = activeInvoices.reduce((s, i) => s + Math.max(0, (i.total_cents ?? 0) - (i.credit_cents ?? 0)), 0);
  const totalPaidCents = activeInvoices.reduce((s, i) => s + (i.paid_cents ?? 0), 0);
  const totalBalanceCents = Math.max(0, totalInvoicedCents - totalPaidCents);
  const overdueCount = activeInvoices.filter((i) => i.status === 'overdue').length;
  const recordedPaymentsCount = (payments ?? []).length;
  const pendingExpensesCents = (pendingExpenses ?? []).reduce((s, e) => s + (e.amount_cents ?? 0), 0);

  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Pilotage financier</h1>
          <p className="mt-1 text-sm text-slate-500">
            Données réelles · Séparation stricte finance scolaire / finance SaaS
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/school/dashboard?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">Tableau de bord métier</Link>
          <Link href={`/school/finance/fees?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Tarifs & Bourses
          </Link>
          <Link href={`/school/finance/invoices?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Factures & Avoirs
          </Link>
          <Link href={`/school/finance/payments?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Paiements
          </Link>
          <Link href={`/school/finance/cash?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Caisse
          </Link>
          <Link href={`/school/finance/expenses?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Dépenses
          </Link>
          <Link href={`/school/finance/accounting?${qs}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">
            Rapprochement & Export
          </Link>
        </div>
      </header>

      <nav className="flex flex-wrap gap-2">
        {ctx.schools.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${s.id === schoolId ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap gap-2">
        {ctx.years.map((y) => (
          <Link
            key={y.id}
            href={`?school=${schoolId}&year=${y.id}`}
            className={`rounded border px-3 py-1.5 text-sm ${y.id === yearId ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}
          >
            {y.label ?? y.name}
          </Link>
        ))}
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Net facturé ({ctx.activeYear?.label ?? ctx.activeYear?.name ?? '—'})</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{formatMoneyCents(totalInvoicedCents)}</p>
          <p className="mt-1 text-xs text-slate-500">{activeInvoices.length} facture(s) active(s)</p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Encaissé</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700">{formatMoneyCents(totalPaidCents)}</p>
          <p className="mt-1 text-xs text-slate-500">{recordedPaymentsCount} règlement(s) actif(s)</p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Reste à recouvrer</p>
          <p className="mt-2 text-2xl font-bold text-amber-700">{formatMoneyCents(totalBalanceCents)}</p>
          <p className="mt-1 text-xs text-slate-500">{overdueCount} facture(s) en retard</p>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Caisse & Dépenses</p>
          <p className="mt-2 text-lg font-bold text-slate-900">
            {openRegister ? `Caisse ouverte (${formatMoneyCents(openRegister.opening_balance_cents)})` : 'Caisse fermée'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {(pendingExpenses ?? []).length} dépense(s) en attente ({formatMoneyCents(pendingExpensesCents)})
          </p>
        </div>
      </section>
    </main>
  );
}



