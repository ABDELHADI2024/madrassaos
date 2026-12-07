import { describe, expect, it } from 'vitest';
import {
  buildStudentsExportCsv,
  canTransitionAdmissionStage,
  hasClassCapacity,
  validateAcademicYearDates,
} from './school-admin';

describe('School admin domain helpers', () => {
  it('validates academic year date ordering', () => {
    expect(validateAcademicYearDates('2026-09-01', '2027-06-30')).toEqual({ valid: true });
    expect(validateAcademicYearDates('2027-06-30', '2026-09-01')).toEqual({
      valid: false,
      reason: 'END_BEFORE_START',
    });
  });

  it('enforces class capacity bounds', () => {
    expect(hasClassCapacity(29, 30)).toBe(true);
    expect(hasClassCapacity(30, 30)).toBe(false);
    expect(hasClassCapacity(0, 0)).toBe(false);
  });

  it('enforces admission stage transitions and terminal converted state', () => {
    expect(canTransitionAdmissionStage('submitted', 'reviewing')).toBe(true);
    expect(canTransitionAdmissionStage('rejected', 'reviewing')).toBe(true);
    expect(canTransitionAdmissionStage('converted', 'rejected')).toBe(false);
    expect(canTransitionAdmissionStage('converted', 'reviewing')).toBe(false);
  });

  it('neutralizes CSV formula prefixes in student directory export', () => {
    const csv = buildStudentsExportCsv([
      {
        studentNumber: '=1+1',
        lastName: '+Alami',
        firstName: 'Sara',
        birthDate: '2014-05-10',
        gender: 'F',
        guardianCount: 2,
      },
    ]);
    expect(csv).toContain("\"'=1+1\"");
    expect(csv).toContain("\"'+Alami\"");
  });
});
