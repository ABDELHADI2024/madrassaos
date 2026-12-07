import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { formatMoneyCents } from '@sms-pro/ui';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function BudgetsPage({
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

  const { data: expenses } = await ctx.db
    .from('school_expenses')
    .select('category, amount_cents, status')
    .eq('school_id', schoolId);

  const byCategory = new Map<string, { pending: number; approved: number; paid: number }>();
  for (const e of expenses ?? []) {
    const entry = byCategory.get(e.category) ?? { pending: 0, approved: 0, paid: 0 };
    if (e.status === 'pending') entry.pending += e.amount_cents ?? 0;
    if (e.status === 'approved') entry.approved += e.amount_cents ?? 0;
    if (e.status === 'paid') entry.paid += e.amount_cents ?? 0;
    byCategory.set(e.category, entry);
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Finance scolaire (MAD)</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Suivi des Dépenses par Catégorie</h1>
          <p className="mt-1 text-sm text-slate-500">
            Agrégats réels issus des dépenses validées et décaissées (achats & fournisseurs avancés prévus au LOT-12)
          </p>
        </div>
        <Link href={`/school/finance?school=${schoolId}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="text-sm text-teal-700 underline">
          ← Pilotage
        </Link>
      </header>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-semibold">Consommation réelle par catégorie</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">Catégorie</th>
                <th className="px-4 py-2">En attente</th>
                <th className="px-4 py-2">Approuvées</th>
                <th className="px-4 py-2">Décaissées</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {byCategory.size === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">Aucune dépense enregistrée.</td>
                </tr>
              )}
              {Array.from(byCategory.entries()).map(([cat, vals]) => (
                <tr key={cat}>
                  <td className="px-4 py-3 font-medium capitalize">{cat}</td>
                  <td className="px-4 py-3">{formatMoneyCents(vals.pending)}</td>
                  <td className="px-4 py-3 text-blue-700">{formatMoneyCents(vals.approved)}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">{formatMoneyCents(vals.paid)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
