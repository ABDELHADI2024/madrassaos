import { isFamilyPortalOpen } from '@/lib/family-opening';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { selectAuthorizedChild, type AuthorizedParentChild } from '@sms-pro/domain';
import { redirect } from 'next/navigation';

export async function getParentPortalContext(requestedStudentId?: string) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: guardianRows } = await db
    .from('guardians')
    .select('id, school_id')
    .eq('user_id', user.id);

  const schools = [...new Set((guardianRows ?? []).map(row => row.school_id))];
  const available = await Promise.all(schools.map(async id => [id, await isFamilyPortalOpen(db, id)] as const));
  const openSchools = new Set(available.filter(([, open]) => open).map(([id]) => id));
  const guardianIds = (guardianRows ?? []).filter(g => openSchools.has(g.school_id)).map(g => g.id);

  let linkedChildren: AuthorizedParentChild[] = [];
  if (guardianIds.length > 0) {
    const { data: links } = await db
      .from('student_guardians')
      .select(
        'student_id, students!inner(id, school_id, first_name, last_name, student_number, class_id, schools(name, commercial_name))'
      )
      .in('guardian_id', guardianIds);

    const seen = new Set<string>();
    for (const row of links ?? []) {
      const st = Array.isArray(row.students) ? row.students[0] : row.students;
      if (!st || !openSchools.has(st.school_id) || seen.has(st.id)) continue;
      seen.add(st.id);
      const schRaw = st.schools as unknown as { name: string; commercial_name: string | null } | { name: string; commercial_name: string | null }[] | null;
      const sch = Array.isArray(schRaw) ? schRaw[0] : schRaw;
      linkedChildren.push({
        id: st.id,
        school_id: st.school_id,
        first_name: st.first_name,
        last_name: st.last_name,
        student_number: st.student_number,
        class_id: st.class_id,
        school_name: sch?.commercial_name ?? sch?.name ?? 'Établissement',
      });
    }
  }

  linkedChildren = linkedChildren.sort((a, b) =>
    `${a.last_name} ${a.first_name}`.localeCompare(`${b.last_name} ${b.first_name}`, 'fr')
  );

  const { selected, unauthorizedRequest } = selectAuthorizedChild(linkedChildren, requestedStudentId);

  return {
    db,
    user,
    children: linkedChildren,
    selectedChild: selected,
    unauthorizedRequest,
  };
}
