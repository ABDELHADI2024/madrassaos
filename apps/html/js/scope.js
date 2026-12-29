/**
 * Périmètre école et lectures métier sous RLS.
 * Aucune liste d'élèves ou de classes n'est inventée.
 */

export function pickSchoolId(view) {
  const fromMembership = (view.snapshot.schoolMemberships || []).find((row) => !row.status || row.status === 'active');
  if (fromMembership?.schoolId) return fromMembership.schoolId;
  const owned = view.snapshot.schools?.[0];
  return owned?.id ?? null;
}

export function schoolIdsForRole(view, roleCode) {
  return [...new Set(
    (view.snapshot.schoolMemberships || [])
      .filter((row) => (!row.status || row.status === 'active') && row.roleCode === roleCode)
      .map((row) => row.schoolId)
      .filter(Boolean),
  )];
}

export function uniqueIds(values) {
  return [...new Set((values || []).filter(Boolean))];
}

export async function loadTeacherAssignments(client, userId, schoolId) {
  const memberships = await client
    .from('memberships')
    .select('id, school_id, assigned_class_ids, assigned_subject_ids, status, role_id')
    .eq('user_id', userId)
    .eq('school_id', schoolId)
    .eq('status', 'active');
  if (memberships.error) return { error: memberships.error, classIds: [], memberships: [] };

  const homeroom = await client
    .from('classes')
    .select('id')
    .eq('school_id', schoolId)
    .eq('homeroom_teacher_id', userId);
  if (homeroom.error) return { error: homeroom.error, classIds: [], memberships: memberships.data ?? [] };

  const coefficients = await client
    .from('class_subject_coefficients')
    .select('class_id')
    .eq('school_id', schoolId)
    .eq('teacher_user_id', userId);
  if (coefficients.error) return { error: coefficients.error, classIds: [], memberships: memberships.data ?? [] };

  const slots = await client
    .from('timetable_slots')
    .select('class_id')
    .eq('school_id', schoolId)
    .eq('teacher_user_id', userId);
  if (slots.error) return { error: slots.error, classIds: [], memberships: memberships.data ?? [] };

  const classIds = uniqueIds([
    ...(memberships.data ?? []).flatMap((row) => row.assigned_class_ids || []),
    ...(homeroom.data ?? []).map((row) => row.id),
    ...(coefficients.data ?? []).map((row) => row.class_id),
    ...(slots.data ?? []).map((row) => row.class_id),
  ]);

  return { error: null, classIds, memberships: memberships.data ?? [] };
}

export async function loadClassesByIds(client, schoolId, classIds) {
  if (!classIds.length) return { error: null, data: [] };
  return client
    .from('classes')
    .select('id, school_id, name, level, level_name, academic_year, academic_year_id, capacity, homeroom_teacher_id')
    .eq('school_id', schoolId)
    .in('id', classIds)
    .order('name');
}

export async function loadStudentsForClasses(client, schoolId, classIds) {
  if (!classIds.length) return { error: null, data: [], enrollments: [] };

  const enrollments = await client
    .from('enrollments')
    .select('id, student_id, class_id, status, academic_year_id')
    .eq('school_id', schoolId)
    .in('class_id', classIds);
  if (enrollments.error) return { error: enrollments.error, data: [], enrollments: [] };

  const studentIds = uniqueIds((enrollments.data ?? []).map((row) => row.student_id));
  if (!studentIds.length) {
    const byClass = await client
      .from('students')
      .select('id, school_id, class_id, first_name, last_name, matricule, student_number, status, user_id, parent_user_id')
      .eq('school_id', schoolId)
      .in('class_id', classIds)
      .order('last_name');
    return { error: byClass.error, data: byClass.data ?? [], enrollments: [] };
  }

  const students = await client
    .from('students')
    .select('id, school_id, class_id, first_name, last_name, matricule, student_number, status, user_id, parent_user_id')
    .eq('school_id', schoolId)
    .in('id', studentIds)
    .order('last_name');
  return { error: students.error, data: students.data ?? [], enrollments: enrollments.data ?? [] };
}

export async function loadParentChildren(client, userId) {
  const byParentField = await client
    .from('students')
    .select('id, school_id, class_id, first_name, last_name, matricule, student_number, status, user_id, parent_user_id')
    .eq('parent_user_id', userId)
    .order('last_name');
  if (byParentField.error) return { error: byParentField.error, data: [] };

  const relations = await client
    .from('guardian_relationships')
    .select('student_id, school_id, relationship, is_active')
    .eq('guardian_user_id', userId)
    .eq('is_active', true);
  if (relations.error) return { error: relations.error, data: byParentField.data ?? [] };

  const guardians = await client
    .from('guardians')
    .select('id, school_id, user_id')
    .eq('user_id', userId);
  if (guardians.error) return { error: guardians.error, data: byParentField.data ?? [] };

  let linkedIds = uniqueIds((relations.data ?? []).map((row) => row.student_id));
  const guardianIds = uniqueIds((guardians.data ?? []).map((row) => row.id));
  if (guardianIds.length) {
    const links = await client
      .from('student_guardians')
      .select('student_id, guardian_id, school_id')
      .in('guardian_id', guardianIds);
    if (links.error) return { error: links.error, data: byParentField.data ?? [] };
    linkedIds = uniqueIds([...linkedIds, ...(links.data ?? []).map((row) => row.student_id)]);
  }

  const already = new Set((byParentField.data ?? []).map((row) => row.id));
  const missing = linkedIds.filter((id) => !already.has(id));
  let extra = [];
  if (missing.length) {
    const more = await client
      .from('students')
      .select('id, school_id, class_id, first_name, last_name, matricule, student_number, status, user_id, parent_user_id')
      .in('id', missing)
      .order('last_name');
    if (more.error) return { error: more.error, data: byParentField.data ?? [] };
    extra = more.data ?? [];
  }

  const merged = [...(byParentField.data ?? []), ...extra].sort((a, b) =>
    String(a.last_name || '').localeCompare(String(b.last_name || ''), 'fr'),
  );
  return { error: null, data: merged };
}

export async function loadOwnStudentRecords(client, userId) {
  return client
    .from('students')
    .select('id, school_id, class_id, first_name, last_name, matricule, student_number, status, is_active, birth_date, user_id, parent_user_id')
    .eq('user_id', userId)
    .order('last_name');
}
