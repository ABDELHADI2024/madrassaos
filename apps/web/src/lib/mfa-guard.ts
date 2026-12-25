import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * SMS-ARCH-027 / ANOM-004 — Garde MFA AAL2.
 *
 * Un utilisateur doit passer par le challenge TOTP (/auth/mfa) quand :
 *  1. il possède déjà un facteur vérifié (assurance.nextLevel === 'aal2')
 *     mais sa session est encore AAL1 ; ou
 *  2. il occupe un rôle sensible (is_sensitive = true dans school_roles,
 *     ou platform_admin) SANS facteur vérifié — l'enrôlement TOTP lui est
 *     alors imposé par la page /auth/mfa (état « enroll »).
 *
 * Sans ce second cas, un rôle sensible sans facteur contournerait le
 * challenge (nextLevel === 'aal1'). C'est le point vérifié avant PR.
 */
export async function userRequiresAal2(
  supabase: SupabaseClient<any, any, any>,
  userId: string,
): Promise<boolean> {
  // DEV01 : autorité plateforme unique = RPC is_platform_admin() (même source que
  // middleware/session-view). La requête directe redondante sur platform_admins est retirée.
  const { data: isAdmin, error: adminError } = await supabase.rpc('is_platform_admin');
  if (adminError || isAdmin !== false) return true;

  // A direct owner may have no membership row. Check both sources before
  // exempting a session from MFA, even when its selected role is unrelated.
  const [schools, groups, mandates, memberships] = await Promise.all([
    supabase.from('schools').select('id').eq('owner_user_id', userId).limit(1),
    supabase.from('school_groups').select('id').eq('owner_user_id', userId).limit(1),
    supabase.from('group_memberships').select('role_code').eq('user_id', userId)
      .eq('status', 'active').in('role_code', ['group_owner', 'group_director', 'group_finance']).limit(1),
    supabase.from('memberships').select('role_id').eq('user_id', userId).eq('status', 'active'),
  ]);
  if ([schools, groups, mandates].some(result =>
    result.error || !Array.isArray(result.data) || result.data.length > 0)) return true;
  if (memberships.error || !memberships.data) return true;
  if (!memberships.data.length) return false;

  const roleIds = memberships.data.map((m: { role_id: string }) => m.role_id);
  const { data: roles, error: roleError } = await supabase
    .from('school_roles')
    .select('id, code, is_sensitive')
    .in('id', roleIds);
  if (roleError || !roles || roles.length !== new Set(roleIds).size) return true;
  return roles.some((r: { code: string; is_sensitive: boolean }) =>
    r.is_sensitive !== false || ['owner', 'director', 'finance'].includes(r.code));
}

export async function needsMfaChallenge(
  supabase: SupabaseClient<any, any, any>,
  userId: string,
): Promise<boolean> {
  const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (!assurance?.currentLevel) return true;
  if (assurance.currentLevel === 'aal2') return false;
  if (assurance.nextLevel === 'aal2') return true;
  return userRequiresAal2(supabase, userId);
}
