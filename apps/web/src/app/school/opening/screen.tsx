import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { z } from 'zod';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { confirmOpening, decideOpening, openFamilies, submitOpening } from './actions';

const button = 'rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white disabled:opacity-50';
const panel = 'space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5';
const field = 'block w-full rounded border border-[#DCE4ED] p-2';
const statuses: Record<string, string> = {
  under_review: 'À examiner',
  needs_more_info: 'À compléter',
  approved: 'Approuvée',
};

const messages: Record<string, string> = {
  OPENING_MFA_REQUIRED: 'Une authentification à deux facteurs est requise.',
  OPENING_NOT_FOUND: 'Demande introuvable.',
  OPENING_VERSION_CHANGED: 'La version a changé. Rechargez la demande.',
  OPENING_SNAPSHOT_CHANGED: 'La configuration a changé. Demandez une nouvelle soumission.',
  OPENING_SUBMITTER_AUTHORIZATION_CHANGED: 'Le droit de soumettre a changé. Demandez une nouvelle soumission du propriétaire.',
  OWNER_INVITATION_REQUIRED: 'Le propriétaire doit accepter son invitation.',
  OPENING_PAYMENT_REQUIRED: 'Une facture SaaS réglée ou un essai valide est requis.',
  OPENING_NOT_AVAILABLE: 'L’école doit être en préparation.',
  OFFER_INVALID: 'L’école doit disposer d’une offre valide.',
  AGREEMENT_INVALID: 'L’accord commercial doit être valide.',
  MODULE_OUT_OF_PLAN: 'Un module demandé est hors offre.',
  MODULE_DEPENDENCY_MISSING: 'Une dépendance de module est manquante.',
  FAMILY_OPENING_NOT_AVAILABLE: 'L’ouverture requiert une école active, M14 et une autorisation valide.',
};

type Snapshot = {
  plan_name: string | null;
  subscription: string | null;
  invitation: string | null;
  modules: string[];
  included: string[];
  options: string[];
  blockers: string[];
};

export async function OpeningScreen({ school, error, platform = false }: {
  school?: string;
  error?: string;
  platform?: boolean;
}) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  if (platform) {
    const { data } = await db.rpc('is_platform_admin');
    if (data !== true) notFound();
  }

  if (school && !z.string().uuid().safeParse(school).success) notFound();
  if (!school) {
    const { data: schools, error: listError } = await db.from('schools')
      .select('id,name,commercial_name').eq('opening_review_required', true).order('name');
    const root = platform ? '/platform/opening' : '/school/opening';
    return (
      <section className={panel}>
        <h1 className="text-xl font-semibold">Ouverture des établissements</h1>
        {listError && <p role="alert">Liste temporairement indisponible.</p>}
        {(schools ?? []).map(row => (
          <Link className="block text-[#087F78]" key={row.id} href={root + '?school=' + row.id}>
            {row.commercial_name || row.name}
          </Link>
        ))}
      </section>
    );
  }

  const [{ data: row }, { data: canRead }] = await Promise.all([
    db.from('schools').select('id,name,commercial_name,status,is_active,enabled_modules,opening_review_required')
      .eq('id', school).maybeSingle(),
    platform ? Promise.resolve({ data: true }) : db.rpc('school_opening_can', {
      p_school: school, p_permission: 'opening.read',
    }),
  ]);
  if (!row?.opening_review_required || canRead !== true) notFound();

  const [requestResult, historyResult, canSubmitResult, canOpenResult] = await Promise.all([
    db.from('school_opening_requests').select('version,status,families_open').eq('school_id', school).maybeSingle(),
    db.from('school_opening_versions').select('version,submitted_by,submitted_at,snapshot,complement,decided_at')
      .eq('school_id', school).order('version', { ascending: false }),
    db.rpc('school_opening_can', { p_school: school, p_permission: 'opening.submit' }),
    db.rpc('school_opening_can', { p_school: school, p_permission: 'opening.families' }),
  ]);
  if (requestResult.error || historyResult.error) return <p role="alert">Demande temporairement indisponible.</p>;
  const request = requestResult.data;
  const versions = historyResult.data ?? [];
  const latest = versions[0];
  const snapshot = latest?.snapshot as Snapshot | undefined;
  const reviewing = request?.status === 'under_review' && latest?.version === request.version;
  const reviewResult = reviewing ? await db.rpc('school_opening_review', { p_school: school }) : null;
  const review = reviewResult?.data as {
    current: Snapshot; changed: boolean; owner_confirmation_required: boolean;
    can_confirm: boolean; can_activate: boolean;
  } | null;
  const liveBlockers = review?.current.blockers ?? [];
  const approvalBlocked = !review?.can_activate || review.changed
    || review.owner_confirmation_required || liveBlockers.length > 0;
  const canSubmit = !platform && canSubmitResult.data === true && row.status === 'draft'
    && (!request || request.status === 'needs_more_info');
  const canOpen = !platform && canOpenResult.data === true && request?.status === 'approved'
    && !request.families_open && row.is_active && row.enabled_modules?.includes('M14');

  return (
    <main className="mx-auto max-w-5xl space-y-4">
      <header className={panel}>
        <h1 className="text-2xl font-semibold">{platform ? 'Demande à examiner' : 'Préparation & ouverture'}</h1>
        <p>{row.commercial_name || row.name}</p>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div><dt>Établissement</dt><dd>{row.status === 'draft' ? 'En préparation' : row.status}</dd></div>
          <div><dt>Invitation</dt><dd>{snapshot?.invitation ? 'Acceptée à la soumission' : 'À vérifier'}</dd></div>
          <div><dt>Demande</dt><dd>{request ? statuses[request.status] : 'Aucune'}</dd></div>
          <div><dt>Offre soumise</dt><dd>{snapshot?.plan_name ?? 'Aucune'}</dd></div>
        </dl>
        {(error === 'OPENING_MFA_REQUIRED' || canSubmit || canOpen || (platform && reviewing)
          || review?.can_confirm) && (
          <Link className="inline-block text-sm text-[#087F78] underline"
            href={{ pathname: '/auth/mfa', query: { school, space: platform ? 'platform' : 'school' } }}>
            Configurer ou vérifier la double authentification
          </Link>
        )}
        {error && <p role="alert">{messages[error] ?? 'L’opération a été refusée. Vérifiez les conditions d’ouverture.'}</p>}
      </header>

      {snapshot && latest && (
        <section className={panel}>
          <h2 className="font-semibold">Périmètre soumis · V{latest.version}</h2>
          <p>Soumis le {new Date(latest.submitted_at).toLocaleString('fr-MA')}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {PLATFORM_SWITCHES.filter(module => snapshot.modules.includes(module.code)).map(module => (
              <li key={module.code}>
                {module.code} · {module.labelFr} · {snapshot.included.includes(module.code) ? 'Inclus'
                  : snapshot.options.includes(module.code) ? 'Option accordée' : 'Hors offre'}
                {module.dependencies.filter(dep => !snapshot.modules.includes(dep)).map(dep => (
                  <span key={dep} className="block text-sm text-amber-800">Dépendance manquante · {dep}</span>
                ))}
              </li>
            ))}
          </ul>
          {reviewing && !review && <p role="alert">Vérification des conditions temporairement indisponible.</p>}
          {review?.changed && <p role="alert">{messages.OPENING_SNAPSHOT_CHANGED}</p>}
          {review?.owner_confirmation_required && <p role="alert">
            Le propriétaire doit confirmer cette version. Le droit de soumettre du directeur a changé.
          </p>}
          {liveBlockers.map(blocker => <p key={blocker} role="alert">{messages[blocker]}</p>)}
        </section>
      )}

      {platform && reviewing && (
        <section className={panel}>
          <form action={decideOpening} className="space-y-3">
            <input type="hidden" name="school_id" value={school} />
            <input type="hidden" name="version" value={request.version} />
            <label className="block">Catégorie<select name="category" className={field}>
              {['Modules', 'Offre', 'Équipe de direction', 'Configuration', 'Autre'].map(category =>
                <option key={category}>{category}</option>)}
            </select></label>
            <label className="block">Élément concerné<input name="item" required maxLength={200} className={field} /></label>
            <label className="block">Correction attendue<textarea name="correction" required maxLength={4000} className={field} /></label>
            <button className={button}>Demander un complément</button>
          </form>
          <form action={decideOpening}>
            <input type="hidden" name="school_id" value={school} />
            <input type="hidden" name="version" value={request.version} />
            <button className={button} disabled={approvalBlocked}>Approuver et activer</button>
          </form>
        </section>
      )}

      {!platform && request && review?.can_confirm && review.owner_confirmation_required && !review.changed && (
        <form action={confirmOpening} className={panel}>
          <input type="hidden" name="school_id" value={school} />
          <input type="hidden" name="version" value={request.version} />
          <button className={button}>Confirmer la demande V{request.version}</button>
        </form>
      )}
      <section className={panel}>
        <h2 className="font-semibold">Historique</h2>
        {!versions.length && <p>Aucune demande soumise.</p>}
        {versions.map(version => (
          <article key={version.version} className="border-t border-[#DCE4ED] pt-2">
            <p>V{version.version} · {new Date(version.submitted_at).toLocaleString('fr-MA')}</p>
            {version.complement && <p>{version.complement.category} · {version.complement.item} — {version.complement.correction}</p>}
          </article>
        ))}
        {canSubmit && (
          <form action={submitOpening}>
            <input type="hidden" name="school_id" value={school} />
            <button className={button}>{request ? 'Soumettre à nouveau' : 'Soumettre la demande'}</button>
          </form>
        )}
      </section>

      {request?.status === 'approved' && (
        <section className={panel}>
          <h2 className="font-semibold">Accès familles</h2>
          <p>{request.families_open ? 'Ouverture autorisée par l’établissement.' : 'Fermés.'}</p>
          {canOpen && (
            <form action={openFamilies}>
              <input type="hidden" name="school_id" value={school} />
              <p className="mb-2">Confirmez l’autorisation d’accès. Aucun message ne sera envoyé.</p>
              <button className={button}>Confirmer l’ouverture des accès familles</button>
            </form>
          )}
        </section>
      )}
    </main>
  );
}
