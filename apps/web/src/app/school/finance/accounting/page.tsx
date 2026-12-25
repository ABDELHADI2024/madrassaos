import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { AccountingExportButton, type LedgerCsvRow } from './accounting-export-button';

export const dynamic = 'force-dynamic';

export default async function AccountingPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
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

  const schoolId = ctx.school.id;
  const selectedYear = ctx.activeYear;

  const [{ data: invoices }, { data: payments }, { data: expenses }] = await Promise.all([
    selectedYear
      ? ctx.db
          .from('school_invoices')
          .select('id, invoice_number, total_cents, credit_cents, paid_cents, status, due_date, created_at')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .order('created_at', { ascending: false })
          .limit(300)
      : Promise.resolve({ data: [] }),
    ctx.db
      .from('school_payments')
      .select('id, amount_cents, method, reference, status, paid_at')
      .eq('school_id', schoolId)
      .order('paid_at', { ascending: false })
      .limit(300),
    ctx.db
      .from('school_expenses')
      .select('id, category, label, amount_cents, status, created_at')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(300),
  ]);

  const activeInvoices = (invoices ?? []).filter((i) => i.status !== 'cancelled');
  const netInvoicedCents = activeInvoices.reduce((s, i) => s + Math.max(0, (i.total_cents ?? 0) - (i.credit_cents ?? 0)), 0);
  const creditsCents = activeInvoices.reduce((s, i) => s + (i.credit_cents ?? 0), 0);
  const collectedCents = (payments ?? []).filter((p) => p.status === 'recorded').reduce((s, p) => s + (p.amount_cents ?? 0), 0);
  const paidExpensesCents = (expenses ?? []).filter((e) => e.status === 'paid').reduce((s, e) => s + (e.amount_cents ?? 0), 0);

  const ledgerRows: LedgerCsvRow[] = [
    ...(invoices ?? []).map((i) => ({
      date: i.created_at?.slice(0, 10) ?? '',
      type: 'FACTURE',
      reference: i.invoice_number,
      amountMad: ((Math.max(0, (i.total_cents ?? 0) - (i.credit_cents ?? 0))) / 100).toFixed(2),
      status: i.status,
    })),
    ...(payments ?? []).map((p) => ({
      date: p.paid_at?.slice(0, 10) ?? '',
      type: `PAIEMENT_${p.method.toUpperCase()}`,
      reference: p.reference ?? p.id.slice(0, 8),
      amountMad: ((p.amount_cents ?? 0) / 100).toFixed(2),
      status: p.status,
    })),
    ...(expenses ?? []).map((e) => ({
      date: e.created_at?.slice(0, 10) ?? '',
      type: `DEPENSE_${e.category.toUpperCase()}`,
      reference: e.label,
      amountMad: ((e.amount_cents ?? 0) / 100).toFixed(2),
      status: e.status,
    })),
  ];

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Rapprochement & Journal interne</h1>
          <p className="mt-1 text-sm text-slate-500">
            Synthèse interne calculée depuis les pièces persistées (sans certification fiscale externe)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <AccountingExportButton rows={ledgerRows} schoolCode={ctx.school.code ?? schoolId.slice(0, 8)} />
          <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
            ← Pilotage
          </Link>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs uppercase text-slate-500">Facturation nette</p>
          <p className="mt-1 text-xl font-bold">{formatMoneyCents(netInvoicedCents)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs uppercase text-slate-500">Avoirs émis</p>
          <p className="mt-1 text-xl font-bold text-amber-700">{formatMoneyCents(creditsCents)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs uppercase text-slate-500">Encaissements actifs</p>
          <p className="mt-1 text-xl font-bold text-emerald-700">{formatMoneyCents(collectedCents)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs uppercase text-slate-500">Dépenses décaissées</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{formatMoneyCents(paidExpensesCents)}</p>
        </div>
      </section>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Écritures sources ({ledgerRows.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Référence</th>
                <th className="px-4 py-2">Montant (MAD)</th>
                <th className="px-4 py-2">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {ledgerRows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">Aucune écriture enregistrée.</td>
                </tr>
              )}
              {ledgerRows.slice(0, 100).map((row, idx) => (
                <tr key={`${row.type}-${row.reference}-${idx}`}>
                  <td className="px-4 py-2 text-xs text-slate-500">{row.date || '—'}</td>
                  <td className="px-4 py-2 font-mono text-xs">{row.type}</td>
                  <td className="px-4 py-2">{row.reference}</td>
                  <td className="px-4 py-2 font-medium">{row.amountMad} MAD</td>
                  <td className="px-4 py-2 text-xs">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}



