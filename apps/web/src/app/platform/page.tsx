import { createSupabaseServerClient } from '@/lib/supabase/server';
import { PlatformNav } from '@/components/platform-nav';
import { ConfirmSubmitButton } from '@/components/confirm-submit-button';
import { redirect } from 'next/navigation';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { formatMoneyCents } from '@sms-pro/ui';
import { computePlatformKpis, filterAndPaginateSchools } from '@/lib/platform-utils';
import {
  createPlatformSchool,
  togglePlatformSchoolStatus,
  updateSchoolEnabledModules,
  createSaasSubscription,
  recordSaasPayment,
  updateProspectStage,
  updateSaasProspectDetails,
  createSaasProspect,
  activatePlatformSchool,
  prepareOwnerInvitation,
  sendOwnerInvitation,
  revokeOwnerInvitation,
  createCommercialAgreement,
  validateCommercialAgreement,
  convertProspectToSchool,
  createSchoolGroup,
  assignSchoolToGroup,
  updateSupportTicketStatus,
  createSaasPlan,
  toggleSaasPlanActive,
  updateSaasSubscriptionStatus,
} from './actions';

export const dynamic = 'force-dynamic';

export default async function PlatformPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const first = (value: string | string[] | undefined): string | undefined =>
    Array.isArray(value) ? value[0] : value;
  const q = {
    saved: first(params.saved),
    error: first(params.error),
    prospect: first(params.prospect),
    stage: first(params.stage),
    schoolQuery: first(params.schoolQuery),
    schoolStatus: first(params.schoolStatus),
    page: first(params.page),
  };
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const [
    { data: schools },
    { data: plans },
    { data: subscriptions },
    { data: invoices },
    { data: prospects },
    { data: tickets },
    { data: agreements },
    { data: invitations },
    { data: schoolGroups },
    { data: platformAdmins },
    { data: openingRequests },
    { data: saasAudit },
  ] = await Promise.all([
    db.from('schools').select('id, name, commercial_name, code, city, status, is_active, group_id, enabled_modules, created_at').order('created_at', { ascending: false }),
    db.from('saas_plans').select('id, code, name, price_cents, billing_cycle_months, max_students, is_trial_plan, included_modules, is_active').order('price_cents'),
    db.from('saas_subscriptions').select('id, school_id, plan_id, status, starts_on, ends_on').order('created_at', { ascending: false }),
    db.from('saas_invoices').select('id, school_id, invoice_number, amount_cents, paid_cents, status, period_start, period_end').order('created_at', { ascending: false }),
    db.from('saas_prospects').select('id, school_name, contact_name, contact_email, contact_phone, city, notes, stage, created_at').order('created_at', { ascending: false }),
    db.from('saas_support_tickets').select('id, school_id, subject, priority, status, created_at').order('created_at', { ascending: false }),
    db.from('saas_commercial_agreements').select('id, reference, prospect_id, school_id, plan_id, currency_code, agreed_amount_cents, status, starts_on, ends_on').order('created_at', { ascending: false }),
    db.from('saas_owner_invitations').select('id, school_id, email, first_name, last_name, status, resend_count, expires_at').order('created_at', { ascending: false }),
    db.from('school_groups').select('id, code, name, created_at').order('name'),
    db.from('platform_admins').select('user_id, role_code, is_active, created_at').order('created_at'),
    db.from('school_opening_requests').select('school_id, version, status, families_open'),
    db.from('audit_logs').select('*').eq('domain', 'saas').order('created_at', { ascending: false }).limit(15),
  ]);
  const { data: adminProfiles } = (platformAdmins ?? []).length
    ? await db.from('profiles').select('id, full_name, email').in('id', (platformAdmins ?? []).map((a) => a.user_id))
    : { data: [] };
  const adminNameMap = new Map(((adminProfiles ?? []) as any[]).map((p: any) => [p.id, p.full_name || p.email || p.id]));

  const kpis = computePlatformKpis({
    schools: schools ?? [],
    subscriptions: subscriptions ?? [],
    invoices: invoices ?? [],
    tickets: tickets ?? [],
  });
  const activeSchools = kpis.activeSchools;
  const trialSubs = kpis.trialSubs;
  const totalSaasPaidCents = kpis.totalSaasPaidCents;
  const openTickets = kpis.openTickets;
  const pagedSchools = filterAndPaginateSchools(schools ?? [], {
    query: q.schoolQuery,
    status: q.schoolStatus,
    page: Number(q.page) || 1,
    pageSize: 10,
  });
  const schoolNameMap = new Map((schools ?? []).map((s) => [s.id, s.commercial_name ?? s.name]));
  const prospectQuery = (q.prospect ?? '').trim().toLocaleLowerCase('fr');
  const prospectStage = q.stage ?? '';
  const filteredProspects = (prospects ?? []).filter((p) => {
    const matchesText = !prospectQuery || [p.school_name, p.contact_name, p.contact_email, p.city]
      .some((value) => (value ?? '').toLocaleLowerCase('fr').includes(prospectQuery));
    const matchesStage = !prospectStage || p.stage === prospectStage;
    return matchesText && matchesStage;
  });

  const validatedAgreements = (agreements ?? []).filter((a) => a.status === 'validated');
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#087F78]">Super Administration SaaS · MadrassaOS</p>
          <h1 className="text-2xl font-bold text-[#10243A]">Console Opérateur Plateforme</h1>
          <p className="text-sm text-slate-500">
            Gestion multi-établissements, accords commerciaux, activations M01–M14, abonnements &amp; facturation SaaS (strictement isolée de la finance scolaire).
          </p>
        </div>
      </header>
      <PlatformNav active="int1" />

      {q.saved && (
        <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">
          Opération enregistrée ({q.saved}).
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Établissements actifs</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{activeSchools} / {schools?.length ?? 0}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Abonnements en essai</p>
          <p className="mt-1 text-2xl font-bold text-[#087F78]">{trialSubs}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Encaissements SaaS</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{formatMoneyCents(totalSaasPaidCents)}</p>
        </div>
        <div className="rounded-xl border border-[#DCE4ED] bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Tickets support ouverts</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{openTickets}</p>
        </div>
      </div>

      {/* KPIs complémentaires (M01-002, données réelles + liens filtrés) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a href="#prospects" className="rounded-xl border border-[#DCE4ED] bg-white p-5 hover:border-[#087F78]">
          <p className="text-xs font-medium text-slate-500">Prospects</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{prospects?.length ?? 0}</p>
        </a>
        <a href="/platform/schools?schoolStatus=draft" className="rounded-xl border border-[#DCE4ED] bg-white p-5 hover:border-[#087F78]">
          <p className="text-xs font-medium text-slate-500">Établissements en préparation</p>
          <p className="mt-1 text-2xl font-bold text-[#10243A]">{(schools ?? []).filter((s) => s.status === 'draft').length}</p>
        </a>
        <a href="/platform/schools?schoolStatus=suspended" className="rounded-xl border border-[#DCE4ED] bg-white p-5 hover:border-[#087F78]">
          <p className="text-xs font-medium text-slate-500">Établissements suspendus</p>
          <p className="mt-1 text-2xl font-bold text-red-700">{(schools ?? []).filter((s) => s.status === 'suspended').length}</p>
        </a>
        <a href="/platform/schools" className="rounded-xl border border-[#DCE4ED] bg-white p-5 hover:border-[#087F78]">
          <p className="text-xs font-medium text-slate-500">Ouvertures en attente</p>
          <p className="mt-1 text-2xl font-bold text-amber-700">{((openingRequests ?? []) as any[]).filter((r: any) => r.status === 'under_review').length}</p>
        </a>
      </div>

      {/* Create School & Create Subscription */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form action={createPlatformSchool} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="text-lg font-semibold text-[#10243A]">Nouvel Établissement (brouillon)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Nom<input required name="name" className={input} placeholder="École Horizon" /></label>
            <label className="block text-xs font-medium">Code (slug)<input required name="code" className={input} placeholder="ecole-horizon" /></label>
            <label className="block text-xs font-medium">Ville<input name="city" className={input} placeholder="Casablanca" /></label>
            <label className="block text-xs font-medium">Email<input type="email" name="email" className={input} placeholder="contact@horizon.ma" /></label>
            <label className="block text-xs font-medium sm:col-span-2">Adresse<input name="address" className={input} placeholder="12, rue des Fleurs" /></label>
            <label className="block text-xs font-medium">Pays
              <select name="country_code" className={input} defaultValue="MA">
                <option value="MA">Maroc (MA)</option><option value="FR">France (FR)</option><option value="BE">Belgique (BE)</option><option value="CA">Canada (CA)</option><option value="DZ">Algérie (DZ)</option><option value="TN">Tunisie (TN)</option><option value="SN">Sénégal (SN)</option><option value="CI">Côte d’Ivoire (CI)</option>
              </select>
            </label>
            <label className="block text-xs font-medium">Téléphone<input name="phone" className={input} placeholder="+212 6 00 00 00 00" /></label>
            <label className="block text-xs font-medium sm:col-span-2">Nom commercial (si différent du nom officiel)<input name="commercial_name" className={input} placeholder="École Horizon" /></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243A]">
            Créer l&apos;établissement
          </button>
        </form>

        <form action={createSaasSubscription} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="text-lg font-semibold text-[#10243A]">Nouvel Abonnement SaaS &amp; Facture</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">
              Établissement
              <select required name="school_id" className={input}>
                {(schools ?? []).map((s) => (
                  <option key={s.id} value={s.id}>{s.commercial_name ?? s.name}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Offre SaaS
              <select required name="plan_id" className={input}>
                {(plans ?? []).map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({formatMoneyCents(p.price_cents)})</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Accord commercial validé (optionnel)
              <select name="agreement_id" className={input}>
                <option value="">Tarif standard de l&apos;offre</option>
                {validatedAgreements.map((a) => (
                  <option key={a.id} value={a.id}>{a.reference ?? a.id} · {formatMoneyCents(a.agreed_amount_cents)} {a.currency_code}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Devise
              <select name="currency_code" defaultValue="MAD" className={input}>
                <option value="MAD">MAD</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </label>
            <label className="block text-xs font-medium">Début<input required type="date" name="starts_on" className={input} defaultValue="2026-09-01" /></label>
            <label className="block text-xs font-medium">Fin<input required type="date" name="ends_on" className={input} defaultValue="2027-08-31" /></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#10243A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087F78]">
            Créer l&apos;abonnement &amp; Émettre la facture
          </button>
        </form>
      </div>

      {/* Commercial Agreements (C11-C14, C19) */}
      <section className="space-y-4 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#10243A]">Accords Commerciaux &amp; Options (C11–C14)</h2>
        <form action={createCommercialAgreement} className="space-y-3 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block text-xs font-medium">
              Prospect
              <select name="prospect_id" className={input}>
                <option value="">Aucun prospect lié</option>
                {(prospects ?? []).map((p) => (
                  <option key={p.id} value={p.id}>{p.school_name}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Établissement
              <select name="school_id" className={input}>
                <option value="">À rattacher à la conversion</option>
                {(schools ?? []).map((s) => (
                  <option key={s.id} value={s.id}>{s.commercial_name ?? s.name}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Offre de base
              <select required name="plan_id" className={input}>
                {(plans ?? []).map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({formatMoneyCents(p.price_cents)})</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium">
              Devise
              <select name="currency_code" defaultValue="MAD" className={input}>
                <option value="MAD">MAD</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </label>
            <label className="block text-xs font-medium">Remise (centimes)<input type="number" min="0" defaultValue="0" name="discount_cents" className={input} /></label>
            <label className="block text-xs font-medium">Cycle (mois)<input type="number" min="1" defaultValue="12" name="billing_cycle_months" className={input} /></label>
            <label className="block text-xs font-medium">Début<input required type="date" name="starts_on" defaultValue="2026-09-01" className={input} /></label>
            <label className="block text-xs font-medium">Fin<input required type="date" name="ends_on" defaultValue="2027-08-31" className={input} /></label>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-600">Options commerciales (modules M03–M14)</p>
            <div className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
              {PLATFORM_SWITCHES.filter((sw) => sw.code !== 'M01' && sw.code !== 'M02').map((sw) => (
                <label key={sw.code} className="flex items-center gap-1.5 rounded border border-[#DCE4ED] bg-white px-2 py-1 text-xs">
                  <input type="checkbox" name="optional_modules" value={sw.code} />
                  <span className="font-semibold text-[#087F78]">{sw.code}</span>
                  <span className="truncate">{sw.labelFr}</span>
                </label>
              ))}
            </div>
          </div>
          <label className="block text-xs font-medium">Conditions particulières<input name="terms" className={input} placeholder="Conditions contractuelles négociées" /></label>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-xs font-semibold text-white">
            Calculer &amp; Enregistrer l&apos;accord
          </button>
        </form>

        {(agreements ?? []).length > 0 && (
          <div className="space-y-2">
            {(agreements ?? []).map((a) => (
              <div key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#DCE4ED] p-3 text-xs">
                <div>
                  <span className="font-semibold text-[#10243A]">{a.reference ?? a.id}</span>
                  {' · '}
                  <span>{formatMoneyCents(a.agreed_amount_cents)} {a.currency_code}</span>
                  {' · '}
                  <span className="font-semibold uppercase text-[#087F78]">{a.status}</span>
                </div>
                {a.status === 'draft' && (
                  <form action={validateCommercialAgreement}>
                    <input type="hidden" name="agreement_id" value={a.id} />
                    <button type="submit" className="rounded bg-[#10243A] px-2.5 py-1 text-xs font-semibold text-white">
                      Valider l&apos;accord
                    </button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Abonnements SaaS (M01-007) */}
      <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#10243A]">Abonnements SaaS ({subscriptions?.length ?? 0})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#DCE4ED] uppercase text-slate-500">
              <tr><th className="py-2">Établissement</th><th>Offre</th><th>Statut</th><th>Période</th><th>Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(subscriptions ?? []).map((sub: any) => {
                const plan = ((plans ?? []) as any[]).find((p: any) => p.id === sub.plan_id);
                return (
                  <tr key={sub.id}>
                    <td className="py-2 font-medium">{schoolNameMap.get(sub.school_id) ?? sub.school_id}</td>
                    <td>{plan ? `${plan.code} · ${formatMoneyCents(plan.price_cents ?? 0)}` : sub.plan_id}</td>
                    <td>{sub.status}</td>
                    <td>{sub.starts_on ?? '—'} → {sub.ends_on ?? '—'}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {(sub.status === 'active' || sub.status === 'trial') && (
                          <form action={updateSaasSubscriptionStatus}>
                            <input type="hidden" name="subscription_id" value={sub.id} />
                            <input type="hidden" name="intent" value="suspend" />
                            <input type="hidden" name="next" value="/platform" />
                            <button type="submit" className="rounded border border-[#DCE4ED] px-2 py-1 font-semibold text-[#10243A]">Suspendre</button>
                          </form>
                        )}
                        {sub.status === 'suspended' && (
                          <form action={updateSaasSubscriptionStatus}>
                            <input type="hidden" name="subscription_id" value={sub.id} />
                            <input type="hidden" name="intent" value="reactivate" />
                            <input type="hidden" name="next" value="/platform" />
                            <button type="submit" className="rounded bg-[#087F78] px-2 py-1 font-semibold text-white">Réactiver</button>
                          </form>
                        )}
                        {sub.status !== 'cancelled' && (
                          <form action={updateSaasSubscriptionStatus}>
                            <input type="hidden" name="subscription_id" value={sub.id} />
                            <input type="hidden" name="intent" value="cancel" />
                            <input type="hidden" name="next" value="/platform" />
                            <ConfirmSubmitButton message="Résilier cet abonnement ? Les modules cesseront d'être activables pour l'établissement (données conservées)." className="rounded border border-red-200 px-2 py-1 font-semibold text-red-700">
                              Résilier
                            </ConfirmSubmitButton>
                          </form>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {(subscriptions ?? []).length === 0 && (
                <tr><td colSpan={5} className="py-4 text-center text-slate-400">Aucun abonnement SaaS.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Schools & M01-M14 Switches */}
      <section className="space-y-4 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#10243A]">
            Établissements &amp; Activations M01–M14 ({pagedSchools.total})
          </h2>
          <form className="flex flex-wrap gap-2" method="get">
            <input
              name="schoolQuery"
              defaultValue={q.schoolQuery}
              placeholder="Rechercher école, code, ville"
              className="rounded border border-[#DCE4ED] px-2.5 py-1 text-xs"
            />
            <select name="schoolStatus" defaultValue={q.schoolStatus} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
              <option value="">Tous les statuts</option>
              {['draft', 'trial', 'active', 'suspended', 'archived'].map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            <button type="submit" className="rounded bg-[#10243A] px-2.5 py-1 text-xs font-semibold text-white">
              Filtrer
            </button>
          </form>
        </div>
        <div className="space-y-4">
          {pagedSchools.items.map((s) => {
            const mods = new Set(s.enabled_modules ?? ['M01', 'M02']);
            const schoolInvitations = (invitations ?? []).filter((inv) => inv.school_id === s.id);
            const canInvite = s.status === 'active' || s.status === 'trial';
            return (
              <div key={s.id} className="rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#10243A]">{s.commercial_name ?? s.name} <span className="text-xs text-slate-500">({s.code})</span></p>
                    <p className="text-xs text-slate-500">{s.city ?? '—'} · Statut : <span className="font-semibold">{s.status}</span></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <form action={assignSchoolToGroup} className="flex items-center gap-1">
                      <input type="hidden" name="school_id" value={s.id} />
                      <select
                        name="group_id"
                        defaultValue={s.group_id ?? ''}
                        className="rounded border border-[#DCE4ED] bg-white px-2 py-1 text-xs"
                        aria-label="Groupe scolaire"
                      >
                        <option value="">Indépendant (sans groupe)</option>
                        {(schoolGroups ?? []).map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.code} · {g.name}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="rounded border border-[#DCE4ED] bg-white px-2 py-1 text-xs font-medium text-[#10243A]">
                        Lier
                      </button>
                    </form>
                    {s.status !== 'active' && (
                      <form action={activatePlatformSchool}>
                        <input type="hidden" name="school_id" value={s.id} />
                        <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                          {s.status === 'suspended' ? 'Vérifier & réactiver' : 'Vérifier & activer'}
                        </button>
                      </form>
                    )}
                    {s.status === 'active' && (
                      <form action={togglePlatformSchoolStatus}>
                        <input type="hidden" name="school_id" value={s.id} />
                        <input type="hidden" name="next_status" value="suspended" />
                        <button type="submit" className="rounded border border-[#DCE4ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#10243A]">
                          Suspendre
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                <form action={updateSchoolEnabledModules} className="space-y-2">
                  <input type="hidden" name="school_id" value={s.id} />
                  <div className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                    {PLATFORM_SWITCHES.map((sw) => (
                      <label key={sw.code} className="flex items-center gap-1.5 rounded bg-white px-2 py-1 text-xs border border-[#DCE4ED]">
                        <input type="checkbox" name="modules" value={sw.code} defaultChecked={mods.has(sw.code)} />
                        <span className="font-semibold text-[#087F78]">{sw.code}</span>
                        <span className="truncate text-slate-700">{sw.labelFr}</span>
                      </label>
                    ))}
                  </div>
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                    Enregistrer modules M01–M14
                  </button>
                </form>

                {canInvite && (
                  <div className="space-y-2">
                    <form action={prepareOwnerInvitation} className="grid gap-2 rounded-lg border border-[#DCE4ED] bg-white p-3 sm:grid-cols-2 lg:grid-cols-4">
                      <input type="hidden" name="school_id" value={s.id} />
                      <label className="text-xs font-medium">Prénom<input required name="first_name" className={input} /></label>
                      <label className="text-xs font-medium">Nom<input required name="last_name" className={input} /></label>
                      <label className="text-xs font-medium">Adresse électronique<input required type="email" name="email" className={input} /></label>
                      <div className="flex items-end">
                        <button type="submit" className="w-full rounded bg-[#10243A] px-3 py-2 text-xs font-semibold text-white">
                          Préparer l&apos;invitation propriétaire
                        </button>
                      </div>
                    </form>
                    {schoolInvitations.map((inv) => (
                      <div key={inv.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] bg-white px-3 py-2 text-xs">
                        <span>
                          <strong>{inv.first_name} {inv.last_name}</strong> ({inv.email}) · Statut : <span className="font-semibold text-[#087F78]">{inv.status}</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(inv.status === 'pending' || inv.status === 'sent' || inv.status === 'expired') && (
                            <form action={sendOwnerInvitation}>
                              <input type="hidden" name="school_id" value={s.id} />
                              <input type="hidden" name="email" value={inv.email} />
                              <input type="hidden" name="resend" value={inv.status === 'pending' ? 'false' : 'true'} />
                              <button type="submit" className="rounded bg-[#087F78] px-2.5 py-1 text-white">
                                {inv.status === 'pending' ? 'Envoyer' : 'Renvoyer'}
                              </button>
                            </form>
                          )}
                          {inv.status !== 'accepted' && inv.status !== 'revoked' && (
                            <form action={revokeOwnerInvitation}>
                              <input type="hidden" name="school_id" value={s.id} />
                              <input type="hidden" name="email" value={inv.email} />
                              <button type="submit" className="rounded border border-red-200 px-2.5 py-1 text-red-700">
                                Révoquer
                              </button>
                            </form>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#10243A]">Nouveau prospect SaaS</h2>
        <form action={createSaasProspect} className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <label className="block text-xs font-medium">Établissement<input required name="school_name" className={input} /></label>
          <label className="block text-xs font-medium">Nom du contact<input required name="contact_name" className={input} /></label>
          <label className="block text-xs font-medium">Adresse électronique<input required type="email" name="contact_email" className={input} /></label>
          <label className="block text-xs font-medium">Téléphone<input name="contact_phone" className={input} /></label>
          <label className="block text-xs font-medium">Ville<input name="city" className={input} /></label>
          <label className="block text-xs font-medium md:col-span-2 lg:col-span-1">Commentaires<textarea name="notes" className={`${input} min-h-10`} /></label>
          <div className="md:col-span-2 lg:col-span-3">
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Enregistrer le prospect
            </button>
          </div>
        </form>
      </section>

      {/* Clients SaaS (M01-004) : un client = un établissement (ou groupe) souscrit ; aucune entité dupliquée */}
      <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#10243A]">Clients (établissements souscrits)</h2>
        <p className="text-xs text-slate-500">Vue commerciale dérivée des écoles, abonnements, accords et factures existants — la fiche établissement reste la source de vérité.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#DCE4ED] uppercase text-slate-500">
              <tr><th className="py-2">Client</th><th>Groupe</th><th>Offre / Abonnement</th><th>Facturé</th><th>Encaissé</th><th>Impayé</th><th></th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(schools ?? []).map((s: any) => {
                const sub = ((subscriptions ?? []) as any[]).find((x: any) => x.school_id === s.id);
                const plan = sub ? ((plans ?? []) as any[]).find((p: any) => p.id === sub.plan_id) : null;
                const schoolInvoices = ((invoices ?? []) as any[]).filter((i: any) => i.school_id === s.id);
                const invoiced = schoolInvoices.reduce((sum: number, i: any) => sum + (i.amount_cents ?? 0), 0);
                const paid = schoolInvoices.reduce((sum: number, i: any) => sum + (i.paid_cents ?? 0), 0);
                const grp = ((schoolGroups ?? []) as any[]).find((g: any) => g.id === s.group_id);
                return (
                  <tr key={s.id}>
                    <td className="py-2 font-medium">{s.commercial_name ?? s.name} <span className="text-slate-400">({s.code})</span></td>
                    <td>{grp ? grp.name : 'Indépendant'}</td>
                    <td>{sub ? `${plan?.code ?? sub.plan_id} · ${sub.status}` : 'Aucun'}</td>
                    <td>{formatMoneyCents(invoiced)}</td>
                    <td>{formatMoneyCents(paid)}</td>
                    <td>{formatMoneyCents(Math.max(0, invoiced - paid))}</td>
                    <td><a href={`/platform/schools/${s.id}`} className="font-semibold text-[#087F78] hover:underline">Fiche →</a></td>
                  </tr>
                );
              })}
              {(schools ?? []).length === 0 && (
                <tr><td colSpan={7} className="py-4 text-center text-slate-400">Aucun client.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* SaaS Invoices & Prospects */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="factures-saas" className="text-lg font-semibold text-[#10243A]">Factures SaaS</h2>
            <a href="/api/platform/invoices/export" className="rounded bg-[#10243A] px-3 py-1.5 text-xs font-semibold text-white">Exporter CSV</a>
          </div>
          <p className="text-xs text-slate-500">
            Impayés SaaS : {formatMoneyCents(((invoices ?? []) as any[]).filter((i: any) => i.status !== 'paid' && i.status !== 'cancelled').reduce((sum: number, i: any) => sum + Math.max(0, (i.amount_cents ?? 0) - (i.paid_cents ?? 0)), 0))}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCE4ED] uppercase text-slate-500">
                <tr><th className="py-2">N°</th><th>École</th><th>Montant</th><th>Payé</th><th>Action</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {(invoices ?? []).map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2 font-medium">{inv.invoice_number}</td>
                    <td>{schoolNameMap.get(inv.school_id) ?? '—'}</td>
                    <td>{formatMoneyCents(inv.amount_cents)}</td>
                    <td>{formatMoneyCents(inv.paid_cents)} ({inv.status})</td>
                    <td>
                      {inv.status !== 'paid' && inv.status !== 'cancelled' && inv.amount_cents > inv.paid_cents && (
                        <form action={recordSaasPayment} className="flex flex-wrap items-center gap-1">
                          <input type="hidden" name="saas_invoice_id" value={inv.id} />
                          <input type="hidden" name="currency_code" value="MAD" />
                          <input
                            required
                            type="number"
                            min="1"
                            max={inv.amount_cents - inv.paid_cents}
                            name="amount_cents"
                            defaultValue={inv.amount_cents - inv.paid_cents}
                            className="w-24 rounded border border-[#DCE4ED] px-2 py-1"
                            aria-label="Montant du paiement en centimes"
                          />
                          <select name="method" className="rounded border border-[#DCE4ED] px-2 py-1" aria-label="Mode de paiement">
                            <option value="transfer">Virement</option>
                            <option value="check">Chèque</option>
                            <option value="cash">Espèces</option>
                            <option value="online">Carte / autre</option>
                          </select>
                          <input name="reference" placeholder="Référence" className="w-24 rounded border border-[#DCE4ED] px-2 py-1" />
                          <button type="submit" className="rounded bg-[#087F78] px-2 py-1 text-[11px] text-white">Enregistrer</button>
                        </form>
                      )}
                      <a href={`/api/platform/invoices/${inv.id}`} className="mt-1 inline-block font-semibold text-[#087F78] hover:underline">Télécharger</a>
                    </td>
                  </tr>
                ))}
                {(invoices ?? []).length === 0 && (
                  <tr><td colSpan={5} className="py-4 text-center text-slate-400">Aucune facture SaaS.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section id="prospects" className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#10243A]">Prospects Commerciaux ({filteredProspects.length})</h2>
            <form className="flex flex-wrap gap-2" method="get">
              <input name="prospect" defaultValue={q.prospect} placeholder="Recherche" className="rounded border border-[#DCE4ED] px-2 py-1 text-xs" />
              <select name="stage" defaultValue={q.stage} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
                <option value="">Tous les statuts</option>
                {['lead', 'qualified', 'proposal', 'won', 'lost'].map((st) => <option key={st} value={st}>{st}</option>)}
              </select>
              <button className="rounded bg-[#10243A] px-2 py-1 text-xs font-semibold text-white">Filtrer</button>
            </form>
          </div>
          <div className="space-y-3">
            {filteredProspects.map((p) => (
              <div key={p.id} className="space-y-2 rounded-lg border border-[#DCE4ED] p-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#10243A]">{p.school_name} ({p.city ?? '—'})</p>
                    <p className="text-slate-500">{p.contact_name} · {p.contact_email}</p>
                  </div>
                  <form action={updateProspectStage} className="flex items-center gap-1.5">
                    <input type="hidden" name="id" value={p.id} />
                    <select name="stage" defaultValue={p.stage} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
                      {['lead', 'qualified', 'proposal', 'won', 'lost'].map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded bg-[#10243A] px-2 py-1 text-white">OK</button>
                  </form>
                </div>
                <form action={updateSaasProspectDetails} className="grid gap-1.5 sm:grid-cols-3">
                  <input type="hidden" name="id" value={p.id} />
                  <input name="school_name" defaultValue={p.school_name} className="rounded border border-[#DCE4ED] px-2 py-1" aria-label="Nom établissement" />
                  <input name="contact_name" defaultValue={p.contact_name} className="rounded border border-[#DCE4ED] px-2 py-1" aria-label="Nom contact" />
                  <input name="contact_email" defaultValue={p.contact_email} className="rounded border border-[#DCE4ED] px-2 py-1" aria-label="Email contact" />
                  <input name="contact_phone" defaultValue={p.contact_phone ?? ''} placeholder="Téléphone" className="rounded border border-[#DCE4ED] px-2 py-1" />
                  <input name="city" defaultValue={p.city ?? ''} placeholder="Ville" className="rounded border border-[#DCE4ED] px-2 py-1" />
                  <button type="submit" className="rounded border border-[#DCE4ED] bg-[#F4F7FB] px-2 py-1 font-semibold text-[#10243A]">
                    Mettre à jour
                  </button>
                </form>
                {p.stage !== 'lost' && (
                  <form action={convertProspectToSchool} className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
                    <input type="hidden" name="prospect_id" value={p.id} />
                    <input type="hidden" name="school_name" value={p.school_name} />
                    <input type="hidden" name="city" value={p.city ?? ''} />
                    <input
                      required
                      name="school_code"
                      placeholder="code-etablissement"
                      className="w-40 rounded border border-[#DCE4ED] px-2 py-1"
                    />
                    <select name="agreement_id" className="rounded border border-[#DCE4ED] px-2 py-1">
                      <option value="">Sans accord lié</option>
                      {validatedAgreements.map((a) => (
                        <option key={a.id} value={a.id}>{a.reference ?? a.id}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded bg-[#087F78] px-2.5 py-1 font-semibold text-white">
                      Convertir en établissement
                    </button>
                  </form>
                )}
              </div>
            ))}
            {(prospects ?? []).length === 0 && (
              <p className="py-4 text-center text-xs text-slate-400">Aucun prospect enregistré.</p>
            )}
          </div>
        </section>
      </div>

      {/* Groupes scolaires & Tickets support */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#10243A]">Groupes Scolaires ({schoolGroups?.length ?? 0})</h2>
          <form action={createSchoolGroup} className="flex flex-wrap gap-2">
            <input required name="code" placeholder="Code (ex: G002)" className="w-32 rounded border border-[#DCE4ED] px-2.5 py-1.5 text-xs" />
            <input required name="name" placeholder="Nom du groupe scolaire" className="flex-1 rounded border border-[#DCE4ED] px-2.5 py-1.5 text-xs" />
            <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
              Créer groupe
            </button>
          </form>
          <div className="space-y-2 text-xs">
            {(schoolGroups ?? []).map((g) => {
              const memberCount = (schools ?? []).filter((s) => s.group_id === g.id).length;
              return (
                <div key={g.id} className="flex items-center justify-between rounded border border-[#DCE4ED] p-2.5">
                  <div>
                    <span className="font-semibold text-[#10243A]">{g.name}</span>{' '}
                    <span className="font-mono text-slate-500">({g.code})</span>
                  </div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                    {memberCount} établissement(s)
                  </span>
                </div>
              );
            })}
            {(schoolGroups ?? []).length === 0 && (
              <p className="py-3 text-center text-slate-400">Aucun groupe scolaire enregistré.</p>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#10243A]">Tickets Support SaaS ({tickets?.length ?? 0})</h2>
          <div className="space-y-2 text-xs">
            {(tickets ?? []).map((t) => (
              <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] p-2.5">
                <div>
                  <p className="font-semibold text-[#10243A]">{t.subject}</p>
                  <p className="text-slate-500">
                    {t.school_id ? (schoolNameMap.get(t.school_id) ?? t.school_id) : 'Plateforme'} · Priorité : {t.priority}
                  </p>
                </div>
                <form action={updateSupportTicketStatus} className="flex items-center gap-1.5">
                  <input type="hidden" name="ticket_id" value={t.id} />
                  <select name="status" defaultValue={t.status} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
                    {['open', 'in_progress', 'waiting_client', 'resolved', 'closed'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                  <button type="submit" className="rounded bg-[#10243A] px-2 py-1 text-white">OK</button>
                </form>
              </div>
            ))}
            {(tickets ?? []).length === 0 && (
              <p className="py-3 text-center text-slate-400">Aucun ticket support ouvert.</p>
            )}
          </div>
        </section>

        {/* INT1-11 — Paramètres plateforme (lecture seule, données réelles) */}
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-4">
          <h2 className="text-lg font-semibold text-[#10243A]">Paramètres plateforme</h2>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold text-[#10243A]">Administrateurs plateforme</h3>
              {((platformAdmins ?? []) as any[]).map((a: any) => (
                <p key={a.user_id} className="text-sm text-slate-600">
                  <strong className="text-[#10243A]">{adminNameMap.get(a.user_id) ?? a.user_id}</strong>
                  {' '}· {a.role_code} · {a.is_active ? 'actif' : 'inactif'}
                  {a.created_at ? ` · depuis le ${new Date(a.created_at).toLocaleDateString('fr-FR')}` : ''}
                </p>
              ))}
              {((platformAdmins ?? []) as any[]).length === 0 && <p className="text-sm text-slate-400">Aucun administrateur plateforme.</p>}
              <p className="text-xs text-slate-500">Accès réservé (`is_platform_admin`) — aucune création d&apos;administrateur depuis cette interface (sécurité).</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-[#10243A]">Offres commerciales (catalogue SaaS)</h3>
              {((plans ?? []) as any[]).map((p: any) => (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                  <span>
                    <strong className="text-[#10243A]">{p.code}</strong> · {p.name} · {formatMoneyCents(p.price_cents ?? 0)}
                    {p.is_trial_plan ? ' · essai' : ''} · {Array.isArray(p.included_modules) ? p.included_modules.length : 0} modules inclus
                    {' '}· {p.is_active === false ? <span className="font-semibold text-red-700">inactive</span> : <span className="font-semibold text-[#087F78]">active</span>}
                  </span>
                  <form action={toggleSaasPlanActive}>
                    <input type="hidden" name="plan_id" value={p.id} />
                    <input type="hidden" name="is_active" value={p.is_active === false ? 'true' : 'false'} />
                    <input type="hidden" name="next" value="/platform" />
                    <button type="submit" className="rounded border border-[#DCE4ED] px-2 py-1 text-xs font-semibold text-[#10243A]">
                      {p.is_active === false ? 'Activer' : 'Désactiver'}
                    </button>
                  </form>
                </div>
              ))}
              {((plans ?? []) as any[]).length === 0 && <p className="text-sm text-slate-400">Aucune offre configurée.</p>}
              <form action={createSaasPlan} className="grid gap-2 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-3 sm:grid-cols-2">
                <input type="hidden" name="next" value="/platform" />
                <label className="text-xs font-medium">Code<input required name="code" className={input} placeholder="PRO-PLUS-AN" /></label>
                <label className="text-xs font-medium">Nom<input required name="name" className={input} placeholder="Offre Pro +" /></label>
                <label className="text-xs font-medium">Prix (centimes)<input required type="number" min="0" name="price_cents" className={input} defaultValue="0" /></label>
                <label className="text-xs font-medium">Cycle (mois)<input required type="number" min="1" max="60" name="billing_cycle_months" className={input} defaultValue="12" /></label>
                <label className="text-xs font-medium">Élèves max (0 = illimité)<input type="number" min="0" name="max_students" className={input} defaultValue="0" /></label>
                <label className="flex items-end gap-2 pb-2 text-xs font-medium"><input type="checkbox" name="is_trial_plan" /> Offre essai (0 centime obligatoire)</label>
                <fieldset className="space-y-1 sm:col-span-2">
                  <legend className="text-xs font-medium">Modules inclus (dépendances ajoutées automatiquement)</legend>
                  {PLATFORM_SWITCHES.map((sw) => (
                    <label key={sw.code} className="mr-3 inline-flex items-center gap-1 text-xs">
                      <input type="checkbox" name="included_modules" value={sw.code} defaultChecked={sw.code === 'M01' || sw.code === 'M02'} />
                      {sw.code} {sw.labelFr}
                    </label>
                  ))}
                </fieldset>
                <div className="sm:col-span-2">
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-2 text-xs font-semibold text-white">Créer l&apos;offre</button>
                </div>
              </form>
              <p className="text-xs text-slate-500">Créer/désactiver une offre n&apos;altère jamais les accords déjà validés (montants figés à la signature).</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-[#10243A]">Langues &amp; notifications</h3>
              <p className="text-sm text-slate-600">Interfaces disponibles : Français, Arabe (RTL), Anglais — sélecteur en en-tête.</p>
              <p className="text-sm text-slate-600">Notifications : e-mail d&apos;invitation propriétaire uniquement pour le moment ; aucun autre canal configuré dans le référentiel validé.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-[#10243A]">Sécurité plateforme</h3>
              <p className="text-sm text-slate-600">Authentification Supabase + RLS par établissement ; garde MFA AAL2 sur les rôles sensibles (challenge TOTP) ; protection des déploiements Vercel (SSO).</p>
              <p className="text-xs text-slate-500">Lecture seule : les protections existantes ne sont jamais désactivées depuis cette interface.</p>
            </div>
          </div>
        </section>

        {/* Journal d'audit SaaS (M01-022) */}
        <section className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#10243A]">Journal d&apos;audit SaaS (récent)</h2>
          {((saasAudit ?? []) as any[]).length === 0 && <p className="text-sm text-slate-400">Aucun événement d&apos;audit SaaS.</p>}
          <ul className="space-y-1 text-xs text-slate-600">
            {((saasAudit ?? []) as any[]).map((a: any, i: number) => (
              <li key={a.id ?? i}>
                <strong className="text-[#10243A]">{a.action_code}</strong> · {a.entity_type}
                {a.school_id ? ` · ${schoolNameMap.get(a.school_id) ?? a.school_id}` : ''}
                {' '}· {a.created_at ? new Date(a.created_at).toLocaleString('fr-FR') : '—'}
                {' '}· acteur {adminNameMap.get(a.actor_user_id) ?? a.actor_user_id ?? 'plateforme'}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500">Lecture seule — aucun secret n&apos;est journalisé (mots de passe, jetons et codes TOTP exclus des métadonnées).</p>
        </section>
      </div>
    </div>
  );
}



