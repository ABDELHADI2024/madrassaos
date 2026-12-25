import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { recordPayment, reversePayment } from '../actions';

export const dynamic = 'force-dynamic';

export default async function PaymentsPage({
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
  const canApprove = hasEffectivePermission(effective, 'finance.approve');
  const schoolId = ctx.school.id;
  const selectedYear = ctx.activeYear;

  const [{ data: openInvoices }, { data: payments, error }, { data: openRegister }] = await Promise.all([
    selectedYear
      ? ctx.db
          .from('school_invoices')
          .select('id, invoice_number, total_cents, credit_cents, paid_cents, status, student_id')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .in('status', ['issued', 'partial', 'overdue'])
          .order('created_at', { ascending: false })
          .limit(100)
      : Promise.resolve({ data: [] }),
    ctx.db
      .from('school_payments')
      .select('id, invoice_id, amount_cents, method, reference, status, paid_at, school_invoices(invoice_number)')
      .eq('school_id', schoolId)
      .order('paid_at', { ascending: false })
      .limit(100),
    ctx.db
      .from('school_cash_registers')
      .select('id, opening_balance_cents')
      .eq('school_id', schoolId)
      .eq('status', 'open')
      .maybeSingle(),
  ]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Paiements & Contrepassations</h1>
          <p className="mt-1 text-sm text-slate-500">
            Encaissements atomiques via RPC · {openRegister ? 'Caisse espèces ouverte' : 'Aucune caisse espèces ouverte'}
          </p>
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

      {selectedYear && canWrite && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Enregistrer un paiement</h2>
          <form action={recordPayment} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
            {openRegister && <input type="hidden" name="cash_register_id" value={openRegister.id} />}
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Facture ouverte ou en retard</label>
              <select name="invoice_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">—</option>
                {(openInvoices ?? []).map((inv) => {
                  const net = Math.max(0, (inv.total_cents ?? 0) - (inv.credit_cents ?? 0));
                  const remaining = Math.max(0, net - (inv.paid_cents ?? 0));
                  return (
                    <option key={inv.id} value={inv.id}>
                      {inv.invoice_number} (reste {formatMoneyCents(remaining)})
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Montant (MAD)</label>
              <input type="number" step="0.01" min="0.01" name="amount_mad" required placeholder="500.00" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Mode</label>
              <select name="method" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="cash" disabled={!openRegister}>Espèces {!openRegister ? '(ouvrir une caisse d’abord)' : ''}</option>
                <option value="check">Chèque</option>
                <option value="transfer">Virement</option>
                <option value="online">En ligne</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Référence (optionnel)</label>
              <input name="reference" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer le paiement
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Historique des paiements</h2>
        </div>
        <div className="divide-y">
          {(payments ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun paiement enregistré.</p>}
          {(payments ?? []).map((p) => {
            const invRef = Array.isArray(p.school_invoices) ? p.school_invoices[0] : p.school_invoices;
            return (
              <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                <div>
                  <p className="font-medium">
                    {formatMoneyCents(p.amount_cents)} · {p.method}
                    <span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${p.status === 'reversed' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'}`}>
                      {p.status === 'reversed' ? 'Contrepassé' : 'Enregistré'}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500">
                    {invRef?.invoice_number ?? 'Facture'}
                    {p.reference ? ` · Réf. ${p.reference}` : ''}
                    {p.paid_at ? ` · ${new Date(p.paid_at).toLocaleString('fr-FR')}` : ''}
                  </p>
                </div>
                {canApprove && p.status === 'recorded' && selectedYear && (
                  <form action={reversePayment} className="flex items-center gap-2">
                    <input type="hidden" name="school_id" value={schoolId} />
                    <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                    <input type="hidden" name="payment_id" value={p.id} />
                    <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
                    <input name="reason" required minLength={3} placeholder="Motif contrepassation" className="w-40 rounded border px-2 py-1 text-xs" />
                    <button className="rounded bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700">Contrepasser</button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}



