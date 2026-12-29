/**
 * Cumul de rôles et résolution des espaces.
 * Une personne peut cumuler plusieurs memberships / rôles.
 * L'absence d'appartenance après session valide conduit au refus.
 */

import { SPACE_ORDER, spaceForRole } from './roles.js';

/**
 * @typedef {object} AccessSnapshot
 * @property {boolean} isPlatformAdmin
 * @property {boolean} ownsSchool
 * @property {boolean} ownsGroup
 * @property {Array<{ schoolId: string, roleCode: string, status?: string }>} schoolMemberships
 * @property {Array<{ groupId: string, roleCode: string, status?: string }>} groupMemberships
 */

export function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort();
}

function membershipRoleCode(membership) {
  return membership?.roleCode || membership?.role_code || null;
}

export function accumulateRoleCodes(snapshot) {
  const codes = [];
  if (snapshot.isPlatformAdmin) codes.push('super_admin');
  if (snapshot.ownsGroup) codes.push('group_owner');
  if (snapshot.ownsSchool) codes.push('owner');
  for (const membership of snapshot.schoolMemberships ?? []) {
    if (!membership.status || membership.status === 'active') {
      codes.push(membershipRoleCode(membership));
    }
  }
  for (const membership of snapshot.groupMemberships ?? []) {
    if (!membership.status || membership.status === 'active') {
      codes.push(membershipRoleCode(membership));
    }
  }
  return uniqueSorted(codes);
}

export function resolveSpaces(snapshot) {
  const spaces = new Set();
  if (snapshot.isPlatformAdmin) spaces.add('platform');
  if (snapshot.ownsGroup) spaces.add('group');
  if (snapshot.ownsSchool) spaces.add('school');

  for (const membership of snapshot.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    const roleCode = membershipRoleCode(membership);
    const space = spaceForRole(roleCode);
    if (space) spaces.add(space);
    if (roleCode && roleCode !== 'parent' && roleCode !== 'student' && roleCode !== 'teacher') {
      spaces.add('school');
    }
  }

  for (const membership of snapshot.groupMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    spaces.add('group');
  }

  return SPACE_ORDER.filter((space) => spaces.has(space));
}

export function hasAnyAffiliation(snapshot) {
  return resolveSpaces(snapshot).length > 0;
}

export function defaultSpace(snapshot) {
  return resolveSpaces(snapshot)[0] ?? null;
}

export function canAccessSpace(snapshot, space) {
  return resolveSpaces(snapshot).includes(space);
}

export function canListSchoolStudents(snapshot) {
  return canAccessSpace(snapshot, 'school') || Boolean(snapshot.isPlatformAdmin);
}

export function hasActiveSchoolRole(snapshot, roleCode) {
  return (snapshot?.schoolMemberships ?? []).some(
    (membership) => (!membership.status || membership.status === 'active') && membership.roleCode === roleCode,
  );
}

export function canOpenTeacherSpace(snapshot) {
  return hasActiveSchoolRole(snapshot, 'teacher');
}

export function canOpenParentSpace(snapshot) {
  return hasActiveSchoolRole(snapshot, 'parent');
}

export function canOpenStudentSpace(snapshot) {
  return hasActiveSchoolRole(snapshot, 'student');
}

export function canListSchoolClasses(snapshot) {
  return canAccessSpace(snapshot, 'school') || Boolean(snapshot.isPlatformAdmin);
}

const CLASS_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
]);

export function canCreateSchoolClass(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (CLASS_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return Boolean(snapshot?.ownsSchool);
}

const STUDENT_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
  'secretary',
  'admissions',
]);

export function canCreateSchoolStudent(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (STUDENT_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return Boolean(snapshot?.ownsSchool);
}

export function canListSchoolLife(snapshot) {
  return canAccessSpace(snapshot, 'school') || Boolean(snapshot.isPlatformAdmin);
}

const EVALUATION_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
  'teacher',
]);

export function canWriteSchoolEvaluation(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (EVALUATION_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return Boolean(snapshot?.ownsSchool);
}

const GRADE_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
  'teacher',
]);

export function canWriteSchoolGrade(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (GRADE_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return Boolean(snapshot?.ownsSchool);
}

const DELEGATION_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
]);

export function canWriteSchoolDelegation(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  if (snapshot?.ownsSchool) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (DELEGATION_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return false;
}

const ATTENDANCE_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
  'teacher',
  'staff',
  'secretary',
  'surveillant',
  'surveillant_general',
]);

export function canWriteSchoolAttendance(snapshot) {
  if (snapshot?.isPlatformAdmin) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (ATTENDANCE_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return Boolean(snapshot?.ownsSchool);
}

const FINANCE_WRITE_ROLES = Object.freeze([
  'owner',
  'director',
  'finance',
  'school_admin',
]);

export function canWriteSchoolFinance(snapshot) {
  if (snapshot?.ownsSchool) return true;
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (FINANCE_WRITE_ROLES.includes(membership.roleCode)) return true;
  }
  return false;
}
