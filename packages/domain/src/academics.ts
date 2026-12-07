import type {
  Enrollment,
  EnrollmentStatus,
  Evaluation,
  GradeEntry,
} from '@sms-pro/types';

/**
 * C05 Rule: Quarter-point rounding on /20 scale.
 */
export function roundQuarterPoint(value: number): number {
  return Math.round(value * 4) / 4;
}

/**
 * C05 Rule: Computes subject average for a student.
 * - Formative evaluations (isFormative = true or weight = 0) are excluded.
 * - 'absent', 'exempt', 'not_entered' are excluded from divisor (distinct from numeric 0).
 * - Numeric 0 is included as 0.
 * - Normalized to /20 and rounded to quarter point.
 */
export function computeSubjectAverage(
  entries: readonly GradeEntry[],
  evaluations: readonly Evaluation[],
  studentId: string
): number | null {
  const evalMap = new Map(evaluations.map((e) => [e.id, e]));
  let weightedSum = 0;
  let totalWeight = 0;

  for (const entry of entries) {
    if (entry.studentId !== studentId) continue;
    const ev = evalMap.get(entry.evaluationId);
    if (!ev || ev.isFormative || ev.weight <= 0 || ev.maxScore <= 0) continue;
    if (entry.specialStatus !== 'numeric' || entry.score === null) continue;

    const normalized20 = (entry.score / ev.maxScore) * 20;
    weightedSum += normalized20 * ev.weight;
    totalWeight += ev.weight;
  }

  if (totalWeight === 0) return null;
  return roundQuarterPoint(weightedSum / totalWeight);
}

/**
 * C05 Rule: Weighted general average across subjects.
 */
export function computeGeneralAverage(
  subjectAverages: readonly { subjectId: string; average: number | null; coefficient: number }[]
): number | null {
  let sum = 0;
  let coeffSum = 0;

  for (const item of subjectAverages) {
    if (item.average === null || item.coefficient <= 0) continue;
    sum += item.average * item.coefficient;
    coeffSum += item.coefficient;
  }

  if (coeffSum === 0) return null;
  return roundQuarterPoint(sum / coeffSum);
}

/**
 * C05 Rule: Standard competition ranking (1, 2, 2, 4).
 */
export function computeClassRankings(
  students: readonly { studentId: string; average: number | null }[]
): Map<string, number | null> {
  const ranked = students
    .filter((s): s is { studentId: string; average: number } => s.average !== null)
    .sort((a, b) => b.average - a.average);

  const result = new Map<string, number | null>();
  for (const s of students) {
    if (s.average === null) result.set(s.studentId, null);
  }

  let currentRank = 0;
  let lastAvg: number | null = null;
  for (let i = 0; i < ranked.length; i++) {
    const item = ranked[i]!;
    if (lastAvg === null || item.average < lastAvg) {
      currentRank = i + 1;
      lastAvg = item.average;
    }
    result.set(item.studentId, currentRank);
  }

  return result;
}

/**
 * Deterministic canonical hash for report card snapshot idempotency & visa binding.
 */
export function computeCanonicalContentHash(payload: unknown): string {
  const serialized = JSON.stringify(payload, Object.keys(payload as object).sort());
  let hash = 2166136261;
  for (let i = 0; i < serialized.length; i++) {
    hash ^= serialized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a_${(hash >>> 0).toString(16).padStart(8, '0')}`;
}

export interface TimetableSlotInput {
  classId: string;
  teacherUserId: string;
  roomId: string | null;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  excludeSlotId?: string;
}

export interface TimetableConflict {
  conflictType: 'teacher' | 'class' | 'room';
  conflictingSlotId: string;
  conflictingClassId: string;
  conflictingTeacherId: string;
  conflictingRoomId: string | null;
  message: string;
}

/**
 * Detect overlapping timetable slots for a given time window.
 * Two slots overlap if they share the same day and their time intervals intersect.
 */
export function detectTimetableConflicts(
  existingSlots: readonly {
    id: string;
    classId: string;
    teacherUserId: string;
    roomId: string | null;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
  }[],
  input: TimetableSlotInput
): TimetableConflict[] {
  const { classId, teacherUserId, roomId, dayOfWeek, startTime, endTime, excludeSlotId } = input;

  const conflicts: TimetableConflict[] = [];

  for (const slot of existingSlots) {
    if (slot.id === excludeSlotId) continue;
    if (slot.dayOfWeek !== dayOfWeek) continue;

    const overlaps = slot.startTime < endTime && slot.endTime > startTime;
    if (!overlaps) continue;

    if (slot.teacherUserId === teacherUserId) {
      conflicts.push({
        conflictType: 'teacher',
        conflictingSlotId: slot.id,
        conflictingClassId: slot.classId,
        conflictingTeacherId: slot.teacherUserId,
        conflictingRoomId: slot.roomId,
        message: 'Conflit enseignant : déjà affecté sur ce créneau',
      });
    }
    if (slot.classId === classId) {
      conflicts.push({
        conflictType: 'class',
        conflictingSlotId: slot.id,
        conflictingClassId: slot.classId,
        conflictingTeacherId: slot.teacherUserId,
        conflictingRoomId: slot.roomId,
        message: 'Conflit classe : déjà occupée sur ce créneau',
      });
    }
    if (roomId && slot.roomId && slot.roomId === roomId) {
      conflicts.push({
        conflictType: 'room',
        conflictingSlotId: slot.id,
        conflictingClassId: slot.classId,
        conflictingTeacherId: slot.teacherUserId,
        conflictingRoomId: slot.roomId,
        message: 'Conflit salle : déjà occupée sur ce créneau',
      });
    }
  }

  return conflicts;
}

/**
 * Validate that a time slot is well-formed (start before end, same day).
 */
export function validateTimetableSlot(startTime: string, endTime: string): { valid: boolean; reason?: string } {
  const parts = /^(\d{2}):(\d{2})$/;
  const m1 = startTime.match(parts);
  const m2 = endTime.match(parts);

  if (!m1 || !m2) {
    return { valid: false, reason: 'INVALID_TIME_FORMAT' };
  }

  const sh = Number(m1[1]);
  const sm = Number(m1[2]);
  const eh = Number(m2[1]);
  const em = Number(m2[2]);

  if (sh > 23 || sm > 59 || eh > 23 || em > 59) {
    return { valid: false, reason: 'INVALID_TIME_FORMAT' };
  }

  const startMinutes = sh * 60 + sm;
  const endMinutes = eh * 60 + em;

  if (endMinutes <= startMinutes) {
    return { valid: false, reason: 'END_BEFORE_START' };
  }

  return { valid: true };
}

export interface RolloverDecision {
  studentId: string;
  decision: Extract<EnrollmentStatus, 'promoted' | 'retained' | 'transferred' | 'withdrawn'>;
  targetClassId: string | null;
  note?: string;
}

/**
 * C06 Rule: Prepares N+1 enrollments without mutating active year N.
 * Transferred/withdrawn students receive a null class mirror; promoted/retained require a target class.
 */
export function prepareYearRollover(
  currentEnrollments: readonly Enrollment[],
  decisions: readonly RolloverDecision[],
  nextAcademicYearId: string
): { nextEnrollments: Omit<Enrollment, 'id'>[]; errors: string[] } {
  const decisionMap = new Map(decisions.map((d) => [d.studentId, d]));
  const nextEnrollments: Omit<Enrollment, 'id'>[] = [];
  const errors: string[] = [];

  for (const current of currentEnrollments) {
    if (current.status !== 'enrolled') continue;
    const dec = decisionMap.get(current.studentId);
    if (!dec) {
      errors.push(`MISSING_DECISION:${current.studentId}`);
      continue;
    }

    if ((dec.decision === 'promoted' || dec.decision === 'retained') && !dec.targetClassId) {
      errors.push(`TARGET_CLASS_REQUIRED:${current.studentId}`);
      continue;
    }

    const nextClassId =
      dec.decision === 'transferred' || dec.decision === 'withdrawn' ? null : dec.targetClassId;

    nextEnrollments.push({
      schoolId: current.schoolId,
      studentId: current.studentId,
      academicYearId: nextAcademicYearId,
      classId: nextClassId,
      status: dec.decision === 'promoted' || dec.decision === 'retained' ? 'enrolled' : dec.decision,
      decisionNote: dec.note ?? null,
      revision: 1,
    });
  }

  return { nextEnrollments, errors };
}
