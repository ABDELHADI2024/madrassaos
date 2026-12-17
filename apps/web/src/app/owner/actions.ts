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
