import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { requireSchoolContext } from '@/lib/school-context';
import {
  isTeacherAuthorizedForClassSubject,
  resolveTeacherClassScope,
  type TeacherAssignmentScope,
} from '@sms-pro/domain';

export const TEACHER_CLASS_DENIED = 'Classe non affectée à cet enseignant';
export const TEACHER_SUBJECT_DENIED = 'Matière non affectée à cet enseignant';
export const TEACHER_CLASS_OR_SUBJECT_DENIED = 'Classe ou matière non affectée à cet enseignant';

export interface TeacherClassSummary {
  id: string;
  name: string;
  level_name: string | null;
}

export interface TeacherSubjectSummary {
  id: string;
  name: string;
}

export interface TeacherSlotSummary {
  id: string;
  class_id: string;
  subject_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room_id: string | null;
}

export interface TeacherRosterStudent {
  id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
}

export function restrictTeacherScopeToClassIds(
  scope: TeacherAssignmentScope,
  classIds: ReadonlySet<string>
): TeacherAssignmentScope {
  const subjectIdsByClass = new Map<string, Set<string>>();
  for (const [classId, subjects] of scope.subjectIdsByClass) {
    if (classIds.has(classId)) subjectIdsByClass.set(classId, new Set(subjects));
  }
  return {
    classIds: scope.classIds.filter((id) => classIds.has(id)),
    subjectIdsByClass,
    homeroomClassIds: new Set([...scope.homeroomClassIds].filter((id) => classIds.has(id))),
  };
}

export function filterTeacherAssignedSubjects(
  subjects: readonly TeacherSubjectSummary[],
  scope: TeacherAssignmentScope,
  isManagement: boolean
): TeacherSubjectSummary[] {
  if (isManagement) return [...subjects];
  const unrestrictedHomeroom = [...scope.homeroomClassIds].some((classId) => {
    const assigned = scope.subjectIdsByClass.get(classId);
    return !assigned || assigned.size === 0;
  });
  if (unrestrictedHomeroom) return [...subjects];
  const allowed = new Set<string>();
  for (const assigned of scope.subjectIdsByClass.values()) {
    for (const subjectId of assigned) allowed.add(subjectId);
  }
  return subjects.filter((subject) => allowed.has(subject.id));
}

export function resolveTeacherClassSelection(
  assignedClasses: readonly TeacherClassSummary[],
  requestedClassId?: string | null
): { selected: TeacherClassSummary | null; denied: boolean } {
  if (requestedClassId) {
    const selected = assignedClasses.find((cls) => cls.id === requestedClassId) ?? null;
    return { selected, denied: !selected };
  }
  return { selected: assignedClasses[0] ?? null, denied: false };
}

export function teacherCanUseClass(
  assignedClasses: readonly TeacherClassSummary[],
  classId: string
): boolean {
  return Boolean(classId) && assignedClasses.some((cls) => cls.id === classId);
}

export function teacherCanUseClassSubject(
  scope: TeacherAssignmentScope,
  classId: string,
  subjectId: string | null | undefined,
  isManagement: boolean,
  assignedClasses: readonly TeacherClassSummary[]
): boolean {
  if (!teacherCanUseClass(assignedClasses, classId) && !isManagement) return false;
  if (isManagement) return teacherCanUseClass(assignedClasses, classId);
  return isTeacherAuthorizedForClassSubject(scope, classId, subjectId, false);
}

export function mapEnrollmentRoster(
  enrollments: ReadonlyArray<{ students: unknown }> | null | undefined
): TeacherRosterStudent[] {
  return (enrollments ?? [])
    .map((row) => {
      const raw = row.students;
      const student = Array.isArray(raw) ? raw[0] : raw;
      if (!student || typeof student !== 'object') return null;
      const st = student as {
        id?: string;
        first_name?: string;
        last_name?: string;
        student_number?: string | null;
      };
      if (!st.id || !st.first_name || !st.last_name) return null;
      return {
        id: st.id,
        first_name: st.first_name,
        last_name: st.last_name,
        student_number: st.student_number ?? null,
      };
    })
    .filter((student): student is TeacherRosterStudent => student !== null)
    .sort((a, b) => a.last_name.localeCompare(b.last_name, 'fr'));
}

export async function loadTeacherClassRoster(
  db: Awaited<ReturnType<typeof requireSchoolContext>>['db'],
  schoolId: string,
  yearId: string,
  classId: string
): Promise<TeacherRosterStudent[]> {
  const { data: enrollments } = await db
    .from('enrollments')
    .select('student_id, students!inner(id, first_name, last_name, student_number)')
    .eq('school_id', schoolId)
    .eq('academic_year_id', yearId)
    .eq('class_id', classId)
    .in('status', ['enrolled', 'active']);
  return mapEnrollmentRoster(enrollments);
}

export async function enrolledStudentIdsForClass(
  db: Awaited<ReturnType<typeof requireSchoolContext>>['db'],
  schoolId: string,
  yearId: string,
  classId: string
): Promise<Set<string>> {
  const roster = await loadTeacherClassRoster(db, schoolId, yearId, classId);
  return new Set(roster.map((student) => student.id));
}

export async function getTeacherPortalContext(schoolId?: string, yearId?: string) {
  const ctx = await requireSchoolContext(schoolId, yearId, 'read');
  if (!ctx.school) {
    return {
      ...ctx,
      authorized: false,
      isManagement: false,
      scope: resolveTeacherClassScope({}),
      assignedClasses: [] as TeacherClassSummary[],
      assignedSubjects: [] as TeacherSubjectSummary[],
      slots: [] as TeacherSlotSummary[],
      roomNames: new Map<string, string>(),
    };
  }

  await requireSchoolModule('M03', ctx.school.id);

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  const isManagement =
    effective.isPrivileged ||
    effective.roleCodes.some((c) => ['director', 'pedagogic_director', 'school_admin'].includes(c));
  const isTeacher = effective.roleCodes.includes('teacher');
  const authorized = isManagement || isTeacher;

  const currentSchoolId = ctx.school.id;
  const currentYearId = ctx.activeYear?.id;

  const [{ data: memberships }, { data: coeffRows }, { data: slotRows }, { data: homeroomRows }] = await Promise.all([
    ctx.db
      .from('memberships')
      .select('assigned_class_ids, assigned_subject_ids')
      .eq('school_id', currentSchoolId)
      .eq('user_id', ctx.user.id)
      .eq('status', 'active'),
    ctx.db
      .from('class_subject_coefficients')
      .select('class_id, subject_id')
      .eq('school_id', currentSchoolId)
      .eq('teacher_user_id', ctx.user.id),
    ctx.db
      .from('timetable_slots')
      .select('id, class_id, subject_id, day_of_week, start_time, end_time, room_id')
      .eq('school_id', currentSchoolId)
      .eq('teacher_user_id', ctx.user.id)
      .order('day_of_week', { ascending: true })
      .order('start_time', { ascending: true }),
    currentYearId
      ? ctx.db
          .from('classes')
          .select('id, name, level_name')
          .eq('school_id', currentSchoolId)
          .eq('homeroom_teacher_id', ctx.user.id)
          .eq('academic_year_id', currentYearId)
      : ctx.db
          .from('classes')
          .select('id, name, level_name')
          .eq('school_id', currentSchoolId)
          .eq('homeroom_teacher_id', ctx.user.id),
  ]);

  const membershipClassIds = (memberships ?? []).flatMap((m) =>
    Array.isArray(m.assigned_class_ids) ? (m.assigned_class_ids as string[]) : []
  );
  const membershipSubjectIds = (memberships ?? []).flatMap((m) =>
    Array.isArray(m.assigned_subject_ids) ? (m.assigned_subject_ids as string[]) : []
  );

  let scope: TeacherAssignmentScope = resolveTeacherClassScope({
    membershipClassIds,
    membershipSubjectIds,
    coefficientPairs: (coeffRows ?? []).map((r) => ({ classId: r.class_id, subjectId: r.subject_id })),
    timetablePairs: (slotRows ?? []).map((s) => ({ classId: s.class_id, subjectId: s.subject_id })),
    homeroomClassIds: (homeroomRows ?? []).map((c) => c.id),
  });

  const loadAssignedClasses = async (): Promise<TeacherClassSummary[]> => {
    if (isManagement) {
      let query = ctx.db.from('classes').select('id, name, level_name').eq('school_id', currentSchoolId);
      if (currentYearId) query = query.eq('academic_year_id', currentYearId);
      const { data } = await query.order('name');
      return (data ?? []) as TeacherClassSummary[];
    }
    if (scope.classIds.length === 0) return [];
    let query = ctx.db
      .from('classes')
      .select('id, name, level_name')
      .eq('school_id', currentSchoolId)
      .in('id', scope.classIds);
    if (currentYearId) query = query.eq('academic_year_id', currentYearId);
    const { data } = await query.order('name');
    return (data ?? []) as TeacherClassSummary[];
  };

  const [classesData, { data: subjectsData }, { data: roomsData }] = await Promise.all([
    loadAssignedClasses(),
    ctx.db.from('subjects').select('id, name').eq('school_id', currentSchoolId).order('name'),
    ctx.db.from('rooms').select('id, name').eq('school_id', currentSchoolId),
  ]);

  const assignedClasses = [...classesData].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  const visibleClassIds = new Set(assignedClasses.map((cls) => cls.id));
  if (!isManagement) {
    scope = restrictTeacherScopeToClassIds(scope, visibleClassIds);
  }

  const assignedSubjects = filterTeacherAssignedSubjects(
    (subjectsData ?? []) as TeacherSubjectSummary[],
    scope,
    isManagement
  );
  const roomNames = new Map((roomsData ?? []).map((r) => [r.id, r.name]));
  const slots = ((slotRows ?? []) as TeacherSlotSummary[]).filter(
    (slot) => isManagement || visibleClassIds.has(slot.class_id)
  );

  return {
    ...ctx,
    authorized,
    isManagement,
    scope,
    assignedClasses,
    assignedSubjects,
    slots,
    roomNames,
  };
}
