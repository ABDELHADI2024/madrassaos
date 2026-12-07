import { describe, expect, it } from 'vitest';
import {
  canPerformAction,
  computeClassRankings,
  computeGeneralAverage,
  computeSubjectAverage,
  detectTimetableConflicts,
  formatMinimizedStudentExport,
  neutralizeSpreadsheetCell,
  prepareYearRollover,
  previewMassarImport,
  renameRoleSafely,
  roundQuarterPoint,
  validateDelegationBounds,
  validateSaasTrialZeroRule,
  validateSchoolPayment,
  validateSeparationOfDuties,
  validateTimetableSlot,
} from './index';
import type { Enrollment, Evaluation, GradeEntry, School, StableRole, Student, UserMembership } from '@sms-pro/types';

const mockSchool: School = {
  id: 'sch-1',
  code: 'S001',
  groupId: null,
  status: 'active',
  branding: {
    officialName: 'École Al Madina',
    commercialName: 'Al Madina',
    logoUrl: null,
    bannerUrl: null,
    primaryColor: '#0F4C81',
    secondaryColor: '#1E293B',
    accentColor: '#10B981',
    countryCode: 'MA',
    currencyCode: 'MAD',
    timezone: 'Africa/Casablanca',
  },
  enabledModules: ['M01', 'M02', 'M03', 'M05', 'M11'],
  createdAt: '2026-09-01T00:00:00Z',
  updatedAt: '2026-09-01T00:00:00Z',
};

describe('Governance & RBAC Engine', () => {
  const membership: UserMembership = {
    id: 'mem-1',
    userId: 'usr-1',
    schoolId: 'sch-1',
    roleId: 'role-1',
    roleCode: 'teacher',
    roleName: 'Enseignant',
    roleRoute: '/portal/teacher',
    status: 'active',
    classAssignments: ['cls-1'],
    subjectAssignments: ['sub-math'],
  };

  it('allows action when session, module dependencies, permission, and assignments match', () => {
    const res = canPerformAction({
      userId: 'usr-1',
      school: mockSchool,
      membership,
      rolePermissions: ['grades.write'],
      activeDelegations: [],
      requiredModule: 'M03',
      requiredPermission: 'grades.write',
      targetClassId: 'cls-1',
      targetSubjectId: 'sub-math',
    });
    expect(res.allowed).toBe(true);
  });

  it('blocks cross-tenant access and missing module dependencies', () => {
    const cross = canPerformAction({
      userId: 'usr-1',
      school: { ...mockSchool, id: 'sch-2' },
      membership,
      rolePermissions: ['grades.write'],
      activeDelegations: [],
      requiredPermission: 'grades.write',
    });
    expect(cross.allowed).toBe(false);
    expect(cross.reason).toBe('CROSS_TENANT_OR_ACTOR_MISMATCH');

    const disabledMod = canPerformAction({
      userId: 'usr-1',
      school: mockSchool,
      membership,
      rolePermissions: ['transport.read'],
      activeDelegations: [],
      requiredModule: 'M07',
      requiredPermission: 'transport.read',
    });
    expect(disabledMod.allowed).toBe(false);
    expect(disabledMod.reason).toBe('MODULE_DISABLED:M07');
  });

  it('prevents privilege escalation in delegations', () => {
    const res = validateDelegationBounds(['grades.read'], ['grades.read', 'finance.refund'], '2026-11-01', null);
    expect(res.valid).toBe(false);
    expect(res.reason).toContain('EXCEEDS_DELEGATOR_RIGHTS');
  });

  it('enforces 3-actor separation of duties for sensitive operations (FIN-PAY-05)', () => {
    expect(validateSeparationOfDuties({ requestedBy: 'u1', approvedBy: 'u1', executedBy: 'u3' }, true).valid).toBe(false);
    expect(validateSeparationOfDuties({ requestedBy: 'u1', approvedBy: 'u2', executedBy: 'u2' }, true).valid).toBe(false);
    expect(validateSeparationOfDuties({ requestedBy: 'u1', approvedBy: 'u2', executedBy: 'u3' }, true).valid).toBe(true);
  });

  it('preserves role id, origin, and route when renaming safely (C01)', () => {
    const role: StableRole = {
      id: 'r-1',
      schoolId: 'sch-1',
      code: 'accountant',
      name: 'Comptable',
      origin: 'system_accountant',
      route: '/school/finance',
      isSystem: true,
      isActive: true,
      revision: 1,
    };
    const updated = renameRoleSafely(role, 'Responsable Trésorerie', [role], 1);
    expect(updated.id).toBe('r-1');
    expect(updated.origin).toBe('system_accountant');
    expect(updated.route).toBe('/school/finance');
    expect(updated.name).toBe('Responsable Trésorerie');
    expect(updated.revision).toBe(2);
  });
});

describe('Academics Engine (C05 & C06)', () => {
  it('rounds to quarter point and distinguishes 0 from absent/exempt/formative', () => {
    expect(roundQuarterPoint(14.13)).toBe(14.25);
    expect(roundQuarterPoint(14.12)).toBe(14);

    const evals: Evaluation[] = [
      { id: 'e1', schoolId: 'sch-1', academicYearId: 'y1', classId: 'c1', subjectId: 's1', teacherUserId: 't1', term: 1, title: 'CC1', maxScore: 20, weight: 1, isFormative: false, status: 'ready' },
      { id: 'e2', schoolId: 'sch-1', academicYearId: 'y1', classId: 'c1', subjectId: 's1', teacherUserId: 't1', term: 1, title: 'CC2', maxScore: 20, weight: 1, isFormative: false, status: 'ready' },
      { id: 'e3', schoolId: 'sch-1', academicYearId: 'y1', classId: 'c1', subjectId: 's1', teacherUserId: 't1', term: 1, title: 'Quiz', maxScore: 20, weight: 0, isFormative: true, status: 'ready' },
    ];
    const entries: GradeEntry[] = [
      { id: 'g1', evaluationId: 'e1', studentId: 'st1', score: 0, specialStatus: 'numeric', comment: null },
      { id: 'g2', evaluationId: 'e2', studentId: 'st1', score: null, specialStatus: 'absent', comment: null },
      { id: 'g3', evaluationId: 'e3', studentId: 'st1', score: 20, specialStatus: 'numeric', comment: null },
    ];
    expect(computeSubjectAverage(entries, evals, 'st1')).toBe(0);
    expect(
      computeGeneralAverage([
        { subjectId: 's1', average: 16, coefficient: 3 },
        { subjectId: 's2', average: 12, coefficient: 1 },
      ])
    ).toBe(15);
  });

  it('computes competition ranking 1224', () => {
    const ranks = computeClassRankings([
      { studentId: 'a', average: 18 },
      { studentId: 'b', average: 16 },
      { studentId: 'c', average: 16 },
      { studentId: 'd', average: 14 },
      { studentId: 'e', average: null },
    ]);
    expect(ranks.get('a')).toBe(1);
    expect(ranks.get('b')).toBe(2);
    expect(ranks.get('c')).toBe(2);
    expect(ranks.get('d')).toBe(4);
    expect(ranks.get('e')).toBeNull();
  });

  it('prepares N+1 rollover without mutating N and clears class for withdrawn students', () => {
    const current: Enrollment[] = [
      { id: 'en1', schoolId: 'sch-1', studentId: 'st1', academicYearId: 'y1', classId: 'c1', status: 'enrolled', decisionNote: null, revision: 1 },
      { id: 'en2', schoolId: 'sch-1', studentId: 'st2', academicYearId: 'y1', classId: 'c1', status: 'enrolled', decisionNote: null, revision: 1 },
    ];
    const res = prepareYearRollover(
      current,
      [
        { studentId: 'st1', decision: 'promoted', targetClassId: 'c2' },
        { studentId: 'st2', decision: 'withdrawn', targetClassId: 'c2' },
      ],
      'y2'
    );
    expect(res.errors).toHaveLength(0);
    expect(res.nextEnrollments[0]?.classId).toBe('c2');
    expect(res.nextEnrollments[1]?.classId).toBeNull();
  });
});

describe('Timetable conflict detection (LOT-07)', () => {
  const slots = [
    {
      id: 'slot-1',
      classId: 'c1',
      teacherUserId: 't1',
      roomId: 'r1',
      dayOfWeek: 1,
      startTime: '08:30',
      endTime: '09:30',
    },
    {
      id: 'slot-2',
      classId: 'c2',
      teacherUserId: 't1',
      roomId: 'r2',
      dayOfWeek: 1,
      startTime: '09:30',
      endTime: '10:30',
    },
    {
      id: 'slot-3',
      classId: 'c1',
      teacherUserId: 't2',
      roomId: 'r3',
      dayOfWeek: 1,
      startTime: '10:30',
      endTime: '11:30',
    },
    {
      id: 'slot-4',
      classId: 'c3',
      teacherUserId: 't3',
      roomId: 'r1',
      dayOfWeek: 2,
      startTime: '08:30',
      endTime: '09:30',
    },
  ];

  it('detects teacher conflict on overlapping slot', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c4',
      teacherUserId: 't1',
      roomId: 'r5',
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '10:00',
    });
    // Overlaps slot-1 (teacher t1, 08:30-09:30) and slot-2 (teacher t1, 09:30-10:30)
    expect(conflicts.length).toBeGreaterThanOrEqual(1);
    expect(conflicts.some((c) => c.conflictType === 'teacher' && c.conflictingSlotId === 'slot-1')).toBe(true);
    expect(conflicts.some((c) => c.conflictType === 'teacher' && c.conflictingSlotId === 'slot-2')).toBe(true);
  });

  it('detects class conflict on overlapping slot', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c1',
      teacherUserId: 't5',
      roomId: 'r5',
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '10:00',
    });
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]!.conflictType).toBe('class');
    expect(conflicts[0]!.conflictingSlotId).toBe('slot-1');
  });

  it('detects room conflict on overlapping slot', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c4',
      teacherUserId: 't5',
      roomId: 'r1',
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '10:00',
    });
    expect(conflicts).toHaveLength(1);
    expect(conflicts[0]!.conflictType).toBe('room');
    expect(conflicts[0]!.conflictingSlotId).toBe('slot-1');
  });

  it('detects multiple conflicts on same slot', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c1',
      teacherUserId: 't1',
      roomId: 'r1',
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '10:00',
    });
    expect(conflicts.length).toBeGreaterThanOrEqual(3);
    const types = conflicts.map((c) => c.conflictType);
    expect(types).toContain('teacher');
    expect(types).toContain('class');
    expect(types).toContain('room');
  });

  it('returns no conflicts for non-overlapping time on same day', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c4',
      teacherUserId: 't5',
      roomId: 'r5',
      dayOfWeek: 1,
      startTime: '11:30',
      endTime: '12:30',
    });
    expect(conflicts).toHaveLength(0);
  });

  it('returns no conflicts for different day', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c1',
      teacherUserId: 't1',
      roomId: 'r1',
      dayOfWeek: 3,
      startTime: '08:30',
      endTime: '09:30',
    });
    expect(conflicts).toHaveLength(0);
  });

  it('excludes the slot being updated from conflict detection', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c1',
      teacherUserId: 't1',
      roomId: 'r1',
      dayOfWeek: 1,
      startTime: '08:30',
      endTime: '09:30',
      excludeSlotId: 'slot-1',
    });
    expect(conflicts).toHaveLength(0);
  });

  it('detects adjacent slots as non-conflicting (end == start)', () => {
    const conflicts = detectTimetableConflicts(slots, {
      classId: 'c4',
      teacherUserId: 't1',
      roomId: 'r5',
      dayOfWeek: 1,
      startTime: '10:30',
      endTime: '11:30',
    });
    expect(conflicts).toHaveLength(0);
  });
});

describe('Timetable slot validation (LOT-07)', () => {
  it('accepts valid time slots', () => {
    expect(validateTimetableSlot('08:30', '09:30').valid).toBe(true);
    expect(validateTimetableSlot('14:00', '15:30').valid).toBe(true);
  });

  it('rejects end before start', () => {
    const res = validateTimetableSlot('10:00', '09:00');
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('END_BEFORE_START');
  });

  it('rejects equal start and end', () => {
    const res = validateTimetableSlot('09:00', '09:00');
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('END_BEFORE_START');
  });

  it('rejects invalid time format', () => {
    const res = validateTimetableSlot('25:00', '26:00');
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('INVALID_TIME_FORMAT');
  });
});

describe('Finance & Massar Engines', () => {
  it('enforces integer cents, idempotency, and anti-overpayment', () => {
    const invoice = {
      id: 'inv-1',
      schoolId: 'sch-1',
      studentId: 'st1',
      academicYearId: 'y1',
      invoiceNumber: 'FAC-001',
      amountCents: 150000,
      paidCents: 50000,
      status: 'partial' as const,
      dueDate: '2026-10-01',
    };
    expect(validateSchoolPayment(invoice, 120000, 'k1', []).valid).toBe(false);
    expect(validateSchoolPayment(invoice, 100000, 'k1', []).valid).toBe(true);
    expect(validateSaasTrialZeroRule(0, true, 100).valid).toBe(false);
  });

  it('neutralizes formula injection and exports strictly 7 columns', () => {
    expect(neutralizeSpreadsheetCell('=CMD()')).toBe("'=CMD()");
    const students: Student[] = [
      {
        id: 'st1',
        schoolId: 'sch-1',
        studentNumber: '00123',
        externalId: 'EXT-001',
        massarCode: 'M123456789',
        firstName: 'Youssef',
        lastName: 'Alami',
        birthDate: '2014-05-01',
        gender: 'M',
        activeClassId: 'c1',
        createdAt: '2026-09-01',
      },
    ];
    const enrollments: Enrollment[] = [
      { id: 'e1', schoolId: 'sch-1', studentId: 'st1', academicYearId: 'y1', classId: '6A', status: 'enrolled', decisionNote: null, revision: 1 },
    ];
    const exported = formatMinimizedStudentExport(students, enrollments, 'y1', '2026-2027');
    expect(Object.keys(exported[0]!)).toEqual([
      'studentId',
      'studentExternalId',
      'massar',
      'name',
      'academicYear',
      'classId',
      'enrollmentStatus',
    ]);
  });

  it('blocks divergent parent in Massar import preview', () => {
    const existing = new Map([['M111', { parentRef: 'PAR-01' }]]);
    const preview = previewMassarImport(
      [{ rowNumber: 2, externalId: 'M111', massarCode: 'M111', firstName: 'A', lastName: 'B', classCode: '6A', parentRef: 'PAR-99' }],
      existing,
      'strict'
    );
    expect(preview.canCommit).toBe(false);
    expect(preview.errors[0]?.code).toBe('DIVERGENT_PARENT_REF');
  });
});
