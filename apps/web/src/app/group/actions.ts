'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  canAssignGroupMandate,
  hasGroupPermission,
  isGroupRoleCode,
  resolveGroupPermissions,
  type GroupPermission,
} from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

async function requireAuthenticatedUser() {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  return { db, user };
}

/**
 * Centralized server-side group permission check (M02-F008 / M02-F009).
 * Matches SQL is_group_owner() / has_group_access() semantics and enforces
 * differentiated role permissions across all seven canonical group roles.
 */
async function requireGroupPermission(
  groupId: string,
  requiredPermission: GroupPermission,
  fallbackRoute: string
) {
  const { db, user } = await requireAuthenticatedUser();
  if (!z.string().uuid().safeParse(groupId).success) {
    redirect(`${fallbackRoute}?error=INVALID_GROUP_ID`);
  }

  const [{ data: isAdmin }, { data: group }, { data: membership }] = await Promise.all([
    db.rpc('is_platform_admin'),
    db.from('school_groups').select('id, owner_user_id').eq('id', groupId).maybeSingle(),
    db
      .from('group_memberships')
      .select('role_code, status')
      .eq('group_id', groupId)
      .eq('user_id', user.id)
      .eq('status', 'active')
      .maybeSingle(),
  ]);

  const isPlatformAdmin = isAdmin === true;
  if (!group) {
    redirect(`${fallbackRoute}?error=FORBIDDEN_GROUP_ACCESS`);
  }

  const isGroupOwner = Boolean(
    isPlatformAdmin || group.owner_user_id === user.id || membership?.role_code === 'group_owner'
  );
  const roleCode = isGroupOwner
    ? 'group_owner'
    : membership && isGroupRoleCode(membership.role_code)
      ? membership.role_code
      : null;

  const permissions = resolveGroupPermissions({
    roleCode,
    isGroupOwner,
    isPlatformAdmin,
    membershipStatus: membership?.status ?? (isGroupOwner ? 'active' : 'none'),
  });

  if (!hasGroupPermission(permissions, requiredPermission)) {
    redirect(
      `${fallbackRoute}?group=${encodeURIComponent(groupId)}&error=${encodeURIComponent(
        `FORBIDDEN:${requiredPermission}`
      )}`
    );
  }

  return { db, user, isPlatformAdmin, isGroupOwner, roleCode, permissions };
}

export async function requestSchoolAttachment(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const schoolId = field(formData, 'school_id');
  const { db } = await requireGroupPermission(groupId, 'group.links.request', '/group');

  if (!z.string().uuid().safeParse(schoolId).success) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=INVALID_GROUP_OR_SCHOOL_ID');
  }

  const { error } = await db.rpc('request_group_school_link', {
    p_group_id: groupId,
    p_school_id: schoolId,
  });

  revalidatePath('/group');
  redirect(
    '/group?group=' +
      encodeURIComponent(groupId) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=link-requested')
  );
}

export async function decideSchoolAttachment(formData: FormData) {
  const { db } = await requireAuthenticatedUser();
  const groupId = field(formData, 'group_id');
  const linkId = field(formData, 'link_id');
  const decision = z.enum(['accept', 'reject', 'revoke']).safeParse(field(formData, 'decision'));

  if (!z.string().uuid().safeParse(linkId).success || !decision.success) {
    redirect('/group?error=INVALID_LINK_DECISION');
  }

  // Note: decide_group_school_link RPC enforces school owner consent (accept/reject)
  // and group owner / school owner / platform admin authorization (revoke) in PostgreSQL.
  const { error } = await db.rpc('decide_group_school_link', {
    p_link_id: linkId,
    p_decision: decision.data,
  });

  revalidatePath('/group');
  redirect(
    '/group' +
      (groupId ? '?group=' + encodeURIComponent(groupId) + '&' : '?') +
      (error ? 'error=' + encodeURIComponent(error.message) : 'saved=link-' + decision.data)
  );
}

export async function upsertGroupMember(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db, user, isPlatformAdmin, isGroupOwner } = await requireGroupPermission(
    groupId,
    'group.members.manage',
    '/group'
  );
  const userId = field(formData, 'user_id');
  const roleCode = z
    .enum([
      'group_owner',
      'group_director',
      'group_administration',
      'group_secretary',
      'group_finance',
      'group_pedagogy',
      'group_auditor',
    ])
    .safeParse(field(formData, 'role_code'));
  const status = z.enum(['active', 'suspended', 'revoked']).catch('active').parse(field(formData, 'status'));

  if (!z.string().uuid().safeParse(userId).success || !roleCode.success) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=INVALID_GROUP_MEMBER');
  }

  const guard = canAssignGroupMandate({
    actorIsGroupOwner: isGroupOwner,
    actorIsPlatformAdmin: isPlatformAdmin,
    actorUserId: user.id,
    targetUserId: userId,
    targetRoleCode: roleCode.data,
  });
  if (!guard.allowed) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=' + encodeURIComponent(guard.reason ?? 'FORBIDDEN_GROUP_MANAGER'));
  }

  const { error } = await db.from('group_memberships').upsert(
    {
      group_id: groupId,
      user_id: userId,
      role_code: roleCode.data,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'group_id,user_id' }
  );

  revalidatePath('/group');
  redirect('/group?group=' + encodeURIComponent(groupId) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=member'));
}

export async function updateGroupMemberStatus(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const membershipId = field(formData, 'membership_id');
  const targetUserId = field(formData, 'user_id');
  const nextStatus = z.enum(['active', 'suspended', 'revoked']).safeParse(field(formData, 'status'));

  const { db, user, isPlatformAdmin } = await requireGroupPermission(
    groupId,
    'group.members.manage',
    '/group'
  );

  if (!z.string().uuid().safeParse(membershipId).success || !nextStatus.success) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=INVALID_MEMBER_STATUS');
  }

  if (targetUserId && targetUserId === user.id && !isPlatformAdmin) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=FORBIDDEN_SELF_MANDATE_CHANGE');
  }

  const { error } = await db
    .from('group_memberships')
    .update({ status: nextStatus.data, updated_at: new Date().toISOString() })
    .eq('id', membershipId)
    .eq('group_id', groupId);

  revalidatePath('/group');
  redirect(
    '/group?group=' +
      encodeURIComponent(groupId) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=member-' + nextStatus.data)
  );
}

export async function upsertSharedPolicy(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db } = await requireGroupPermission(groupId, 'group.policies.manage', '/group/policies');
  const policyKey = field(formData, 'policy_key');
  const policyValue = field(formData, 'policy_value');

  if (policyKey.length < 2 || policyValue.length < 1) {
    redirect('/group/policies?group=' + encodeURIComponent(groupId) + '&error=INVALID_POLICY');
  }

  const { data: group } = await db
    .from('school_groups')
    .select('id, shared_policies')
    .eq('id', groupId)
    .maybeSingle();

  if (!group) {
    redirect('/group/policies?error=GROUP_NOT_FOUND');
  }

  const current =
    group.shared_policies && typeof group.shared_policies === 'object' && !Array.isArray(group.shared_policies)
      ? (group.shared_policies as Record<string, unknown>)
      : {};

  const nextPolicies = { ...current, [policyKey]: policyValue };
  const { error } = await db
    .from('school_groups')
    .update({ shared_policies: nextPolicies, updated_at: new Date().toISOString() })
    .eq('id', groupId);

  revalidatePath('/group/policies');
  redirect('/group/policies?group=' + encodeURIComponent(groupId) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=policy'));
}

export async function deleteSharedPolicy(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db } = await requireGroupPermission(groupId, 'group.policies.manage', '/group/policies');
  const policyKey = field(formData, 'policy_key');

  if (policyKey.length < 2) {
    redirect('/group/policies?group=' + encodeURIComponent(groupId) + '&error=INVALID_POLICY');
  }

  const { data: group } = await db
    .from('school_groups')
    .select('id, shared_policies')
    .eq('id', groupId)
    .maybeSingle();

  if (!group) {
    redirect('/group/policies?error=GROUP_NOT_FOUND');
  }

  const current =
    group.shared_policies && typeof group.shared_policies === 'object' && !Array.isArray(group.shared_policies)
      ? { ...(group.shared_policies as Record<string, unknown>) }
      : {};
  delete current[policyKey];

  const { error } = await db
    .from('school_groups')
    .update({ shared_policies: current, updated_at: new Date().toISOString() })
    .eq('id', groupId);

  revalidatePath('/group/policies');
  redirect(
    '/group/policies?group=' +
      encodeURIComponent(groupId) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=policy-revoked')
  );
}

export async function upsertPolicyOverride(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db, user } = await requireGroupPermission(groupId, 'group.policies.override', '/group/policies');
  const schoolId = field(formData, 'school_id');
  const policyKey = field(formData, 'policy_key');
  const status = z.enum(['inherited', 'overridden', 'exempted']).safeParse(field(formData, 'status'));
  const customValue = field(formData, 'custom_value') || null;
  const reason = field(formData, 'reason') || null;
  const effectiveFrom = field(formData, 'effective_from') || null;
  const effectiveTo = field(formData, 'effective_to') || null;

  if (!z.string().uuid().safeParse(schoolId).success || policyKey.length < 2 || !status.success) {
    redirect('/group/policies?group=' + encodeURIComponent(groupId) + '&error=INVALID_OVERRIDE');
  }

  // Verify the target school actually belongs to this group (prevents cross-group override injection)
  const { data: targetSchool } = await db
    .from('schools')
    .select('id')
    .eq('id', schoolId)
    .eq('group_id', groupId)
    .maybeSingle();

  if (!targetSchool) {
    redirect('/group/policies?group=' + encodeURIComponent(groupId) + '&error=FORBIDDEN_EXTERNAL_SCHOOL');
  }

  const { error } = await db.from('group_policy_overrides').upsert(
    {
      group_id: groupId,
      school_id: schoolId,
      policy_key: policyKey,
      status: status.data,
      custom_value: customValue,
      reason,
      effective_from: effectiveFrom,
      effective_to: effectiveTo,
      decided_by: user.id,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'group_id,school_id,policy_key' }
  );

  revalidatePath('/group/policies');
  redirect('/group/policies?group=' + encodeURIComponent(groupId) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=override'));
}

export async function publishGroupAnnouncement(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db, user, permissions } = await requireGroupPermission(
    groupId,
    'group.communication.create',
    '/group/communication'
  );

  const schoolId = field(formData, 'school_id');
  const title = field(formData, 'title');
  const body = field(formData, 'body');
  const audience = z.enum(['all', 'staff', 'parents', 'students']).catch('staff').parse(field(formData, 'audience'));

  if (!z.string().uuid().safeParse(schoolId).success || title.length < 3 || body.length < 3) {
    redirect('/group/communication?group=' + encodeURIComponent(groupId) + '&error=INVALID_ANNOUNCEMENT');
  }

  // Verify target school strictly belongs to this group (M02-F022: refuse external recipients)
  const { data: targetSchool } = await db
    .from('schools')
    .select('id')
    .eq('id', schoolId)
    .eq('group_id', groupId)
    .maybeSingle();

  if (!targetSchool) {
    redirect('/group/communication?group=' + encodeURIComponent(groupId) + '&error=FORBIDDEN_EXTERNAL_SCHOOL');
  }

  const canPublishDirectly = hasGroupPermission(permissions, 'group.communication.publish');
  const status = canPublishDirectly ? 'published' : 'draft';

  const { error } = await db.from('messages').insert({
    school_id: schoolId,
    sender_user_id: user.id,
    recipient_user_id: null,
    subject: title,
    body,
    is_announcement: true,
    audience_scope: audience,
    status,
  });

  revalidatePath('/group/communication');
  redirect(
    '/group/communication?group=' +
      encodeURIComponent(groupId) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=announcement-' + status)
  );
}
