import { requireSchoolContext } from '@/lib/school-context';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { createPersonalExpense } from '../../actions';

export const dynamic = 'force-dynamic';

const STATUS_BADGES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-blue-100 text-blue-800',
  paid: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
};

/**
 * DEV02 — Mes demandes personnelles (ex. R21) : liste limitée aux demandes
 * déposées par l'utilisateur connecté (requested_by), aucun accès au registre
 * global ni aux demandes des tiers. Aucun droit finance requis ; l'affiliation
 * active est exigée par requireSchoolContext + le RPC.
 */
export default async function PersonalExpensesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, q.year, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  const schoolId = ctx.school.id;
  const selectedYear = ctx.activeYear;

  const { data: expenses, error } = await ctx.db
    .from('school_expenses')
    .select('id, category, label, amount_cents, status, rejection_reason, created_at')
    .eq('school_id', schoolId)
    .eq('requested_by', ctx.user.id)
    .order('created_at', { ascending: false })
    .limit(100);

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Mes demandes</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Mes demandes de dépense</h1>
          <p className="mt-1 text-sm text-slate-500">Vous ne voyez que vos propres demandes. Aucune validation ni paiement de votre part.</p>
        </div>
        <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
          ← Pilotage
        </Link>
      </header>

      {q.error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{q.error}</p>}
      {q.saved && <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Demande déposée.</p>}
      {error && <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm">{error.message}</p>}

      {selectedYear && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Nouvelle demande personnelle</h2>
          <form action={createPersonalExpense} className="grid gap-3 sm:grid-cols-4">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={selectedYear.id} />
            <select name="category" required className="rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="fournitures">Fournitures</option>
              <option value="maintenance">Maintenance</option>
              <option value="transport">Transport</option>
              <option value="utilitaires">Eau / Électricité / Internet</option>
              <option value="autre">Autre</option>
            </select>
            <input name="label" required minLength={2} placeholder="Libellé de la dépense" className="rounded-md border border-slate-300 px-3 py-2 text-sm sm:col-span-2" />
            <input type="number" step="0.01" min="0.01" name="amount_mad" required placeholder="Montant (MAD)" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <div className="sm:col-span-4">
              <button className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Déposer ma demande
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Mes demandes ({(expenses ?? []).length})</h2>
        </div>
        <div className="divide-y">
          {(expenses ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune demande déposée.</p>}
          {(expenses ?? []).map((exp) => (
            <div key={exp.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-sm">
              <div>
                <p className="font-medium text-slate-900">
                  {exp.label} · <span className="font-semibold">{formatMoneyCents(exp.amount_cents)}</span>
                  <span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${STATUS_BADGES[exp.status] ?? 'bg-slate-100'}`}>
                    {exp.status}
                  </span>
                </p>
                <p className="text-xs text-slate-500">
                  Catégorie : {exp.category} · {new Date(exp.created_at).toLocaleString('fr-FR')}
                  {exp.rejection_reason ? ` · Motif : ${exp.rejection_reason}` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}



