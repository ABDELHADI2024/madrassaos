/**
 * Délégations : table réelle delegations du schéma Next.js local.
 */

export const DELEGATION_TABLE = 'delegations';

export async function loadDelegations(client, schoolId) {
  return client
    .from(DELEGATION_TABLE)
    .select('id, school_id, delegator_user_id, delegate_user_id, granted_permissions, starts_at, ends_at, status, reason, created_at')
    .eq('school_id', schoolId)
    .order('created_at', { ascending: false });
}

export async function insertDelegation(client, payload) {
  return client
    .from(DELEGATION_TABLE)
    .insert(payload)
    .select('id, school_id, delegator_user_id, delegate_user_id, granted_permissions, status, reason')
    .maybeSingle();
}

export async function rereadDelegation(client, delegationId) {
  return client
    .from(DELEGATION_TABLE)
    .select('id, school_id, delegator_user_id, delegate_user_id, granted_permissions, starts_at, ends_at, status, reason')
    .eq('id', delegationId)
    .maybeSingle();
}

export async function updateDelegationStatus(client, delegationId, status) {
  return client
    .from(DELEGATION_TABLE)
    .update({ status })
    .eq('id', delegationId)
    .select('id, school_id, delegator_user_id, delegate_user_id, granted_permissions, status, reason')
    .maybeSingle();
}

export async function acceptDelegation(client, delegationId) {
  return client.rpc('html_accept_delegation', { p_delegation_id: delegationId });
}

export function delegationPayload({ schoolId, delegatorUserId, delegateUserId, grantedPermissions, reason, days = 7 }) {
  const starts = new Date();
  const ends = new Date(starts.getTime() + days * 24 * 60 * 60 * 1000);
  const permissions = (grantedPermissions ?? []).map((value) => String(value).trim()).filter(Boolean);
  return {
    school_id: schoolId,
    delegator_user_id: delegatorUserId,
    delegate_user_id: delegateUserId,
    granted_permissions: permissions,
    starts_at: starts.toISOString(),
    ends_at: ends.toISOString(),
    status: 'pending',
    reason: String(reason || '').trim(),
  };
}
