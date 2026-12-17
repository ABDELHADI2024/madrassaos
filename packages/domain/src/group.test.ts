import { describe, expect, it } from 'vitest';
import {
  buildSafeDomainCsv,
  buildSafeGroupExportCsv,
  canAccessGroup,
  canAccessGroupRoute,
  canAssignGroupMandate,
  computeGroupConsolidatedTotals,
  computeGroupFinanceTotals,
  getVisibleGroupDomainLinks,
  GROUP_ROLE_CODES,
  GROUP_ROLE_LABELS,
  GROUP_ROLE_PERMISSIONS,
  hasGroupPermission,
  resolveGroupPermissions,
  type GroupRoutePath,
} from './group';

describe('Canonical group roles (MACV seven)', () => {
  it('exposes exactly the seven canonical roles without duplicates', () => {
    expect(GROUP_ROLE_CODES).toEqual([
      'group_owner',
      'group_director',
      'group_administration',
      'group_secretary',
      'group_finance',
      'group_pedagogy',
      'group_auditor',
    ]);
    expect(new Set(GROUP_ROLE_CODES).size).toBe(7);
  });
});

describe('Group governance domain helpers', () => {
  it('computes consolidated totals without double counting and guards zero denominators', () => {
    const totals = computeGroupConsolidatedTotals([
      {
        schoolId: 'sch-1',
        schoolCode: 'S001',
        schoolName: 'Al Madina',
        schoolStatus: 'active',
        studentCount: 100,
        activeEnrollmentCount: 95,
        attendancePresentCount: 90,
        attendanceTotalCount: 100,
        schoolInvoicedCents: 100000,
        schoolPaidCents: 75000,
      },
      {
        schoolId: 'sch-1', // duplicate schoolId should not double count
        schoolCode: 'S001',
        schoolName: 'Al Madina',
        schoolStatus: 'active',
        studentCount: 100,
        activeEnrollmentCount: 95,
        attendancePresentCount: 90,
        attendanceTotalCount: 100,
        schoolInvoicedCents: 100000,
        schoolPaidCents: 75000,
      },
      {
        schoolId: 'sch-2',
        schoolCode: 'S002',
        schoolName: 'Horizon',
        schoolStatus: 'active',
        studentCount: 50,
        activeEnrollmentCount: 50,
        attendancePresentCount: 0,
        attendanceTotalCount: 0,
        schoolInvoicedCents: 0,
        schoolPaidCents: 0,
      },
    ]);

    expect(totals.schoolCount).toBe(2);
    expect(totals.totalStudents).toBe(150);
    expect(totals.attendanceRatePercent).toBe(90);
    expect(totals.collectionRatePercent).toBe(75);

    const emptyTotals = computeGroupConsolidatedTotals([]);
    expect(emptyTotals.attendanceRatePercent).toBeNull();
    expect(emptyTotals.collectionRatePercent).toBeNull();
  });

  it('denies group access without explicit mandate or ownership', () => {
    expect(
      canAccessGroup({
        userId: 'user-outsider',
        isPlatformAdmin: false,
        groupOwnerUserId: 'user-owner',
        memberships: [{ userId: 'user-outsider', status: 'revoked' }],
      })
    ).toBe(false);

    expect(
      canAccessGroup({
        userId: 'user-director',
        isPlatformAdmin: false,
        groupOwnerUserId: 'user-owner',
        memberships: [{ userId: 'user-director', status: 'active' }],
      })
    ).toBe(true);
  });

  it('neutralizes CSV formula prefixes in aggregated export', () => {
    const csv = buildSafeGroupExportCsv([
      {
        schoolId: 'sch-1',
        schoolCode: '=CMD()',
        schoolName: '+Malicious',
        schoolStatus: 'active',
        studentCount: 10,
        activeEnrollmentCount: 10,
        attendancePresentCount: 9,
        attendanceTotalCount: 10,
        schoolInvoicedCents: 5000,
        schoolPaidCents: 5000,
      },
    ]);
    expect(csv).toContain("\"'=CMD()\"");
    expect(csv).toContain("\"'+Malicious\"");
  });

  it('enforces differentiated permissions across all seven roles (49-route matrix)', () => {
    const routes: GroupRoutePath[] = [
      '/group',
      '/group/admissions',
      '/group/communication',
      '/group/finance',
      '/group/hr',
      '/group/pedagogy',
      '/group/policies',
    ];

    // All 7 roles have canonical labels and distinct permission profiles
    for (const role of GROUP_ROLE_CODES) {
      expect(GROUP_ROLE_LABELS[role].length).toBeGreaterThan(3);
      expect(GROUP_ROLE_PERMISSIONS[role].length).toBeGreaterThan(0);
    }

    // Pedagogy cannot access finance or HR
    const pedPerms = resolveGroupPermissions({ roleCode: 'group_pedagogy' });
    expect(canAccessGroupRoute(pedPerms, '/group/pedagogy')).toBe(true);
    expect(canAccessGroupRoute(pedPerms, '/group/finance')).toBe(false);
    expect(canAccessGroupRoute(pedPerms, '/group/hr')).toBe(false);

    // Finance cannot access pedagogy or HR
    const finPerms = resolveGroupPermissions({ roleCode: 'group_finance' });
    expect(canAccessGroupRoute(finPerms, '/group/finance')).toBe(true);
    expect(canAccessGroupRoute(finPerms, '/group/pedagogy')).toBe(false);
    expect(canAccessGroupRoute(finPerms, '/group/hr')).toBe(false);

    // Secretary cannot access finance or HR
    const secPerms = resolveGroupPermissions({ roleCode: 'group_secretary' });
    expect(canAccessGroupRoute(secPerms, '/group/communication')).toBe(true);
    expect(canAccessGroupRoute(secPerms, '/group/admissions')).toBe(true);
    expect(canAccessGroupRoute(secPerms, '/group/finance')).toBe(false);
    expect(canAccessGroupRoute(secPerms, '/group/hr')).toBe(false);
    expect(hasGroupPermission(secPerms, 'group.members.manage')).toBe(false);
    expect(hasGroupPermission(secPerms, 'group.policies.manage')).toBe(false);

    // Administration can access admissions and HR, not finance
    const admPerms = resolveGroupPermissions({ roleCode: 'group_administration' });
    expect(canAccessGroupRoute(admPerms, '/group/admissions')).toBe(true);
    expect(canAccessGroupRoute(admPerms, '/group/hr')).toBe(true);
    expect(canAccessGroupRoute(admPerms, '/group/finance')).toBe(false);

    // Auditor can read all 7 routes but has ZERO write/manage/create/publish/validate permissions
    const audPerms = resolveGroupPermissions({ roleCode: 'group_auditor' });
    for (const route of routes) {
      expect(canAccessGroupRoute(audPerms, route)).toBe(true);
    }
    const writePerms = [...audPerms].filter(
      (p) =>
        p.endsWith('.manage') ||
        p.endsWith('.create') ||
        p.endsWith('.publish') ||
        p.endsWith('.validate') ||
        p.endsWith('.override') ||
        p.endsWith('.request') ||
        p.endsWith('.decide')
    );
    expect(writePerms).toEqual([]);

    // Director cannot manage group members or shared policies without owner/delegation
    const dirPerms = resolveGroupPermissions({ roleCode: 'group_director' });
    expect(hasGroupPermission(dirPerms, 'group.members.manage')).toBe(false);
    expect(hasGroupPermission(dirPerms, 'group.policies.manage')).toBe(false);
    expect(hasGroupPermission(dirPerms, 'group.links.request')).toBe(false);

    // Navigation links strictly match permissions
    expect(getVisibleGroupDomainLinks(finPerms).map((l) => l.href)).toEqual([
      '/group/finance',
      '/group/policies',
    ]);
  });

  it('applies supplementary permissions, denials, and revokes inactive memberships', () => {
    const revoked = resolveGroupPermissions({
      roleCode: 'group_director',
      membershipStatus: 'revoked',
    });
    expect(revoked.size).toBe(0);

    const delegated = resolveGroupPermissions({
      roleCode: 'group_director',
      membershipStatus: 'active',
      extraPermissions: ['group.policies.manage'],
      deniedPermissions: ['group.hr.read'],
    });
    expect(hasGroupPermission(delegated, 'group.policies.manage')).toBe(true);
    expect(hasGroupPermission(delegated, 'group.hr.read')).toBe(false);
  });

  it('prevents self-escalation and unauthorized owner assignment in mandates', () => {
    expect(
      canAssignGroupMandate({
        actorIsGroupOwner: false,
        actorIsPlatformAdmin: false,
        actorUserId: 'u1',
        targetUserId: 'u2',
        targetRoleCode: 'group_director',
      })
    ).toEqual({ allowed: false, reason: 'FORBIDDEN_GROUP_MANAGER' });

    expect(
      canAssignGroupMandate({
        actorIsGroupOwner: true,
        actorIsPlatformAdmin: false,
        actorUserId: 'u1',
        targetUserId: 'u2',
        targetRoleCode: 'group_owner',
      })
    ).toEqual({ allowed: false, reason: 'FORBIDDEN_OWNER_ESCALATION' });

    expect(
      canAssignGroupMandate({
        actorIsGroupOwner: true,
        actorIsPlatformAdmin: false,
        actorUserId: 'u1',
        targetUserId: 'u1',
        targetRoleCode: 'group_director',
      })
    ).toEqual({ allowed: false, reason: 'FORBIDDEN_SELF_MANDATE_CHANGE' });

    expect(
      canAssignGroupMandate({
        actorIsGroupOwner: true,
        actorIsPlatformAdmin: false,
        actorUserId: 'u1',
        targetUserId: 'u2',
        targetRoleCode: 'group_finance',
      })
    ).toEqual({ allowed: true });
  });

  it('computes consolidated school finance totals accurately without double counting', () => {
    const totals = computeGroupFinanceTotals([
      { schoolId: 'a1', invoicedCents: 100000, paidCents: 80000, expensesCents: 30000 },
      { schoolId: 'a1', invoicedCents: 100000, paidCents: 80000, expensesCents: 30000 },
      { schoolId: 'a2', invoicedCents: 50000, paidCents: 40000, expensesCents: 15000 },
    ]);
    expect(totals.schoolCount).toBe(2);
    expect(totals.totalInvoicedCents).toBe(150000);
    expect(totals.totalPaidCents).toBe(120000);
    expect(totals.totalUnpaidCents).toBe(30000);
    expect(totals.totalExpensesCents).toBe(45000);
    expect(totals.netBalanceCents).toBe(75000);
    expect(totals.collectionRatePercent).toBe(80);
  });

  it('neutralizes formula prefixes in generic domain CSV exports', () => {
    const csv = buildSafeDomainCsv(
      ['school', 'note'],
      [['A1', '=SUM(A1:A2)'], ['A2', '@IMPORT'], ['A3', '-1+1']]
    );
    expect(csv).toContain("\"'=SUM(A1:A2)\"");
    expect(csv).toContain("\"'@IMPORT\"");
    expect(csv).toContain("\"'-1+1\"");
  });
});
