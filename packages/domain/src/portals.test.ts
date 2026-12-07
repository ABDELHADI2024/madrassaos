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
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-foreign', 'sub-math')).toBe(false);
    expect(isTeacherAuthorizedForClassSubject(scope, 'cls-foreign', 'sub-math', true)).toBe(true);
  });

  it('blocks draft evaluations and unpublished or foreign-class homeworks for students', () => {
    expect(canStudentViewGrade('draft')).toBe(false);
    expect(canStudentViewGrade('published')).toBe(true);
    expect(canStudentViewGrade('locked')).toBe(true);

    expect(canStudentAccessHomework('cls-1', true, ['cls-1'])).toBe(true);
    expect(canStudentAccessHomework('cls-1', false, ['cls-1'])).toBe(false);
    expect(canStudentAccessHomework('cls-2', true, ['cls-1'])).toBe(false);
  });

  it('normalizes attendance late_minutes and validates grade bounds against maxScore', () => {
    const att = normalizePortalAttendanceEntries([
      { student_id: 's1', status: 'present', late_minutes: 15, note: ' ok ' },
      { student_id: 's2', status: 'late', late_minutes: 10 },
    ]);
    expect(att[0]?.late_minutes).toBe(0);
    expect(att[0]?.note).toBe('ok');
    expect(att[1]?.late_minutes).toBe(10);

    expect(
      validatePortalGradeEntries([{ student_id: 's1', score: 35, special_status: 'numeric' }], 40)
    ).toEqual({ valid: true });
    expect(
      validatePortalGradeEntries([{ student_id: 's1', score: 25, special_status: 'numeric' }], 20)
    ).toEqual({ valid: false, reason: 'SCORE_OUT_OF_RANGE' });
    expect(
      validatePortalGradeEntries([{ student_id: 's1', score: 10, special_status: 'absent' }], 20)
    ).toEqual({ valid: false, reason: 'NON_NUMERIC_STATUS_REQUIRES_NULL_SCORE' });
  });
});
