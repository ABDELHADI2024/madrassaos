import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';
import { approveExpense, createExpense, payExpense, rejectExpense } from '../actions';

export const dynamic = 'force-dynamic';

const STATUS_BADGES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  approved: 'bg-blue-100 text-blue-800',
  paid: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800',
};

export default async function ExpensesPage({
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

  const [{ data: expenses, error }, { data: openRegister }] = await Promise.all([
    ctx.db
      .from('school_expenses')
      .select('id, category, label, amount_cents, status, requested_by, approved_by, paid_at, rejection_reason, created_at')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(100),
    ctx.db
      .from('school_cash_registers')
      .select('id')
      .eq('school_id', schoolId)
      .eq('status', 'open')
      .maybeSingle(),
  ]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Petites Dépenses & Décaissements</h1>
          <p className="mt-1 text-sm text-slate-500">Séparation stricte demandeur / approbateur / caissier</p>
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
          <h2 className="mb-3 text-lg font-semibold">Nouvelle demande de dépense</h2>
          <form action={createExpense} className="grid gap-3 sm:grid-cols-4">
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
                Soumettre la dépense
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Registre des dépenses ({(expenses ?? []).length})</h2>
        </div>
        <div className="divide-y">
          {(expenses ?? []).length === 0 && <p className="p-6 text-sm text-slate-500">Aucune dépense enregistrée.</p>}
          {(expenses ?? []).map((exp) => {
            const isRequester = exp.requested_by === ctx.user.id;
            return (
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
                <div className="flex flex-wrap items-center gap-2">
                  {exp.status === 'pending' && canApprove && !isRequester && selectedYear && (
                    <>
                      <form action={approveExpense}>
                        <input type="hidden" name="school_id" value={schoolId} />
                        <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                        <input type="hidden" name="id" value={exp.id} />
                        <button className="rounded bg-blue-600 px-3 py-1 text-xs text-white hover:bg-blue-700">Approuver</button>
                      </form>
                      <form action={rejectExpense} className="flex gap-1">
                        <input type="hidden" name="school_id" value={schoolId} />
                        <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                        <input type="hidden" name="id" value={exp.id} />
                        <input name="reason" placeholder="Motif" className="w-28 rounded border px-2 py-1 text-xs" />
                        <button className="rounded bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700">Rejeter</button>
                      </form>
                    </>
                  )}
                  {exp.status === 'approved' && canWrite && openRegister && selectedYear && (
                    <form action={payExpense}>
                      <input type="hidden" name="school_id" value={schoolId} />
                      <input type="hidden" name="academic_year_id" value={selectedYear.id} />
                      <input type="hidden" name="id" value={exp.id} />
                      <input type="hidden" name="cash_register_id" value={openRegister.id} />
                      <button className="rounded bg-emerald-700 px-3 py-1 text-xs text-white hover:bg-emerald-800">Décaisser (Caisse)</button>
                    </form>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}



