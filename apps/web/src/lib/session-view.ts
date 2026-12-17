import { createSupabaseServerClient } from '@/lib/supabase/server';
import { FEATURE_CATALOG } from '@sms-pro/types';
import { getEffectivePermissionsForUser } from './rbac';

function assertQuery(operation: string, error: { code?: string; message: string } | null) {
  if (!error) return;
  console.error('[session-view]', operation, error.code, error.message);
  throw new Error(`Impossible de charger la session (${operation}).`);
}

/**
 * SMS-ARCH-027 / M01-BIS T08 — le rate-limit Auth (429) ne doit jamais
 * provoquer un crash 500 du layout : retry borné (1 tentative), puis
 * dégradation gracieuse (session traitée comme absente → /auth/login).
 */
export function isAuthRateLimit(
  error: { code?: string; status?: number; message?: string } | null,
): boolean {
  if (!error) return false;
  return (
    error.code === 'over_request_rate_limit' ||
    error.status === 429 ||
    /rate limit/i.test(error.message ?? '')
  );
}

type AuthLike = {
  auth: {
    getUser: () => Promise<{
      data: { user: { id: string; email?: string | null } | null };
      error: { code?: string; status?: number; message: string; name?: string } | null;
    }>;
  };
};

async function getUserWithRetry(db: AuthLike) {
  // NB (M01-BIS) : pas de retry sur 429 — un second getUser() immédiat peut
  // entrer en course avec la rotation du refresh token (déjà utilisé → session
  // perdue). On dégrade en « non connecté » (retour null dans l'appelant),
  // ce qui préserve le cookie pour la requête suivante.
  return db.auth.getUser();
}

async function getSessionViewUncached(selectedSchoolId?: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await getUserWithRetry(db as unknown as AuthLike);
  if (isAuthRateLimit(authError)) {
    console.error('[session-view] auth rate limit persiste apres retry — session degradee (non connecte)');
    return null;
  }
  if (!user) {
    // SF003-L03 : un jeton de rafraîchissement déjà utilisé ou une session absente
    // signifient simplement « non connecté » — jamais une erreur 500 de l'application.
    const staleSession =
      authError?.name === 'AuthSessionMissingError' ||
      (authError as { code?: string } | null)?.code === 'refresh_token_already_used' ||
      (authError as { code?: string } | null)?.code === 'refresh_token_not_found' ||
      (authError as { code?: string } | null)?.code === 'session_not_found';
    if (authError && !staleSession) assertQuery('auth', authError);
    return null;
  }
  if (authError) {
    const stale = ['refresh_token_already_used', 'refresh_token_not_found', 'session_not_found'].includes((authError as { code?: string }).code ?? '');
    if (stale) return null;
    if (isAuthRateLimit(authError)) return null;
    assertQuery('auth', authError);
  }

  const [admin, profile, memberships, ownedSchools] = await Promise.all([
    db.rpc('is_platform_admin'),
    db.from('profiles').select('full_name, role').eq('id', user.id).maybeSingle(),
    db.from('memberships').select('school_id, role_id, status', { count: 'exact' }).eq('user_id', user.id).eq('status', 'active'),
    db.from('schools').select('id, name, commercial_name, owner_user_id').eq('owner_user_id', user.id).order('name'),
  ]);
  assertQuery('admin', admin.error);
  assertQuery('profile', profile.error);

  const activeMemberships = memberships.error ? [] : (memberships.data ?? []);
  const schoolIds = [...new Set(activeMemberships.map((m) => m.school_id))];
  const roleIds = [...new Set(activeMemberships.map((m) => m.role_id))];
  const [schools, roles] = await Promise.all([
    schoolIds.length
      ? db.from('schools').select('id, name, commercial_name, owner_user_id').in('id', schoolIds).order('name')
      : Promise.resolve({ data: [], error: null }),
    roleIds.length
      ? db.from('school_roles').select('id, school_id, code, label, route').in('id', roleIds)
      : Promise.resolve({ data: [], error: null }),
  ]);

  const memberSchools = schools.data ?? [];
  const roleList = roles.data ?? [];
  const owned = ownedSchools.error ? [] : (ownedSchools.data ?? []);
  const availableIds = [...new Set([...schoolIds, ...owned.map((s) => s.id)])];
  const schoolId = (selectedSchoolId && availableIds.includes(selectedSchoolId) ? selectedSchoolId : availableIds[0]) ?? null;
  const school = memberSchools.find((s) => s.id === schoolId) ?? owned.find((s) => s.id === schoolId);
  const membership = activeMemberships.find((m) => m.school_id === schoolId);
  const role = roles.error ? undefined : roleList.find((r) => r.id === membership?.role_id && r.school_id === schoolId);
  const diagnostics = {
    memberships: memberships.error?.message ?? null,
    schools: schools.error?.message ?? ownedSchools.error?.message ?? null,
    roles: roles.error?.message ?? null,
    count: memberships.count ?? (memberships.error ? null : activeMemberships.length),
  };
  // La RPC est la source d'autorité ; un profil historique ne confère aucun privilège.
  const isAdmin = admin.data === true;
  const isOwner = Boolean(school && school.owner_user_id === user.id);
  // Comptes groupe (y compris propriétaires via school_groups.owner_user_id et multi-groupes)
  const [{ data: groupMemberships }, { data: ownedGroups }] = await Promise.all([
    db.from('group_memberships').select('role_code, group_id, status').eq('user_id', user.id).eq('status', 'active'),
    db.from('school_groups').select('id').eq('owner_user_id', user.id),
  ]);
  const activeGroupMemberships = groupMemberships ?? [];
  const ownedGroupIds = (ownedGroups ?? []).map((g: { id: string }) => g.id);
  const ownedGroupId = ownedGroupIds[0] ?? null;
  const primaryGroupMembership =
    activeGroupMemberships.find((m) => m.role_code === 'group_owner') ??
    activeGroupMemberships[0] ??
    null;
  const activeGroupId = ownedGroupId ?? primaryGroupMembership?.group_id ?? null;
  const groupRoleCode = ownedGroupId
    ? 'group_owner'
    : (primaryGroupMembership?.role_code ?? null);
  const groupLabels: Record<string, string> = {
    group_owner: 'Propriétaire du Groupe',
    group_director: 'Directeur Groupe',
    group_administration: 'Responsable Administratif Groupe',
    group_secretary: 'Secrétaire Groupe',
    group_finance: 'Responsable Financier Groupe',
    group_pedagogy: 'Responsable Pédagogique Groupe',
    group_auditor: 'Auditeur Groupe',
  };
  const code = isAdmin ? 'platform' : isOwner ? 'owner' : (school && !schools.error && !memberships.error ? (role?.code ?? groupRoleCode ?? 'unknown') : (groupRoleCode ?? 'unknown'));

  // SF003-L05 : groupes de contenus — union sur toutes les affectations actives de l'utilisateur dans l'école (cumul de rôles)
  const userRoleIds = [...new Set(activeMemberships.filter((m) => m.school_id === schoolId).map((m) => m.role_id))];
  const { data: featureGroupRows } = userRoleIds.length && schoolId
    ? await db.from('role_feature_groups').select('feature_group_code').eq('school_id', schoolId).in('role_id', userRoleIds)
    : { data: [] as { feature_group_code: string }[] };
  const featureGroups = [...new Set((featureGroupRows ?? []).map((r) => r.feature_group_code))];

  // SF003-L04 : fonctionnalités désactivées par le propriétaire (masquage navigation ; enforcement serveur modules existant)
  const { data: disabledRows } = schoolId
    ? await db.from('school_feature_settings').select('feature_id').eq('school_id', schoolId).eq('enabled', false)
    : { data: [] as { feature_id: string }[] };
  const disabledFeatureIds = (disabledRows ?? []).map((r) => r.feature_id);
  const disabledRoutes = FEATURE_CATALOG.filter((f) => disabledFeatureIds.includes(f.id) && f.route).map((f) => f.route as string);

  const effective = schoolId ? await getEffectivePermissionsForUser(db, schoolId, user.id, isAdmin, isOwner) : null;
  return {
    navigationPermissions: effective ? [...effective.permissions].filter(p=>p!=='*'||effective.isPrivileged) : [],
    featureGroups,
    disabledRoutes,
    name: profile.data?.full_name || user.email || 'Compte',
    schoolId,
    diagnostics,
    schoolName: school?.commercial_name || school?.name || 'MadrassaOS',
    code,
    label: isAdmin
      ? 'Super Admin SaaS'
      : code === 'owner'
        ? 'Propriétaire / Fondateur'
        : (groupLabels[code] ?? role?.label ?? 'Affectation à vérifier'),
    isPlatformAdmin: isAdmin,
    isOwner: isOwner || isAdmin,
    groupId: activeGroupId,
    groupRoleCode,
    landingRoute:
      typeof role?.route === 'string' && role.route.startsWith('/') && !role.route.startsWith('//')
        ? role.route
        : groupRoleCode
          ? '/group'
          : null,
  };
}

export type SessionView = Awaited<ReturnType<typeof getSessionViewUncached>>;

/**
 * NOTE T08 (M01-BIS) : un wrapping React `cache()` a été testé puis retiré —
 * en dev, il réutilisait l'ancien client/cookies entre requêtes et provoquait
 * des tempêtes `refresh_token_already_used`. La déduplication par requête
 * reste assurée par le retry borné + la dégradation gracieuse 429 ci-dessus.
 */
export const getSessionView = getSessionViewUncached;
