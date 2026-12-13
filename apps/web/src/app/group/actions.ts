'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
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

/** Chantier 3 (PR #23) : mutations groupe réservées au propriétaire du groupe ou au Super Admin. */
async function requireGroupManager(groupId: string) {
  const { db, user } = await requireAuthenticatedUser();
  const { data: isAdmin } = await db.rpc('is_platform_admin');
  if (isAdmin === true) return { db, user };
  const { data: group } = await db.from('school_groups').select('owner_user_id').eq('id', groupId).maybeSingle();
  if (!group || group.owner_user_id !== user.id) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=FORBIDDEN_GROUP_MANAGER');
  }
  return { db, user };
}

export async function requestSchoolAttachment(formData: FormData) {
  const { db } = await requireAuthenticatedUser();
  const groupId = field(formData, 'group_id');
  const schoolId = field(formData, 'school_id');

  if (!z.string().uuid().safeParse(groupId).success || !z.string().uuid().safeParse(schoolId).success) {
    redirect('/group?error=INVALID_GROUP_OR_SCHOOL_ID');
  }

  const { error } = await db.rpc('request_group_school_link', {
    p_group_id: groupId,
    p_school_id: schoolId,
  });

  revalidatePath('/group');
  redirect('/group?group=' + encodeURIComponent(groupId) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=link-requested'));
}

export async function decideSchoolAttachment(formData: FormData) {
  const { db } = await requireAuthenticatedUser();
  const groupId = field(formData, 'group_id');
  const linkId = field(formData, 'link_id');
  const decision = z.enum(['accept', 'reject', 'revoke']).safeParse(field(formData, 'decision'));

  if (!z.string().uuid().safeParse(linkId).success || !decision.success) {
    redirect('/group?error=INVALID_LINK_DECISION');
  }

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
  const { db } = await requireGroupManager(groupId);
  const userId = field(formData, 'user_id');
  const roleCode = z
    .enum(['group_owner', 'group_director', 'group_administration', 'group_secretary', 'group_finance', 'group_pedagogy', 'group_auditor'])
    .safeParse(field(formData, 'role_code'));
  const status = z.enum(['active', 'suspended', 'revoked']).catch('active').parse(field(formData, 'status'));

  if (!z.string().uuid().safeParse(groupId).success || !z.string().uuid().safeParse(userId).success || !roleCode.success) {
    redirect('/group?group=' + encodeURIComponent(groupId) + '&error=INVALID_GROUP_MEMBER');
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

export async function upsertSharedPolicy(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db } = await requireGroupManager(groupId);
  const policyKey = field(formData, 'policy_key');
  const policyValue = field(formData, 'policy_value');

  if (!z.string().uuid().safeParse(groupId).success || policyKey.length < 2 || policyValue.length < 1) {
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

export async function upsertPolicyOverride(formData: FormData) {
  const groupId = field(formData, 'group_id');
  const { db, user } = await requireGroupManager(groupId);
  const schoolId = field(formData, 'school_id');
  const policyKey = field(formData, 'policy_key');
  const status = z.enum(['inherited', 'overridden', 'exempted']).safeParse(field(formData, 'status'));
  const customValue = field(formData, 'custom_value') || null;
  const reason = field(formData, 'reason') || null;
  const effectiveFrom = field(formData, 'effective_from') || null;
  const effectiveTo = field(formData, 'effective_to') || null;

  if (
    !z.string().uuid().safeParse(groupId).success ||
    !z.string().uuid().safeParse(schoolId).success ||
    policyKey.length < 2 ||
    !status.success
  ) {
    redirect('/group/policies?group=' + encodeURIComponent(groupId) + '&error=INVALID_OVERRIDE');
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
