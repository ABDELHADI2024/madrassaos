'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

async function requireOwnerContext() {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: profile } = await db
    .from('profiles')
    .select('id, full_name, email, role')
    .eq('id', user.id)
    .maybeSingle();

  const { data: schools } = await db
    .from('schools')
    .select('id, name, commercial_name, owner_user_id')
    .order('name');

  const school =
    schools?.find((s) => s.owner_user_id === user.id) ?? schools?.[0] ?? null;

  if (!school) {
    redirect('/owner?error=NO_SCHOOL_OWNED');
  }

  return { db, user, profile, school };
}

export async function inviteMember(formData: FormData) {
  const { db, user, school } = await requireOwnerContext();
  const email = field(formData, 'email').toLowerCase();
  const roleId = field(formData, 'role_id');

  if (!z.string().email().safeParse(email).success || !z.string().uuid().safeParse(roleId).success) {
    redirect('/owner/members?error=INVALID_MEMBER_DATA');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    redirect('/owner/members?error=SERVICE_UNAVAILABLE');
  }

  const { data: inviteData, error: inviteError } = await db
    .from('memberships')
    .insert({
      school_id: school.id,
      user_id: user.id, // placeholder, updated when user accepts
      role_id: roleId,
      status: 'pending',
      created_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (inviteError) {
    redirect('/owner/members?error=' + encodeURIComponent(inviteError.message));
  }

  revalidatePath('/owner/members');
  redirect('/owner/members?saved=invited');
}

export async function updateMemberRole(formData: FormData) {
  const { db, school } = await requireOwnerContext();
  const membershipId = field(formData, 'membership_id');
  const roleId = field(formData, 'role_id');

  if (!z.string().uuid().safeParse(membershipId).success || !z.string().uuid().safeParse(roleId).success) {
    redirect('/owner/members?error=INVALID_DATA');
  }

  const { error } = await db
    .from('memberships')
    .update({ role_id: roleId, updated_at: new Date().toISOString() })
    .eq('id', membershipId)
    .eq('school_id', school.id);

  if (error) {
    redirect('/owner/members?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/owner/members');
  redirect('/owner/members?saved=role-updated');
}

export async function suspendMember(formData: FormData) {
  const { db, school } = await requireOwnerContext();
  const membershipId = field(formData, 'membership_id');

  if (!z.string().uuid().safeParse(membershipId).success) {
    redirect('/owner/members?error=INVALID_DATA');
  }

  const { error } = await db
    .from('memberships')
    .update({ status: 'suspended', updated_at: new Date().toISOString() })
    .eq('id', membershipId)
    .eq('school_id', school.id);

  if (error) {
    redirect('/owner/members?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/owner/members');
  redirect('/owner/members?saved=suspended');
}

export async function reactivateMember(formData: FormData) {
  const { db, school } = await requireOwnerContext();
  const membershipId = field(formData, 'membership_id');

  if (!z.string().uuid().safeParse(membershipId).success) {
    redirect('/owner/members?error=INVALID_DATA');
  }

  const { error } = await db
    .from('memberships')
    .update({ status: 'active', updated_at: new Date().toISOString() })
    .eq('id', membershipId)
    .eq('school_id', school.id);

  if (error) {
    redirect('/owner/members?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/owner/members');
  redirect('/owner/members?saved=reactivated');
}

export async function upsertResponsibility(formData: FormData) {
  const { db, school } = await requireOwnerContext();
  const responsibilityCode = field(formData, 'responsibility_code');
  const roleCode = field(formData, 'role_code');

  if (responsibilityCode.length < 2 || roleCode.length < 2) {
    redirect('/owner/governance?error=INVALID_RESPONSIBILITY');
  }

  const { data: role } = await db
    .from('school_roles')
    .select('id')
    .eq('school_id', school.id)
    .eq('code', roleCode)
    .maybeSingle();

  if (!role) {
    redirect('/owner/governance?error=ROLE_NOT_FOUND');
  }

  const { error } = await db
    .from('v4_school_responsibilities')
    .upsert(
      {
        school_id: school.id,
        responsibility_code: responsibilityCode,
        role_code: roleCode,
        created_by: school.owner_user_id,
      },
      { onConflict: 'school_id,responsibility_code,role_code' }
    );

  if (error) {
    redirect('/owner/governance?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/owner/governance');
  redirect('/owner/governance?saved=responsibility');
}

export async function upsertDelegation(formData: FormData) {
  const { db, school, user } = await requireOwnerContext();
  const delegateUserId = field(formData, 'delegate_user_id');
  const reason = field(formData, 'reason');
  const status = field(formData, 'status') || 'pending';
  const startsAt = field(formData, 'starts_at') || new Date().toISOString();
  const endsAt = field(formData, 'ends_at') || null;
  const permissions = field(formData, 'permissions') || '[]';

  if (!z.string().uuid().safeParse(delegateUserId).success || reason.length < 2) {
    redirect('/owner/governance?error=INVALID_DELEGATION');
  }

  const { error } = await db
    .from('delegations')
    .insert({
      school_id: school.id,
      delegator_user_id: user.id,
      delegate_user_id: delegateUserId,
      granted_permissions: JSON.parse(permissions),
      starts_at: startsAt,
      ends_at: endsAt,
      status: status,
      reason: reason,
      created_at: new Date().toISOString(),
    });

  if (error) {
    redirect('/owner/governance?error=' + encodeURIComponent(error.message));
  }

  revalidatePath('/owner/governance');
  redirect('/owner/governance?saved=delegation');
}
