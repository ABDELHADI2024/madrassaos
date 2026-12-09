import { describe, expect, it } from 'vitest';
import {
  computeClassRankings,
  computeGeneralAverage,
  computeSubjectAverage,
  computeCanonicalContentHash,
  roundQuarterPoint,
} from './academics';
import type { Evaluation, GradeEntry } from '@sms-pro/types';

const evaluation = (over: Partial<Evaluation>): Evaluation => ({
  id: 'eval-1',
  schoolId: 'sch-1',
  academicYearId: 'year-1',
  classId: 'cls-1',
  subjectId: 'sub-1',
  teacherUserId: 'tea-1',
  term: 1,
  title: 'Devoir',
  maxScore: 20,
  weight: 1,
  isFormative: false,
  status: 'locked',
  ...over,
});

const entry = (over: Partial<GradeEntry>): GradeEntry => ({
  id: 'ge-1',
  evaluationId: 'eval-1',
  studentId: 'stu-1',
  score: null,
  specialStatus: 'numeric',
  comment: null,
  ...over,
});

describe('Bulletin computations (EC-016, known values)', () => {
  it('rounds to the quarter point on the /20 scale', () => {
    expect(roundQuarterPoint(10.1)).toBe(10);
    expect(roundQuarterPoint(10.13)).toBe(10.25);
    expect(roundQuarterPoint(10.37)).toBe(10.25);
    expect(roundQuarterPoint(10.38)).toBe(10.5);
  });

  it('computes a weighted subject average normalized to /20', () => {
    const evals = [
      evaluation({ id: 'e1', maxScore: 20, weight: 1 }),          // 12/20 -> 12
      evaluation({ id: 'e2', maxScore: 40, weight: 2 }),          // 30/40 -> 15, weight 2
    ];
    const entries = [
      entry({ evaluationId: 'e1', score: 12 }),
      entry({ evaluationId: 'e2', score: 30 }),
    ];
    // (12*1 + 15*2) / 3 = 14
    expect(computeSubjectAverage(entries, evals, 'stu-1')).toBe(14);
  });

  it('includes a numeric zero and excludes absent/exempt/formative/zero-weight', () => {
    const evals = [
      evaluation({ id: 'e1', weight: 1 }),
      evaluation({ id: 'e2', weight: 1 }),
      evaluation({ id: 'e3', weight: 1 }),
      evaluation({ id: 'e4', weight: 0 }),
      evaluation({ id: 'e5', weight: 1, isFormative: true }),
    ];
    const entries = [
      entry({ evaluationId: 'e1', score: 0 }),
      entry({ evaluationId: 'e2', score: null, specialStatus: 'absent' }),
      entry({ evaluationId: 'e3', score: 10 }),
      entry({ evaluationId: 'e4', score: 20 }),
      entry({ evaluationId: 'e5', score: 20 }),
    ];
    expect(computeSubjectAverage(entries, evals, 'stu-1')).toBe(5);
  });

  it('computes the coefficient-weighted general average', () => {
    // (10*2 + 15*1) / 3 = 11.666... -> 11.75 (quarter point)
    expect(
      computeGeneralAverage([
        { subjectId: 'sub-1', average: 10, coefficient: 2 },
        { subjectId: 'sub-2', average: 15, coefficient: 1 },
      ])
    ).toBe(11.75);
    expect(computeGeneralAverage([{ subjectId: 'sub-1', average: null, coefficient: 2 }])).toBeNull();
  });

  it('ranks with standard competition ranking (1, 2, 2, 4)', () => {
    const rankings = computeClassRankings([
      { studentId: 'a', average: 14 },
      { studentId: 'b', average: 12 },
      { studentId: 'c', average: 12 },
      { studentId: 'd', average: null },
      { studentId: 'e', average: 9 },
    ]);
    expect(rankings.get('a')).toBe(1);
    expect(rankings.get('b')).toBe(2);
    expect(rankings.get('c')).toBe(2);
    expect(rankings.get('e')).toBe(4);
    expect(rankings.get('d')).toBeNull();
  });

  it('produces a deterministic content hash for identical payloads', () => {
    const payload = { a: 1, b: 'x' };
    expect(computeCanonicalContentHash(payload)).toBe(computeCanonicalContentHash({ b: 'x', a: 1 }));
    expect(computeCanonicalContentHash(payload)).not.toBe(computeCanonicalContentHash({ a: 2, b: 'x' }));
  });
});
