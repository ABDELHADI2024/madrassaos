import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { recordPayment } from '../actions';

export const dynamic = 'force-dynamic';

function formatMAD(cents: number) {
  return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format((cents || 0) / 100);
}

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db.from('schools').select('id, commercial_name').order('commercial_name');
  const school = schools?.find((s) => s.id === q.school) ?? schools?.[0];
  if (!school) return <main className="p-6">Aucun établissement accessible.</main>;

  const { data: years } = await db
    .from('academic_years')
    .select('id, label')
    .eq('school_id', school.id)
    .order('label', { ascending: false });
  const selectedYear = years?.find((y) => y.id === q.year) ?? years?.[0] ?? null;

  const { data: openInvoices } = selectedYear
    ? await db
        .from('school_invoices')
        .select('id, invoice_number, label, amount_cents, paid_cents, status, student_id')
        .eq('school_id', school.id)
        .eq('academic_year_id', selectedYear.id)
        .in('status', ['issued', 'partial'])
        .order('created_at', { ascending: false })
        .limit(100)
    : { data: null };

  const { data: payments, error } = await db
    .from('school_payments')
    .select('id, invoice_id, amount_cents, method, reference, status, created_at')
    .eq('school_id', school.id)
    .order('created_at', { ascending: false })
    .limit(100);

  const invoiceLabel = new Map((openInvoices || []).map((i) => [i.id, `${i.invoice_number} — ${i.label}`]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Finance scolaire</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Paiements</h1>
        <p className="mt-1 text-sm text-slate-500">FIN-PAY — Encaissements (espèces, chèque, virement, en ligne) avec clé d’idempotence</p>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Paiement enregistré.</p>}
      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error.message}</p>}

      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 text-sm ${s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      {selectedYear && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Enregistrer un paiement</h2>
          <form action={recordPayment} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <input type="hidden" name="idempotency_key" value={`pay-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`} />
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Facture ouverte</label>
              <select name="invoice_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">—</option>
                {(openInvoices || []).map((inv) => {
                  const remaining = (inv.amount_cents || 0) - (inv.paid_cents || 0);
                  return (
                    <option key={inv.id} value={inv.id}>
                      {inv.invoice_number} — {inv.label} (reste {formatMAD(remaining)})
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Montant (centimes MAD)</label>
              <input type="number" name="amount_cents" required min={1} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Mode</label>
              <select name="method" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="cash">Espèces</option>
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
          <h2 className="text-lg font-semibold">Derniers paiements</h2>
        </div>
        <div className="divide-y">
          {(payments || []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucun paiement enregistré.</p>}
          {(payments || []).map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
              <div>
                <p className="font-medium">{formatMAD(p.amount_cents)} · {p.method}</p>
                <p className="text-xs text-slate-500">
                  {invoiceLabel.get(p.invoice_id) || p.invoice_id.slice(0, 8)}
                  {p.reference ? ` · Réf. ${p.reference}` : ''}
                </p>
              </div>
              <p className="text-xs text-slate-400">{p.created_at ? new Date(p.created_at).toLocaleString('fr-FR') : ''}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm text-slate-500">
        <Link href={`/school/finance/invoices?school=${school.id}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-teal-700 underline">
          ← Factures
        </Link>
      </p>
    </main>
  );
}
