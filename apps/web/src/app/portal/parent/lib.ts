import { createSupabaseServerClient } from '@/lib/supabase/server';
import { isModuleSubscribed, selectAuthorizedChild, type AuthorizedParentChild } from '@sms-pro/domain';
import { redirect } from 'next/navigation';

type ParentDb = Awaited<ReturnType<typeof createSupabaseServerClient>>;

type StudentRow = {
  id: string;
  school_id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
  class_id: string | null;
  status?: string | null;
  parent_user_id?: string | null;
  schools?: { name: string; commercial_name: string | null } | { name: string; commercial_name: string | null }[] | null;
};

const INACTIVE_STUDENT_STATUSES = new Set(['withdrawn', 'archived', 'inactive']);

function unwrapOne<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function toAuthorizedChild(st: StudentRow, schoolName?: string | null): AuthorizedParentChild {
  const sch = unwrapOne(st.schools);
  return {
    id: st.id,
    school_id: st.school_id,
    first_name: st.first_name,
    last_name: st.last_name,
    student_number: st.student_number,
    class_id: st.class_id,
    school_name: schoolName ?? sch?.commercial_name ?? sch?.name ?? 'Établissement',
  };
}

function isActiveStudent(st: StudentRow): boolean {
  if (!st.status) return true;
  return !INACTIVE_STUDENT_STATUSES.has(st.status);
}

async function loadLinkedStudents(
  db: ParentDb,
  userId: string
): Promise<StudentRow[]> {
  const seen = new Map<string, StudentRow>();

  const remember = (st: StudentRow | null, expectedSchoolId?: string | null) => {
    if (!st || !isActiveStudent(st)) return;
    if (expectedSchoolId && st.school_id !== expectedSchoolId) return;
    if (!seen.has(st.id)) seen.set(st.id, st);
  };

  const { data: guardianRows, error: guardianError } = await db
    .from('guardians')
    .select('id, school_id')
    .eq('user_id', userId);

  const guardianIds = guardianError ? [] : (guardianRows ?? []).map((g) => g.id);
  const guardianSchoolById = new Map(
    guardianError ? [] : (guardianRows ?? []).map((g) => [g.id, g.school_id as string])
  );

  if (guardianIds.length > 0) {
    const { data: links, error: linksError } = await db
      .from('student_guardians')
      .select(
        'student_id, school_id, guardian_id, students!inner(id, school_id, first_name, last_name, student_number, class_id, status, schools(name, commercial_name))'
      )
      .in('guardian_id', guardianIds);

    if (!linksError) {
      for (const row of links ?? []) {
        const st = unwrapOne(row.students as StudentRow | StudentRow[] | null);
        const linkSchool = (row.school_id as string | undefined) ?? guardianSchoolById.get(row.guardian_id as string);
        remember(st, linkSchool);
      }
    }
  }

  const { data: parentLinked, error: parentLinkedError } = await db
    .from('students')
    .select('id, school_id, first_name, last_name, student_number, class_id, status, parent_user_id, schools(name, commercial_name)')
    .eq('parent_user_id', userId);

  if (!parentLinkedError) {
    for (const st of (parentLinked ?? []) as StudentRow[]) {
      remember(st);
    }
  }

  const { data: relationships, error: relError } = await db
    .from('guardian_relationships')
    .select(
      'student_id, school_id, students!inner(id, school_id, first_name, last_name, student_number, class_id, status, schools(name, commercial_name))'
    )
    .eq('guardian_user_id', userId)
    .eq('is_active', true);

  if (!relError) {
    for (const row of relationships ?? []) {
      const st = unwrapOne(row.students as StudentRow | StudentRow[] | null);
      remember(st, row.school_id as string | undefined);
    }
  }

  return [...seen.values()];
}

async function loadSchoolPortalState(
  db: ParentDb,
  schoolIds: string[],
  isPlatformAdmin: boolean
): Promise<Map<string, { open: boolean; name: string | null }>> {
  const state = new Map<string, { open: boolean; name: string | null }>();
  if (schoolIds.length === 0) return state;

  const { data: schools, error: schoolsError } = await db
    .from('schools')
    .select('id, name, commercial_name, enabled_modules')
    .in('id', schoolIds);

  const schoolById = new Map(
    schoolsError ? [] : (schools ?? []).map((s) => [s.id as string, s])
  );

  for (const schoolId of schoolIds) {
    const school = schoolById.get(schoolId);
    const name = school ? ((school.commercial_name as string | null) ?? (school.name as string | null) ?? null) : null;
    if (isPlatformAdmin) {
      state.set(schoolId, { open: true, name });
      continue;
    }
    if (school) {
      state.set(schoolId, {
        open: isModuleSubscribed(school.enabled_modules as string[] | null, 'M14'),
        name,
      });
      continue;
    }
    const { data: familiesOpen, error: familiesError } = await db.rpc('school_families_available', {
      p_school: schoolId,
    });
    state.set(schoolId, { open: !familiesError && familiesOpen === true, name });
  }

  return state;
}

export async function isParentLinkedToStudent(
  db: ParentDb,
  userId: string,
  schoolId: string,
  studentId: string
): Promise<boolean> {
  const { data: student, error: studentError } = await db
    .from('students')
    .select('id, school_id, parent_user_id, status')
    .eq('id', studentId)
    .eq('school_id', schoolId)
    .maybeSingle();
  if (studentError || !student) return false;
  if (student.status && INACTIVE_STUDENT_STATUSES.has(String(student.status))) return false;
  if (student.parent_user_id === userId) return true;

  const { data: guardians } = await db
    .from('guardians')
    .select('id')
    .eq('user_id', userId)
    .eq('school_id', schoolId);

  const guardianIds = (guardians ?? []).map((g) => g.id);
  if (guardianIds.length > 0) {
    const { data: link } = await db
      .from('student_guardians')
      .select('id, school_id')
      .eq('student_id', studentId)
      .eq('school_id', schoolId)
      .in('guardian_id', guardianIds)
      .limit(1)
      .maybeSingle();
    if (link) return true;
  }

  const { data: relationship } = await db
    .from('guardian_relationships')
    .select('id')
    .eq('student_id', studentId)
    .eq('school_id', schoolId)
    .eq('guardian_user_id', userId)
    .eq('is_active', true)
    .limit(1)
    .maybeSingle();

  return Boolean(relationship);
}

export async function isParentPortalOpenForSchool(
  db: ParentDb,
  schoolId: string,
  isPlatformAdmin: boolean
): Promise<boolean> {
  const state = await loadSchoolPortalState(db, [schoolId], isPlatformAdmin);
  return state.get(schoolId)?.open === true;
}

export async function getParentPortalContext(requestedStudentId?: string) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: isAdminRpc } = await db.rpc('is_platform_admin');
  const isPlatformAdmin = isAdminRpc === true;

  const students = await loadLinkedStudents(db, user.id);
  const schoolIds = [...new Set(students.map((s) => s.school_id))];
  const schoolState = await loadSchoolPortalState(db, schoolIds, isPlatformAdmin);

  const linkedChildren: AuthorizedParentChild[] = students
    .filter((st) => schoolState.get(st.school_id)?.open === true)
    .map((st) => toAuthorizedChild(st, schoolState.get(st.school_id)?.name))
    .sort((a, b) => `${a.last_name} ${a.first_name}`.localeCompare(`${b.last_name} ${b.first_name}`, 'fr'));

  const { selected, unauthorizedRequest } = selectAuthorizedChild(linkedChildren, requestedStudentId);
  const moduleBlocked = students.length > 0 && linkedChildren.length === 0;

  return {
    db,
    user,
    isPlatformAdmin,
    children: linkedChildren,
    selectedChild: selected,
    unauthorizedRequest,
    moduleBlocked,
  };
}
