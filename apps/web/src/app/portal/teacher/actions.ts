'use server';

import {
  isTeacherAuthorizedForClassSubject,
  normalizePortalAttendanceEntries,
  validatePortalGradeEntries,
} from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
  enrolledStudentIdsForClass,
  getTeacherPortalContext,
  teacherCanUseClass,
  teacherCanUseClassSubject,
} from './lib';
import { startCircuitInstance } from '@/lib/workflows';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return null;
  }
}

function redirectTeacher(
  path: string,
  params: Record<string, string | undefined>
): never {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) sp.set(k, v);
  }
  redirect(`${path}?${sp.toString()}`);
}

const homeworkSchema = z.object({
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  title: z.string().min(2).max(200),
  instructions: z.string().min(1).max(5000),
  due_at: z.string().min(10),
  is_published: z.boolean().default(true),
});

export async function createHomework(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const ctx = await getTeacherPortalContext(school_id, academic_year_id || undefined);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, error: 'Accès enseignant requis' });
  }

  const rawDue = field(formData, 'due_at');
  const dueDate = new Date(rawDue.includes('T') ? rawDue : `${rawDue}T23:59:00Z`);
  if (!Number.isFinite(dueDate.getTime())) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, year: academic_year_id, error: 'Date limite invalide' });
  }
  const dueIso = dueDate.toISOString();
  if (dueDate.getTime() <= Date.now()) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, year: academic_year_id, error: 'Date limite dans le passé' });
  }

  const parsed = homeworkSchema.safeParse({
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    title: field(formData, 'title'),
    instructions: field(formData, 'instructions'),
    due_at: dueIso,
    is_published: field(formData, 'is_published') !== 'false',
  });

  if (!parsed.success) {
    redirectTeacher('/portal/teacher/homework', {
      school: school_id,
      year: academic_year_id,
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  if (
    !teacherCanUseClassSubject(
      ctx.scope,
      parsed.data.class_id,
      parsed.data.subject_id,
      ctx.isManagement,
      ctx.assignedClasses
    )
  ) {
    redirectTeacher('/portal/teacher/homework', {
      school: school_id,
      year: academic_year_id,
      error: 'Classe ou matière non affectée à cet enseignant',
    });
  }

  const { error } = await ctx.db.from('homework_assignments').insert({
    school_id: ctx.school.id,
    academic_year_id: ctx.activeYear?.id ?? (academic_year_id || null),
    teacher_user_id: ctx.user.id,
    class_id: parsed.data.class_id,
    subject_id: parsed.data.subject_id,
    title: parsed.data.title,
    instructions: parsed.data.instructions,
    due_at: parsed.data.due_at,
    is_published: parsed.data.is_published,
  });

  if (!error) {
    await startCircuitInstance(ctx.db, ctx.school.id, 'devoir', parsed.data.title, ctx.user.id, { class_id: parsed.data.class_id, subject_id: parsed.data.subject_id });
  }

  revalidatePath('/portal/teacher/homework');
  revalidatePath('/portal/student');
  redirectTeacher('/portal/teacher/homework', {
    school: school_id,
    year: academic_year_id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

export async function gradeHomework(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const assignment_id = field(formData, 'assignment_id');
  const student_id = field(formData, 'student_id');
  const teacher_feedback = field(formData, 'teacher_feedback');

  const ctx = await getTeacherPortalContext(school_id);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, error: 'Accès refusé' });
  }

  const { data: assignment } = await ctx.db
    .from('homework_assignments')
    .select('id, class_id, subject_id')
    .eq('id', assignment_id)
    .eq('school_id', ctx.school.id)
    .maybeSingle();

  if (
    !assignment ||
    !teacherCanUseClassSubject(
      ctx.scope,
      assignment.class_id,
      assignment.subject_id,
      ctx.isManagement,
      ctx.assignedClasses
    )
  ) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, error: 'Devoir hors affectation' });
  }

  const { data: updated, error } = await ctx.db
    .from('homework_submissions')
    .update({
      teacher_feedback,
      status: 'reviewed',
      graded_by: ctx.user.id,
      graded_at: new Date().toISOString(),
    })
    .eq('assignment_id', assignment_id)
    .eq('student_id', student_id)
    .eq('school_id', ctx.school.id)
    .select('id')
    .maybeSingle();

  if (!error && !updated) {
    redirectTeacher('/portal/teacher/homework', { school: school_id, error: 'Soumission introuvable ou modification refusée' });
  }

  revalidatePath('/portal/teacher/homework');
  revalidatePath('/portal/student');
  redirectTeacher('/portal/teacher/homework', {
    school: school_id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

const attendanceRowSchema = z.object({
  student_id: z.string().uuid(),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  late_minutes: z.coerce.number().int().nonnegative().default(0),
  note: z.string().max(500).optional().nullable(),
});

export async function recordAttendance(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const attendance_date = field(formData, 'attendance_date');
  const timetable_slot_id = field(formData, 'timetable_slot_id') || null;

  const ctx = await getTeacherPortalContext(school_id, academic_year_id || undefined);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/attendance', { school: school_id, error: 'Accès refusé' });
  }

  if (
    !teacherCanUseClass(ctx.assignedClasses, class_id) ||
    !isTeacherAuthorizedForClassSubject(ctx.scope, class_id, null, ctx.isManagement)
  ) {
    redirectTeacher('/portal/teacher/attendance', {
      school: school_id,
      class: class_id,
      date: attendance_date,
      error: 'Classe non affectée à cet enseignant',
    });
  }

  const rawEntries: z.infer<typeof attendanceRowSchema>[] = [];
  const entriesJson = field(formData, 'entries_json');
  if (entriesJson) {
    const parsed = z.array(attendanceRowSchema).safeParse(parseJson(entriesJson));
    if (!parsed.success) {
      redirectTeacher('/portal/teacher/attendance', {
        school: school_id,
        class: class_id,
        date: attendance_date,
        error: 'Format JSON appel invalide',
      });
    }
    rawEntries.push(...parsed.data);
  } else {
    for (const key of formData.keys()) {
      if (key.startsWith('status_')) {
        const studentId = key.slice('status_'.length);
        const parsed = attendanceRowSchema.safeParse({
          student_id: studentId,
          status: field(formData, key),
          late_minutes: field(formData, `late_${studentId}`) || 0,
          note: field(formData, `note_${studentId}`) || null,
        });
        if (parsed.success) rawEntries.push(parsed.data);
      }
    }
  }

  if (rawEntries.length === 0) {
    redirectTeacher('/portal/teacher/attendance', {
      school: school_id,
      class: class_id,
      date: attendance_date,
      error: 'Aucune saisie de présence fournie',
    });
  }

  const normalized = normalizePortalAttendanceEntries(rawEntries);
  const yearId = ctx.activeYear?.id ?? academic_year_id;
  if (!yearId) {
    redirectTeacher('/portal/teacher/attendance', {
      school: school_id,
      class: class_id,
      date: attendance_date,
      error: 'Année scolaire requise pour enregistrer l’appel',
    });
  }

  const enrolledIds = await enrolledStudentIdsForClass(ctx.db, ctx.school.id, yearId, class_id);
  if (normalized.some((entry) => !enrolledIds.has(entry.student_id))) {
    redirectTeacher('/portal/teacher/attendance', {
      school: school_id,
      class: class_id,
      date: attendance_date,
      error: 'Élève hors de la classe affectée',
    });
  }

  const records = normalized.map((e) => ({
    school_id: ctx.school!.id,
    academic_year_id: yearId,
    class_id,
    student_id: e.student_id,
    timetable_slot_id,
    attendance_date,
    status: e.status,
    late_minutes: e.late_minutes ?? 0,
    note: e.note ?? null,
    recorded_by: ctx.user.id,
  }));

  const { error } = await ctx.db
    .from('attendance_records')
    .upsert(records, { onConflict: 'student_id,attendance_date,timetable_slot_id' });

  revalidatePath('/portal/teacher/attendance');
  revalidatePath('/portal/student');
  redirectTeacher('/portal/teacher/attendance', {
    school: school_id,
    year: yearId,
    class: class_id,
    date: attendance_date,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

export async function createEvaluation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const subject_id = field(formData, 'subject_id');
  const title = field(formData, 'title');
  const term = Number(field(formData, 'term') || 1);
  const max_score = Number(field(formData, 'max_score') || 20);
  const weight = Number(field(formData, 'weight') || 1);
  const is_formative = field(formData, 'is_formative') === 'on';

  const ctx = await getTeacherPortalContext(school_id, academic_year_id || undefined);
  if (!ctx.authorized || !ctx.school || !ctx.activeYear) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Accès refusé' });
  }

  if (!teacherCanUseClassSubject(ctx.scope, class_id, subject_id, ctx.isManagement, ctx.assignedClasses)) {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      error: 'Classe ou matière non affectée',
    });
  }

  if (!title || title.length < 2 || !Number.isFinite(max_score) || max_score <= 0) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Paramètres évaluation invalides' });
  }

  const { error } = await ctx.db.from('evaluations').insert({
    school_id: ctx.school.id,
    academic_year_id: ctx.activeYear.id,
    class_id,
    subject_id,
    teacher_user_id: ctx.user.id,
    term,
    title,
    max_score,
    weight,
    is_formative,
    status: 'draft',
  });

  revalidatePath('/portal/teacher/grades');
  redirectTeacher('/portal/teacher/grades', {
    school: school_id,
    year: ctx.activeYear.id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

const gradeEntryRowSchema = z.object({
  student_id: z.string().uuid(),
  score: z.number().nullable(),
  special_status: z.enum(['numeric', 'absent', 'exempt', 'not_entered']),
  comment: z.string().max(500).optional().nullable(),
});

export async function enterGrades(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');
  const ctx = await getTeacherPortalContext(school_id);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Accès refusé' });
  }

  const { data: ev } = await ctx.db
    .from('evaluations')
    .select('id, class_id, subject_id, max_score, status, academic_year_id')
    .eq('id', evaluation_id)
    .eq('school_id', ctx.school.id)
    .maybeSingle();

  if (
    !ev ||
    !teacherCanUseClassSubject(ctx.scope, ev.class_id, ev.subject_id, ctx.isManagement, ctx.assignedClasses)
  ) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Évaluation hors affectation' });
  }

  if (ev.status === 'locked') {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      evaluation: evaluation_id,
      error: 'Évaluation verrouillée : modification interdite',
    });
  }

  const rows: z.infer<typeof gradeEntryRowSchema>[] = [];
  const entriesJson = field(formData, 'entries_json');
  if (entriesJson) {
    const parsed = z.array(gradeEntryRowSchema).safeParse(parseJson(entriesJson));
    if (!parsed.success) {
      redirectTeacher('/portal/teacher/grades', { school: school_id, evaluation: evaluation_id, error: 'JSON notes invalide' });
    }
    rows.push(...parsed.data);
  } else {
    for (const key of formData.keys()) {
      if (key.startsWith('special_')) {
        const studentId = key.slice('special_'.length);
        const special = field(formData, key) as 'numeric' | 'absent' | 'exempt' | 'not_entered';
        const rawScore = field(formData, `score_${studentId}`);
        const score = special === 'numeric' && rawScore !== '' ? Number(rawScore) : null;
        const parsed = gradeEntryRowSchema.safeParse({
          student_id: studentId,
          score,
          special_status: special,
          comment: field(formData, `comment_${studentId}`) || null,
        });
        if (parsed.success) rows.push(parsed.data);
      }
    }
  }

  const yearId = ev.academic_year_id ?? ctx.activeYear?.id;
  if (!yearId) {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      evaluation: evaluation_id,
      error: 'Année scolaire requise pour saisir les notes',
    });
  }
  const enrolledIds = await enrolledStudentIdsForClass(ctx.db, ctx.school.id, yearId, ev.class_id);
  if (rows.some((row) => !enrolledIds.has(row.student_id))) {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      evaluation: evaluation_id,
      error: 'Élève hors de la classe affectée',
    });
  }

  const check = validatePortalGradeEntries(rows, Number(ev.max_score ?? 20));
  if (!check.valid) {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      evaluation: evaluation_id,
      error: check.reason ?? 'Notes invalides',
    });
  }

  const payload = rows.map((r) => ({
    school_id: ctx.school!.id,
    evaluation_id,
    student_id: r.student_id,
    score: r.score,
    special_status: r.special_status,
    comment: r.comment ?? null,
    entered_by: ctx.user.id,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await ctx.db
    .from('grade_entries')
    .upsert(payload, { onConflict: 'evaluation_id,student_id' });

  revalidatePath('/portal/teacher/grades');
  revalidatePath('/portal/student');
  redirectTeacher('/portal/teacher/grades', {
    school: school_id,
    evaluation: evaluation_id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

export async function publishEvaluation(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const evaluation_id = field(formData, 'evaluation_id');
  const ctx = await getTeacherPortalContext(school_id);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Accès refusé' });
  }

  const { data: ev } = await ctx.db
    .from('evaluations')
    .select('id, class_id, subject_id, status')
    .eq('id', evaluation_id)
    .eq('school_id', ctx.school.id)
    .maybeSingle();

  if (
    !ev ||
    !teacherCanUseClassSubject(ctx.scope, ev.class_id, ev.subject_id, ctx.isManagement, ctx.assignedClasses)
  ) {
    redirectTeacher('/portal/teacher/grades', { school: school_id, error: 'Évaluation hors affectation' });
  }

  if (ev.status === 'locked') {
    redirectTeacher('/portal/teacher/grades', { school: school_id, evaluation: evaluation_id, error: 'Déjà verrouillée' });
  }

  const { data: updated, error } = await ctx.db
    .from('evaluations')
    .update({ status: 'published' })
    .eq('id', evaluation_id)
    .eq('school_id', ctx.school.id)
    .select('id')
    .maybeSingle();

  if (!error && !updated) {
    redirectTeacher('/portal/teacher/grades', {
      school: school_id,
      evaluation: evaluation_id,
      error: 'Publication refusée ou évaluation introuvable',
    });
  }

  // Circuit Notes déclenché par la publication (SF003-L06).
  if (!error && updated) {
    await startCircuitInstance(ctx.db, ctx.school.id, 'notes', `Publication évaluation ${evaluation_id}`, ctx.user.id, { evaluation_id });
  }

  revalidatePath('/portal/teacher/grades');
  revalidatePath('/portal/student');
  redirectTeacher('/portal/teacher/grades', {
    school: school_id,
    evaluation: evaluation_id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}

export async function sendMessage(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const recipient_user_id = field(formData, 'recipient_user_id');
  const student_id = field(formData, 'student_id') || null;
  const subject = field(formData, 'subject');
  const body = field(formData, 'body');

  const ctx = await getTeacherPortalContext(school_id);
  if (!ctx.authorized || !ctx.school) {
    redirectTeacher('/portal/teacher/messages', { school: school_id, error: 'Accès refusé' });
  }

  if (!recipient_user_id || subject.length < 2 || body.length < 2) {
    redirectTeacher('/portal/teacher/messages', {
      school: school_id,
      error: 'Destinataire, sujet et message requis',
    });
  }

  const { data: memberMatch } = await ctx.db
    .from('memberships')
    .select('id')
    .eq('school_id', ctx.school.id)
    .eq('user_id', recipient_user_id)
    .eq('status', 'active')
    .maybeSingle();

  if (!memberMatch) {
    redirectTeacher('/portal/teacher/messages', {
      school: school_id,
      error: 'Destinataire non membre actif de cet établissement',
    });
  }

  if (student_id) {
    const yearId = ctx.activeYear?.id;
    if (!yearId || ctx.assignedClasses.length === 0) {
      redirectTeacher('/portal/teacher/messages', {
        school: school_id,
        error: 'Élève hors des classes affectées',
      });
    }
    const { data: enrollment } = await ctx.db
      .from('enrollments')
      .select('class_id')
      .eq('school_id', ctx.school.id)
      .eq('academic_year_id', yearId)
      .eq('student_id', student_id)
      .in('status', ['enrolled', 'active'])
      .maybeSingle();
    if (!enrollment || !teacherCanUseClass(ctx.assignedClasses, enrollment.class_id)) {
      redirectTeacher('/portal/teacher/messages', {
        school: school_id,
        error: 'Élève hors des classes affectées',
      });
    }
  }

  const { error } = await ctx.db.from('messages').insert({
    school_id: ctx.school.id,
    sender_user_id: ctx.user.id,
    recipient_user_id,
    student_id,
    subject,
    body,
    is_announcement: false,
  });

  revalidatePath('/portal/teacher/messages');
  redirectTeacher('/portal/teacher/messages', {
    school: school_id,
    ...(error ? { error: error.message } : { saved: '1' }),
  });
}
