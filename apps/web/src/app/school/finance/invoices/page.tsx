import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import {
  cancelInvoice,
  createCreditNote,
  createInvoice,
  generateScheduleInvoices,
  markOverdueInvoices,
} from '../actions';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  draft: 'Brouillon',
  issued: 'Émise',
  partial: 'Partielle',
  paid: 'Payée',
  overdue: 'En retard',
  cancelled: 'Annulée',
};

export default async function InvoicesPage({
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

  const [{ data: students }, { data: schedules }, { data: invoices, error }] = selectedYear
    ? await Promise.all([
        ctx.db
          .from('students')
          .select('id, first_name, last_name, student_number')
          .eq('school_id', schoolId)
          .order('last_name')
          .limit(500),
        ctx.db
          .from('school_fee_schedules')
          .select('id, label, level_name, amount_cents, installments_count')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .order('level_name'),
        ctx.db
          .from('school_invoices')
          .select('id, invoice_number, student_id, label, total_cents, credit_cents, credit_note_number, paid_cents, due_date, status, created_at')
          .eq('school_id', schoolId)
          .eq('academic_year_id', selectedYear.id)
          .order('created_at', { ascending: false })
          .limit(200),
      ])
    : [{ data: [] }, { data: [] }, { data: [], error: null }];

  const studentMap = new Map((students ?? []).map((s) => [s.id, `${s.last_name} ${s.first_name}`]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Factures, Échéanciers & Avoirs</h1>
        </div>
        <div className="flex gap-3">
          {selectedYear && canWrite && (
            <form action={markOverdueInvoices}>
              <input type="hidden" name="school_id" value={schoolId} />
              <input type="hidden" name="academic_year_id" value={selectedYear.id} />
              <button className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 hover:bg-amber-100">
                Détecter les retards
              </button>
            </form>
          )}
          <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
            ← Pilotage
          </Link>
        </div>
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

      <div className="flex flex-wrap gap-2">
        {ctx.years.map((y) => (
          <Link key={y.id} href={`?school=${schoolId}&year=${y.id}`} className={`rounded border px-3 py-1.5 text-sm ${y.id === selectedYear?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}>
            {y.label ?? y.name}
          </Link>
        ))}
      </div>

      {selectedYear && canWrite && (
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Émettre une facture</h2>
            <form action={createInvoice} className="grid gap-3">
              <input type="hidden" name="school_id" value={schoolId} />
              <input type="hidden" name="academic_year_id" value={selectedYear.id} />
              <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
              <select name="student_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">Choisir un élève…</option>
                {(students ?? []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.last_name} {s.first_name} {s.student_number ? `(${s.student_number})` : ''}
                  </option>
                ))}
              </select>
              <input name="label" required placeholder="Libellé (ex: Scolarité T1)" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input type="number" step="0.01" min="0.01" name="amount_mad" required placeholder="Montant (MAD)" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
                <input type="date" name="due_date" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Émettre la facture
              </button>
            </form>
          </section>

          <section className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Générer un échéancier depuis tarif</h2>
            <form action={generateScheduleInvoices} className="grid gap-3">
              <input type="hidden" name="school_id" value={schoolId} />
              <input type="hidden" name="academic_year_id" value={selectedYear.id} />
              <select name="fee_schedule_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">Choisir une grille tarifaire…</option>
                {(schedules ?? []).map((sc) => (
                  <option key={sc.id} value={sc.id}>
                    {sc.level_name} · {sc.label} ({formatMoneyCents(sc.amount_cents)} / {sc.installments_count}x)
                  </option>
                ))}
              </select>
              <select name="student_id" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                <option value="">Choisir un élève…</option>
                {(students ?? []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.last_name} {s.first_name}
                  </option>
                ))}
              </select>
              <input type="date" name="first_due_date" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
              <button type="submit" className="rounded-lg bg-slate-800 px-5 py-2 text-sm font-medium text-white hover:bg-slate-900">
                Générer les échéances
              </button>
            </form>
          </section>
        </div>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">N°</th>
                <th className="px-4 py-2">Élève</th>
                <th className="px-4 py-2">Libellé</th>
                <th className="px-4 py-2">Net / Brut</th>
                <th className="px-4 py-2">Payé</th>
                <th className="px-4 py-2">Échéance</th>
                <th className="px-4 py-2">Statut</th>
                {canApprove && <th className="px-4 py-2">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {(invoices ?? []).length === 0 && (
                <tr>
                  <td colSpan={canApprove ? 8 : 7} className="px-4 py-8 text-center text-slate-500">Aucune facture.</td>
                </tr>
              )}
              {(invoices ?? []).map((inv) => {
                const netCents = Math.max(0, inv.total_cents - (inv.credit_cents ?? 0));
                const remainingCents = Math.max(0, netCents - (inv.paid_cents ?? 0));
                return (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">
                      {inv.invoice_number}
                      {inv.credit_note_number && <div className="text-[11px] text-amber-700">Avoir {inv.credit_note_number}</div>}
                    </td>
                    <td className="px-4 py-3">{studentMap.get(inv.student_id) ?? '—'}</td>
                    <td className="px-4 py-3">{inv.label ?? '—'}</td>
                    <td className="px-4 py-3">
                      {formatMoneyCents(netCents)}
                      {(inv.credit_cents ?? 0) > 0 && (
                        <div className="text-[11px] text-slate-400">Brut {formatMoneyCents(inv.total_cents)}</div>
                      )}
                    </td>
                    <td className="px-4 py-3">{formatMoneyCents(inv.paid_cents ?? 0)}</td>
                    <td className="px-4 py-3">{inv.due_date ? new Date(inv.due_date + 'T12:00:00').toLocaleDateString('fr-FR') : '—'}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">{STATUS_LABELS[inv.status] ?? inv.status}</span>
                    </td>
                    {canApprove && (
                      <td className="px-4 py-3">
                        {inv.status !== 'cancelled' && remainingCents > 0 && selectedYear && (
                          <div className="flex flex-col gap-1">
                            {(inv.paid_cents ?? 0) === 0 && (
                              <form action={cancelInvoice} className="flex gap-1">
                                <input type="hidden" name="school_id" value={schoolId} />
                                <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                                <input type="hidden" name="invoice_id" value={inv.id} />
                                <input name="reason" required minLength={3} placeholder="Motif annulation" className="w-28 rounded border px-1.5 py-1 text-xs" />
                                <button className="rounded bg-red-600 px-2 py-1 text-xs text-white">Annuler</button>
                              </form>
                            )}
                            {!inv.credit_note_number && (
                              <form action={createCreditNote} className="flex gap-1">
                                <input type="hidden" name="school_id" value={schoolId} />
                                <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                                <input type="hidden" name="invoice_id" value={inv.id} />
                                <input type="hidden" name="idempotency_key" value={crypto.randomUUID()} />
                                <input type="number" step="0.01" min="0.01" max={(remainingCents / 100).toFixed(2)} name="amount_mad" required placeholder="Avoir MAD" className="w-20 rounded border px-1.5 py-1 text-xs" />
                                <input name="reason" required minLength={3} placeholder="Motif" className="w-20 rounded border px-1.5 py-1 text-xs" />
                                <button className="rounded bg-amber-700 px-2 py-1 text-xs text-white">Avoir</button>
                              </form>
                            )}
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <p className="text-sm text-slate-500">
        <Link href={`/school/finance/payments?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-teal-700 underline">
          Enregistrer un paiement →
        </Link>
      </p>
    </main>
  );
}



