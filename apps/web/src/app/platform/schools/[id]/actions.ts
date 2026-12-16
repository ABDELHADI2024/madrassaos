'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { createClient } from '@supabase/supabase-js';
import { normalizePlatformModules } from '@/lib/platform-utils';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const TABS = ['overview', 'owner', 'opening', 'modules', 'billing', 'support'] as const;

async function requirePlatformAdmin() {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');
  return { db, user };
}

function ficheDest(schoolId: string, tab: string, extra?: string): string {
  const safeTab = (TABS as readonly string[]).includes(tab) ? tab : 'overview';
  return `/platform/schools/${schoolId}?tab=${safeTab}${extra ? `&${extra}` : ''}`;
}

function friendlyOpeningError(message: string): string {
  if (message.includes('OPENING_MFA_REQUIRED')) return 'Vérification MFA (AAL2) requise pour cette décision';
  if (message.includes('OPENING_VERSION_CHANGED')) return 'La demande a changé de version — rechargez la page avant de décider';
  if (message.includes('OPENING_SNAPSHOT_CHANGED')) return 'La préparation a changé depuis la soumission — demandez une nouvelle version';
  if (message.includes('OPENING_NOT_AVAILABLE')) return 'Ouverture indisponible (établissement non brouillon ou revue non requise)';
  if (message.includes('OPENING_SUBMITTER_AUTHORIZATION_CHANGED')) return 'L\u2019auteur de la soumission n\u2019est plus habilité — confirmation du propriétaire requise';
  if (message.includes('OPENING_COMPLEMENT_INVALID')) return 'Complément invalide (catégorie, élément ou correction hors bornes)';
  if (message.includes('OPENING_NOT_FOUND')) return 'Demande introuvable ou accès refusé';
  return message.slice(0, 160);
}

async function auditSafe(
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  payload: Record<string, unknown>,
) {
  try {
    await db.from('audit_logs').insert({ domain: 'saas', ...payload });
  } catch {
    // Audit secondaire : la RPC métier reste la source de vérité.
  }
}

/** M01-D : demander un complément (fige la version courante, statut needs_more_info). */
export async function requestOpeningComplement(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const version = Number(field(formData, 'version'));
  const category = field(formData, 'category');
  const item = field(formData, 'item');
  const correction = field(formData, 'correction');
  if (!z.string().uuid().safeParse(schoolId).success || !Number.isInteger(version) || version < 1) {
    redirect(`/platform/schools?error=${encodeURIComponent('Demande invalide')}`);
  }
  const { data, error } = await db.rpc('school_opening_decide', {
    p_school: schoolId,
    p_version: version,
    p_category: category,
    p_item: item,
    p_correction: correction,
  });
  if (error) {
    redirect(ficheDest(schoolId, 'opening', `error=${encodeURIComponent(friendlyOpeningError(error.message))}`));
  }
  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_OPENING_COMPLEMENT_REQUESTED',
    entity_type: 'school_opening_request',
    entity_id: schoolId,
    metadata: { version, category, result: String(data ?? '') },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  redirect(ficheDest(schoolId, 'opening', 'saved=complement-requested'));
}

/** M01-D : approuver et activer (atomique côté RPC : demande + transition de statut). */
export async function approveOpening(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const version = Number(field(formData, 'version'));
  if (!z.string().uuid().safeParse(schoolId).success || !Number.isInteger(version) || version < 1) {
    redirect(`/platform/schools?error=${encodeURIComponent('Demande invalide')}`);
  }
  const { data, error } = await db.rpc('school_opening_decide', {
    p_school: schoolId,
    p_version: version,
  });
  if (error) {
    redirect(ficheDest(schoolId, 'opening', `error=${encodeURIComponent(friendlyOpeningError(error.message))}`));
  }
  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_OPENING_APPROVED',
    entity_type: 'school_opening_request',
    entity_id: schoolId,
    metadata: { version, result: String(data ?? '') },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  revalidatePath('/platform/schools');
  redirect(ficheDest(schoolId, 'opening', `saved=${encodeURIComponent(String(data ?? 'decided'))}`));
}

/** M01-C onglet Modules : même moteur que la liste INT2 (RPC + dépendances serveur). */
export async function updateModulesFiche(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect(`/platform/schools?error=INVALID_SCHOOL_ID`);
  }
  const modules = normalizePlatformModules(formData.getAll('modules').map(String));
  const { error } = await db.rpc('saas_update_school_modules', { p_school_id: schoolId, p_modules: modules });
  if (error) {
    redirect(ficheDest(schoolId, 'modules', `error=${encodeURIComponent(error.message.slice(0, 160))}`));
  }
  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_MODULES_UPDATED',
    entity_type: 'school',
    entity_id: schoolId,
    metadata: { modules, source: 'fiche-int2' },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  revalidatePath('/platform/schools');
  redirect(ficheDest(schoolId, 'modules', 'saved=modules'));
}

/**
 * M01-F : proposition de mandat d'assistance par le Super Admin.
 * Le délégant reste le PROPRIÉTAIRE de l'école : la proposition naît en statut
 * 'pending' et ne devient active qu'après approbation du propriétaire dans
 * /school/governance/delegations (approveDelegation). L'agent ne peut pas être
 * l'utilisateur courant (auto-mandat interdit) et doit être directeur membre
 * actif de l'école (condition school_opening_actor_can pour opening.*).
 */
export async function proposeMandate(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const agentUserId = field(formData, 'agent_user_id');
  const reason = field(formData, 'reason');
  const startsAt = field(formData, 'starts_at');
  const endsAt = field(formData, 'ends_at');
  const permissions = formData.getAll('permissions').map(String).filter((p) => ['opening.read', 'opening.submit'].includes(p));
  const err = (msg: string) => redirect(ficheDest(schoolId, 'support', `error=${encodeURIComponent(msg)}`));
  if (!z.string().uuid().safeParse(schoolId).success || !z.string().uuid().safeParse(agentUserId).success) err('Mandat invalide');
  if (agentUserId === user.id) err('AUTO_MANDAT_INTERDIT : un Super Admin ne peut pas s\u2019accorder un mandat');
  if (!permissions.length) err('Sélectionnez au moins une permission (opening.read / opening.submit)');
  const starts = new Date(startsAt), ends = new Date(endsAt);
  if (Number.isNaN(starts.getTime()) || Number.isNaN(ends.getTime()) || ends <= starts || ends.getTime() <= Date.now()) err('Période du mandat invalide');

  const { data: school } = await db.from('schools').select('owner_user_id').eq('id', schoolId).maybeSingle();
  if (!school?.owner_user_id) err('Aucun propriétaire affecté : mandat impossible sans accord du propriétaire');
  if (agentUserId === school?.owner_user_id) err('AUTO_MANDAT_INTERDIT : le propriétaire ne peut pas être son propre délégataire');

  const { data: memberships } = await db
    .from('memberships')
    .select('role_id')
    .eq('school_id', schoolId)
    .eq('user_id', agentUserId)
    .eq('status', 'active');
  const roleIds = (memberships ?? []).map((m: any) => m.role_id);
  let isDirector = false;
  if (roleIds.length) {
    const { data: roles } = await db.from('school_roles').select('code').in('id', roleIds);
    isDirector = ((roles ?? []) as any[]).some((r) => r.code === 'director');
  }
  if (!isDirector) err('L\u2019agent doit être directeur membre actif de cet établissement');

  // Insertion via client service-role (patron createPlatformDemoUser) :
  // la RLS delegations lie l'insert au delegant proprietaire ; la garde
  // platform_admin ci-dessus + les validations agent/periode restent en vigueur.
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!serviceRoleKey || !supabaseUrl || serviceRoleKey === '[SENSITIVE]') {
    err('Proposition indisponible (service role non configuré côté serveur)');
  }
  const adminClient = createClient(supabaseUrl as string, serviceRoleKey as string, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: inserted, error } = await adminClient
    .from('delegations')
    .insert({
      school_id: schoolId,
      delegator_user_id: school!.owner_user_id,
      delegate_user_id: agentUserId,
      granted_permissions: permissions,
      starts_at: starts.toISOString(),
      ends_at: ends.toISOString(),
      status: 'pending',
      reason: reason || null,
    })
    .select('id')
    .single();
  if (error || !inserted) err(`Proposition refusée : ${error?.message?.slice(0, 120) ?? 'erreur'}`);

  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_MANDATE_PROPOSED',
    entity_type: 'delegation',
    entity_id: inserted!.id,
    metadata: { agent_user_id: agentUserId, permissions, source: 'fiche-int2' },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  redirect(ficheDest(schoolId, 'support', 'saved=mandate-proposed'));
}

/** M01-F : révocation d'un mandat depuis la fiche (garde trigger : terminal, revoked_by auto). */
export async function revokeMandateFiche(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const delegationId = field(formData, 'delegation_id');
  if (!z.string().uuid().safeParse(schoolId).success || !z.string().uuid().safeParse(delegationId).success) {
    redirect(`/platform/schools?error=${encodeURIComponent('Mandat invalide')}`);
  }
  // Révocation via le client utilisateur : le trigger guard_delegation_lifecycle
  // exige auth.uid() (revoked_by) — un client service-role (uid NULL) serait rejeté.
  const { data: revoked, error } = await db
    .from('delegations')
    .update({ status: 'revoked' })
    .eq('id', delegationId)
    .eq('school_id', schoolId)
    .in('status', ['pending', 'active'])
    .containedBy('granted_permissions', ['opening.read', 'opening.submit'])
    .overlaps('granted_permissions', ['opening.read', 'opening.submit'])
    .select('id')
    .maybeSingle();
  if (error || !revoked) {
    redirect(ficheDest(schoolId, 'support', `error=${encodeURIComponent(error?.message.slice(0, 160) ?? 'Mandat introuvable, non révocable ou accès refusé')}`));
  }
  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_MANDATE_REVOKED',
    entity_type: 'delegation',
    entity_id: delegationId,
    metadata: { source: 'fiche-int2' },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  redirect(ficheDest(schoolId, 'support', 'saved=mandate-revoked'));
}

/** M01-H : suspension / réactivation avec motif obligatoire pour chaque transition. */
export async function toggleStatusFiche(formData: FormData) {
  const { db, user } = await requirePlatformAdmin();
  const schoolId = field(formData, 'school_id');
  const nextStatus = field(formData, 'next_status');
  const reason = field(formData, 'reason');
  if (!z.string().uuid().safeParse(schoolId).success || !['suspended', 'active', 'trial', 'archived'].includes(nextStatus)) {
    redirect(`/platform/schools?error=${encodeURIComponent('Transition de statut invalide')}`);
  }
  if (reason.length < 3) {
    redirect(ficheDest(schoolId, 'overview', `error=${encodeURIComponent('Motif requis pour tout changement de statut')}`));
  }
  const { error } = await db.rpc('saas_transition_school_status', {
    p_school_id: schoolId,
    p_next_status: nextStatus,
    p_reason: reason || null,
  });
  if (error) {
    redirect(ficheDest(schoolId, 'overview', `error=${encodeURIComponent(error.message.slice(0, 160))}`));
  }
  await auditSafe(db, {
    school_id: schoolId,
    actor_user_id: user.id,
    action_code: 'SAAS_SCHOOL_STATUS_UPDATED',
    entity_type: 'school',
    entity_id: schoolId,
    metadata: { next_status: nextStatus, reason: reason || null, source: 'fiche-int2' },
  });
  revalidatePath(`/platform/schools/${schoolId}`);
  revalidatePath('/platform/schools');
  revalidatePath('/school/dashboard');
  redirect(ficheDest(schoolId, 'overview', 'saved=status'));
}
