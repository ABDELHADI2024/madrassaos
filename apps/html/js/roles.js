/**
 * Rôles documentaires et mapping vers les 4 espaces.
 * Source documentaire des 27 codes : docs/arch-027/02-MATRICE-27-ROLES.md
 * Le seed SQL école actuel ne pose que 11 codes (voir SEEDED_SCHOOL_ROLE_CODES).
 * Ce module n'affirme pas que les 27 rôles sont déjà seedés en base.
 */

export const DOCUMENTARY_ROLE_CODES = Object.freeze([
  'super_admin',
  'group_owner',
  'group_director',
  'group_pedagogy',
  'group_finance',
  'group_administration',
  'group_auditor',
  'group_secretary',
  'owner',
  'director',
  'pedagogic_director',
  'finance',
  'school_admin',
  'secretary',
  'admissions',
  'hr',
  'communication',
  'surveillant_general',
  'surveillant',
  'teacher',
  'staff',
  'transport_manager',
  'canteen_manager',
  'librarian',
  'nurse',
  'parent',
  'student',
]);

/** 11 codes posés par seed_default_role_permissions (LOT-03). */
export const SEEDED_SCHOOL_ROLE_CODES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'school_admin',
  'secretary',
  'finance',
  'admissions',
  'staff',
  'teacher',
  'parent',
  'student',
]);

export const GROUP_ROLE_CODES = Object.freeze([
  'group_owner',
  'group_director',
  'group_pedagogy',
  'group_finance',
  'group_administration',
  'group_auditor',
  'group_secretary',
]);

export const FAMILY_ROLE_CODES = Object.freeze(['teacher', 'parent', 'student']);

export const SCHOOL_STAFF_ROLE_CODES = Object.freeze([
  'owner',
  'director',
  'pedagogic_director',
  'finance',
  'school_admin',
  'secretary',
  'admissions',
  'hr',
  'communication',
  'surveillant_general',
  'surveillant',
  'staff',
  'transport_manager',
  'canteen_manager',
  'librarian',
  'nurse',
]);

export const SPACE_ORDER = Object.freeze(['platform', 'group', 'school', 'family']);

export const SPACE_LABELS = Object.freeze({
  platform: 'Plateforme',
  group: 'Groupe',
  school: 'Établissement',
  family: 'Famille / élève',
});

export const SPACE_HREFS = Object.freeze({
  platform: './platform.html',
  group: './group.html',
  school: './school.html',
  family: './family.html',
});

export function spaceForRole(code) {
  if (code === 'super_admin') return 'platform';
  if (GROUP_ROLE_CODES.includes(code)) return 'group';
  if (FAMILY_ROLE_CODES.includes(code)) return 'family';
  if (SCHOOL_STAFF_ROLE_CODES.includes(code)) return 'school';
  return null;
}
