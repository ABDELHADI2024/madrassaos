import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { requireSchoolContext } from '@/lib/school-context';
import { resolveTeacherClassScope, type TeacherAssignmentScope } from '@sms-pro/domain';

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
      timetableError: false,
      roomNames: new Map<string, string>(),
    };
  }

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

  const [{ data: memberships }, { data: coeffRows }, { data: slotRows, error: slotError }, { data: homeroomRows }] = await Promise.all([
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
    ctx.activeYear && authorized ? ctx.db
      .from('timetable_slots')
      .select('id, class_id, subject_id, day_of_week, start_time, end_time, room_id')
      .eq('academic_year_id', ctx.activeYear.id)
      .eq('school_id', currentSchoolId)
      .eq('teacher_user_id', ctx.user.id)
      .order('day_of_week', { ascending: true })
      .order('start_time', { ascending: true }) : { data: [], error: null },
    ctx.db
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

  const scope: TeacherAssignmentScope = resolveTeacherClassScope({
    membershipClassIds,
    membershipSubjectIds,
    coefficientPairs: (coeffRows ?? []).map((r) => ({ classId: r.class_id, subjectId: r.subject_id })),
    timetablePairs: (slotRows ?? []).map((s) => ({ classId: s.class_id, subjectId: s.subject_id })),
    homeroomClassIds: (homeroomRows ?? []).map((c) => c.id),
  });

  const classesQuery = isManagement
    ? ctx.db
        .from('classes')
        .select('id, name, level_name')
        .eq('school_id', currentSchoolId)
        .order('name')
    : scope.classIds.length > 0
      ? ctx.db
          .from('classes')
          .select('id, name, level_name')
          .eq('school_id', currentSchoolId)
          .in('id', scope.classIds)
          .order('name')
      : Promise.resolve({ data: [] });

  const [{ data: classesData }, { data: subjectsData }, { data: roomsData }] = await Promise.all([
    classesQuery,
    ctx.db.from('subjects').select('id, name').eq('school_id', currentSchoolId).order('name'),
    ctx.db.from('rooms').select('id, name').eq('school_id', currentSchoolId),
  ]);

  const assignedClasses = ((classesData ?? []) as TeacherClassSummary[]).sort((a, b) =>
    a.name.localeCompare(b.name, 'fr')
  );
  const assignedSubjects = (subjectsData ?? []) as TeacherSubjectSummary[];
  const roomNames = new Map((roomsData ?? []).map((r) => [r.id, r.name]));

  return {
    ...ctx,
    authorized,
    isManagement,
    scope,
    assignedClasses,
    assignedSubjects,
    slots: (slotRows ?? []) as TeacherSlotSummary[],
    timetableError: Boolean(slotError),
    roomNames,
  };
}
