import { requireGroupContext } from '@/lib/group-context';
import {
  computeGroupConsolidatedTotals,
  GROUP_ROLE_LABELS,
  hasGroupPermission,
  isGroupRoleCode,
} from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GroupAggregatesTable } from './group-dashboard-client';
import { GroupShellHeader } from './_components/group-shell-header';
import { GroupCsvExportButton } from './_components/csv-export-button';
import {
  decideSchoolAttachment,
  requestSchoolAttachment,
  updateGroupMemberStatus,
  upsertGroupMember,
} from './actions';

export const dynamic = 'force-dynamic';

export default async function GroupPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireGroupContext({
    requestedGroupId: q.group,
    requestedSchoolId: q.school,
    requiredPermission: 'group.dashboard.read',
  });

  const {
    db,
    user,
    activeGroup,
    permissions,
    aggregates,
    aggregateError,
    groupSchools,
    selectedSchoolId,
  } = ctx;

  const canReadFinance = hasGroupPermission(permissions, 'group.finance.read');
  const canReadLinks = hasGroupPermission(permissions, 'group.links.read');
  const canRequestLinks = hasGroupPermission(permissions, 'group.links.request');
  const canDecideLinks = hasGroupPermission(permissions, 'group.links.decide');
  const canReadMembers = hasGroupPermission(permissions, 'group.members.read');
  const canManageMembers = hasGroupPermission(permissions, 'group.members.manage');
  const canReadAudit = hasGroupPermission(permissions, 'group.audit.read');
  const canExportAudit = hasGroupPermission(permissions, 'group.audit.export');
  const canExportAggregates =
    hasGroupPermission(permissions, 'group.finance.export') ||
    hasGroupPermission(permissions, 'group.pedagogy.export') ||
    hasGroupPermission(permissions, 'group.admissions.export') ||
    hasGroupPermission(permissions, 'group.audit.export');

  let links: Array<{ id: string; group_id: string; school_id: string; status: string }> = [];
  let members: Array<{ id: string; user_id: string; role_code: string; status: string }> = [];
  let accessibleSchools: Array<{ id: string; name: string; commercial_name: string | null }> = [];
  let auditRows: Array<{
    id: string;
    domain: string;
    school_id: string | null;
    action_code: string;
    entity_type: string;
    entity_id: string | null;
    created_at: string;
  }> = [];

  if (activeGroup) {
    const scopedSchoolIds = selectedSchoolId
      ? [selectedSchoolId]
      : groupSchools.map((s) => s.id);

    const [linkRes, memberRes, schoolRes, auditRes] = await Promise.all([
      canReadLinks
        ? db
            .from('group_school_links')
            .select('id, group_id, school_id, status')
            .eq('group_id', activeGroup.id)
            .order('created_at', { ascending: false })
        : Promise.resolve({ data: [] }),
      canReadMembers
        ? db
            .from('group_memberships')
            .select('id, user_id, role_code, status')
            .eq('group_id', activeGroup.id)
            .order('created_at', { ascending: false })
        : Promise.resolve({ data: [] }),
      canRequestLinks
        ? db.from('schools').select('id, name, commercial_name').order('name')
        : Promise.resolve({ data: [] }),
      canReadAudit && scopedSchoolIds.length > 0
        ? db
            .from('audit_logs')
            .select('id, domain, school_id, action_code, entity_type, entity_id, created_at')
            .in('school_id', scopedSchoolIds)
            .order('created_at', { ascending: false })
            .limit(20)
        : Promise.resolve({ data: [] }),
    ]);

    links = (linkRes.data ?? []) as typeof links;
    members = (memberRes.data ?? []) as typeof members;
    accessibleSchools = (schoolRes.data ?? []) as typeof accessibleSchools;
    auditRows = (auditRes.data ?? []) as typeof auditRows;
  }

  const totals = computeGroupConsolidatedTotals(aggregates);
  const schoolNameMap = new Map<string, string>([
    ...groupSchools.map((s): [string, string] => [s.id, s.commercial_name ?? s.name]),
    ...accessibleSchools.map((s): [string, string] => [s.id, s.commercial_name ?? s.name]),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <GroupShellHeader
        ctx={ctx}
        title="Gouvernance de Groupe Scolaire"
        subtitle="Consolidation multi-établissements filtrée selon votre mandat et votre périmètre autorisé."
        activePath="/group"
      />

      {aggregateError && (
        <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          Consolidation indisponible : les indicateurs ne sont pas certifiés.
        </p>
      )}

      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Opération groupe enregistrée ({q.saved}).
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {!activeGroup ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-slate-500">
            Aucun groupe scolaire mandaté pour ce compte.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className={`grid gap-4 sm:grid-cols-2 ${canReadFinance ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Établissements rattachés</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{totals.schoolCount}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Effectif total élèves</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">{totals.totalStudents}</p>
            </div>
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Taux d’assiduité consolidé</p>
              <p className="mt-1 text-2xl font-bold text-[#087F78]">
                {totals.attendanceRatePercent !== null ? `${totals.attendanceRatePercent}%` : '—'}
              </p>
            </div>
            {canReadFinance && (
              <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
                <p className="text-xs text-slate-500">Recouvrement scolaire</p>
                <p className="mt-1 text-2xl font-bold text-[#10243A]">
                  {formatMoneyCents(totals.totalPaidCents)}
                  {totals.collectionRatePercent !== null && (
                    <span className="ms-1 text-xs font-normal text-slate-500">({totals.collectionRatePercent}%)</span>
                  )}
                </p>
              </div>
            )}
          </div>

          <GroupAggregatesTable
            groupCode={activeGroup.code}
            rows={aggregates}
            showFinance={canReadFinance}
            canExport={canExportAggregates}
          />

          {(canReadLinks || canReadMembers) && (
            <div className="grid gap-6 lg:grid-cols-2">
              {canReadLinks && (
                <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
                  <h2 className="text-base font-semibold text-[#10243A]">Rattachements consentis</h2>
                  {canRequestLinks && accessibleSchools.length > 0 && (
                    <form action={requestSchoolAttachment} className="flex flex-wrap gap-2">
                      <input type="hidden" name="group_id" value={activeGroup.id} />
                      <select required name="school_id" className="flex-1 rounded border border-[#DCE4ED] px-2.5 py-1.5 text-xs">
                        {accessibleSchools.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.commercial_name ?? s.name}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                        Demander rattachement
                      </button>
                    </form>
                  )}
                  <div className="space-y-2 text-xs">
                    {links.map((l) => (
                      <div key={l.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] p-2.5">
                        <div>
                          <span className="font-semibold text-[#10243A]">
                            {schoolNameMap.get(l.school_id) ?? l.school_id}
                          </span>{' '}
                          <Badge variant="outline">{l.status}</Badge>
                        </div>
                        {canDecideLinks && (
                          <div className="flex gap-1.5">
                            {l.status === 'pending' && (
                              <>
                                <form action={decideSchoolAttachment}>
                                  <input type="hidden" name="group_id" value={activeGroup.id} />
                                  <input type="hidden" name="link_id" value={l.id} />
                                  <input type="hidden" name="decision" value="accept" />
                                  <button type="submit" className="rounded bg-emerald-600 px-2 py-1 font-semibold text-white">
                                    Accepter
                                  </button>
                                </form>
                                <form action={decideSchoolAttachment}>
                                  <input type="hidden" name="group_id" value={activeGroup.id} />
                                  <input type="hidden" name="link_id" value={l.id} />
                                  <input type="hidden" name="decision" value="reject" />
                                  <button type="submit" className="rounded border border-slate-300 px-2 py-1 text-slate-700">
                                    Refuser
                                  </button>
                                </form>
                              </>
                            )}
                            {l.status === 'active' && (
                              <form action={decideSchoolAttachment}>
                                <input type="hidden" name="group_id" value={activeGroup.id} />
                                <input type="hidden" name="link_id" value={l.id} />
                                <input type="hidden" name="decision" value="revoke" />
                                <button type="submit" className="rounded border border-red-300 px-2 py-1 text-red-700">
                                  Révoquer
                                </button>
                              </form>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    {links.length === 0 && <p className="text-slate-400">Aucune demande de rattachement.</p>}
                  </div>
                </section>
              )}

              {canReadMembers && (
                <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
                  <h2 className="text-base font-semibold text-[#10243A]">Mandats groupe ({members.length})</h2>
                  {canManageMembers && (
                    <form action={upsertGroupMember} className="grid gap-2 sm:grid-cols-3">
                      <input type="hidden" name="group_id" value={activeGroup.id} />
                      <input
                        required
                        name="user_id"
                        placeholder="UUID utilisateur"
                        className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs"
                      />
                      <select name="role_code" className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs">
                        <option value="group_director">Directeur Groupe</option>
                        <option value="group_administration">Responsable Administratif Groupe</option>
                        <option value="group_secretary">Secrétaire Groupe</option>
                        <option value="group_finance">Responsable Financier Groupe</option>
                        <option value="group_pedagogy">Responsable Pédagogique Groupe</option>
                        <option value="group_auditor">Auditeur Groupe</option>
                      </select>
                      <button type="submit" className="rounded bg-[#10243A] px-3 py-1.5 text-xs font-semibold text-white">
                        Attribuer mandat
                      </button>
                    </form>
                  )}
                  <div className="space-y-2 text-xs">
                    {members.map((m) => (
                      <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] p-2.5">
                        <div>
                          <span className="font-mono text-slate-700">{m.user_id}</span>
                          <div className="mt-1 flex items-center gap-1.5">
                            <Badge variant="outline">
                              {isGroupRoleCode(m.role_code) ? GROUP_ROLE_LABELS[m.role_code] : m.role_code}
                            </Badge>
                            <Badge variant={m.status === 'active' ? 'success' : 'secondary'}>{m.status}</Badge>
                          </div>
                        </div>
                        {canManageMembers && m.user_id !== user.id && (
                          <div className="flex gap-1.5">
                            {m.status === 'active' ? (
                              <form action={updateGroupMemberStatus}>
                                <input type="hidden" name="group_id" value={activeGroup.id} />
                                <input type="hidden" name="membership_id" value={m.id} />
                                <input type="hidden" name="user_id" value={m.user_id} />
                                <input type="hidden" name="status" value="revoked" />
                                <button type="submit" className="rounded border border-red-300 px-2 py-1 text-red-700 hover:bg-red-50">
                                  Révoquer
                                </button>
                              </form>
                            ) : (
                              <form action={updateGroupMemberStatus}>
                                <input type="hidden" name="group_id" value={activeGroup.id} />
                                <input type="hidden" name="membership_id" value={m.id} />
                                <input type="hidden" name="user_id" value={m.user_id} />
                                <input type="hidden" name="status" value="active" />
                                <button type="submit" className="rounded border border-emerald-300 px-2 py-1 text-emerald-700 hover:bg-emerald-50">
                                  Réactiver
                                </button>
                              </form>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                    {members.length === 0 && <p className="text-slate-400">Aucun mandat groupe additionnel.</p>}
                  </div>
                </section>
              )}
            </div>
          )}

          {canReadAudit && (
            <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-[#10243A]">
                    Journal d’audit &amp; traçabilité ({auditRows.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Événements récents du périmètre groupe (aucun secret exposé).
                  </p>
                </div>
                {canExportAudit && (
                  <GroupCsvExportButton
                    filename={`groupe-${activeGroup.code}-audit.csv`}
                    headers={['date', 'domaine', 'etablissement', 'action', 'entite', 'identifiant']}
                    rows={auditRows.map((a) => [
                      a.created_at,
                      a.domain,
                      a.school_id ? schoolNameMap.get(a.school_id) ?? a.school_id : '—',
                      a.action_code,
                      a.entity_type,
                      a.entity_id ?? '',
                    ])}
                    label="Exporter journal CSV"
                  />
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs">
                  <thead>
                    <tr className="border-b border-[#DCE4ED] text-slate-500">
                      <th className="py-2 pe-3">Date</th>
                      <th className="py-2 pe-3">Établissement</th>
                      <th className="py-2 pe-3">Action</th>
                      <th className="py-2">Entité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditRows.map((a) => (
                      <tr key={a.id} className="border-b border-slate-100">
                        <td className="py-2 pe-3 font-mono text-slate-500">
                          {new Date(a.created_at).toLocaleString('fr-FR')}
                        </td>
                        <td className="py-2 pe-3">
                          {a.school_id ? schoolNameMap.get(a.school_id) ?? a.school_id : '—'}
                        </td>
                        <td className="py-2 pe-3 font-semibold text-[#10243A]">{a.action_code}</td>
                        <td className="py-2 text-slate-600">{a.entity_type}</td>
                      </tr>
                    ))}
                    {auditRows.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-4 text-center text-slate-400">
                          Aucun événement d’audit disponible pour ce périmètre.
                        </td>
                      </tr>
                    )}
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



