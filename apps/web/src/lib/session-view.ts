import { createSupabaseServerClient } from '@/lib/supabase/server';

function assertQuery(operation: string, error: { code?: string; message: string } | null) {
  if (!error) return;
  console.error('[session-view]', operation, error.code, error.message);
  throw new Error(`Impossible de charger la session (${operation}).`);
}

export async function getSessionView(selectedSchoolId?: string) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await db.auth.getUser();
  if (!user) {
    if (authError && authError.name !== 'AuthSessionMissingError') assertQuery('auth', authError);
    return null;
  }
  assertQuery('auth', authError);

  const [admin, profile, memberships, ownedSchools] = await Promise.all([
    db.rpc('is_platform_admin'),
    db.from('profiles').select('full_name, role').eq('id', user.id).maybeSingle(),
    db.from('memberships').select('school_id, role_id').eq('user_id', user.id).eq('status', 'active'),
    db.from('schools').select('id, name, commercial_name, owner_user_id').eq('owner_user_id', user.id).order('name'),
  ]);
  assertQuery('admin', admin.error);
  assertQuery('profile', profile.error);
  assertQuery('memberships', memberships.error);
  assertQuery('ownedSchools', ownedSchools.error);

  const activeMemberships = memberships.data ?? [];
  const schoolIds = [...new Set(activeMemberships.map((m) => m.school_id))];
  const roleIds = [...new Set(activeMemberships.map((m) => m.role_id))];
  const [schools, roles] = await Promise.all([
    schoolIds.length
      ? db.from('schools').select('id, name, commercial_name, owner_user_id').in('id', schoolIds).order('name')
      : Promise.resolve({ data: [], error: null }),
    roleIds.length
      ? db.from('school_roles').select('id, school_id, code, label').in('id', roleIds)
      : Promise.resolve({ data: [], error: null }),
  ]);
  assertQuery('schools', schools.error);
  assertQuery('school_roles', roles.error);

  const memberSchools = schools.data ?? [];
  const roleList = roles.data ?? [];
  for (const membership of activeMemberships) {
    if (!memberSchools.some((s) => s.id === membership.school_id) ||
        !roleList.some((r) => r.id === membership.role_id && r.school_id === membership.school_id)) {
      console.error('[session-view] active membership has inaccessible school or role');
      throw new Error('Impossible de charger une affectation active.');
    }
  }

  const schoolList = [...memberSchools, ...(ownedSchools.data ?? []).filter((s) => !schoolIds.includes(s.id))];
  const school = (selectedSchoolId ? schoolList.find((s) => s.id === selectedSchoolId) : undefined) ?? schoolList[0];
  const membership = activeMemberships.find((m) => m.school_id === school?.id);
  const role = roleList.find((r) => r.id === membership?.role_id && r.school_id === school?.id);
  const isAdmin = admin.data === true || profile.data?.role === 'super_admin';
  const isOwner = Boolean(school && school.owner_user_id === user.id);
  const code = isAdmin ? 'platform' : isOwner ? 'owner' : (role?.code ?? 'unknown');

  return {
    name: profile.data?.full_name || user.email || 'Compte',
    schoolId: school?.id ?? null,
    schoolName: school?.commercial_name || school?.name || 'MadrassaOS',
    code,
    label: isAdmin
      ? 'Super Admin SaaS'
      : code === 'owner'
        ? 'Propriétaire / Fondateur'
        : (role?.label ?? 'Affectation à vérifier'),
    isPlatformAdmin: isAdmin,
    isOwner: isOwner || isAdmin,
  };
}

export type SessionView = Awaited<ReturnType<typeof getSessionView>>;
