import { describe, expect, it } from 'vitest';
import { computeEffectivePermissions, hasEffectivePermission } from './rbac-core';

describe('Server RBAC effective permission resolver', () => {
  const now = new Date('2026-12-07T10:00:00.000Z');

  it('grants wildcard to platform admin and school owner', () => {
    const adminPerms = computeEffectivePermissions({
      isPlatformAdmin: true,
      isOwner: false,
      roleCodes: [],
      rolePermissions: [],
      delegations: [],
      now,
    });
    expect(hasEffectivePermission(adminPerms, 'finance.approve')).toBe(true);

    const ownerPerms = computeEffectivePermissions({
      isPlatformAdmin: false,
      isOwner: true,
      roleCodes: [],
      rolePermissions: [],
      delegations: [],
      now,
    });
    expect(hasEffectivePermission(ownerPerms, 'delegations.manage')).toBe(true);
  });

  it('enforces role permissions and denies unlisted permissions', () => {
    const secretaryPerms = computeEffectivePermissions({
      isPlatformAdmin: false,
      isOwner: false,
      roleCodes: ['secretary'],
      rolePermissions: ['students.read', 'students.write', 'admissions.manage'],
      delegations: [],
      now,
    });

    expect(hasEffectivePermission(secretaryPerms, 'admissions.manage')).toBe(true);
    expect(hasEffectivePermission(secretaryPerms, 'finance.approve')).toBe(false);
  });

  it('applies active non-expired delegations and ignores expired, pending, or future delegations', () => {
    const effective = computeEffectivePermissions({
      isPlatformAdmin: false,
      isOwner: false,
      roleCodes: ['teacher'],
      rolePermissions: ['grades.write'],
      delegations: [
        {
          status: 'active',
          starts_at: '2026-12-07T08:00:00.000Z',
          ends_at: '2026-12-08T08:00:00.000Z',
          granted_permissions: ['attendance.manage'],
        },
        {
          status: 'active',
          starts_at: '2026-12-05T08:00:00.000Z',
          ends_at: '2026-12-06T08:00:00.000Z', // expired
          granted_permissions: ['finance.approve'],
        },
        {
          status: 'pending',
          starts_at: '2026-12-07T08:00:00.000Z',
          ends_at: '2026-12-08T08:00:00.000Z',
          granted_permissions: ['memberships.manage'],
        },
        {
          status: 'active',
          starts_at: '2026-12-09T08:00:00.000Z', // future
          ends_at: '2026-12-10T08:00:00.000Z',
          granted_permissions: ['grades.validate'],
        },
      ],
      now,
    });

    expect(hasEffectivePermission(effective, 'grades.write')).toBe(true);
    expect(hasEffectivePermission(effective, 'attendance.manage')).toBe(true);
    expect(hasEffectivePermission(effective, 'finance.approve')).toBe(false);
    expect(hasEffectivePermission(effective, 'memberships.manage')).toBe(false);
    expect(hasEffectivePermission(effective, 'grades.validate')).toBe(false);
  });

  it('blocks privilege escalation via wildcard or owner in delegations', () => {
    const effective = computeEffectivePermissions({
      isPlatformAdmin: false,
      isOwner: false,
      roleCodes: ['staff'],
      rolePermissions: ['students.read'],
      delegations: [
        {
          status: 'active',
          starts_at: '2026-12-07T08:00:00.000Z',
          ends_at: '2026-12-08T08:00:00.000Z',
          granted_permissions: ['*', 'owner', 'super_admin', 'documents.manage'],
        },
      ],
      now,
    });

    expect(hasEffectivePermission(effective, 'documents.manage')).toBe(true);
    expect(hasEffectivePermission(effective, 'finance.approve')).toBe(false);
  });
});
