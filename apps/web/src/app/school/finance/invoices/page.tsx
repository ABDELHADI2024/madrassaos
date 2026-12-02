import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createInvoice } from '../actions';

export const dynamic = 'force-dynamic';

function formatMAD(cents: number) {
  return new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format((cents || 0) / 100);
}

const STATUS_LABELS: Record<string, string> = {
  draft: 'Brouillon',
  issued: 'Émise',
  partial: 'Partielle',
  paid: 'Payée',
  cancelled: 'Annulée',
};

export default async function InvoicesPage({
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

  const { data: students } = await db
    .from('students')
    .select('id, first_name, last_name, student_number')
    .eq('school_id', school.id)
    .order('last_name')
    .limit(500);

  const { data: invoices, error } = selectedYear
    ? await db
        .from('school_invoices')
        .select('id, invoice_number, student_id, total_cents, paid_cents, due_date, status, created_at')
        .eq('school_id', school.id)
        .eq('academic_year_id', selectedYear.id)
        .order('created_at', { ascending: false })
        .limit(200)
    : { data: null, error: null };

  const studentMap = new Map((students || []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Finance scolaire</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Factures</h1>
        <p className="mt-1 text-sm text-slate-500">FIN-INV — Facturation par élève (séparée de la finance SaaS)</p>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Enregistrement effectué.</p>}
      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error.message}</p>}

      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 text-sm ${s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap gap-2">
        {years?.map((y) => (
          <Link key={y.id} href={`?school=${school.id}&year=${y.id}`} className={`rounded border px-3 py-1.5 text-sm ${y.id === selectedYear?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}>
            {y.label}
          </Link>
        ))}
      </div>

      {selectedYear && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Émettre une facture</h2>
          <form action={createInvoice} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Élève</label>
              <select name="student_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">—</option>
                {(students || []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.last_name} {s.first_name} {s.student_number ? `(${s.student_number})` : ''}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Libellé (non enregistré dans cette version)</label>
              <input name="label" required placeholder="Frais de scolarité T1" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Montant (centimes MAD)</label>
              <input type="number" name="amount_cents" required min={1} placeholder="150000" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Échéance</label>
              <input type="date" name="due_date" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
                Émettre la facture
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">N°</th>
                <th className="px-4 py-2">Élève</th>
                <th className="px-4 py-2">Libellé</th>
                <th className="px-4 py-2">Montant</th>
                <th className="px-4 py-2">Payé</th>
                <th className="px-4 py-2">Échéance</th>
                <th className="px-4 py-2">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(invoices || []).length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">Aucune facture.</td>
                </tr>
              )}
              {(invoices || []).map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{inv.invoice_number}</td>
                  <td className="px-4 py-3">{studentMap.get(inv.student_id) || '—'}</td>
                  <td className="px-4 py-3">—</td>
                  <td className="px-4 py-3">{formatMAD(inv.total_cents)}</td>
                  <td className="px-4 py-3">{formatMAD(inv.paid_cents || 0)}</td>
                  <td className="px-4 py-3">{inv.due_date ? new Date(inv.due_date + 'T12:00:00').toLocaleDateString('fr-FR') : '—'}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">{STATUS_LABELS[inv.status] || inv.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-sm text-slate-500">
        <Link href={`/school/finance/payments?school=${school.id}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-teal-700 underline">
          Enregistrer un paiement →
        </Link>
      </p>
    </main>
  );
}
