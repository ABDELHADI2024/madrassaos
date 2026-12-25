import { requireGroupContext } from '@/lib/group-context';
import { computeGroupFinanceTotals, hasGroupPermission } from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import { Badge } from '@/components/ui/badge';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import { GroupCsvExportButton } from '../_components/csv-export-button';

export const dynamic = 'force-dynamic';

/** M02-F016 / M02-F023 / M02-F032 : Finance scolaire consolidée (strictement distincte du SaaS). */
export default async function GroupFinancePage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.finance.read',
  });

  const { db, activeGroup, permissions, aggregates, aggregateError, groupSchools, accessDenied, roleLabel } = ctx;
  const canExport = hasGroupPermission(permissions, 'group.finance.export');

  const scopedSchoolIds = aggregates.map((a) => a.schoolId);
  const expenseBySchool = new Map<string, number>();

  if (!accessDenied && activeGroup && scopedSchoolIds.length > 0) {
    const { data: expenseRows } = await db
      .from('school_expenses')
      .select('school_id, amount_cents, status')
      .in('school_id', scopedSchoolIds)
      .in('status', ['approved', 'paid']);

    for (const row of (expenseRows ?? []) as Array<{ school_id: string; amount_cents: number }>) {
      expenseBySchool.set(
        row.school_id,
        (expenseBySchool.get(row.school_id) ?? 0) + Math.max(0, Number(row.amount_cents ?? 0))
      );
    }
  }

  const financeRows = aggregates.map((a) => {
    const expensesCents = expenseBySchool.get(a.schoolId) ?? 0;
    const unpaidCents = Math.max(0, a.schoolInvoicedCents - a.schoolPaidCents);
    const collectionRate =
      a.schoolInvoicedCents > 0 ? Math.round((a.schoolPaidCents / a.schoolInvoicedCents) * 1000) / 10 : null;
    const schoolMeta = groupSchools.find((s) => s.id === a.schoolId);
    const financeModuleEnabled = schoolMeta?.enabled_modules
      ? schoolMeta.enabled_modules.includes('M05') || schoolMeta.enabled_modules.includes('M04')
      : true;
    return {
      ...a,
      expensesCents,
      unpaidCents,
      netCents: a.schoolPaidCents - expensesCents,
      collectionRate,
      financeModuleEnabled,
    };
  });

  const totals = computeGroupFinanceTotals(
    financeRows.map((r) => ({
      schoolId: r.schoolId,
      invoicedCents: r.schoolInvoicedCents,
      paidCents: r.schoolPaidCents,
      expensesCents: r.expensesCents,
    }))
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Finance scolaire — vue consolidée groupe"
        subtitle="Facturation, encaissements, impayés et dépenses scolaires consolidés (hors abonnements SaaS)."
        activePath="/group/finance"
      />

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Finance groupe" />
      ) : (
        <>
          {aggregateError && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Consolidation indisponible : les indicateurs financiers ne sont pas certifiés.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Facturé scolaire</p>
              <p className="mt-1 text-xl font-bold text-[#10243A]">{formatMoneyCents(totals.totalInvoicedCents)}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Encaissé</p>
              <p className="mt-1 text-xl font-bold text-[#087F78]">{formatMoneyCents(totals.totalPaidCents)}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Impayés</p>
              <p className="mt-1 text-xl font-bold text-amber-700">{formatMoneyCents(totals.totalUnpaidCents)}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Dépenses validées</p>
              <p className="mt-1 text-xl font-bold text-slate-800">{formatMoneyCents(totals.totalExpensesCents)}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Taux de recouvrement</p>
              <p className="mt-1 text-xl font-bold text-[#10243A]">
                {totals.collectionRatePercent !== null ? `${totals.collectionRatePercent}%` : '—'}
              </p>
            </div>
          </div>

          <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#10243A]">
                Comparaison financière par établissement ({financeRows.length})
              </h2>
              {canExport && activeGroup && (
                <GroupCsvExportButton
                  filename={`groupe-${activeGroup.code}-finance.csv`}
                  headers={[
                    'school_code',
                    'school_name',
                    'invoiced_cents',
                    'paid_cents',
                    'unpaid_cents',
                    'expenses_cents',
                    'net_cents',
                    'collection_rate_percent',
                  ]}
                  rows={financeRows.map((r) => [
                    r.schoolCode ?? '',
                    r.schoolName,
                    r.schoolInvoicedCents,
                    r.schoolPaidCents,
                    r.unpaidCents,
                    r.expensesCents,
                    r.netCents,
                    r.collectionRate ?? '',
                  ])}
                  label="Exporter finance CSV"
                />
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#DCE4ED] text-slate-500">
                    <th className="py-2 pe-3">Établissement</th>
                    <th className="py-2 pe-3">Facturé</th>
                    <th className="py-2 pe-3">Encaissé</th>
                    <th className="py-2 pe-3">Impayés</th>
                    <th className="py-2 pe-3">Dépenses</th>
                    <th className="py-2 pe-3">Solde net</th>
                    <th className="py-2">Recouvrement</th>
                  </tr>
                </thead>
                <tbody>
                  {financeRows.map((r) => (
                    <tr key={r.schoolId} className="border-b border-slate-100">
                      <td className="py-2.5 pe-3 font-medium text-[#10243A]">
                        {r.schoolName}{' '}
                        {!r.financeModuleEnabled && <Badge variant="secondary">Module limité</Badge>}
                      </td>
                      <td className="py-2.5 pe-3">{formatMoneyCents(r.schoolInvoicedCents)}</td>
                      <td className="py-2.5 pe-3 font-semibold text-[#087F78]">{formatMoneyCents(r.schoolPaidCents)}</td>
                      <td className="py-2.5 pe-3 text-amber-700">{formatMoneyCents(r.unpaidCents)}</td>
                      <td className="py-2.5 pe-3">{formatMoneyCents(r.expensesCents)}</td>
                      <td className="py-2.5 pe-3 font-semibold">{formatMoneyCents(r.netCents)}</td>
                      <td className="py-2.5">{r.collectionRate !== null ? `${r.collectionRate}%` : '—'}</td>
                    </tr>
                  ))}
                  {financeRows.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-400">
                        Aucun établissement rattaché dans ce périmètre.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}



