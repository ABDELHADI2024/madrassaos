import { canStudentViewGrade } from '@sms-pro/domain';
import { supabaseMobile } from '../lib/supabase';
import { resolveMembershipRoles, type MembershipRow, type SchoolRoleRow } from '../lib/membershipRoles';
import { mobileCache } from '../lib/cache';
import type {
  MobileAttendanceItem,
  MobileGradeItem,
  MobileHomeworkItem,
  MobileInvoiceItem,
  MobileMessageItem,
  MobileNotificationPrefs,
  MobileRole,
  MobileSchool,
  MobileStudent,
  MobileTeacherClass,
  MobileTeacherOverview,
  MobileTimetableSlot,
  MobileUserContext,
} from '../lib/types';

export interface DataResult<T> {
  data: T;
  fromCache: boolean;
  error: string | null;
}

interface RawGuardianStudentRow {
  school_id: string;
  student_id: string;
  students: {
    id: string;
    school_id: string;
    first_name: string;
    last_name: string;
    student_number: string | null;
  } | null;
}

interface RawStudentSelfRow {
  id: string;
  school_id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
}

interface RawEnrollmentRow {
  student_id: string;
  class_id: string;
  classes: { id: string; name: string } | null;
}

function unwrapSingle<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

export async function fetchUserContext(userId: string): Promise<DataResult<MobileUserContext>> {
  mobileCache.setActiveUser(userId);
  try {
    const [schoolsRes, membershipsRes, guardiansRes, selfStudentsRes, platformAdminsRes] =
      await Promise.all([
        supabaseMobile
          .from('schools')
          .select('id, name, commercial_name, primary_color, secondary_color, accent_color, logo_url, code, currency_code')
          .order('name'),
        supabaseMobile
          .from('memberships')
          .select('school_id, role_id, status')
          .eq('user_id', userId)
          .eq('status', 'active'),
        supabaseMobile
          .from('guardians')
          .select('id, school_id')
          .eq('user_id', userId),
        supabaseMobile
          .from('students')
          .select('id, school_id, first_name, last_name, student_number')
          .eq('user_id', userId),
        supabaseMobile
          .from('platform_admins')
          .select('id')
          .eq('user_id', userId)
          .eq('role_code', 'super_admin')
          .eq('is_active', true)
          .limit(1),
      ]);

    if (schoolsRes.error) {
      throw new Error(schoolsRes.error.message);
    }
    // Les erreurs de rattachement ne doivent jamais être ignorées (cf. recette : écran « sans rôle »).
    if (membershipsRes.error) {
      throw new Error(`Rattachement établissement : ${membershipsRes.error.message}`);
    }
    if (platformAdminsRes.error) {
      throw new Error(platformAdminsRes.error.message);
    }

    const schools = (schoolsRes.data ?? []) as MobileSchool[];
    const rolesBySchool: Record<string, MobileRole[]> = {};
    const studentsBySchool: Record<string, MobileStudent[]> = {};
    const isPlatformAdmin = (platformAdminsRes.data?.length ?? 0) > 0;

    const addRole = (schoolId: string, role: MobileRole) => {
      const list = rolesBySchool[schoolId] ?? [];
      if (!list.includes(role)) {
        list.push(role);
      }
      rolesBySchool[schoolId] = list;
    };

    // Modèle canonique : memberships.role_id -> school_roles.code (requêtes séparées, sans jointure imbriquée).
    const membershipRows = (membershipsRes.data ?? []) as MembershipRow[];
    const roleIds = Array.from(new Set(membershipRows.map((m) => m.role_id)));
    let roleRows: SchoolRoleRow[] = [];
    if (roleIds.length > 0) {
      const rolesRes = await supabaseMobile
        .from('school_roles')
        .select('id, school_id, code')
        .in('id', roleIds);
      if (rolesRes.error) {
        throw new Error(`Rôles établissement : ${rolesRes.error.message}`);
      }
      roleRows = (rolesRes.data ?? []) as SchoolRoleRow[];
    }
    for (const r of resolveMembershipRoles(membershipRows, roleRows)) {
      addRole(r.school_id, r.role);
    }

    const guardianIds = (guardiansRes.data ?? []).map((g: { id: string }) => g.id);
    const rawStudents: RawStudentSelfRow[] = [];

    if (guardianIds.length > 0) {
      const sgRes = await supabaseMobile
        .from('student_guardians')
        .select('school_id, student_id, students(id, school_id, first_name, last_name, student_number)')
        .in('guardian_id', guardianIds);

      if (!sgRes.error && sgRes.data) {
        for (const row of sgRes.data as unknown as RawGuardianStudentRow[]) {
          addRole(row.school_id, 'parent');
          const st = unwrapSingle(row.students);
          if (st) rawStudents.push(st);
        }
      }
    }

    for (const st of (selfStudentsRes.data ?? []) as RawStudentSelfRow[]) {
      addRole(st.school_id, 'student');
      rawStudents.push(st);
    }

    // Deduplicate students and attach active enrollment class_id / class_name
    const uniqueStudentIds = Array.from(new Set(rawStudents.map((s) => s.id)));
    const enrollmentMap = new Map<string, { class_id: string; class_name: string | null }>();

    if (uniqueStudentIds.length > 0) {
      const enrRes = await supabaseMobile
        .from('enrollments')
        .select('student_id, class_id, classes(id, name)')
        .in('student_id', uniqueStudentIds)
        .in('status', ['enrolled', 'active']);

      if (!enrRes.error && enrRes.data) {
        for (const row of enrRes.data as unknown as RawEnrollmentRow[]) {
          const cls = unwrapSingle(row.classes);
          enrollmentMap.set(row.student_id, {
            class_id: row.class_id,
            class_name: cls?.name ?? null,
          });
        }
      }
    }

    const seen = new Set<string>();
    for (const st of rawStudents) {
      if (seen.has(st.id)) continue;
      seen.add(st.id);
      const enr = enrollmentMap.get(st.id);
      const list = studentsBySchool[st.school_id] ?? [];
      list.push({
        id: st.id,
        school_id: st.school_id,
        first_name: st.first_name,
        last_name: st.last_name,
        student_number: st.student_number,
        class_id: enr?.class_id ?? null,
        class_name: enr?.class_name ?? null,
      });
      studentsBySchool[st.school_id] = list;
    }

    // Ensure every accessible school has at least one fallback role
    for (const s of schools) {
      if (!rolesBySchool[s.id] || rolesBySchool[s.id]!.length === 0) {
        rolesBySchool[s.id] = ['staff'];
      }
    }

    const ctx: MobileUserContext = { schools, rolesBySchool, studentsBySchool, isPlatformAdmin };
    mobileCache.set(userId, 'global', 'context', ctx);
    return { data: ctx, fromCache: false, error: null };
  } catch (err) {
    const cached = mobileCache.get<MobileUserContext>(userId, 'global', 'context');
    const message = err instanceof Error ? err.message : 'Erreur réseau';
    if (cached) {
      return {
        data: { ...cached, isPlatformAdmin: cached.isPlatformAdmin ?? false },
        fromCache: true,
        error: message,
      };
    }
    return {
      data: { schools: [], rolesBySchool: {}, studentsBySchool: {}, isPlatformAdmin: false },
      fromCache: false,
      error: message,
    };
  }
}

export interface StudentPedagogyBundle {
  grades: MobileGradeItem[];
  homework: MobileHomeworkItem[];
  timetable: MobileTimetableSlot[];
  attendance: MobileAttendanceItem[];
}

export async function fetchStudentPedagogy(
  userId: string,
  schoolId: string,
  student: MobileStudent
): Promise<DataResult<StudentPedagogyBundle>> {
  const cacheKey = `pedagogy:${student.id}`;
  try {
    const [gradesRes, attRes, justRes, hwRes, subRes, ttRes] = await Promise.all([
      supabaseMobile
        .from('grade_entries')
        .select('id, score, special_status, comment, created_at, evaluations(title, max_score, status, subjects(name))')
        .eq('school_id', schoolId)
        .eq('student_id', student.id)
        .order('created_at', { ascending: false })
        .limit(50),
      supabaseMobile
        .from('attendance_records')
        .select('id, attendance_date, status, late_minutes, note')
        .eq('school_id', schoolId)
        .eq('student_id', student.id)
        .order('attendance_date', { ascending: false })
        .limit(40),
      supabaseMobile
        .from('attendance_justifications')
        .select('attendance_record_id, status, reason')
        .eq('school_id', schoolId),
      student.class_id
        ? supabaseMobile
            .from('homework_assignments')
            .select('id, title, instructions, due_at, subjects(name), classes(name)')
            .eq('school_id', schoolId)
            .eq('class_id', student.class_id)
            .eq('is_published', true)
            .order('due_at', { ascending: true })
            .limit(30)
        : Promise.resolve({ data: [], error: null }),
      supabaseMobile
        .from('homework_submissions')
        .select('assignment_id, status, teacher_feedback')
        .eq('school_id', schoolId)
        .eq('student_id', student.id),
      student.class_id
        ? supabaseMobile
            .from('timetable_slots')
            .select('id, day_of_week, start_time, end_time, room, subjects(name), classes(name)')
            .eq('school_id', schoolId)
            .eq('class_id', student.class_id)
            .order('day_of_week', { ascending: true })
            .order('start_time', { ascending: true })
        : Promise.resolve({ data: [], error: null }),
    ]);

    if (gradesRes.error) throw new Error(gradesRes.error.message);
    if (attRes.error) throw new Error(attRes.error.message);

    interface RawGradeRow {
      id: string;
      score: number | null;
      special_status: MobileGradeItem['special_status'];
      comment: string | null;
      created_at: string;
      evaluations: {
        title: string;
        max_score: number;
        status: string;
        subjects: { name: string } | null;
      } | null;
    }

    const grades: MobileGradeItem[] = [];
    for (const row of (gradesRes.data ?? []) as unknown as RawGradeRow[]) {
      const ev = unwrapSingle(row.evaluations);
      if (!ev || !canStudentViewGrade(ev.status)) continue;
      const subj = unwrapSingle(ev.subjects);
      grades.push({
        id: row.id,
        evaluation_title: ev.title,
        subject_name: subj?.name ?? '—',
        score: row.score,
        max_score: ev.max_score ?? 20,
        special_status: row.special_status,
        evaluation_status: ev.status,
        comment: row.comment,
        created_at: row.created_at,
      });
    }

    const subMap = new Map<string, { status: MobileHomeworkItem['submission_status']; teacher_feedback: string | null }>();
    for (const s of (subRes.data ?? []) as Array<{
      assignment_id: string;
      status: MobileHomeworkItem['submission_status'];
      teacher_feedback: string | null;
    }>) {
      subMap.set(s.assignment_id, { status: s.status, teacher_feedback: s.teacher_feedback });
    }

    interface RawHwRow {
      id: string;
      title: string;
      instructions: string;
      due_at: string;
      subjects: { name: string } | null;
      classes: { name: string } | null;
    }

    const homework: MobileHomeworkItem[] = ((hwRes.data ?? []) as unknown as RawHwRow[]).map((hw) => {
      const sub = subMap.get(hw.id);
      return {
        id: hw.id,
        title: hw.title,
        instructions: hw.instructions,
        due_at: hw.due_at,
        subject_name: unwrapSingle(hw.subjects)?.name ?? '—',
        class_name: unwrapSingle(hw.classes)?.name ?? student.class_name ?? '—',
        submission_status: sub?.status ?? 'pending',
        teacher_feedback: sub?.teacher_feedback ?? null,
      };
    });

    interface RawTtRow {
      id: string;
      day_of_week: number;
      start_time: string;
      end_time: string;
      room: string | null;
      subjects: { name: string } | null;
      classes: { name: string } | null;
    }

    const timetable: MobileTimetableSlot[] = ((ttRes.data ?? []) as unknown as RawTtRow[]).map((slot) => ({
      id: slot.id,
      day_of_week: slot.day_of_week,
      start_time: slot.start_time,
      end_time: slot.end_time,
      room: slot.room,
      subject_name: unwrapSingle(slot.subjects)?.name ?? '—',
      class_name: unwrapSingle(slot.classes)?.name ?? student.class_name ?? '—',
    }));

    const justMap = new Map<string, { status: 'pending' | 'accepted' | 'rejected'; reason: string }>();
    for (const j of (justRes.data ?? []) as Array<{
      attendance_record_id: string;
      status: 'pending' | 'accepted' | 'rejected';
      reason: string;
    }>) {
      justMap.set(j.attendance_record_id, { status: j.status, reason: j.reason });
    }

    const attendance: MobileAttendanceItem[] = ((attRes.data ?? []) as Array<{
      id: string;
      attendance_date: string;
      status: MobileAttendanceItem['status'];
      late_minutes: number;
      note: string | null;
    }>).map((a) => {
      const j = justMap.get(a.id);
      return {
        id: a.id,
        attendance_date: a.attendance_date,
        status: a.status,
        late_minutes: a.late_minutes ?? 0,
        note: a.note,
        justification_status: j?.status ?? 'none',
        justification_reason: j?.reason ?? null,
      };
    });

    const bundle: StudentPedagogyBundle = { grades, homework, timetable, attendance };
    mobileCache.set(userId, schoolId, cacheKey, bundle);
    return { data: bundle, fromCache: false, error: null };
  } catch (err) {
    const cached = mobileCache.get<StudentPedagogyBundle>(userId, schoolId, cacheKey);
    const message = err instanceof Error ? err.message : 'Erreur réseau';
    if (cached) {
      return { data: cached, fromCache: true, error: message };
    }
    return {
      data: { grades: [], homework: [], timetable: [], attendance: [] },
      fromCache: false,
      error: message,
    };
  }
}

export async function fetchTeacherOverview(
  userId: string,
  schoolId: string
): Promise<DataResult<MobileTeacherOverview>> {
  const cacheKey = 'teacher-overview';
  try {
    const [classesRes, ttRes, hwRes, attCountRes] = await Promise.all([
      supabaseMobile
        .from('classes')
        .select('id, name, level')
        .eq('school_id', schoolId)
        .order('name'),
      supabaseMobile
        .from('timetable_slots')
        .select('id, day_of_week, start_time, end_time, room, subjects(name), classes(name)')
        .eq('school_id', schoolId)
        .eq('teacher_user_id', userId)
        .order('day_of_week', { ascending: true })
        .order('start_time', { ascending: true }),
      supabaseMobile
        .from('homework_assignments')
        .select('id, title, instructions, due_at, subjects(name), classes(name)')
        .eq('school_id', schoolId)
        .eq('teacher_user_id', userId)
        .order('due_at', { ascending: false })
        .limit(20),
      supabaseMobile
        .from('attendance_records')
        .select('*', { count: 'exact', head: true })
        .eq('school_id', schoolId)
        .eq('recorded_by', userId),
    ]);

    if (classesRes.error) throw new Error(classesRes.error.message);

    interface RawTtRow {
      id: string;
      day_of_week: number;
      start_time: string;
      end_time: string;
      room: string | null;
      subjects: { name: string } | null;
      classes: { name: string } | null;
    }

    interface RawHwRow {
      id: string;
      title: string;
      instructions: string;
      due_at: string;
      subjects: { name: string } | null;
      classes: { name: string } | null;
    }

    const overview: MobileTeacherOverview = {
      classes: (classesRes.data ?? []) as MobileTeacherClass[],
      timetable: ((ttRes.data ?? []) as unknown as RawTtRow[]).map((slot) => ({
        id: slot.id,
        day_of_week: slot.day_of_week,
        start_time: slot.start_time,
        end_time: slot.end_time,
        room: slot.room,
        subject_name: unwrapSingle(slot.subjects)?.name ?? '—',
        class_name: unwrapSingle(slot.classes)?.name ?? '—',
      })),
      homework: ((hwRes.data ?? []) as unknown as RawHwRow[]).map((hw) => ({
        id: hw.id,
        title: hw.title,
        instructions: hw.instructions,
        due_at: hw.due_at,
        subject_name: unwrapSingle(hw.subjects)?.name ?? '—',
        class_name: unwrapSingle(hw.classes)?.name ?? '—',
        submission_status: 'submitted',
        teacher_feedback: null,
      })),
      attendanceCount: attCountRes.count ?? 0,
    };

    mobileCache.set(userId, schoolId, cacheKey, overview);
    return { data: overview, fromCache: false, error: null };
  } catch (err) {
    const cached = mobileCache.get<MobileTeacherOverview>(userId, schoolId, cacheKey);
    const message = err instanceof Error ? err.message : 'Erreur réseau';
    if (cached) {
      return { data: cached, fromCache: true, error: message };
    }
    return {
      data: { classes: [], timetable: [], homework: [], attendanceCount: 0 },
      fromCache: false,
      error: message,
    };
  }
}

export async function submitAttendanceJustification(
  schoolId: string,
  attendanceRecordId: string,
  userId: string,
  reason: string
): Promise<{ error: string | null }> {
  const trimmed = reason.trim();
  if (trimmed.length < 3) {
    return { error: 'Motif trop court.' };
  }
  const { error } = await supabaseMobile.from('attendance_justifications').insert({
    school_id: schoolId,
    attendance_record_id: attendanceRecordId,
    submitted_by: userId,
    reason: trimmed,
  });
  return { error: error ? error.message : null };
}

export async function fetchMessages(
  userId: string,
  schoolId: string
): Promise<DataResult<MobileMessageItem[]>> {
  const cacheKey = 'messages';
  try {
    const { data, error } = await supabaseMobile
      .from('messages')
      .select('id, sender_user_id, recipient_user_id, subject, body, is_announcement, read_at, created_at')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(40);

    if (error) throw new Error(error.message);
    const list = (data ?? []) as MobileMessageItem[];
    mobileCache.set(userId, schoolId, cacheKey, list);
    return { data: list, fromCache: false, error: null };
  } catch (err) {
    const cached = mobileCache.get<MobileMessageItem[]>(userId, schoolId, cacheKey);
    const message = err instanceof Error ? err.message : 'Erreur réseau';
    return { data: cached ?? [], fromCache: Boolean(cached), error: message };
  }
}

export async function sendSchoolMessage(
  schoolId: string,
  userId: string,
  subject: string,
  body: string,
  studentId?: string | null
): Promise<{ error: string | null }> {
  if (!subject.trim() || !body.trim()) {
    return { error: 'Objet et message requis.' };
  }
  const payload: {
    school_id: string;
    sender_user_id: string;
    subject: string;
    body: string;
    is_announcement: boolean;
    student_id?: string;
  } = {
    school_id: schoolId,
    sender_user_id: userId,
    subject: subject.trim(),
    body: body.trim(),
    is_announcement: false,
  };
  if (studentId) {
    payload.student_id = studentId;
  }
  const { error } = await supabaseMobile.from('messages').insert(payload);
  return { error: error ? error.message : null };
}

export async function fetchSchoolInvoices(
  userId: string,
  schoolId: string,
  studentId?: string | null
): Promise<DataResult<MobileInvoiceItem[]>> {
  const cacheKey = `invoices:${studentId ?? 'all'}`;
  try {
    let query = supabaseMobile
      .from('school_invoices')
      .select('id, invoice_number, due_date, total_cents, paid_cents, status, student_id')
      .eq('school_id', schoolId)
      .order('due_date', { ascending: false })
      .limit(50);

    if (studentId) {
      query = query.eq('student_id', studentId);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    const list = (data ?? []) as MobileInvoiceItem[];
    mobileCache.set(userId, schoolId, cacheKey, list);
    return { data: list, fromCache: false, error: null };
  } catch (err) {
    const cached = mobileCache.get<MobileInvoiceItem[]>(userId, schoolId, cacheKey);
    const message = err instanceof Error ? err.message : 'Erreur réseau';
    return { data: cached ?? [], fromCache: Boolean(cached), error: message };
  }
}

const DEFAULT_PREFS: MobileNotificationPrefs = {
  grades_enabled: true,
  attendance_enabled: true,
  homework_enabled: true,
  finance_enabled: true,
  messages_enabled: true,
};

export async function fetchNotificationPrefs(
  userId: string,
  schoolId: string
): Promise<MobileNotificationPrefs> {
  const { data, error } = await supabaseMobile
    .from('mobile_notification_preferences')
    .select('grades_enabled, attendance_enabled, homework_enabled, finance_enabled, messages_enabled, quiet_hours_start, quiet_hours_end')
    .eq('user_id', userId)
    .eq('school_id', schoolId)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) {
    return DEFAULT_PREFS;
  }
  return data as MobileNotificationPrefs;
}

export async function saveNotificationPrefs(
  userId: string,
  schoolId: string,
  prefs: MobileNotificationPrefs
): Promise<{ error: string | null }> {
  const { error } = await supabaseMobile
    .from('mobile_notification_preferences')
    .upsert(
      {
        user_id: userId,
        school_id: schoolId,
        ...prefs,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,school_id' }
    );
  return { error: error ? error.message : null };
}

export async function revokeUserDeviceTokens(userId: string): Promise<{ error: string | null }> {
  const { error } = await supabaseMobile
    .from('mobile_push_tokens')
    .update({ is_active: false, revoked_at: new Date().toISOString() })
    .eq('user_id', userId)
    .eq('is_active', true);
  return { error: error ? error.message : null };
}

export async function registerExpoToken(userId:string,schoolId:string,token:string,platform:'ios'|'android') {
 if(!/^(ExpoPushToken|ExponentPushToken)\[[A-Za-z0-9_-]+\]$/.test(token)) return {error:'Token Expo invalide'};
 const {error}=await supabaseMobile.from('mobile_push_tokens').upsert({user_id:userId,school_id:schoolId,expo_push_token:token,platform,is_active:true,revoked_at:null,last_seen_at:new Date().toISOString()},{onConflict:'user_id,expo_push_token'});
 return {error:error?.message??null};
}
