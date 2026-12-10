import { describe, expect, it } from 'vitest';
import { mapRoleCode, resolveMembershipRoles } from './membershipRoles';

describe('resolveMembershipRoles', () => {
  const roles = [
    { id: 'r1', school_id: 's1', code: 'director' },
    { id: 'r2', school_id: 's1', code: 'teacher' },
    { id: 'r3', school_id: 's2', code: 'parent' },
  ];
  it('mappe role_id -> school_roles.code vers les rôles mobiles', () => {
    const out = resolveMembershipRoles(
      [
        { school_id: 's1', role_id: 'r1', status: 'active' },
        { school_id: 's1', role_id: 'r2', status: 'active' },
        { school_id: 's2', role_id: 'r3', status: 'active' },
      ],
      roles
    );
    expect(out).toEqual([
      { school_id: 's1', role: 'staff' },
      { school_id: 's1', role: 'teacher' },
      { school_id: 's2', role: 'parent' },
    ]);
  });
  it("ignore un rôle appartenant à un autre établissement (isolation inter-établissements)", () => {
    expect(resolveMembershipRoles([{ school_id: 's2', role_id: 'r1', status: 'active' }], roles)).toEqual([]);
  });
  it('ignore les memberships inactifs et les rôles inconnus', () => {
    expect(
      resolveMembershipRoles(
        [
          { school_id: 's1', role_id: 'r1', status: 'suspended' },
          { school_id: 's1', role_id: 'zzz', status: 'active' },
        ],
        roles
      )
    ).toEqual([]);
  });
  it('mapRoleCode : tout code non portail devient staff', () => {
    expect(mapRoleCode('finance')).toBe('staff');
    expect(mapRoleCode('student')).toBe('student');
  });
});
