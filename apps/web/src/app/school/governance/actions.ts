'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission, requireSchoolPermission } from '@/lib/rbac';
import { isForbiddenDelegationTarget, validateDelegationBounds } from '@sms-pro/domain';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const roleSchema = z.object({
  code: z.string().min(2).max(50),
  label: z.string().min(2).max(100),
  origin: z.enum(['system', 'custom']).default('custom'),
  route: z.string().min(1).max(200),
  is_sensitive: z.coerce.boolean().default(false),
});

const membershipSchema = z.object({
  user_id: z.string().uuid(),
  role_id: z.string().uuid(),
  assigned_class_ids: z.array(z.string().uuid()).optional(),
  assigned_subject_ids: z.array(z.string().uuid()).optional(),
});

const delegationInputSchema = z.object({
  delegate_user_id: z.string().uuid(),
  granted_permissions: z.array(z.string().min(1)).min(1),
  reason: z.string().min(5).max(500),
  starts_at: z.string().min(1),
  ends_at: z.string().min(1),
});

function toIsoTimestamp(raw: string): string | null {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

async function recordAudit(
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  schoolId: string,
  actionCode: string,
  entityType: string,
  entityId: string | null,
  metadata: Record<string, unknown>
) {
  try {
    await db.rpc('log_governance_audit', {
      p_school_id: schoolId,
      p_action_code: actionCode,
      p_entity_type: entityType,
      p_entity_id: entityId,
      p_metadata: metadata,
    });
  } catch {
    // Audit RPC may not yet be applied on un-migrated environments; never leak or crash mutation
  }
}

export async function createRole(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, isOwner } = await requireSchoolContext(school_id);
  if (!isOwner) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=FORBIDDEN_OWNER_ONLY');
  }

  const parsed = roleSchema.safeParse({
    code: field(formData, 'code'),
    label: field(formData, 'name'),
    origin: field(formData, 'origin') === 'system' ? 'system' : 'custom',
    route: field(formData, 'route'),
    is_sensitive: field(formData, 'is_system') === 'on',
  });

  if (!parsed.success) {
    redirect(
      '/school/governance/roles?school=' +
        encodeURIComponent(school_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const { data: role, error } = await db
    .from('school_roles')
    .insert({ school_id, ...parsed.data })
    .select('id')
    .single();

  if (error || !role) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=1');
  }

  const permissions = field(formData, 'permissions');
  if (permissions) {
    try {
      const perms = z.array(z.string().min(1)).parse(JSON.parse(permissions));
      if (perms.length > 0) {
        await db.from('role_permissions').insert(perms.map((p) => ({ role_id: role.id, permission_code: p })));
      }
    } catch {
      // Ignore invalid JSON permissions payload
    }
  }

  await recordAudit(db, school_id, 'ROLE_CREATE', 'school_role', role.id, { code: parsed.data.code });
  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&saved=1');
}

export async function updateRole(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, isOwner } = await requireSchoolContext(school_id);
  if (!isOwner) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=FORBIDDEN_OWNER_ONLY');
  }

  const id = field(formData, 'id');
  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=INVALID_ROLE_ID');
  }

  const parsed = roleSchema.safeParse({
    code: field(formData, 'code'),
    label: field(formData, 'name'),
    origin: field(formData, 'origin') === 'system' ? 'system' : 'custom',
    route: field(formData, 'route'),
    is_sensitive: field(formData, 'is_system') === 'on',
  });

  if (!parsed.success) {
    redirect(
      '/school/governance/roles?school=' +
        encodeURIComponent(school_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const { error } = await db
    .from('school_roles')
    .update({ label: parsed.data.label, route: parsed.data.route, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  if (error) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=1');
  }

  const permissions = field(formData, 'permissions');
  if (permissions) {
    try {
      const perms = z.array(z.string().min(1)).parse(JSON.parse(permissions));
      await db.from('role_permissions').delete().eq('role_id', id);
      if (perms.length > 0) {
        await db.from('role_permissions').insert(perms.map((p) => ({ role_id: id, permission_code: p })));
      }
    } catch {
      // Ignore invalid JSON permissions payload
    }
  }

  // SF003-L05 : synchronisation des groupes de contenus du rôle (si le champ est présent dans le formulaire)
  if (formData.has('feature_groups')) {
    const known = ['general','gouvernance','pedagogie','vie-scolaire','finance','services','communication','rh','documents','portails','parametres','sante','transport','cantine','bibliotheque','massar'];
    const selected = formData.getAll('feature_groups').map(String).filter((c) => known.includes(c));
    await db.from('role_feature_groups').delete().eq('role_id', id).eq('school_id', school_id);
    if (selected.length > 0) {
      await db.from('role_feature_groups').insert(selected.map((code) => ({ school_id, role_id: id, feature_group_code: code })));
    }
  }

  await recordAudit(db, school_id, 'ROLE_UPDATE', 'school_role', id, { label: parsed.data.label });
  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&saved=1');
}

export async function deleteRole(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, isOwner } = await requireSchoolContext(school_id);
  if (!isOwner) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=FORBIDDEN_OWNER_ONLY');
  }

  const id = field(formData, 'id');
  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + '&error=INVALID_ROLE_ID');
  }

  const { error } = await db
    .from('school_roles')
    .delete()
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('origin', 'custom');

  if (!error) {
    await recordAudit(db, school_id, 'ROLE_DELETE', 'school_role', id, {});
  }

  revalidatePath('/school/governance/roles');
  redirect('/school/governance/roles?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createMembership(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db } = await requireSchoolPermission(school_id, 'memberships.manage', 'mutation');

  const classAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_class_ids'));
  const subjectAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_subject_ids'));

  const parsed = membershipSchema.safeParse({
    user_id: field(formData, 'user_id'),
    role_id: field(formData, 'role_id'),
    assigned_class_ids: classAssignments,
    assigned_subject_ids: subjectAssignments,
  });

  if (!parsed.success) {
    redirect(
      '/school/governance/memberships?school=' +
        encodeURIComponent(school_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  const { error } = await db.from('memberships').upsert(
    {
      school_id,
      ...parsed.data,
      status: 'active',
    },
    { onConflict: 'user_id,school_id,role_id' }
  );

  if (!error) {
    await recordAudit(db, school_id, 'MEMBERSHIP_UPSERT', 'membership', parsed.data.user_id, {
      role_id: parsed.data.role_id,
    });
  }

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateMembership(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db } = await requireSchoolPermission(school_id, 'memberships.manage', 'mutation');
  const id = field(formData, 'id');

  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + '&error=INVALID_MEMBERSHIP_ID');
  }

  const classAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_class_ids'));
  const subjectAssignments = z.array(z.string().uuid()).parse(formData.getAll('assigned_subject_ids'));
  const status = z.enum(['active', 'suspended', 'revoked']).catch('active').parse(field(formData, 'status'));

  const parsePermList = (name: string) =>
    field(formData, name).split(',').map((s) => s.trim()).filter((s) => /^[a-z][a-z0-9_.]*$/.test(s));

  const { error } = await db
    .from('memberships')
    .update({
      role_id: field(formData, 'role_id'),
      status,
      assigned_class_ids: classAssignments,
      assigned_subject_ids: subjectAssignments,
      individual_permissions: parsePermList('individual_permissions'),
      denied_permissions: parsePermList('denied_permissions'),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('school_id', school_id);

  if (!error) {
    await recordAudit(db, school_id, 'MEMBERSHIP_UPDATE', 'membership', id, { status });
  }

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function revokeMembership(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db } = await requireSchoolPermission(school_id, 'memberships.manage', 'mutation');
  const id = field(formData, 'id');

  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + '&error=INVALID_MEMBERSHIP_ID');
  }

  const { error } = await db
    .from('memberships')
    .update({ status: 'revoked', updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id);

  if (!error) {
    await recordAudit(db, school_id, 'MEMBERSHIP_REVOKE', 'membership', id, {});
  }

  revalidatePath('/school/governance/memberships');
  redirect('/school/governance/memberships?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createDelegation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, effectivePermissions } = await requireSchoolPermission(school_id, 'delegations.manage', 'mutation');

  let rawPermissions: unknown = [];
  try {
    rawPermissions = JSON.parse(field(formData, 'permissions') || '[]');
  } catch {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=INVALID_PERMISSIONS_JSON');
  }

  const parsed = delegationInputSchema.safeParse({
    delegate_user_id: field(formData, 'delegate_user_id'),
    granted_permissions: rawPermissions,
    reason: field(formData, 'reason'),
    starts_at: field(formData, 'starts_at'),
    ends_at: field(formData, 'ends_at'),
  });

  if (!parsed.success) {
    redirect(
      '/school/governance/delegations?school=' +
        encodeURIComponent(school_id) +
        '&error=' +
        encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))
    );
  }

  if (parsed.data.delegate_user_id === user.id) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=SELF_DELEGATION_FORBIDDEN');
  }

  if (parsed.data.granted_permissions.some((p) => isForbiddenDelegationTarget(p))) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=FORBIDDEN_DELEGATION_TARGET');
  }

  const startsIso = toIsoTimestamp(parsed.data.starts_at);
  const endsIso = toIsoTimestamp(parsed.data.ends_at);
  if (!startsIso || !endsIso) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=INVALID_DELEGATION_DATES');
  }

  const bounds = validateDelegationBounds(
    Array.from(effectivePermissions.permissions),
    parsed.data.granted_permissions,
    startsIso,
    endsIso
  );
  if (!bounds.valid) {
    redirect(
      '/school/governance/delegations?school=' +
        encodeURIComponent(school_id) +
        '&error=' +
        encodeURIComponent(bounds.reason ?? 'INVALID_DELEGATION_BOUNDS')
    );
  }

  const { data: inserted, error } = await db
    .from('delegations')
    .insert({
      school_id,
      delegator_user_id: user.id,
      delegate_user_id: parsed.data.delegate_user_id,
      granted_permissions: parsed.data.granted_permissions,
      reason: parsed.data.reason,
      starts_at: startsIso,
      ends_at: endsIso,
      status: 'pending',
    })
    .select('id')
    .single();

  if (!error && inserted) {
    await recordAudit(db, school_id, 'DELEGATION_CREATE', 'delegation', inserted.id, {
      delegate_user_id: parsed.data.delegate_user_id,
      granted_permissions: parsed.data.granted_permissions,
    });
  }

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function approveDelegation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db, user, isPlatformAdmin, isOwner } = await requireSchoolContext(school_id);
  const effective = await getEffectivePermissionsForUser(db, school_id, user.id, isPlatformAdmin, isOwner);
  if (!hasEffectivePermission(effective, 'delegations.manage')) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=PERMISSION_DENIED');
  }

  const id = field(formData, 'id');
  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=INVALID_DELEGATION_ID');
  }

  const { data: existing } = await db
    .from('delegations')
    .select('id, status, delegate_user_id')
    .eq('id', id)
    .eq('school_id', school_id)
    .maybeSingle();

  if (!existing || existing.status !== 'pending') {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=DELEGATION_NOT_PENDING');
  }

  if (existing.delegate_user_id === user.id) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=DELEGATE_CANNOT_SELF_APPROVE');
  }

  const { error } = await db
    .from('delegations')
    .update({ status: 'active' })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('status', 'pending');

  if (!error) {
    await recordAudit(db, school_id, 'DELEGATION_APPROVE', 'delegation', id, {});
  }

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function revokeDelegation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const { db } = await requireSchoolPermission(school_id, 'delegations.manage', 'mutation');
  const id = field(formData, 'id');

  if (!z.string().uuid().safeParse(id).success) {
    redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + '&error=INVALID_DELEGATION_ID');
  }

  const { error } = await db
    .from('delegations')
    .update({ status: 'revoked' })
    .eq('id', id)
    .eq('school_id', school_id)
    .in('status', ['pending', 'active']);

  if (!error) {
    await recordAudit(db, school_id, 'DELEGATION_REVOKE', 'delegation', id, {});
  }

  revalidatePath('/school/governance/delegations');
  redirect('/school/governance/delegations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}
