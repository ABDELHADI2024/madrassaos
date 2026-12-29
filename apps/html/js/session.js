/**
 * Session : Auth locale, memberships, school_roles, cumul, espaces.
 * Sans session → login. Sans appartenance → refus.
 */

import { AppError, describeError } from './errors.js';
import { queryError } from './data-client.js';
import {
  accumulateRoleCodes,
  canAccessSpace,
  defaultSpace,
  hasAnyAffiliation,
  resolveSpaces,
} from './permissions.js';
import { SPACE_HREFS } from './roles.js';
import { landingHrefForSchool } from './role-spaces.js';

function assertNoError(result, operation) {
  const wrapped = queryError(result.error, operation);
  if (wrapped) throw wrapped;
  return result.data;
}

export async function getAuthUser(client) {
  const { data, error } = await client.auth.getUser();
  if (error) {
    const stale = ['AuthSessionMissingError', 'session_not_found', 'refresh_token_not_found', 'refresh_token_already_used'];
    if (stale.includes(error.name) || stale.includes(error.code)) {
      return { user: null, error: null };
    }
    return { user: null, error };
  }
  return { user: data?.user ?? null, error: null };
}

export async function signInWithPassword(client, email, password) {
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) {
    throw new AppError(`Connexion refusée : ${describeError(error)}`, { code: error.code ?? 'AUTH_FAILED', cause: error });
  }
  if (!data?.session || !data?.user) {
    throw new AppError('Connexion sans session retournée par Auth. Aucun succès simulé.', { code: 'AUTH_NO_SESSION' });
  }
  return data;
}

export async function signOut(client) {
  const { error } = await client.auth.signOut();
  if (error) {
    throw new AppError(`Déconnexion impossible : ${describeError(error)}`, { code: error.code ?? 'SIGNOUT_FAILED', cause: error });
  }
}

export async function loadAccessSnapshot(client, userId) {
  const [adminResult, membershipsResult, groupMembershipsResult, ownedSchoolsResult, ownedGroupsResult, profileResult] =
    await Promise.all([
      client.rpc('is_platform_admin'),
      client.from('memberships').select('id, school_id, role_id, status').eq('user_id', userId),
      client.from('group_memberships').select('id, group_id, role_code, status').eq('user_id', userId),
      client.from('schools').select('id, name, commercial_name, owner_user_id, enabled_modules').eq('owner_user_id', userId),
      client.from('school_groups').select('id, name, owner_user_id').eq('owner_user_id', userId),
      client.from('profiles').select('id, full_name, email, role').eq('id', userId).maybeSingle(),
    ]);

  const errors = [];
  if (adminResult.error) errors.push(`is_platform_admin : ${describeError(adminResult.error)}`);
  if (membershipsResult.error) errors.push(`memberships : ${describeError(membershipsResult.error)}`);
  if (profileResult.error) errors.push(`profiles : ${describeError(profileResult.error)}`);

  const groupMembershipsUnavailable = Boolean(groupMembershipsResult.error);
  const ownedGroupsUnavailable = Boolean(ownedGroupsResult.error);
  const ownedSchoolsUnavailable = Boolean(ownedSchoolsResult.error);

  const memberships = membershipsResult.data ?? [];
  const roleIds = [...new Set(memberships.map((row) => row.role_id).filter(Boolean))];
  const schoolIds = [...new Set(memberships.map((row) => row.school_id).filter(Boolean))];

  let roles = [];
  if (roleIds.length > 0) {
    const rolesResult = await client.from('school_roles').select('id, school_id, code, label, origin, route').in('id', roleIds);
    if (rolesResult.error) errors.push(`school_roles : ${describeError(rolesResult.error)}`);
    else roles = rolesResult.data ?? [];
  }

  let schools = [];
  if (schoolIds.length > 0) {
    const schoolsResult = await client
      .from('schools')
      .select('id, name, commercial_name, owner_user_id, enabled_modules')
      .in('id', schoolIds);
    if (schoolsResult.error) errors.push(`schools : ${describeError(schoolsResult.error)}`);
    else schools = schoolsResult.data ?? [];
  }

  if (errors.length > 0) {
    throw new AppError(`Lecture des appartenances impossible. ${errors.join(' | ')}`, { code: 'ACCESS_READ_FAILED' });
  }

  const rolesById = new Map(roles.map((role) => [role.id, role]));
  const schoolMemberships = memberships.map((row) => {
    const role = rolesById.get(row.role_id);
    return {
      membershipId: row.id,
      schoolId: row.school_id,
      roleId: row.role_id,
      status: row.status,
      roleCode: role?.code ?? null,
      roleLabel: role?.label ?? null,
      roleOrigin: role?.origin ?? null,
      roleRoute: role?.route ?? null,
    };
  });

  const snapshot = {
    isPlatformAdmin: adminResult.data === true,
    ownsSchool: (ownedSchoolsResult.data ?? []).length > 0,
    ownsGroup: (ownedGroupsResult.data ?? []).length > 0,
    schoolMemberships,
    groupMemberships: groupMembershipsUnavailable
      ? []
      : (groupMembershipsResult.data ?? []).map((row) => ({
          id: row.id,
          groupId: row.group_id,
          group_id: row.group_id,
          roleCode: row.role_code,
          role_code: row.role_code,
          status: row.status,
        })),
    schools: [...schools, ...(ownedSchoolsResult.data ?? [])].filter(
      (school, index, list) => list.findIndex((item) => item.id === school.id) === index,
    ),
    groups: ownedGroupsUnavailable ? [] : (ownedGroupsResult.data ?? []),
    profile: profileResult.data ?? null,
    diagnostics: {
      groupMembershipsError: groupMembershipsUnavailable ? describeError(groupMembershipsResult.error) : null,
      ownedGroupsError: ownedGroupsUnavailable ? describeError(ownedGroupsResult.error) : null,
      ownedSchoolsError: ownedSchoolsUnavailable ? describeError(ownedSchoolsResult.error) : null,
    },
  };

  return snapshot;
}

export async function loadSessionView(client) {
  const { user, error } = await getAuthUser(client);
  if (error) {
    throw new AppError(`Session Auth illisible : ${describeError(error)}`, { code: error.code ?? 'AUTH_READ_FAILED', cause: error });
  }
  if (!user) {
    return { user: null, snapshot: null, roles: [], spaces: [], defaultSpace: null, affiliated: false };
  }
  const snapshot = await loadAccessSnapshot(client, user.id);
  const roles = accumulateRoleCodes(snapshot);
  const spaces = resolveSpaces(snapshot);
  return {
    user,
    snapshot,
    roles,
    spaces,
    defaultSpace: defaultSpace(snapshot),
    affiliated: hasAnyAffiliation(snapshot),
  };
}

export function loginHref() {
  return './login.html';
}

export function deniedHref(reason) {
  return reason ? `./denied.html?reason=${encodeURIComponent(reason)}` : './denied.html';
}

export function hrefForSpace(space) {
  return SPACE_HREFS[space] ?? './denied.html';
}

export function hrefForLanding(view) {
  if (view?.defaultSpace === 'school') {
    return landingHrefForSchool(view.snapshot);
  }
  return hrefForSpace(view?.defaultSpace);
}

export async function requireSession(client, { space } = {}) {
  const view = await loadSessionView(client);
  if (!view.user) {
    return { redirect: loginHref(), view };
  }
  if (!view.affiliated) {
    return { redirect: deniedHref(), view };
  }
  if (space && !canAccessSpace(view.snapshot, space) && !(space === 'school' && view.snapshot.isPlatformAdmin)) {
    return { redirect: deniedHref('space'), view };
  }
  return { redirect: null, view };
}

export { assertNoError };
