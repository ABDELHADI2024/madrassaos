import { describe, expect, it } from 'vitest';
import {
  buildSafeGroupExportCsv,
  canAccessGroup,
  computeGroupConsolidatedTotals,
  GROUP_ROLE_CODES,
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
});
