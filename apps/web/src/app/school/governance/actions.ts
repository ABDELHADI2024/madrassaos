'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const roleSchema = z.object({
  code: z.string().min(2).max(50),
  label: z.string().min(2).max(100),
  origin: z.string().min(2).max(100),
  route: z.string().min(1).max(200),
  is_system: z.coerce.boolean().default(false),
  permissions: z.array(z.string()).optional(),
});

const membershipSchema = z.object({
  user_id: z.string().uuid(),
  role_id: z.string().uuid(),
  assigned_class_ids: z.array(z.string().uuid()).optional(),
  assigned_subject_ids: z.array(z.string().uuid()).optional(),
});

const delegationSchema = z.object({
  delegate_user_id: z.string().uuid(),
  granted_permissions: z.array(z.string()).min(1),
  reason: z.string().min(5).max(500),
  starts_at: z.string().datetime(),
  ends_at: z.string().datetime().nullable().optional(),
});

export async function createRole(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = roleSchema.safeParse({
    code: field(formData, 'code'),
    label: field(formData, 'name'),
    origin: field(formData, 'origin'),
    route: field(formData, 'route'),
    is_system: field(formData, 'is_system') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { data: role, error } = await db
    .from('school_roles')
    .insert({ school_id, ...parsed.data, revision: 1 })
    .select('id')
    .single();

  if (error) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=1');
  }

  // Add permissions if provided
  const permissions = field(formData, 'permissions');
  if (permissions && role) {
    try {
      const perms = JSON.parse(permissions);
      if (Array.isArray(perms) && perms.length > 0) {
        await db
          .from('role_permissions')
          .insert(perms.map((p: string) => ({ role_id: role.id, permission_code: p })));
      }
    } catch {
      // Ignore permission parse errors
    }
  }

  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateRole(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const expectedRevision = Number(field(formData, 'revision'));

  const parsed = roleSchema.safeParse({
    code: field(formData, 'code'),
    label: field(formData, 'name'),
    origin: field(formData, 'origin'),
    route: field(formData, 'route'),
    is_system: field(formData, 'is_system') === 'on',
  });

  if (!parsed.success) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_roles')
    .update({ ...parsed.data, revision: expectedRevision + 1 })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('revision', expectedRevision);

  if (error && error.message.includes('REVISION_CONFLICT')) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=Concurrent+modification');
  }

  // Update permissions
  const permissions = field(formData, 'permissions');
  if (permissions) {
    try {
      const perms = JSON.parse(permissions);
      if (Array.isArray(perms)) {
        // Delete existing
        await db.from('role_permissions').delete().eq('role_id', id);
        // Insert new
        if (perms.length > 0) {
          await db
            .from('role_permissions')
            .insert(perms.map((p: string) => ({ role_id: id, permission_code: p })));
        }
      }
    } catch {
      // Ignore
    }
  }

  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function deleteRole(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('school_roles')
    .delete()
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createMembership(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const classAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_class_ids'));
  const subjectAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_subject_ids'));

  const parsed = membershipSchema.safeParse({
    user_id: field(formData, 'user_id'),
    role_id: field(formData, 'role_id'),
    assigned_class_ids: classAssignments,
    assigned_subject_ids: subjectAssignments,
  });

  if (!parsed.success) {
    redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('memberships')
    .upsert({
      school_id,
      ...parsed.data,
      status: 'active',
    }, { onConflict: 'user_id,school_id,role_id' });

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateMembership(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const classAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_class_ids'));
  const subjectAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_subject_ids'));

  const { error } = await db
    .from('memberships')
    .update({
      role_id: field(formData, 'role_id'),
      status: field(formData, 'status'),
      assigned_class_ids: classAssignments,
      assigned_subject_ids: subjectAssignments,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function revokeMembership(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('memberships')
    .update({ status: 'revoked', updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createDelegation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = delegationSchema.safeParse({
    delegate_user_id: field(formData, 'delegate_user_id'),
    granted_permissions: JSON.parse(field(formData, 'permissions') || '[]'),
    reason: field(formData, 'reason'),
    starts_at: field(formData, 'starts_at'),
    ends_at: field(formData, 'ends_at') || null,
  });

  if (!parsed.success) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('delegations')
    .insert({
      school_id,
      delegator_user_id: user.id,
      ...parsed.data,
      status: 'pending',
    });

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function approveDelegation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('delegations')
    .update({ status: 'active' })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function revokeDelegation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('delegations')
    .update({ status: 'revoked' })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}