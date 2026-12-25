import { requireGroupContext } from '@/lib/group-context';
import { hasGroupPermission } from '@sms-pro/domain';
import { Badge } from '@/components/ui/badge';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import { GroupCsvExportButton } from '../_components/csv-export-button';

export const dynamic = 'force-dynamic';

/** M02-F017 / M02-F024 / M02-F034 : Ressources humaines consolidées (accès restreint aux rôles autorisés). */
export default async function GroupHrPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.hr.read',
  });

  const { db, activeGroup, permissions, aggregates, aggregateError, accessDenied, roleLabel } = ctx;
  const canExport = hasGroupPermission(permissions, 'group.hr.export');

  const scopedSchoolIds = aggregates.map((a) => a.schoolId);
  const staffBySchool = new Map<string, number>();
  const leavesBySchool = new Map<string, { pending: number; approved: number }>();

  if (!accessDenied && activeGroup && scopedSchoolIds.length > 0) {
    const [{ data: empRows }, { data: leaveRows }] = await Promise.all([
      db.from('hr_employees').select('id, school_id').in('school_id', scopedSchoolIds),
      db.from('hr_leaves').select('id, school_id, status').in('school_id', scopedSchoolIds),
    ]);

    for (const e of (empRows ?? []) as Array<{ school_id: string }>) {
      staffBySchool.set(e.school_id, (staffBySchool.get(e.school_id) ?? 0) + 1);
    }
    for (const l of (leaveRows ?? []) as Array<{ school_id: string; status: string }>) {
      const cur = leavesBySchool.get(l.school_id) ?? { pending: 0, approved: 0 };
      if (l.status === 'pending') cur.pending += 1;
      if (l.status === 'approved') cur.approved += 1;
      leavesBySchool.set(l.school_id, cur);
    }
  }

  const totalStaff = [...staffBySchool.values()].reduce((a, b) => a + b, 0);
  const totalPendingLeaves = [...leavesBySchool.values()].reduce((a, b) => a + b.pending, 0);
  const totalApprovedLeaves = [...leavesBySchool.values()].reduce((a, b) => a + b.approved, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Ressources humaines — vue consolidée groupe"
        subtitle="Effectifs du personnel et suivi des congés agrégés par établissement (données nominatives protégées)."
        activePath="/group/hr"
      />

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Ressources humaines groupe" />
      ) : (
        <>
          {aggregateError && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Consolidation indisponible : les indicateurs RH ne sont pas certifiés.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Effectif personnel recensé</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{totalStaff}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Congés en attente</p>
              <p className="mt-1 text-2xl font-bold text-amber-700">{totalPendingLeaves}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Congés approuvés</p>
              <p className="mt-1 text-2xl font-bold text-[#087F78]">{totalApprovedLeaves}</p>
            </div>
          </div>

          <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#10243A]">
                Répartition RH par établissement ({aggregates.length})
              </h2>
              {canExport && activeGroup && (
                <GroupCsvExportButton
                  filename={`groupe-${activeGroup.code}-rh.csv`}
                  headers={['school_code', 'school_name', 'status', 'staff_count', 'leaves_pending', 'leaves_approved']}
                  rows={aggregates.map((r) => {
                    const lv = leavesBySchool.get(r.schoolId) ?? { pending: 0, approved: 0 };
                    return [r.schoolCode ?? '', r.schoolName, r.schoolStatus, staffBySchool.get(r.schoolId) ?? 0, lv.pending, lv.approved];
                  })}
                  label="Exporter RH CSV"
                />
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#DCE4ED] text-slate-500">
                    <th className="py-2 pe-3">Établissement</th>
                    <th className="py-2 pe-3">Statut</th>
                    <th className="py-2 pe-3">Personnel</th>
                    <th className="py-2 pe-3">Congés en attente</th>
                    <th className="py-2">Congés approuvés</th>
                  </tr>
                </thead>
                <tbody>
                  {aggregates.map((r) => {
                    const lv = leavesBySchool.get(r.schoolId) ?? { pending: 0, approved: 0 };
                    return (
                      <tr key={r.schoolId} className="border-b border-slate-100">
                        <td className="py-2.5 pe-3 font-medium text-[#10243A]">{r.schoolName}</td>
                        <td className="py-2.5 pe-3">
                          <Badge variant={r.schoolStatus === 'active' ? 'success' : 'secondary'}>{r.schoolStatus}</Badge>
                        </td>
                        <td className="py-2.5 pe-3 font-semibold">{staffBySchool.get(r.schoolId) ?? 0}</td>
                        <td className="py-2.5 pe-3 text-amber-700">{lv.pending}</td>
                        <td className="py-2.5 text-[#087F78]">{lv.approved}</td>
                      </tr>
                    );
                  })}
                  {aggregates.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        Aucun établissement rattaché à ce groupe.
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



