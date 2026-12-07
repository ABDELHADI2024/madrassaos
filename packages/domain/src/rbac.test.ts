import { describe, expect, it } from 'vitest';
import {
  SCHOOL_ROLE_CODES,
  SCHOOL_ROLE_DEFINITIONS,
  getDefaultPermissionsForRole,
  isForbiddenDelegationTarget,
} from './rbac';

describe('RBAC canonical 11-role matrix', () => {
  it('defines all 11 canonical school roles', () => {
    expect(SCHOOL_ROLE_CODES).toHaveLength(11);
    expect(SCHOOL_ROLE_CODES).toEqual([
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
  });

  it('grants least-privilege permissions per role', () => {
    const secretaryPerms = getDefaultPermissionsForRole('secretary').map((p) => p.code);
    expect(secretaryPerms).toContain('admissions.manage');
    expect(secretaryPerms).not.toContain('finance.approve');
    expect(secretaryPerms).not.toContain('*');

    const financePerms = getDefaultPermissionsForRole('finance').map((p) => p.code);
    expect(financePerms).toContain('finance.write');
    expect(financePerms).toContain('finance.approve');
    expect(financePerms).not.toContain('grades.validate');

    const admissionsPerms = getDefaultPermissionsForRole('admissions').map((p) => p.code);
    expect(admissionsPerms).toContain('admissions.manage');
    expect(admissionsPerms).not.toContain('finance.write');

    const pedagogicPerms = getDefaultPermissionsForRole('pedagogic_director').map((p) => p.code);
    expect(pedagogicPerms).toContain('grades.validate');
    expect(pedagogicPerms).not.toContain('finance.write');

    const directorPerms = getDefaultPermissionsForRole('director').map((p) => p.code);
    expect(directorPerms).toContain('delegations.manage');
    expect(directorPerms).toContain('memberships.manage');
    expect(directorPerms).not.toContain('*');
  });

  it('forbids delegating owner, super_admin, wildcard, or blank targets', () => {
    expect(isForbiddenDelegationTarget('owner')).toBe(true);
    expect(isForbiddenDelegationTarget('role:owner')).toBe(true);
    expect(isForbiddenDelegationTarget('super_admin')).toBe(true);
    expect(isForbiddenDelegationTarget('role:super_admin')).toBe(true);
    expect(isForbiddenDelegationTarget('*')).toBe(true);
    expect(isForbiddenDelegationTarget('   ')).toBe(true);
    expect(isForbiddenDelegationTarget('attendance.manage')).toBe(false);
    expect(isForbiddenDelegationTarget('role:teacher')).toBe(false);
  });

  it('returns empty permissions for unknown roles and covers every role definition', () => {
    expect(getDefaultPermissionsForRole('unknown_role')).toEqual([]);
    for (const def of SCHOOL_ROLE_DEFINITIONS) {
      expect(def.permissions.length).toBeGreaterThan(0);
    }
  });
});
