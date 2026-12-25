import { requireGroupContext } from '@/lib/group-context';
import { computeGroupConsolidatedTotals, hasGroupPermission } from '@sms-pro/domain';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import { GroupCsvExportButton } from '../_components/csv-export-button';

export const dynamic = 'force-dynamic';

/** M02-F015 / M02-F025 / M02-F033 : Pédagogie consolidée (moyennes pondérées, sans faux KPI). */
export default async function GroupPedagogyPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.pedagogy.read',
  });

  const { db, activeGroup, permissions, aggregates, aggregateError, accessDenied, roleLabel } = ctx;
  const canExport = hasGroupPermission(permissions, 'group.pedagogy.export');
  const totals = computeGroupConsolidatedTotals(aggregates);

  const scopedSchoolIds = aggregates.map((a) => a.schoolId);
  const classesBySchool = new Map<string, number>();
  const evalsBySchool = new Map<string, number>();

  if (!accessDenied && activeGroup && scopedSchoolIds.length > 0) {
    const [{ data: classRows }, { data: evalRows }] = await Promise.all([
      db.from('classes').select('id, school_id').in('school_id', scopedSchoolIds),
      db.from('evaluations').select('id, school_id').in('school_id', scopedSchoolIds),
    ]);

    for (const c of (classRows ?? []) as Array<{ school_id: string }>) {
      classesBySchool.set(c.school_id, (classesBySchool.get(c.school_id) ?? 0) + 1);
    }
    for (const e of (evalRows ?? []) as Array<{ school_id: string }>) {
      evalsBySchool.set(e.school_id, (evalsBySchool.get(e.school_id) ?? 0) + 1);
    }
  }

  const totalAbsences = Math.max(0, totals.attendanceTotalCount - totals.attendancePresentCount);
  const totalClasses = [...classesBySchool.values()].reduce((a, b) => a + b, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Pédagogie — vue consolidée groupe"
        subtitle="Effectifs, inscriptions actives, classes, évaluations et assiduité pondérée par établissement."
        activePath="/group/pedagogy"
      />

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Pédagogie groupe" />
      ) : (
        <>
          {aggregateError && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Consolidation indisponible : les indicateurs pédagogiques ne sont pas certifiés.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Effectif élèves</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{totals.totalStudents}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Inscriptions actives</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{totals.totalActiveEnrollments}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Assiduité pondérée</p>
              <p className="mt-1 text-2xl font-bold text-[#087F78]">
                {totals.attendanceRatePercent !== null ? `${totals.attendanceRatePercent}%` : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Absences / Classes</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">
                {totalAbsences} <span className="text-xs font-normal text-slate-500">abs. · {totalClasses} cl.</span>
              </p>
            </div>
          </div>

          <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#10243A]">
                Comparaison pédagogique ({aggregates.length} établissement(s))
              </h2>
              {canExport && activeGroup && (
                <GroupCsvExportButton
                  filename={`groupe-${activeGroup.code}-pedagogie.csv`}
                  headers={[
                    'school_code',
                    'school_name',
                    'students',
                    'active_enrollments',
                    'classes',
                    'evaluations',
                    'attendance_present',
                    'attendance_total',
                    'attendance_rate_percent',
                  ]}
                  rows={aggregates.map((r) => [
                    r.schoolCode ?? '',
                    r.schoolName,
                    r.studentCount,
                    r.activeEnrollmentCount,
                    classesBySchool.get(r.schoolId) ?? 0,
                    evalsBySchool.get(r.schoolId) ?? 0,
                    r.attendancePresentCount,
                    r.attendanceTotalCount,
                    r.attendanceTotalCount > 0
                      ? (Math.round((r.attendancePresentCount / r.attendanceTotalCount) * 1000) / 10).toFixed(1)
                      : '',
                  ])}
                  label="Exporter pédagogie CSV"
                />
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#DCE4ED] text-slate-500">
                    <th className="py-2 pe-3">Établissement</th>
                    <th className="py-2 pe-3">Élèves</th>
                    <th className="py-2 pe-3">Inscriptions</th>
                    <th className="py-2 pe-3">Classes</th>
                    <th className="py-2 pe-3">Évaluations</th>
                    <th className="py-2 pe-3">Présences / Relevés</th>
                    <th className="py-2">Taux assiduité</th>
                  </tr>
                </thead>
                <tbody>
                  {aggregates.map((r) => {
                    const rate =
                      r.attendanceTotalCount > 0
                        ? `${(Math.round((r.attendancePresentCount / r.attendanceTotalCount) * 1000) / 10).toFixed(1)}%`
                        : '—';
                    return (
                      <tr key={r.schoolId} className="border-b border-slate-100">
                        <td className="py-2.5 pe-3 font-medium text-[#10243A]">{r.schoolName}</td>
                        <td className="py-2.5 pe-3 font-semibold">{r.studentCount}</td>
                        <td className="py-2.5 pe-3">{r.activeEnrollmentCount}</td>
                        <td className="py-2.5 pe-3">{classesBySchool.get(r.schoolId) ?? 0}</td>
                        <td className="py-2.5 pe-3">{evalsBySchool.get(r.schoolId) ?? 0}</td>
                        <td className="py-2.5 pe-3">
                          {r.attendancePresentCount} / {r.attendanceTotalCount}
                        </td>
                        <td className="py-2.5 font-semibold text-[#087F78]">{rate}</td>
                      </tr>
                    );
                  })}
                  {aggregates.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-400">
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



