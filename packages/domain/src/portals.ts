export interface TeacherAssignmentScope {
  classIds: string[];
  subjectIdsByClass: Map<string, Set<string>>;
  homeroomClassIds: Set<string>;
}

export function resolveTeacherClassScope(params: {
  membershipClassIds?: readonly string[] | null;
  membershipSubjectIds?: readonly string[] | null;
  coefficientPairs?: ReadonlyArray<{ classId: string; subjectId: string }>;
  timetablePairs?: ReadonlyArray<{ classId: string; subjectId: string }>;
  homeroomClassIds?: readonly string[] | null;
}): TeacherAssignmentScope {
  const classSet = new Set<string>();
  const subjectIdsByClass = new Map<string, Set<string>>();
  const homeroomSet = new Set<string>(params.homeroomClassIds ?? []);

  const addPair = (classId: string, subjectId?: string | null) => {
    if (!classId) return;
    classSet.add(classId);
    if (!subjectIdsByClass.has(classId)) {
      subjectIdsByClass.set(classId, new Set<string>());
    }
    if (subjectId) {
      subjectIdsByClass.get(classId)!.add(subjectId);
    }
  };

  for (const cid of params.membershipClassIds ?? []) {
    addPair(cid);
    for (const sid of params.membershipSubjectIds ?? []) {
      addPair(cid, sid);
    }
  }
  for (const pair of params.coefficientPairs ?? []) {
    addPair(pair.classId, pair.subjectId);
  }
  for (const pair of params.timetablePairs ?? []) {
    addPair(pair.classId, pair.subjectId);
  }
  for (const cid of homeroomSet) {
    addPair(cid);
  }

  return {
    classIds: Array.from(classSet),
    subjectIdsByClass,
    homeroomClassIds: homeroomSet,
  };
}

export function isTeacherAuthorizedForClassSubject(
  scope: TeacherAssignmentScope,
  classId: string,
  subjectId?: string | null,
  isManagement = false
): boolean {
  if (isManagement) return true;
  if (!classId || !scope.classIds.includes(classId)) return false;
  if (!subjectId) return true;
  const subjects = scope.subjectIdsByClass.get(classId);
  if (!subjects || subjects.size === 0) {
    return scope.homeroomClassIds.has(classId);
  }
  return subjects.has(subjectId);
}

export function canStudentViewGrade(evaluationStatus: string | null | undefined): boolean {
  return evaluationStatus === 'published' || evaluationStatus === 'locked';
}

/** Strict publication gate: only boolean true grants access (null/undefined/false deny). */
export function canStudentAccessHomework(
  assignmentClassId: string,
  isPublished: boolean | null | undefined,
  studentActiveClassIds: readonly string[]
): boolean {
  return isPublished === true && studentActiveClassIds.includes(assignmentClassId);
}

export interface PortalAttendanceEntryInput {
  student_id: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  late_minutes?: number;
  note?: string | null;
}

export function normalizePortalAttendanceEntries(
  entries: readonly PortalAttendanceEntryInput[]
): PortalAttendanceEntryInput[] {
  return entries.map((e) => ({
    student_id: e.student_id,
    status: e.status,
    late_minutes: e.status === 'late' ? Math.max(0, Math.trunc(e.late_minutes ?? 0)) : 0,
    note: e.note?.trim() || null,
  }));
}

export interface PortalGradeEntryInput {
  student_id: string;
  score: number | null;
  special_status: 'numeric' | 'absent' | 'exempt' | 'not_entered';
  comment?: string | null;
}

export function validatePortalGradeEntries(
  entries: readonly PortalGradeEntryInput[],
  maxScore: number
): { valid: boolean; reason?: string } {
  if (!Number.isFinite(maxScore) || maxScore <= 0) {
    return { valid: false, reason: 'INVALID_MAX_SCORE' };
  }
  for (const e of entries) {
    if (!e.student_id) return { valid: false, reason: 'STUDENT_ID_REQUIRED' };
    if (e.special_status === 'numeric') {
      if (e.score === null || !Number.isFinite(e.score) || e.score < 0 || e.score > maxScore) {
        return { valid: false, reason: 'SCORE_OUT_OF_RANGE' };
      }
    } else if (e.score !== null) {
      return { valid: false, reason: 'NON_NUMERIC_STATUS_REQUIRES_NULL_SCORE' };
    }
  }
  return { valid: true };
}
