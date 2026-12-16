import { createSupabaseServerClient } from '@/lib/supabase/server';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { formatMoneyCents } from '@sms-pro/ui';
import { PlatformNav } from '@/components/platform-nav';
import { ConfirmSubmitButton } from '@/components/confirm-submit-button';
import {
  prepareOwnerInvitation,
  sendOwnerInvitation,
  revokeOwnerInvitation,
} from '../../actions';
import {
  requestOpeningComplement,
  approveOpening,
  updateModulesFiche,
  toggleStatusFiche,
  proposeMandate,
  revokeMandateFiche,
} from './actions';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  draft: 'Brouillon', trial: 'Essai', active: 'Actif', suspended: 'Suspendu', archived: 'Archivé',
};
const OPENING_LABELS: Record<string, string> = {
  under_review: 'En examen', needs_more_info: 'Complément demandé', approved: 'Approuvée',
};
const TABS = [
  { key: 'overview', label: "Vue d'ensemble" },
  { key: 'owner', label: 'Propriétaire & accès' },
  { key: 'opening', label: 'Préparation & ouverture' },
  { key: 'modules', label: 'Modules' },
  { key: 'billing', label: 'Abonnement & factures' },
  { key: 'support', label: 'Support & historique' },
] as const;

export default async function SchoolFichePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const tabParam = first(sp.tab) || 'overview';
  const tab = (TABS as readonly { key: string }[]).some((t) => t.key === tabParam) ? tabParam : 'overview';

  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const { data: schoolData } = await db.from('schools').select('*').eq('id', id).maybeSingle();
  if (!schoolData) notFound();
  const school = schoolData as any;

  const [
    { data: groupData },
    { data: ownerData },
    { data: invitationsData },
    { data: openingReqData },
    { data: openingVersData },
    { data: subscriptionData },
    { data: agreementsData },
    { data: invoicesData },
    { data: ticketsData },
    { data: auditData },
    { data: delegationsData },
    { data: membershipsData },
  ] = await Promise.all([
    school.group_id
      ? db.from('school_groups').select('id, code, name').eq('id', school.group_id).maybeSingle()
      : Promise.resolve({ data: null }),
    school.owner_user_id
      ? db.from('profiles').select('id, first_name, last_name, full_name, email, is_active').eq('id', school.owner_user_id).maybeSingle()
      : Promise.resolve({ data: null }),
    db.from('saas_owner_invitations').select('id, email, first_name, last_name, status, resend_count, expires_at, created_at').eq('school_id', id).order('created_at', { ascending: false }),
    db.from('school_opening_requests').select('*').eq('school_id', id).maybeSingle(),
    db.from('school_opening_versions').select('*').eq('school_id', id).order('version', { ascending: false }),
    db.from('saas_subscriptions').select('*').eq('school_id', id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
    db.from('saas_commercial_agreements').select('*').eq('school_id', id).order('created_at', { ascending: false }).limit(5),
    db.from('saas_invoices').select('*').eq('school_id', id).order('created_at', { ascending: false }).limit(10),
    db.from('saas_support_tickets').select('*').eq('school_id', id).order('created_at', { ascending: false }).limit(10),
    db.from('audit_logs').select('*').eq('school_id', id).order('created_at', { ascending: false }).limit(10),
    db.from('delegations').select('*').eq('school_id', id).order('created_at', { ascending: false }),
    db.from('memberships').select('user_id, role_id').eq('school_id', id).eq('status', 'active'),
  ]);

  const invoices = (invoicesData ?? []) as any[];
  const paymentsByInvoice: Record<string, number> = {};
  if (invoices.length) {
    const { data: paymentsData } = await db
      .from('saas_payments')
      .select('saas_invoice_id, amount_cents')
      .in('saas_invoice_id', invoices.map((i) => i.id));
    for (const p of (paymentsData ?? []) as any[]) {
      paymentsByInvoice[p.saas_invoice_id] = (paymentsByInvoice[p.saas_invoice_id] || 0) + (p.amount_cents || 0);
    }
  }

  const versions = (openingVersData ?? []) as any[];
  const actorIds = [...new Set(versions.flatMap((v) => [v.submitted_by, v.decided_by, v.confirmed_by]).filter(Boolean))] as string[];
  const actorNames: Record<string, string> = {};
  if (actorIds.length) {
    const { data: actors } = await db.from('profiles').select('id, full_name, email').in('id', actorIds);
    for (const a of (actors ?? []) as any[]) actorNames[a.id] = a.full_name || a.email || a.id;
  }

  // M01-F : agents éligibles (directeurs membres actifs) pour les mandats
  const membershipsList = (membershipsData ?? []) as any[];
  const directorUserIds: string[] = [];
  if (membershipsList.length) {
    const { data: rolesData } = await db.from('school_roles').select('id, code').in('id', membershipsList.map((m) => m.role_id));
    const directorRoleIds = new Set(((rolesData ?? []) as any[]).filter((r) => r.code === 'director').map((r) => r.id));
    for (const m of membershipsList) if (directorRoleIds.has(m.role_id)) directorUserIds.push(m.user_id);
    if (directorUserIds.length) {
      const { data: agentProfiles } = await db.from('profiles').select('id, full_name, email').in('id', directorUserIds);
      for (const a of (agentProfiles ?? []) as any[]) actorNames[a.id] = a.full_name || a.email || a.id;
    }
  }
  const delegations = ((delegationsData ?? []) as any[]).filter((d) =>
    Array.isArray(d.granted_permissions) && d.granted_permissions.length > 0 &&
    d.granted_permissions.every((p: unknown) => p === 'opening.read' || p === 'opening.submit'),
  );

  const invitationState = (invitationsData ?? [])[0]?.status ?? (school.owner_user_id ? 'acceptée (propriétaire affecté)' : 'Aucune');
  const openingState = openingReqData ? (OPENING_LABELS[(openingReqData as any).status] || (openingReqData as any).status) : 'Non demandée';
  const subscription = subscriptionData as any;
  const enabledModules: string[] = school.enabled_modules ?? [];
  const canInvite = school.status === 'active' || school.status === 'trial';
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';
  const card = 'space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5';
  const saved = first(sp.saved);
  const error = first(sp.error);

  const nameOf = (pid: string | null | undefined) => (pid ? actorNames[pid] || pid : '—');
  const asList = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String(x)) : []);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <p className="text-xs text-slate-500">
        <Link href="/platform" className="hover:underline">Console plateforme</Link>
        {' › '}
        <Link href="/platform/schools" className="hover:underline">Établissements</Link>
        {' › '}
        <span className="font-semibold text-[#10243A]">{school.commercial_name ?? school.name}</span>
      </p>
      <PlatformNav active="int2" />

      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[#10243A]">{school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">
          {school.group_id ? `Groupe : ${(groupData as any)?.name ?? school.group_id}` : 'Établissement indépendant'}
          {' · '}{school.code ?? '—'}{school.city ? ` · ${school.city}` : ''}
        </p>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full border border-[#DCE4ED] bg-white px-2.5 py-1">Établissement : <strong>{STATUS_LABELS[school.status] || school.status}</strong></span>
          <span className="rounded-full border border-[#DCE4ED] bg-white px-2.5 py-1">Invitation propriétaire : <strong>{invitationState}</strong></span>
          <span className="rounded-full border border-[#DCE4ED] bg-white px-2.5 py-1">Ouverture : <strong>{openingState}</strong></span>
          <span className="rounded-full border border-[#DCE4ED] bg-white px-2.5 py-1">Abonnement : <strong>{subscription?.status ?? 'Aucun'}</strong></span>
          {school.opening_review_required && <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-amber-900">Revue d&apos;ouverture requise</span>}
        </div>
        {(openingReqData as any)?.status === 'under_review' && (
          <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-medium text-amber-900">
            Demande d&apos;ouverture V{(openingReqData as any).version} en examen — voir l&apos;onglet « Préparation &amp; ouverture ».
          </p>
        )}
      </header>

      {saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">Opération enregistrée ({saved}).</p>}
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">Erreur : {error}</p>}

      <nav aria-label="Onglets de la fiche établissement" className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/platform/schools/${id}?tab=${t.key}`}
            aria-current={tab === t.key ? 'page' : undefined}
            className={`rounded-lg border px-3.5 py-2 text-sm font-semibold ${tab === t.key ? 'border-[#10243A] bg-[#10243A] text-white' : 'border-[#DCE4ED] bg-white text-[#10243A] hover:border-[#087F78]'}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {tab === 'overview' && (
        <section className="space-y-4">
          <div className={card}>
            <h2 className="text-lg font-semibold text-[#10243A]">Vue d&apos;ensemble</h2>
            <dl className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div><dt className="text-xs text-slate-500">Nom officiel</dt><dd className="font-medium">{school.official_name ?? school.name ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Nom commercial</dt><dd className="font-medium">{school.commercial_name ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Code / slug</dt><dd className="font-medium">{school.code ?? '—'} · {school.slug ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Ville / pays</dt><dd className="font-medium">{school.city ?? '—'} · {school.country_code ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Email</dt><dd className="font-medium">{school.email ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Téléphone</dt><dd className="font-medium">{school.phone ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Adresse</dt><dd className="font-medium">{school.address ?? '—'}</dd></div>
              <div><dt className="text-xs text-slate-500">Fuseau / devise</dt><dd className="font-medium">{school.timezone ?? '—'} · {school.currency_code ?? school.currency ?? 'MAD'}</dd></div>
              <div><dt className="text-xs text-slate-500">Créée le</dt><dd className="font-medium">{school.created_at ? new Date(school.created_at).toLocaleDateString('fr-FR') : '—'}</dd></div>
            </dl>
            <p className="text-sm"><span className="text-slate-500">Modules actifs :</span> {enabledModules.length ? enabledModules.join(', ') : 'Aucun'}</p>
            <p className="text-sm"><span className="text-slate-500">Ouverture :</span> {openingState}{openingReqData ? ` (V${(openingReqData as any).version}${(openingReqData as any).families_open ? ', accès familles ouvert' : ', accès familles fermé'})` : ''}</p>
            <p className="text-sm"><span className="text-slate-500">Abonnement :</span> {subscription ? `${subscription.status} · ${subscription.starts_on ?? '—'} → ${subscription.ends_on ?? '—'}` : 'Aucun'}</p>
          </div>

          <div className={card}>
            <h3 className="font-semibold text-[#10243A]">Statut de l&apos;établissement (suspension / réactivation)</h3>
            <form action={toggleStatusFiche} className="flex flex-wrap items-end gap-2">
              <input type="hidden" name="school_id" value={id} />
              <label className="text-xs font-medium">Nouveau statut
                <select name="next_status" className={input} defaultValue={school.status === 'suspended' ? 'active' : 'suspended'}>
                  <option value="suspended">Suspendu</option>
                  <option value="active">Actif</option>
                  <option value="trial">Essai</option>
                  <option value="archived">Archivé</option>
                </select>
              </label>
              <label className="min-w-56 flex-1 text-xs font-medium">Motif obligatoire
                <input name="reason" required minLength={3} className={input} placeholder="Motif de la décision" />
              </label>
              <ConfirmSubmitButton message="Confirmer ce changement de statut ? Les accès de l'établissement seront impactés (données conservées)." className="rounded bg-[#10243A] px-3 py-2 text-sm font-semibold text-white">
                Appliquer
              </ConfirmSubmitButton>
            </form>
            <p className="text-xs text-slate-500">Transition via RPC `saas_transition_school_status` (gardes serveur + audit). La désactivation d&apos;un module ou la suspension ne supprime aucune donnée.</p>
          </div>

          <div className={card}>
            <h3 className="font-semibold text-[#10243A]">Historique récent</h3>
            {((auditData ?? []) as any[]).length === 0 ? (
              <p className="text-sm text-slate-500">Aucun événement d&apos;audit pour cet établissement.</p>
            ) : (
              <ul className="space-y-1 text-sm">
                {((auditData ?? []) as any[]).slice(0, 5).map((a: any, i: number) => (
                  <li key={a.id ?? i}><strong>{a.action_code}</strong> · {a.entity_type} · {a.created_at ? new Date(a.created_at).toLocaleString('fr-FR') : '—'}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {tab === 'owner' && (
        <section className={card}>
          <h2 className="text-lg font-semibold text-[#10243A]">Propriétaire &amp; accès</h2>
          {ownerData ? (
            <p className="text-sm">
              Propriétaire affecté : <strong>{(ownerData as any).full_name ?? `${(ownerData as any).first_name ?? ''} ${(ownerData as any).last_name ?? ''}`}</strong>
              {' '}({(ownerData as any).email}) · Profil actif : {(ownerData as any).is_active ? 'oui' : 'non'}
            </p>
          ) : (
            <p className="text-sm text-slate-500">Aucun propriétaire affecté pour le moment.</p>
          )}
          <h3 className="font-semibold text-[#10243A]">Invitations propriétaire</h3>
          {((invitationsData ?? []) as any[]).length === 0 && <p className="text-sm text-slate-500">Aucune invitation.</p>}
          {((invitationsData ?? []) as any[]).map((inv: any) => (
            <div key={inv.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] bg-[#F4F7FB] px-3 py-2 text-xs">
              <span><strong>{inv.first_name} {inv.last_name}</strong> ({inv.email}) · Statut : <span className="font-semibold text-[#087F78]">{inv.status}</span>
                {inv.expires_at ? ` · Expire le ${new Date(inv.expires_at).toLocaleDateString('fr-FR')}` : ''}</span>
              <div className="flex flex-wrap gap-1.5">
                {(inv.status === 'pending' || inv.status === 'sent' || inv.status === 'expired') && (
                  <form action={sendOwnerInvitation}>
                    <input type="hidden" name="next" value="/platform/schools" />
                    <input type="hidden" name="school_id" value={id} />
                    <input type="hidden" name="email" value={inv.email} />
                    <input type="hidden" name="resend" value={inv.status === 'pending' ? 'false' : 'true'} />
                    <button type="submit" className="rounded bg-[#087F78] px-2.5 py-1 text-white">{inv.status === 'pending' ? 'Envoyer' : 'Renvoyer'}</button>
                  </form>
                )}
                {inv.status !== 'accepted' && inv.status !== 'revoked' && (
                  <form action={revokeOwnerInvitation}>
                    <input type="hidden" name="next" value="/platform/schools" />
                    <input type="hidden" name="school_id" value={id} />
                    <input type="hidden" name="email" value={inv.email} />
                    <ConfirmSubmitButton message="Révoquer cette invitation propriétaire ?" className="rounded border border-red-200 px-2.5 py-1 text-red-700">Révoquer</ConfirmSubmitButton>
                  </form>
                )}
              </div>
            </div>
          ))}
          {canInvite && (
            <form action={prepareOwnerInvitation} className="grid gap-2 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-3 sm:grid-cols-2 lg:grid-cols-4">
              <input type="hidden" name="next" value="/platform/schools" />
              <input type="hidden" name="school_id" value={id} />
              <label className="text-xs font-medium">Prénom<input required name="first_name" className={input} /></label>
              <label className="text-xs font-medium">Nom<input required name="last_name" className={input} /></label>
              <label className="text-xs font-medium">Adresse électronique<input required type="email" name="email" className={input} /></label>
              <div className="flex items-end"><button type="submit" className="w-full rounded bg-[#10243A] px-3 py-2 text-xs font-semibold text-white">Préparer l&apos;invitation propriétaire</button></div>
            </form>
          )}
          <p className="text-xs text-slate-500">Les actions d&apos;invitation réutilisent les Server Actions INT2 existantes (retour à la liste après opération). Aucun mot de passe n&apos;est jamais affiché.</p>
        </section>
      )}

      {tab === 'opening' && (
        <section className="space-y-4">
          <div className={card}>
            <h2 className="text-lg font-semibold text-[#10243A]">Préparation &amp; ouverture</h2>
            {!openingReqData ? (
              <p className="text-sm text-slate-500">Aucune demande d&apos;ouverture soumise pour cet établissement. La soumission se fait côté école (propriétaire ou DG habilité, RPC `school_opening_submit`, AAL2 requise) lorsque `opening_review_required` est actif et le statut est « Brouillon ».</p>
            ) : (
              <>
                <p className="text-sm">
                  Demande courante : <strong>V{(openingReqData as any).version}</strong> · Statut : <strong>{openingState}</strong> ·
                  Accès familles : <strong>{(openingReqData as any).families_open ? 'ouverts' : 'fermés'}</strong>
                </p>
                {versions.map((v: any) => {
                  const blockers = asList(v.snapshot?.blockers);
                  const complement = v.complement as any;
                  return (
                    <div key={v.version} className="space-y-2 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-4 text-sm">
                      <p className="font-semibold text-[#10243A]">Version {v.version}</p>
                      <dl className="grid gap-1 sm:grid-cols-2">
                        <div>Soumise par : {nameOf(v.submitted_by)} ({v.submitted_at ? new Date(v.submitted_at).toLocaleString('fr-FR') : '—'})</div>
                        <div>Confirmée par : {nameOf(v.confirmed_by)}</div>
                        <div>Décidée par : {nameOf(v.decided_by)} ({v.decided_at ? new Date(v.decided_at).toLocaleString('fr-FR') : '—'})</div>
                      </dl>
                      {blockers.length > 0 && (
                        <p><span className="font-medium text-red-700">Éléments bloquants :</span> {blockers.join(' · ')}</p>
                      )}
                      {complement && (
                        <p><span className="font-medium">Complément demandé ({complement.category}) :</span> {complement.item} — {complement.correction}</p>
                      )}
                    </div>
                  );
                })}
                {(openingReqData as any).status === 'under_review' && (
                  <div className="grid gap-4 lg:grid-cols-2">
                    <form action={requestOpeningComplement} className="space-y-2 rounded-lg border border-[#DCE4ED] bg-white p-4">
                      <input type="hidden" name="school_id" value={id} />
                      <input type="hidden" name="version" value={(openingReqData as any).version} />
                      <h3 className="font-semibold text-[#10243A]">Demander un complément</h3>
                      <label className="block text-xs font-medium">Catégorie
                        <select required name="category" className={input} defaultValue="Configuration">
                          <option>Modules</option><option>Offre</option><option>Équipe de direction</option><option>Configuration</option><option>Autre</option>
                        </select>
                      </label>
                      <label className="block text-xs font-medium">Élément concerné<input required name="item" maxLength={200} className={input} /></label>
                      <label className="block text-xs font-medium">Correction attendue<textarea required name="correction" maxLength={4000} rows={3} className={input} /></label>
                      <button type="submit" className="rounded bg-amber-600 px-3 py-2 text-sm font-semibold text-white">Demander le complément</button>
                    </form>
                    <form action={approveOpening} className="space-y-2 rounded-lg border border-[#DCE4ED] bg-white p-4">
                      <input type="hidden" name="school_id" value={id} />
                      <input type="hidden" name="version" value={(openingReqData as any).version} />
                      <h3 className="font-semibold text-[#10243A]">Approuver et activer</h3>
                      <p className="text-xs text-slate-500">Décision atomique côté RPC : approbation de la demande figée + transition de statut (essai ou actif selon le plan). Refusée si des bloqueurs existent ou si la préparation a changé depuis la soumission. AAL2 requise.</p>
                      <ConfirmSubmitButton message="Approuver cette demande et activer l'établissement ?" className="rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white">
                        Approuver et activer
                      </ConfirmSubmitButton>
                    </form>
                  </div>
                )}
                {(openingReqData as any).status === 'approved' && (
                  <p className="text-sm text-emerald-800">Demande approuvée. L&apos;ouverture des accès familles se fait séparément côté établissement (`school_opening_enable_families`).</p>
                )}
                {(openingReqData as any).status === 'needs_more_info' && (
                  <p className="text-sm text-amber-800">Complément demandé — une nouvelle version peut être soumise côté école.</p>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {tab === 'modules' && (
        <section className={card}>
          <h2 className="text-lg font-semibold text-[#10243A]">Modules commerciaux M01–M14</h2>
          <form action={updateModulesFiche} className="space-y-3">
            <input type="hidden" name="school_id" value={id} />
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {PLATFORM_SWITCHES.map((sw) => (
                <label key={sw.code} className="flex items-start gap-2 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] px-3 py-2 text-sm">
                  <input type="checkbox" name="modules" value={sw.code} defaultChecked={enabledModules.includes(sw.code)} className="mt-0.5" />
                  <span>
                    <span className="font-semibold text-[#087F78]">{sw.code}</span>{' '}
                    <span className="font-medium text-[#10243A]">{sw.labelFr}</span>
                    <span className="block text-xs text-slate-500">
                      Dépendances : {sw.dependencies.length ? sw.dependencies.join(', ') : 'aucune'} · État : {enabledModules.includes(sw.code) ? 'activé' : 'désactivé'}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <button type="submit" className="rounded bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Enregistrer modules M01–M14</button>
            <p className="text-xs text-slate-500">Normalisation des dépendances côté serveur (`normalizePlatformModules` + RPC `saas_update_school_modules`). La désactivation masque les fonctionnalités côté établissement sans supprimer les données.</p>
          </form>
        </section>
      )}

      {tab === 'billing' && (
        <section className="space-y-4">
          <div className={card}>
            <h2 className="text-lg font-semibold text-[#10243A]">Abonnement &amp; factures SaaS</h2>
            {subscription ? (
              <dl className="grid gap-2 text-sm sm:grid-cols-3">
                <div><dt className="text-xs text-slate-500">Statut</dt><dd className="font-medium">{subscription.status}</dd></div>
                <div><dt className="text-xs text-slate-500">Période</dt><dd className="font-medium">{subscription.starts_on ?? '—'} → {subscription.ends_on ?? '—'}</dd></div>
                <div><dt className="text-xs text-slate-500">Montant accordé</dt><dd className="font-medium">{formatMoneyCents(subscription.agreed_amount_cents ?? 0)} {subscription.currency_code ?? 'MAD'}</dd></div>
              </dl>
            ) : <p className="text-sm text-slate-500">Aucun abonnement SaaS.</p>}
            <h3 className="font-semibold text-[#10243A]">Accords commerciaux récents</h3>
            {((agreementsData ?? []) as any[]).length === 0 && <p className="text-sm text-slate-500">Aucun accord.</p>}
            <ul className="space-y-1 text-sm">
              {((agreementsData ?? []) as any[]).map((a: any) => (
                <li key={a.id}>{a.reference ?? a.id} · {formatMoneyCents(a.agreed_amount_cents ?? 0)} {a.currency_code ?? 'MAD'} · {a.status}</li>
              ))}
            </ul>
            <h3 className="font-semibold text-[#10243A]">Factures SaaS</h3>
            {invoices.length === 0 && <p className="text-sm text-slate-500">Aucune facture SaaS.</p>}
            {invoices.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b text-xs text-slate-500"><th className="py-2">N°</th><th>Période</th><th>Montant</th><th>Payé</th><th>Solde</th><th>Statut</th></tr></thead>
                  <tbody>
                    {invoices.map((inv: any) => {
                      const paid = paymentsByInvoice[inv.id] || 0;
                      return (
                        <tr key={inv.id} className="border-b">
                          <td className="py-2">{inv.invoice_number ?? inv.id}</td>
                          <td>{inv.period_start ?? '—'} → {inv.period_end ?? '—'}</td>
                          <td>{formatMoneyCents(inv.amount_cents ?? 0)}</td>
                          <td>{formatMoneyCents(paid)}</td>
                          <td>{formatMoneyCents((inv.amount_cents ?? 0) - paid)}</td>
                          <td>{inv.status}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <p className="text-xs text-slate-500">Création d&apos;abonnement, génération de factures et enregistrement de règlements : Interface 1 (mêmes moteurs, aucune duplication).</p>
            <p><Link href="/platform" className="text-sm font-semibold text-[#087F78] hover:underline">Ouvrir l&apos;Interface 1 — Console plateforme →</Link></p>
          </div>
        </section>
      )}

      {tab === 'support' && (
        <section className="space-y-4">
          <div className={card}>
            <h2 className="text-lg font-semibold text-[#10243A]">Support &amp; historique</h2>
            <h3 className="font-semibold text-[#10243A]">Mandats d&apos;assistance</h3>
            <p className="text-xs text-slate-500">
              Proposition Super Admin → accord explicite du propriétaire (Gouvernance → Délégations) → mandat actif borné
              (périmètre + période). L&apos;agent doit être directeur membre de l&apos;école ; auto-mandat interdit.
            </p>
            {delegations.length === 0 && <p className="text-sm text-slate-500">Aucun mandat pour cet établissement.</p>}
            {delegations.map((d: any) => (
              <div key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] bg-[#F4F7FB] px-3 py-2 text-xs">
                <span>
                  Agent : <strong>{nameOf(d.delegate_user_id)}</strong> · Statut : <span className="font-semibold text-[#087F78]">{d.status}</span>
                  {' '}· {(d.granted_permissions || []).join(', ')} · {d.starts_at ? new Date(d.starts_at).toLocaleDateString('fr-FR') : '—'} → {d.ends_at ? new Date(d.ends_at).toLocaleDateString('fr-FR') : '—'}
                  {d.reason ? ` · ${d.reason}` : ''}
                </span>
                {(d.status === 'pending' || d.status === 'active') && (
                  <form action={revokeMandateFiche}>
                    <input type="hidden" name="school_id" value={id} />
                    <input type="hidden" name="delegation_id" value={d.id} />
                    <ConfirmSubmitButton message="Révoquer ce mandat d'assistance ?" className="rounded border border-red-200 px-2.5 py-1 text-red-700">Révoquer</ConfirmSubmitButton>
                  </form>
                )}
              </div>
            ))}
            {school.owner_user_id ? (
              <form action={proposeMandate} className="grid gap-2 rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-3 sm:grid-cols-2 lg:grid-cols-4">
                <input type="hidden" name="school_id" value={id} />
                <label className="text-xs font-medium">Agent (directeur membre)
                  <select required name="agent_user_id" className={input} defaultValue="">
                    <option value="" disabled>Choisir un agent…</option>
                    {directorUserIds.map((uid) => (
                      <option key={uid} value={uid}>{nameOf(uid)}</option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-medium">Début<input required type="date" name="starts_at" className={input} /></label>
                <label className="text-xs font-medium">Échéance<input required type="date" name="ends_at" className={input} /></label>
                <label className="text-xs font-medium">Motif<input name="reason" className={input} placeholder="Assistance préparation rentrée" /></label>
                <fieldset className="space-y-1 sm:col-span-2 lg:col-span-4">
                  <legend className="text-xs font-medium">Actions autorisées</legend>
                  <label className="mr-4 text-xs"><input type="checkbox" name="permissions" value="opening.read" defaultChecked className="mr-1" />opening.read (lecture préparation)</label>
                  <label className="text-xs"><input type="checkbox" name="permissions" value="opening.submit" className="mr-1" />opening.submit (soumettre une demande)</label>
                </fieldset>
                <div className="flex items-end sm:col-span-2 lg:col-span-4">
                  <button type="submit" className="rounded bg-[#10243A] px-3 py-2 text-xs font-semibold text-white">Proposer le mandat (accord propriétaire requis)</button>
                </div>
              </form>
            ) : (
              <p className="text-sm text-amber-800">Aucun propriétaire affecté : proposition de mandat impossible (le délégant doit être le propriétaire).</p>
            )}
            <h3 className="font-semibold text-[#10243A]">Tickets</h3>
            {((ticketsData ?? []) as any[]).length === 0 && <p className="text-sm text-slate-500">Aucun ticket support.</p>}
            <ul className="space-y-1 text-sm">
              {((ticketsData ?? []) as any[]).map((t: any) => (
                <li key={t.id}><strong>{t.subject}</strong> · {t.priority} · {t.status} · {t.created_at ? new Date(t.created_at).toLocaleString('fr-FR') : '—'}</li>
              ))}
            </ul>
            <h3 className="font-semibold text-[#10243A]">Historique (audit)</h3>
            {((auditData ?? []) as any[]).length === 0 && <p className="text-sm text-slate-500">Aucun événement.</p>}
            <ul className="space-y-1 text-sm">
              {((auditData ?? []) as any[]).map((a: any, i: number) => (
                <li key={a.id ?? i}><strong>{a.action_code}</strong> · {a.entity_type}{a.entity_id ? ` · ${a.entity_id}` : ''} · {a.created_at ? new Date(a.created_at).toLocaleString('fr-FR') : '—'}</li>
              ))}
            </ul>
            <p className="text-xs text-slate-500">Journal en lecture seule depuis cette interface — aucune modification possible.</p>
          </div>
        </section>
      )}
    </div>
  );
}
