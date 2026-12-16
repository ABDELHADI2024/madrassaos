'use server';

import { createClient } from '@supabase/supabase-js';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
  calculateCommercialAgreement,
  validateSaasTrialZeroRule,
} from '@sms-pro/domain';
import { normalizePlatformModules } from '@/lib/platform-utils';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const OPTIONAL_MODULE_PRICES_CENTS: Record<string, number> = {
  M03: 50000,
  M04: 40000,
  M05: 40000,
  M06: 60000,
  M07: 70000,
  M08: 60000,
  M09: 50000,
  M10: 40000,
  M11: 30000,
  M12: 50000,
  M13: 40000,
  M14: 30000,
};

const createSchoolSchema = z.object({
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(40).regex(/^[a-z0-9-]+$/i),
  city: z.string().max(80).optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().max(40).optional(),
  // SMS-ARCH-027 / M01-BIS T02 : champs référentiel complétés
  address: z.string().max(200).optional(),
  country_code: z
    .string()
    .regex(/^[A-Za-z]{2}$/)
    .optional()
    .or(z.literal('')),
  commercial_name: z.string().max(120).optional(),
});

async function requirePlatformAdmin() {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');
  return { db, user };
}

// INT2-001 : les memes actions servent INT1 et INT2 ; le formulaire INT2 passe
// un champ cache next=/platform/schools (liste blanche stricte, defaut INT1).
const dest = (f: FormData) => (field(f, 'next') === '/platform/schools' ? '/platform/schools' : '/platform');

async function recordCriticalAudit(
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  payload: {
    school_id: string | null;
    actor_user_id: string;
    action_code: string;
    entity_type: string;
    entity_id: string | null;
    metadata: Record<string, unknown>;
  }
) {
  const { error } = await db.from('audit_logs').insert({
    domain: 'saas',
    ...payload,
  });
  if (error) {
    throw new Error(`AUDIT_LOG_FAILED: ${error.message}`);
  }
}

export async function createPlatformSchool(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();

  const parsed = createSchoolSchema.safeParse({
    name: field(formData, 'name'),
    code: field(formData, 'code').toLowerCase(),
    city: field(formData, 'city'),
    email: field(formData, 'email'),
    phone: field(formData, 'phone'),
    address: field(formData, 'address'),
    country_code: field(formData, 'country_code'),
    commercial_name: field(formData, 'commercial_name'),
  });

  if (!parsed.success) {
    const d = { name: field(formData, 'name'), code: field(formData, 'code'), email: field(formData, 'email') };
    const msg = d.name.trim().length < 2 ? 'Nom invalide (2 caractères minimum)'
      : !/^[a-z0-9-]+$/i.test(d.code.trim()) || d.code.trim().length < 2 ? 'Code invalide (lettres minuscules, chiffres et tirets, 2 caractères minimum)'
      : d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ? 'Adresse e-mail invalide'
      : 'Données établissement invalides';
    redirect(dest(formData) + '?error=' + encodeURIComponent(msg));
  }

  const { name, code, city, email, phone, address, country_code, commercial_name } = parsed.data;
  // INT2-011 : INSERT direct refuse (REVOKE 20261022151241) -> RPC SECURITY DEFINER.
  // Étendue M01-BIS T02 (adresse/pays/nom commercial), appliquée sur DEV.
  const { data: newSchoolId, error } = await db.rpc('saas_create_school', {
    p_name: name,
    p_code: code,
    p_city: city || null,
    p_email: email || null,
    p_phone: phone || null,
    p_address: address || null,
    p_country_code: country_code ? country_code.toUpperCase() : null,
    p_commercial_name: commercial_name || null,
  });

  if (error || !newSchoolId) {
    const msg = error?.message ?? '';
    const friendly = msg.includes('SCHOOL_CODE_ALREADY_EXISTS')
      ? 'Ce code établissement est déjà utilisé'
      : msg.includes('SCHOOL_CODE_INVALID')
        ? 'Code établissement invalide (lettres minuscules, chiffres et tirets)'
        : msg.includes('SCHOOL_NAME_INVALID')
          ? 'Nom établissement invalide (2 caractères minimum)'
          : msg.includes('SCHOOL_EMAIL_INVALID')
            ? 'Adresse e-mail invalide'
            : msg.includes('SCHOOL_COUNTRY_INVALID')
              ? 'Pays invalide (code ISO à 2 lettres)'
            : msg.includes('MFA_REQUIRED') || msg.includes('AAL2')
              ? 'Vérification MFA (AAL2) requise pour cette opération'
              : msg.includes('FORBIDDEN')
                ? 'Accès réservé au Super Admin'
                : 'Erreur création établissement';
    redirect(dest(formData) + '?error=' + encodeURIComponent(friendly));
  }
  const school = { id: newSchoolId as string };

  // Audit SAAS_SCHOOL_CREATED : fait atomiquement par la RPC saas_create_school.
  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=school');
}

// INT2-013 : les RPC renvoient des codes techniques (OPENING_APPROVAL_REQUIRED,
// VALIDATED_AGREEMENT_REQUIRED...) exposes tels quels en URL par les actions
// statut/modules. Traduction FR stricte, message d'origine conserve en dernier
// recours pour ne jamais masquer la cause racine.
function friendlyStatusError(message: string): string {
  if (message.includes('OPENING_APPROVAL_REQUIRED'))
    return 'Approbation d\u2019ouverture requise : faire valider l\u2019ouverture par l\u2019établissement (propriétaire/directeur) avant activation';
  if (message.includes('VALIDATED_AGREEMENT_REQUIRED'))
    return 'Accord commercial validé requis : créer et valider un accord en Interface 1 avant de modifier les modules';
  if (message.includes('SCHOOL_STATUS_PLAN_MISMATCH'))
    return 'Statut incompatible avec l’offre (essai => statut Essai, offre payée => statut Actif)';
  if (message.includes('SUBSCRIPTION_REQUIRED'))
    return 'Abonnement requis : créer une offre (essai 0 MAD ou payée) en Interface 1 avant activation';
  if (message.includes('PAYMENT_REQUIRED_BEFORE_ACTIVATION'))
    return 'Paiement requis avant activation (ou offre essai 0 MAD)';
  if (message.includes('FORBIDDEN'))
    return 'Accès réservé au Super Admin';
  if (message.includes('MFA_REQUIRED') || message.includes('AAL2'))
    return 'Vérification MFA (AAL2) requise pour cette opération';
  return message;
}

export async function togglePlatformSchoolStatus(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const schoolId = field(formData, 'school_id');
  const nextStatus = field(formData, 'next_status');
  const reason = field(formData, 'reason') || null;
  const allowed = ['suspended', 'active', 'trial', 'archived'];

  if (!schoolId || !allowed.includes(nextStatus)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Transition de statut invalide'));
  }

  const { error } = await db.rpc('saas_transition_school_status', {
    p_school_id: schoolId,
    p_next_status: nextStatus,
    p_reason: reason,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(friendlyStatusError(error.message)));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  revalidatePath('/school/dashboard');
  redirect(dest(formData) + '?saved=status');
}

export async function activatePlatformSchool(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const schoolId = field(formData, 'school_id');
  const targetStatus = field(formData, 'next_status') === 'trial' ? 'trial' : 'active';
  if (!schoolId) redirect(dest(formData) + '?error=' + encodeURIComponent('Établissement invalide'));

  // SMS-FONCTIONNEL-001 : le trigger tg_guard_school_activation exige la
  // cohérence statut/plan (plan essai => statut 'trial', plan payé =>
  // 'active'). Les formulaires INT1/INT2 ne portent pas next_status :
  // tenter la cible demandée puis l'autre mode si SCHOOL_STATUS_PLAN_MISMATCH.
  let error: { message: string } | null = null;
  const statuses = targetStatus === 'trial' ? ['trial', 'active'] : ['active', 'trial'];
  for (const st of statuses) {
    const res = await db.rpc('saas_transition_school_status', {
      p_school_id: schoolId,
      p_next_status: st,
      p_reason: 'Activation contrôlée CTO',
    });
    error = res.error;
    if (!error) break;
    if (!error.message.includes('SCHOOL_STATUS_PLAN_MISMATCH')) break;
  }

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(friendlyStatusError(error.message)));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  revalidatePath('/school/dashboard');
  redirect(dest(formData) + '?saved=activated');
}

export async function updateSchoolEnabledModules(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect(dest(formData) + '?error=INVALID_SCHOOL_ID');
  }
  const modules = normalizePlatformModules(formData.getAll('modules').map(String));
  const { error } = await db.rpc('saas_update_school_modules', { p_school_id: schoolId, p_modules: modules });
  if (error) redirect(dest(formData) + '?error=' + encodeURIComponent(friendlyStatusError(error.message)));

  await recordCriticalAudit(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_MODULES_UPDATED',
    entity_type: 'school',
    entity_id: schoolId,
    metadata: { modules },
  });

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=modules');
}

export async function createSaasSubscription(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const schoolId = field(formData, 'school_id');
  const planId = field(formData, 'plan_id');
  const agreementId = field(formData, 'agreement_id') || null;
  const startsOn = field(formData, 'starts_on');
  const endsOn = field(formData, 'ends_on');
  const currencyCode = (field(formData, 'currency_code') || 'MAD').toUpperCase();

  if (!schoolId || !planId || !startsOn || !endsOn || endsOn <= startsOn) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Paramètres abonnement invalides'));
  }

  const { data: plan } = await db
    .from('saas_plans')
    .select('id, price_cents, is_trial_plan')
    .eq('id', planId)
    .single();
  if (!plan) redirect(dest(formData) + '?error=' + encodeURIComponent('Plan introuvable'));

  const trialCheck = validateSaasTrialZeroRule(
    plan.price_cents,
    plan.is_trial_plan,
    plan.is_trial_plan ? 0 : plan.price_cents
  );
  if (!trialCheck.valid) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(trialCheck.reason ?? 'Règle essai invalide'));
  }

  const { data, error } = await db.rpc('saas_create_subscription_with_invoice', {
    p_school_id: schoolId,
    p_plan_id: planId,
    p_starts_on: startsOn,
    p_ends_on: endsOn,
    p_agreement_id: agreementId,
    p_currency_code: currencyCode,
  });

  if (error || !data) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error?.message ?? 'Création abonnement/facture échouée'));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=subscription');
}

export async function recordSaasPayment(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const saasInvoiceId = field(formData, 'saas_invoice_id');
  const amountCents = Number(field(formData, 'amount_cents'));
  const currencyCode = (field(formData, 'currency_code') || 'MAD').toUpperCase();
  const method = field(formData, 'method') || 'transfer';
  const reference = field(formData, 'reference') || null;
  const idempotencyKey = field(formData, 'idempotency_key') || crypto.randomUUID();

  if (!saasInvoiceId || !Number.isSafeInteger(amountCents) || amountCents <= 0) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Montant ou facture SaaS invalide'));
  }
  if (!/^[A-Z]{3}$/.test(currencyCode)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Code devise invalide'));
  }

  const { error } = await db.rpc('saas_record_payment', {
    p_invoice_id: saasInvoiceId,
    p_amount_cents: amountCents,
    p_currency_code: currencyCode,
    p_method: method,
    p_reference: reference,
    p_idempotency_key: idempotencyKey,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=payment');
}

export async function createSaasProspect(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();

  const schoolName = field(formData, 'school_name');
  const contactName = field(formData, 'contact_name');
  const contactEmail = field(formData, 'contact_email');
  const contactPhone = field(formData, 'contact_phone');
  const city = field(formData, 'city');
  const notes = field(formData, 'notes');

  if (schoolName.length < 2 || contactName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Informations du prospect invalides'));
  }

  const { data: prospect, error } = await db
    .from('saas_prospects')
    .insert({
      school_name: schoolName,
      contact_name: contactName,
      contact_email: contactEmail,
      contact_phone: contactPhone || null,
      city: city || null,
      notes: notes || null,
      stage: 'lead',
    })
    .select('id')
    .single();

  if (error || !prospect) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error?.message ?? 'Erreur création prospect'));
  }

  try {
    await recordCriticalAudit(db, {
      school_id: null,
      actor_user_id: user.id,
      action_code: 'SAAS_PROSPECT_CREATED',
      entity_type: 'saas_prospect',
      entity_id: prospect.id,
      metadata: { school_name: schoolName, stage: 'lead', result: 'success' },
    });
  } catch (err) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(err instanceof Error ? err.message : 'Erreur audit'));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=prospect-created');
}

export async function updateSaasProspectDetails(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();

  const id = field(formData, 'id');
  const schoolName = field(formData, 'school_name');
  const contactName = field(formData, 'contact_name');
  const contactEmail = field(formData, 'contact_email');
  const contactPhone = field(formData, 'contact_phone');
  const city = field(formData, 'city');
  const notes = field(formData, 'notes');

  if (!id || schoolName.length < 2 || contactName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Modification prospect invalide'));
  }

  const { error } = await db
    .from('saas_prospects')
    .update({
      school_name: schoolName,
      contact_name: contactName,
      contact_email: contactEmail,
      contact_phone: contactPhone || null,
      city: city || null,
      notes: notes || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  try {
    await recordCriticalAudit(db, {
      school_id: null,
      actor_user_id: user.id,
      action_code: 'SAAS_PROSPECT_UPDATED',
      entity_type: 'saas_prospect',
      entity_id: id,
      metadata: { school_name: schoolName, city, result: 'success' },
    });
  } catch (err) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(err instanceof Error ? err.message : 'Erreur audit'));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=prospect-updated');
}

export async function updateProspectStage(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();

  const id = field(formData, 'id');
  const stage = field(formData, 'stage');
  const note = field(formData, 'note') || null;
  const allowed = ['lead', 'qualified', 'proposal', 'won', 'lost'];
  if (!id || !allowed.includes(stage)) redirect(dest(formData) + '?error=' + encodeURIComponent('Statut prospect invalide'));

  const { data: before } = await db.from('saas_prospects').select('stage').eq('id', id).single();
  const { error } = await db
    .from('saas_prospects')
    .update({ stage, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  if (before) {
    const { error: eventErr } = await db.from('saas_prospect_events').insert({
      prospect_id: id,
      from_stage: before.stage,
      to_stage: stage,
      note,
      actor_user_id: user.id,
    });
    if (eventErr) {
      redirect(dest(formData) + '?error=' + encodeURIComponent('Historique prospect impossible : ' + eventErr.message));
    }
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=prospect');
}

export async function createCommercialAgreement(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();

  const prospectId = field(formData, 'prospect_id') || null;
  const schoolId = field(formData, 'school_id') || null;
  const planId = field(formData, 'plan_id');
  const currencyCode = (field(formData, 'currency_code') || 'MAD').toUpperCase();
  const discountCents = Number(field(formData, 'discount_cents') || '0');
  const startsOn = field(formData, 'starts_on');
  const endsOn = field(formData, 'ends_on');
  const billingCycleMonths = Number(field(formData, 'billing_cycle_months') || '12');
  const optionalModules = formData.getAll('optional_modules').map((v) => String(v));
  const terms = field(formData, 'terms') || null;

  const { data: plan } = await db
    .from('saas_plans')
    .select('id, price_cents, is_trial_plan, included_modules')
    .eq('id', planId)
    .single();

  if (!plan) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Offre introuvable pour l’accord commercial'));
  }

  const calc = calculateCommercialAgreement({
    planPriceCents: plan.price_cents,
    isTrialPlan: plan.is_trial_plan,
    includedModules: plan.included_modules ?? ['M01', 'M02', 'M03'],
    optionalModules,
    optionalModulePricesCents: OPTIONAL_MODULE_PRICES_CENTS,
    discountCents,
    currencyCode,
    startsOn,
    endsOn,
    billingCycleMonths,
  });

  if (!calc.valid) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(calc.reason ?? 'Calcul accord invalide'));
  }

  const reference = `AGR-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const { data: agreement, error } = await db
    .from('saas_commercial_agreements')
    .insert({
      prospect_id: prospectId,
      school_id: schoolId,
      plan_id: planId,
      reference,
      currency_code: calc.currencyCode,
      base_amount_cents: calc.baseAmountCents,
      options_amount_cents: calc.optionsAmountCents,
      discount_cents: calc.discountCents,
      agreed_amount_cents: calc.agreedAmountCents,
      included_modules: plan.included_modules ?? ['M01', 'M02', 'M03'],
      optional_modules: optionalModules,
      starts_on: startsOn,
      ends_on: endsOn,
      billing_cycle_months: billingCycleMonths,
      terms,
      status: 'draft',
      created_by: user.id,
    })
    .select('id')
    .single();

  if (error || !agreement) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error?.message ?? 'Erreur création accord'));
  }

  try {
    await recordCriticalAudit(db, {
      school_id: schoolId,
      actor_user_id: user.id,
      action_code: 'SAAS_AGREEMENT_CREATED',
      entity_type: 'saas_commercial_agreement',
      entity_id: agreement.id,
      metadata: { reference, agreed_amount_cents: calc.agreedAmountCents, currency_code: calc.currencyCode, result: 'success' },
    });
  } catch (err) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(err instanceof Error ? err.message : 'Erreur audit'));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=agreement-created');
}

export async function validateCommercialAgreement(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const agreementId = field(formData, 'agreement_id');
  if (!agreementId) redirect(dest(formData) + '?error=' + encodeURIComponent('Accord invalide'));

  const { data: agreement, error } = await db
    .from('saas_commercial_agreements')
    .update({
      status: 'validated',
      validated_by: user.id,
      validated_at: new Date().toISOString(),
    })
    .eq('id', agreementId)
    .eq('status', 'draft')
    .select('id, school_id')
    .single();

  if (error || !agreement) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error?.message ?? 'Validation accord impossible'));
  }

  try {
    await recordCriticalAudit(db, {
      school_id: agreement.school_id,
      actor_user_id: user.id,
      action_code: 'SAAS_AGREEMENT_VALIDATED',
      entity_type: 'saas_commercial_agreement',
      entity_id: agreement.id,
      metadata: { status: 'validated', result: 'success' },
    });
  } catch (err) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(err instanceof Error ? err.message : 'Erreur audit'));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=agreement-validated');
}

export async function convertProspectToSchool(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const prospectId = field(formData, 'prospect_id');
  const schoolName = field(formData, 'school_name');
  const schoolCode = field(formData, 'school_code').toLowerCase();
  const city = field(formData, 'city') || null;
  const agreementId = field(formData, 'agreement_id') || null;

  if (!prospectId || schoolName.length < 2 || !/^[a-z0-9-]+$/i.test(schoolCode)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Paramètres conversion prospect invalides'));
  }

  const { error } = await db.rpc('saas_convert_prospect_to_school', {
    p_prospect_id: prospectId,
    p_school_name: schoolName,
    p_school_code: schoolCode,
    p_city: city,
    p_agreement_id: agreementId,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=prospect-converted');
}

export async function prepareOwnerInvitation(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const schoolId = field(formData, 'school_id');
  const firstName = field(formData, 'first_name');
  const lastName = field(formData, 'last_name');
  const email = field(formData, 'email').toLowerCase();

  if (!schoolId || firstName.length < 2 || lastName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Informations propriétaire invalides'));
  }

  const { error } = await db.rpc('saas_manage_owner_invitation', {
    p_action: 'prepare',
    p_school_id: schoolId,
    p_email: email,
    p_first_name: firstName,
    p_last_name: lastName,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=owner-invitation-prepared');
}

export async function sendOwnerInvitation(formData: FormData) {
  const { db } = await requirePlatformAdmin();

  const schoolId = field(formData, 'school_id');
  const email = field(formData, 'email').toLowerCase();
  const isResend = field(formData, 'resend') === 'true';

  const parsedSchool = z.string().uuid().safeParse(schoolId);
  if (!parsedSchool.success) {
    redirect(dest(formData) + '?error=INVALID_SCHOOL_ID');
  }

  const {
    data: reservation,
    error: reserveError,
  } = await db.rpc('saas_reserve_invitation_send', {
    p_school_id: parsedSchool.data,
    p_email: email,
    p_is_resend: isResend,
  });

  if (reserveError || !(reservation as { send_key?: string } | null)?.send_key) {
    redirect(dest(formData) + '?error=INVITATION_SEND_BUSY');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    await db.rpc('saas_release_invitation_send', {
      p_send_key: (reservation as { send_key: string }).send_key,
      p_error: 'ENVOI_REAL_IMPOSSIBLE',
    });
    redirect(dest(formData) + '?error=ENVOI_REAL_IMPOSSIBLE');
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  let redirectTo: string;
  try {
    if (!siteUrl) throw new Error('missing site URL');
    const target = new URL('/auth/callback', siteUrl);
    if (target.protocol !== 'https:' && !(target.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(target.hostname))) {
      throw new Error('invalid site URL');
    }
    target.searchParams.set('next', '/auth/accept-invitation');
    target.searchParams.set('school_id', parsedSchool.data);
    redirectTo = target.toString();
  } catch {
    await db.rpc('saas_release_invitation_send', {
      p_send_key: (reservation as { send_key: string }).send_key,
      p_error: 'INVALID_SITE_URL',
    });
    redirect(dest(formData) + '?error=INVALID_SITE_URL');
  }

  const { error: inviteErr } = await adminClient.auth.admin.inviteUserByEmail(email, {
    redirectTo,
    data: { school_id: parsedSchool.data, role: 'owner' },
  });
  if (inviteErr) {
    await db.rpc('saas_release_invitation_send', {
      p_send_key: (reservation as { send_key: string }).send_key,
      p_error: 'INVITATION_EMAIL_FAILED',
    });
    redirect(dest(formData) + '?error=INVITATION_EMAIL_FAILED');
  }

  const { error: completeError } = await db.rpc('saas_complete_invitation_send', {
    p_send_key: (reservation as { send_key: string }).send_key,
    p_is_resend: isResend,
  });

  if (completeError) {
    redirect(dest(formData) + '?error=INVITATION_SEND_RECONCILIATION_REQUIRED');
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=' + (isResend ? 'owner-invitation-resent' : 'owner-invitation-sent'));
}

export async function revokeOwnerInvitation(formData: FormData) {
  const { db } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const email = field(formData, 'email').toLowerCase();

  const { error } = await db.rpc('saas_manage_owner_invitation', {
    p_action: 'revoke',
    p_school_id: schoolId,
    p_email: email,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=owner-invitation-revoked');
}

const createGroupSchema = z.object({
  code: z.string().min(2).max(40).regex(/^[a-z0-9-]+$/i),
  name: z.string().min(2).max(120),
});

export async function createSchoolGroup(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const parsed = createGroupSchema.safeParse({
    code: field(formData, 'code').toUpperCase(),
    name: field(formData, 'name'),
  });

  if (!parsed.success) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Données groupe scolaire invalides'));
  }

  const { data: group, error } = await db
    .from('school_groups')
    .insert({
      code: parsed.data.code,
      name: parsed.data.name,
      owner_user_id: user.id,
      shared_policies: {},
    })
    .select('id')
    .single();

  if (error || !group) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error?.message ?? 'Erreur création groupe'));
  }

  await recordCriticalAudit(db, {
    school_id: null,
    actor_user_id: user.id,
    action_code: 'SAAS_GROUP_CREATED',
    entity_type: 'school_group',
    entity_id: group.id,
    metadata: { code: parsed.data.code, name: parsed.data.name },
  });

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  revalidatePath('/group');
  redirect(dest(formData) + '?saved=group');
}

export async function assignSchoolToGroup(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const rawGroupId = field(formData, 'group_id');
  const groupId = rawGroupId === '' ? null : rawGroupId;

  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect(dest(formData) + '?error=INVALID_SCHOOL_ID');
  }
  if (groupId !== null && !z.string().uuid().safeParse(groupId).success) {
    redirect(dest(formData) + '?error=INVALID_GROUP_ID');
  }

  // INT2-011 (meme cause) : UPDATE direct refuse -> RPC SECURITY DEFINER.
  const { error } = await db.rpc('saas_assign_school_group', {
    p_school_id: schoolId,
    p_group_id: groupId,
  });

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Affectation au groupe impossible'));
  }

  // Audit SAAS_SCHOOL_GROUP_ASSIGNED : fait atomiquement par la RPC.
  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  revalidatePath('/group');
  redirect(dest(formData) + '?saved=school-group');
}

export async function updateSupportTicketStatus(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const id = field(formData, 'ticket_id');
  const status = z
    .enum(['open', 'in_progress', 'waiting_client', 'resolved', 'closed'])
    .safeParse(field(formData, 'status'));

  if (!z.string().uuid().safeParse(id).success || !status.success) {
    redirect(dest(formData) + '?error=INVALID_TICKET_UPDATE');
  }

  const { error } = await db
    .from('saas_support_tickets')
    .update({ status: status.data, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(error.message));
  }

  await recordCriticalAudit(db, {
    school_id: null,
    actor_user_id: user.id,
    action_code: 'SAAS_TICKET_UPDATED',
    entity_type: 'saas_support_ticket',
    entity_id: id,
    metadata: { status: status.data },
  });

  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=ticket');
}

// ── SMS-FONCTIONNEL-001 : déblocage démo (DEV, école ecole-demonstration) ──
// Ouverture simplifiée + création directe de comptes avec mot de passe
// initial. La RPC SQL refuse tout autre établissement (DEMO_SCHOOL_ONLY) ;
// l'UI n'affiche ces formulaires que pour l'école démo. Le mot de passe
// n'est jamais journalisé, redirigé ni stocké côté application.

export async function approveDemoOpening(formData: FormData) {
  const { db } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const { error } = await db.rpc('saas_demo_approve_opening', { p_school_id: schoolId });
  if (error) {
    redirect(dest(formData) + '?error=' + encodeURIComponent(friendlyStatusError(error.message)));
  }
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=demo-opening-approved');
}

const DEMO_ROLE_CODES = [
  'owner', 'director', 'pedagogic_director', 'finance', 'admissions',
  'school_admin', 'secretary', 'staff', 'teacher', 'parent', 'student',
] as const;

export async function createPlatformDemoUser(formData: FormData) {
  const { db } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const firstName = field(formData, 'first_name');
  const lastName = field(formData, 'last_name');
  const email = field(formData, 'email').toLowerCase();
  const phone = field(formData, 'phone') || null;
  const roleCode = field(formData, 'role_code');
  const password = String(formData.get('password') ?? '');

  const fail = (msg: string): never => redirect(dest(formData) + '?error=' + encodeURIComponent(msg));
  if (!z.string().uuid().safeParse(schoolId).success) fail('Établissement invalide');
  if (firstName.length < 2 || lastName.length < 2) fail('Prénom et nom requis (2 caractères minimum)');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail('Adresse e-mail invalide');
  if (!(DEMO_ROLE_CODES as readonly string[]).includes(roleCode)) fail('Rôle invalide');
  if (password.length < 8) fail('Mot de passe initial : 8 caractères minimum');

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) fail('Création directe indisponible (service role non configuré)');

  const adminClient = createClient(supabaseUrl as string, serviceRoleKey as string, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: created, error: createErr } = await adminClient.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { first_name: firstName, last_name: lastName, school_id: schoolId, role: roleCode, demo: true },
  });
  if (createErr || !created?.user) {
    fail(createErr?.message?.includes('already') ? 'Un compte existe déjà avec cet e-mail' : 'Échec création du compte Auth');
  }

  const newUserId = created.user!.id;
  const { error: provErr } = await db.rpc('saas_provision_demo_user', {
    p_school_id: schoolId,
    p_user_id: newUserId,
    p_role_code: roleCode,
    p_first_name: firstName,
    p_last_name: lastName,
    p_email: email,
    p_phone: phone,
  });
  if (provErr) {
    await adminClient.auth.admin.deleteUser(newUserId).catch(() => undefined);
    fail(friendlyStatusError(provErr.message));
  }

  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=demo-user-created');
}

// --- M01-BIS (MACV M01-005/007) : offres commerciales & transitions d'abonnement ---

/** Création d'offre SaaS (catalogue). Aucune modification rétroactive des accords existants. */
export async function createSaasPlan(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const code = field(formData, 'code').toUpperCase();
  const name = field(formData, 'name');
  const priceCents = Number(field(formData, 'price_cents') || '0');
  const billingCycleMonths = Number(field(formData, 'billing_cycle_months') || '12');
  const maxStudents = Number(field(formData, 'max_students') || '0');
  const isTrialPlan = field(formData, 'is_trial_plan') === 'on';
  const includedModules = normalizePlatformModules(formData.getAll('included_modules').map(String));

  if (!/^[A-Z0-9-]{2,40}$/.test(code) || name.length < 2 || !Number.isInteger(priceCents) || priceCents < 0) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Offre invalide (code, nom ou prix)'));
  }
  if (isTrialPlan && priceCents !== 0) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Une offre essai doit être à 0 centime'));
  }
  if (!Number.isInteger(billingCycleMonths) || billingCycleMonths < 1 || billingCycleMonths > 60) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Cycle de facturation invalide (1–60 mois)'));
  }
  const { data: plan, error } = await db
    .from('saas_plans')
    .insert({
      code,
      name,
      price_cents: priceCents,
      billing_cycle_months: billingCycleMonths,
      max_students: Number.isInteger(maxStudents) && maxStudents > 0 ? maxStudents : null,
      is_trial_plan: isTrialPlan,
      included_modules: includedModules,
      is_active: true,
    })
    .select('id')
    .single();
  if (error || !plan) {
    const msg = error?.message ?? '';
    redirect(dest(formData) + '?error=' + encodeURIComponent(
      msg.includes('duplicate') || msg.includes('unique') ? 'Ce code d\u2019offre est déjà utilisé' : 'Création d\u2019offre impossible', ));
  }
  await recordCriticalAudit(db, {
    school_id: null,
    actor_user_id: user.id,
    action_code: 'SAAS_PLAN_CREATED',
    entity_type: 'saas_plan',
    entity_id: plan.id,
    metadata: { code, price_cents: priceCents, is_trial_plan: isTrialPlan, included_modules: includedModules },
  });
  revalidatePath('/platform');
  redirect(dest(formData) + '?saved=plan-created');
}

/** Activation/désactivation commerciale d'une offre (n'affecte pas les accords existants). */
export async function toggleSaasPlanActive(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const planId = field(formData, 'plan_id');
  const nextActive = field(formData, 'is_active') === 'true';
  if (!z.string().uuid().safeParse(planId).success) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Offre invalide'));
  }
  const { error } = await db.from('saas_plans').update({ is_active: nextActive }).eq('id', planId);
  if (error) redirect(dest(formData) + '?error=' + encodeURIComponent('Modification d\u2019offre impossible'));
  await recordCriticalAudit(db, {
    school_id: null,
    actor_user_id: user.id,
    action_code: nextActive ? 'SAAS_PLAN_ACTIVATED' : 'SAAS_PLAN_DEACTIVATED',
    entity_type: 'saas_plan',
    entity_id: planId,
    metadata: { is_active: nextActive },
  });
  revalidatePath('/platform');
  redirect(dest(formData) + '?saved=plan-updated');
}

/**
 * Transitions d'abonnement (M01-007) : suspendre / réactiver / résilier.
 * Aucune suspension automatique pour impayé (non validée). Réactivation
 * refusée si l'abonnement est expiré (ends_on dépassée) ou résilié (terminal).
 */
export async function updateSaasSubscriptionStatus(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const subscriptionId = field(formData, 'subscription_id');
  const intent = field(formData, 'intent'); // suspend | reactivate | cancel
  if (!z.string().uuid().safeParse(subscriptionId).success || !['suspend', 'reactivate', 'cancel'].includes(intent)) {
    redirect(dest(formData) + '?error=' + encodeURIComponent('Transition d\u2019abonnement invalide'));
  }
  const { data: sub } = await db
    .from('saas_subscriptions')
    .select('id, school_id, plan_id, status, ends_on')
    .eq('id', subscriptionId)
    .maybeSingle();
  if (!sub) redirect(dest(formData) + '?error=' + encodeURIComponent('Abonnement introuvable'));

  let nextStatus: string;
  if (intent === 'cancel') {
    if (sub!.status === 'cancelled') redirect(dest(formData) + '?error=' + encodeURIComponent('Abonnement déjà résilié'));
    nextStatus = 'cancelled';
  } else if (intent === 'suspend') {
    if (!['active', 'trial'].includes(sub!.status)) {
      redirect(dest(formData) + '?error=' + encodeURIComponent('Suspension impossible depuis le statut actuel'));
    }
    nextStatus = 'suspended';
  } else {
    if (sub!.status !== 'suspended') {
      redirect(dest(formData) + '?error=' + encodeURIComponent('Réactivation impossible depuis le statut actuel'));
    }
    if (sub!.ends_on && new Date(sub!.ends_on).getTime() < Date.now()) {
      redirect(dest(formData) + '?error=' + encodeURIComponent('Abonnement expiré : prolongez les dates avant réactivation'));
    }
    const { data: plan } = await db.from('saas_plans').select('is_trial_plan').eq('id', sub!.plan_id).maybeSingle();
    nextStatus = (plan as any)?.is_trial_plan ? 'trial' : 'active';
  }

  // RPC SECURITY DEFINER : authenticated n'a aucun grant UPDATE direct sur
  // saas_subscriptions (SELECT seul) — la transition passe par le moteur SQL.
  const { error } = await db.rpc('saas_update_subscription_status', {
    p_subscription_id: subscriptionId,
    p_next_status: nextStatus,
  });
  if (error) {
    const msg = error.message ?? '';
    const friendly = msg.includes('SUBSCRIPTION_EXPIRED')
      ? 'Abonnement expiré : prolongez les dates avant réactivation'
      : msg.includes('SUBSCRIPTION_CANCELLED_TERMINAL')
        ? 'Abonnement résilié : transition impossible'
        : 'Transition d\u2019abonnement refusée par le serveur';
    redirect(dest(formData) + '?error=' + encodeURIComponent(friendly));
  }
  await recordCriticalAudit(db, {
    school_id: sub!.school_id,
    actor_user_id: user.id,
    action_code: 'SAAS_SUBSCRIPTION_UPDATED',
    entity_type: 'saas_subscription',
    entity_id: subscriptionId,
    metadata: { from: sub!.status, to: nextStatus, intent },
  });
  revalidatePath('/platform');
  revalidatePath('/platform/schools');
  redirect(dest(formData) + '?saved=subscription-updated');
}
