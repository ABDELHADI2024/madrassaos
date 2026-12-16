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
  const { data: isAdmin } = await supabase.rpc('is_platform_admin');
  if (isAdmin === true) return true;

  const { data: platformAdmin } = await supabase
    .from('platform_admins')
    .select('user_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (platformAdmin) return true;

  const { data: memberships } = await supabase
    .from('memberships')
    .select('role_id')
    .eq('user_id', userId)
    .eq('status', 'active');
  if (!memberships?.length) return false;

  const roleIds = memberships.map((m: { role_id: string }) => m.role_id);
  const { data: roles } = await supabase
    .from('school_roles')
    .select('id, is_sensitive')
    .in('id', roleIds);
  return (roles || []).some((r: { is_sensitive: boolean }) => r.is_sensitive);
}

export async function needsMfaChallenge(
  supabase: SupabaseClient<any, any, any>,
  userId: string,
): Promise<boolean> {
  const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (!assurance || assurance.currentLevel === 'aal2') return false;
  if (assurance.nextLevel === 'aal2') return true;
  return userRequiresAal2(supabase, userId);
}
