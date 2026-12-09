import { describe, expect, it } from 'vitest';
import {
  canStudentAccessHomework,
  canStudentViewGrade,
  isTeacherAuthorizedForClassSubject,
  normalizePortalAttendanceEntries,
  resolveTeacherClassScope,
  validatePortalGradeEntries,
} from './portals';

describe('LOT-10 Teacher & Student Portals Domain', () => {
  it('resolves teacher class/subject scope from all assignment sources including homeroom without timetable slots', () => {
    const scope = resolveTeacherClassScope({
      membershipClassIds: ['cls-1'],
      membershipSubjectIds: ['sub-math'],
      coefficientPairs: [{ classId: 'cls-2', subjectId: 'sub-phys' }],
      timetablePairs: [{ classId: 'cls-1', subjectId: 'sub-fr' }],
      homeroomClassIds: ['cls-3'],
    });

    expect(scope.classIds.sort()).toEqual(['cls-1', 'cls-2', 'cls-3']);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-1', 'sub-math')).toBe(true);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-1', 'sub-fr')).toBe(true);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-2', 'sub-phys')).toBe(true);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-2', 'sub-math')).toBe(false);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-3')).toBe(true);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-4')).toBe(false);
  });

  it('allows management override for class authorization', () => {
    const scope = resolveTeacherClassScope({
      membershipClassIds: [],
      membershipSubjectIds: [],
      coefficientPairs: [],
      timetablePairs: [],
      homeroomClassIds: [],
    });
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-x', 'sub-y', true)).toBe(true);
  });

  it('gates homework access on published flag and class membership', () => {
    expect(canStudentAccessHomework('cls-1', true, ['cls-1'])).toBe(true);
    expect(canStudentAccessHomework('cls-1', false, ['cls-1'])).toBe(false);
    expect(canStudentAccessHomework('cls-2', true, ['cls-1'])).toBe(false);
  });

  it('treats null/undefined publication as denied when coerced by callers to false', () => {
    // App layer must pass is_published === true only; domain receives boolean.
    expect(canStudentAccessHomework('cls-1', Boolean(null), ['cls-1'])).toBe(false);
    expect(canStudentAccessHomework('cls-1', Boolean(undefined), ['cls-1'])).toBe(false);
    expect(canStudentAccessHomework('cls-1', null as unknown as boolean, ['cls-1'])).toBe(false);
  });

  it('only surfaces published or locked grades to students', () => {
    expect(canStudentViewGrade('published')).toBe(true);
    expect(canStudentViewGrade('locked')).toBe(true);
    expect(canStudentViewGrade('draft')).toBe(false);
    expect(canStudentViewGrade(null)).toBe(false);
  });

  it('normalizes late minutes only for late status', () => {
    const rows = normalizePortalAttendanceEntries([
      { student_id: 's1', status: 'present', late_minutes: 12 },
      { student_id: 's2', status: 'late', late_minutes: 7.9 },
    ]);
    expect(rows[0].late_minutes).toBe(0);
    expect(rows[1].late_minutes).toBe(7);
  });

  it('validates grade entry bounds', () => {
    expect(
      validatePortalGradeEntries(
        [{ student_id: 's1', score: 21, special_status: 'numeric' }],
        20
      ).valid
    ).toBe(false);
    expect(
      validatePortalGradeEntries(
        [{ student_id: 's1', score: 15, special_status: 'numeric' }],
        20
      ).valid
    ).toBe(true);
  });
});
