import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { computeGroupConsolidatedTotals, type GroupSchoolAggregate } from '@sms-pro/domain';
import { formatMoneyCents } from '@sms-pro/ui';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GroupAggregatesTable } from './group-dashboard-client';
import { decideSchoolAttachment, requestSchoolAttachment, upsertGroupMember } from './actions';

export const dynamic = 'force-dynamic';

export default async function GroupPage({
  searchParams,
}: {
  searchParams: Promise<{ group?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user, isPlatformAdmin, schools: accessibleSchools } = await requireSchoolContext(
    undefined,
    undefined,
    'read'
  );

  const { data: groups } = await db
    .from('school_groups')
    .select('id, code, name, owner_user_id, created_at')
    .order('name');

  const groupList = groups ?? [];
  const activeGroup = (q.group ? groupList.find((g) => g.id === q.group) : undefined) ?? groupList[0] ?? null;

  let aggregateError = false;
  let aggregates: GroupSchoolAggregate[] = [];
  let links: Array<{ id: string; group_id: string; school_id: string; status: string }> = [];
  let members: Array<{ id: string; user_id: string; role_code: string; status: string }> = [];

  if (activeGroup) {
    const [{ data: kpiRows, error: rpcErr }, { data: linkRows }, { data: memberRows }] = await Promise.all([
      db.rpc('get_group_consolidated_kpis', { p_group_id: activeGroup.id }),
      db
        .from('group_school_links')
        .select('id, group_id, school_id, status')
        .eq('group_id', activeGroup.id)
        .order('created_at', { ascending: false }),
      db
        .from('group_memberships')
        .select('id, user_id, role_code, status')
        .eq('group_id', activeGroup.id)
        .order('created_at', { ascending: false }),
    ]);

    links = linkRows ?? [];
    members = memberRows ?? [];

    if (!rpcErr && Array.isArray(kpiRows)) {
      aggregates = kpiRows.map((r) => ({
        schoolId: String(r.school_id),
        schoolCode: r.school_code ? String(r.school_code) : null,
        schoolName: String(r.school_name ?? '—'),
        schoolStatus: String(r.school_status ?? '—'),
        studentCount: Number(r.student_count ?? 0),
        activeEnrollmentCount: Number(r.active_enrollment_count ?? 0),
        attendancePresentCount: Number(r.attendance_present_count ?? 0),
        attendanceTotalCount: Number(r.attendance_total_count ?? 0),
        schoolInvoicedCents: Number(r.school_invoiced_cents ?? 0),
        schoolPaidCents: Number(r.school_paid_cents ?? 0),
      }));
    } else {
      aggregateError = true;
      aggregates = [];
    }
  }

  const totals = computeGroupConsolidatedTotals(aggregates);
  const canManageGroup = Boolean(
    activeGroup && (isPlatformAdmin || activeGroup.owner_user_id === user.id)
  );
  const schoolNameMap = new Map(accessibleSchools.map((s) => [s.id, s.commercial_name ?? s.name]));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {aggregateError && <p role="alert">Consolidation indisponible : les indicateurs ne sont pas certifiés.</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gouvernance de Groupe Scolaire</h1>
          <p className="text-sm text-slate-500">
            Consolidation multi-établissements selon les droits disponibles.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {activeGroup && (
            <>
              <Link href="/group/admissions" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">Admissions</Link>
              <Link href="/group/finance" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">Finance</Link>
              <Link href="/group/pedagogy" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">Pédagogie</Link>
              <Link href="/group/hr" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">Ressources humaines</Link>
              <Link href="/group/communication" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">Communication</Link>
              <Link
                href={`/group/policies?group=${encodeURIComponent(activeGroup.id)}`}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Politiques communes &amp; Dérogations
              </Link>
            </>
          )}
        </div>
      </div>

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

      {groupList.length > 1 && (
        <nav className="flex flex-wrap gap-2">
          {groupList.map((g) => (
            <Link
              key={g.id}
              href={`/group?group=${encodeURIComponent(g.id)}`}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                g.id === activeGroup?.id ? 'bg-[#087F78] text-white' : 'bg-white text-slate-700'
              }`}
            >
              {g.code} · {g.name}
            </Link>
          ))}
        </nav>
      )}

      {!activeGroup ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-slate-500">
            Aucun groupe scolaire mandaté pour ce compte.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="rounded-xl border border-[#DCE4ED] bg-white p-4">
              <p className="text-xs text-slate-500">Recouvrement scolaire</p>
              <p className="mt-1 text-2xl font-bold text-[#10243A]">
                {formatMoneyCents(totals.totalPaidCents)}
                {totals.collectionRatePercent !== null && (
                  <span className="ms-1 text-xs font-normal text-slate-500">({totals.collectionRatePercent}%)</span>
                )}
              </p>
            </div>
          </div>

          <GroupAggregatesTable groupCode={activeGroup.code} rows={aggregates} />

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
              <h2 className="text-base font-semibold text-[#10243A]">Rattachements consentis</h2>
              {canManageGroup && accessibleSchools.length > 0 && (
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
                  </div>
                ))}
                {links.length === 0 && <p className="text-slate-400">Aucune demande de rattachement.</p>}
              </div>
            </section>

            <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
              <h2 className="text-base font-semibold text-[#10243A]">Mandats groupe ({members.length})</h2>
              {canManageGroup && (
                <form action={upsertGroupMember} className="grid gap-2 sm:grid-cols-3">
                  <input type="hidden" name="group_id" value={activeGroup.id} />
                  <input required name="user_id" placeholder="UUID utilisateur" className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs" />
                  <select name="role_code" className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs">
                    <option value="group_director">Directeur Groupe</option>
                    <option value="group_administration">Administration Groupe</option>
                    <option value="group_secretary">Secrétariat Groupe</option>
                    <option value="group_finance">Finance Groupe</option>
                    <option value="group_pedagogy">Pédagogie Groupe</option>
                    <option value="group_auditor">Auditeur Groupe</option>
                  </select>
                  <button type="submit" className="rounded bg-[#10243A] px-3 py-1.5 text-xs font-semibold text-white">
                    Attribuer mandat
                  </button>
                </form>
              )}
              <div className="space-y-2 text-xs">
                {members.map((m) => (
                  <div key={m.id} className="flex items-center justify-between rounded border border-[#DCE4ED] p-2.5">
                    <span className="font-mono text-slate-700">{m.user_id}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{m.role_code}</Badge>
                      <Badge variant={m.status === 'active' ? 'success' : 'secondary'}>{m.status}</Badge>
                    </div>
                  </div>
                ))}
                {members.length === 0 && <p className="text-slate-400">Aucun mandat groupe additionnel.</p>}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
