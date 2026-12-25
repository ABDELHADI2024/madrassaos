import Link from 'next/link';
import { buildGroupHref, requireGroupContext } from '@/lib/group-context';
import { hasGroupPermission } from '@sms-pro/domain';
import { Badge } from '@/components/ui/badge';
import { GroupAccessDeniedCard, GroupShellHeader } from '../_components/group-shell-header';
import { GroupCsvExportButton } from '../_components/csv-export-button';

export const dynamic = 'force-dynamic';

/** M02-F017 / M02-F021 / M02-F034 : Admissions consolidées multi-établissements. */
export default async function GroupAdmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string; stage?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.admissions.read',
  });

  const { db, activeGroup, permissions, aggregates, aggregateError, groupSchools, selectedSchoolId, accessDenied, roleLabel } = ctx;
  const canExport = hasGroupPermission(permissions, 'group.admissions.export');
  const stageFilter = q.stage?.trim() || '';

  const scopedSchoolIds = aggregates.map((a) => a.schoolId);
  let admissionRows: Array<{
    id: string;
    school_id: string;
    desired_level: string;
    stage: string;
    created_at: string;
  }> = [];

  if (!accessDenied && activeGroup && scopedSchoolIds.length > 0) {
    let query = db
      .from('admissions')
      .select('id, school_id, desired_level, stage, created_at')
      .in('school_id', scopedSchoolIds)
      .order('created_at', { ascending: false })
      .limit(100);
    if (stageFilter) query = query.eq('stage', stageFilter);
    const { data } = await query;
    admissionRows = (data ?? []) as typeof admissionRows;
  }

  const schoolNameMap = new Map(groupSchools.map((s) => [s.id, s.commercial_name ?? s.name]));
  const countsBySchool = new Map<string, { total: number; pending: number; accepted: number; rejected: number }>();
  for (const a of admissionRows) {
    const cur = countsBySchool.get(a.school_id) ?? { total: 0, pending: 0, accepted: 0, rejected: 0 };
    cur.total += 1;
    if (a.stage === 'submitted' || a.stage === 'reviewing' || a.stage === 'waitlist') cur.pending += 1;
    if (a.stage === 'accepted' || a.stage === 'converted') cur.accepted += 1;
    if (a.stage === 'rejected') cur.rejected += 1;
    countsBySchool.set(a.school_id, cur);
  }

  const totalPending = admissionRows.filter((r) => ['submitted', 'reviewing', 'waitlist'].includes(r.stage)).length;
  const totalAccepted = admissionRows.filter((r) => ['accepted', 'converted'].includes(r.stage)).length;
  const stages = ['', 'submitted', 'reviewing', 'accepted', 'waitlist', 'rejected', 'converted'];

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Admissions — vue consolidée groupe"
        subtitle="Suivi consolidé des candidatures et effectifs scolarisés par établissement du groupe."
        activePath="/group/admissions"
      />

      {accessDenied ? (
        <GroupAccessDeniedCard roleLabel={roleLabel} groupId={activeGroup?.id} domainLabel="Admissions groupe" />
      ) : (
        <>
          {aggregateError && (
            <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Consolidation indisponible : les indicateurs ne sont pas certifiés.
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Dossiers recensés</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{admissionRows.length}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">En instruction / Attente</p>
              <p className="mt-1 text-2xl font-bold text-amber-700">{totalPending}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Acceptés / Convertis</p>
              <p className="mt-1 text-2xl font-bold text-[#087F78]">{totalAccepted}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Statut :</span>
            {stages.map((st) => {
              const base = buildGroupHref('/group/admissions', activeGroup?.id, selectedSchoolId);
              const href = st ? `${base}${base.includes('?') ? '&' : '?'}stage=${encodeURIComponent(st)}` : base;
              return (
                <Link
                  key={st || 'all'}
                  href={href}
                  className={`rounded-md border px-2.5 py-1 font-medium ${
                    stageFilter === st
                      ? 'border-[#087F78] bg-[#087F78] text-white'
                      : 'border-[#DCE4ED] bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {st || 'Tous'}
                </Link>
              );
            })}
          </div>

          <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#10243A]">Synthèse par établissement</h2>
              {canExport && activeGroup && (
                <GroupCsvExportButton
                  filename={`groupe-${activeGroup.code}-admissions.csv`}
                  headers={['school_code', 'school_name', 'students', 'admissions_total', 'pending', 'accepted', 'rejected']}
                  rows={aggregates.map((r) => {
                    const c = countsBySchool.get(r.schoolId) ?? { total: 0, pending: 0, accepted: 0, rejected: 0 };
                    return [r.schoolCode ?? '', r.schoolName, r.studentCount, c.total, c.pending, c.accepted, c.rejected];
                  })}
                  label="Exporter admissions CSV"
                />
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs">
                <thead>
                  <tr className="border-b border-[#DCE4ED] text-slate-500">
                    <th className="py-2 pe-3">Établissement</th>
                    <th className="py-2 pe-3">Statut</th>
                    <th className="py-2 pe-3">Élèves</th>
                    <th className="py-2 pe-3">Candidatures</th>
                    <th className="py-2 pe-3">En cours</th>
                    <th className="py-2">Acceptées</th>
                  </tr>
                </thead>
                <tbody>
                  {aggregates.map((r) => {
                    const c = countsBySchool.get(r.schoolId) ?? { total: 0, pending: 0, accepted: 0, rejected: 0 };
                    return (
                      <tr key={r.schoolId} className="border-b border-slate-100">
                        <td className="py-2.5 pe-3 font-medium text-[#10243A]">
                          {r.schoolName} <span className="font-mono text-slate-400">({r.schoolCode ?? '—'})</span>
                        </td>
                        <td className="py-2.5 pe-3">
                          <Badge variant={r.schoolStatus === 'active' ? 'success' : 'secondary'}>{r.schoolStatus}</Badge>
                        </td>
                        <td className="py-2.5 pe-3 font-semibold">{r.studentCount}</td>
                        <td className="py-2.5 pe-3">{c.total}</td>
                        <td className="py-2.5 pe-3 text-amber-700">{c.pending}</td>
                        <td className="py-2.5 font-semibold text-[#087F78]">{c.accepted}</td>
                      </tr>
                    );
                  })}
                  {aggregates.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-slate-400">
                        Aucun établissement rattaché à ce groupe.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {admissionRows.length > 0 && (
            <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
              <h2 className="text-base font-semibold text-[#10243A]">
                Dossiers récents (anonymisés niveau groupe · {admissionRows.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs">
                  <thead>
                    <tr className="border-b border-[#DCE4ED] text-slate-500">
                      <th className="py-2 pe-3">Établissement</th>
                      <th className="py-2 pe-3">Niveau souhaité</th>
                      <th className="py-2 pe-3">Statut</th>
                      <th className="py-2">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admissionRows.slice(0, 25).map((a) => (
                      <tr key={a.id} className="border-b border-slate-100">
                        <td className="py-2 pe-3 font-medium">{schoolNameMap.get(a.school_id) ?? a.school_id}</td>
                        <td className="py-2 pe-3">{a.desired_level}</td>
                        <td className="py-2 pe-3">
                          <Badge variant="outline">{a.stage}</Badge>
                        </td>
                        <td className="py-2 font-mono text-slate-500">
                          {new Date(a.created_at).toLocaleDateString('fr-FR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}



