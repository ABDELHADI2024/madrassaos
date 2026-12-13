'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { requireAnySchoolPermission, requireSchoolPermission } from '@/lib/rbac';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const attendanceSchema = z.object({
  class_id: z.string().uuid(),
  student_id: z.string().uuid(),
  attendance_date: z.string().date(),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  minutes_late: z.coerce.number().int().nonnegative().default(0),
  note: z.string().max(1000).optional().nullable(),
  timetable_slot_id: z.string().uuid().optional().nullable(),
});

const justificationSchema = z.object({
  attendance_id: z.string().uuid(),
  reason: z.string().min(5).max(500),
  attachment_path: z.string().optional().nullable(),
});

function collectEntriesFromForm(
  formData: FormData,
  class_id: string,
  attendance_date: string,
  timetable_slot_id: string | null
): z.infer<typeof attendanceSchema>[] {
  const entries: z.infer<typeof attendanceSchema>[] = [];

  // 1) Prefer entries_json if present and valid
  const entriesJson = field(formData, 'entries_json');
  if (entriesJson) {
    try {
      const raw = JSON.parse(entriesJson);
      if (Array.isArray(raw)) {
        for (const item of raw) {
          const parsed = attendanceSchema.safeParse({
            class_id,
            student_id: item.student_id,
            attendance_date,
            status: item.status,
            minutes_late: item.minutes_late ?? 0,
            note: item.note ?? null,
            timetable_slot_id,
          });
          if (!parsed.success) return [];
          entries.push(parsed.data);
        }
      }
    } catch {
      return [];
    }
  }

  // 2) Collect from per-student fields status_<uuid>, late_<uuid>, note_<uuid>
  //    These override / complement entries_json so the UI table works without JS.
  const statusPrefix = 'status_';
  const studentIds = new Set<string>();
  for (const key of formData.keys()) {
    if (key.startsWith(statusPrefix)) {
      const id = key.slice(statusPrefix.length);
      if (/^[0-9a-f-]{36}$/i.test(id)) studentIds.add(id);
    }
  }

  for (const student_id of studentIds) {
    const status = field(formData, `status_${student_id}`);
    const minutes_late = field(formData, `late_${student_id}`) || '0';
    const note = field(formData, `note_${student_id}`) || null;
    const parsed = attendanceSchema.safeParse({
      class_id,
      student_id,
      attendance_date,
      status,
      minutes_late,
      note,
      timetable_slot_id,
    });
    if (!parsed.success) return [];
    if (parsed.success) {
      // Replace any previous entry for this student
      const idx = entries.findIndex((e) => e.student_id === student_id);
      if (idx >= 0) entries[idx] = parsed.data;
      else entries.push(parsed.data);
    }
  }

  // 3) Single-entry fallback
  if (entries.length === 0) {
    const single = attendanceSchema.safeParse({
      class_id,
      student_id: field(formData, 'student_id'),
      attendance_date,
      status: field(formData, 'status'),
      minutes_late: field(formData, 'minutes_late') || 0,
      note: field(formData, 'note') || null,
      timetable_slot_id,
    });
    if (single.success) entries.push(single.data);
  }

  return [...new Map(entries.map(e => [e.student_id,e])).values()];
}

export async function recordAttendance(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const class_id = field(formData, 'class_id');
  const attendance_date = field(formData, 'attendance_date');
  const timetable_slot_id = field(formData, 'timetable_slot_id') || null;

  const ctx = await requireAnySchoolPermission(school_id, ['attendance.record', 'attendance.manage']);
  const { db, user } = ctx;

  const entries = collectEntriesFromForm(formData, class_id, attendance_date, timetable_slot_id);

  if (entries.length === 0 || ![school_id,academic_year_id,class_id].every(v=>z.string().uuid().safeParse(v).success)) {
    const qs = new URLSearchParams({
      school: school_id,
      year: academic_year_id,
      class: class_id,
      date: attendance_date,
      error: 'Aucune entrée valide',
    });
    if (timetable_slot_id) qs.set('slot', timetable_slot_id);
    redirect(`/school/attendance?${qs.toString()}`);
  }

  const records = entries.map((e) => ({
    school_id,
    academic_year_id,
    class_id: e.class_id,
    student_id: e.student_id,
    attendance_date: e.attendance_date,
    status: e.status,
    late_minutes: e.status === 'late' ? e.minutes_late : 0,
    note: e.note || null,
    timetable_slot_id: e.timetable_slot_id || null,
    recorded_by: user.id,
  }));

  const { error } = await db.from('attendance_records').upsert(records, {
    onConflict: 'student_id,attendance_date,timetable_slot_id',
  });

  // Circuit Absences (SF003-L06) : notification automatique au(x) parent(s) pour absent/retard.
  // Clé d'idempotence par (élève, date, créneau) : un rejeu du même appel ne notifie pas deux fois.
  if (!error) {
    const alerted = entries.filter((e) => e.status === 'absent' || e.status === 'late');
    if (alerted.length > 0) {
      const studentIds = [...new Set(alerted.map((e) => e.student_id))];
      const { data: links } = await db
        .from('student_guardians')
        .select('student_id, guardians!inner(user_id)')
        .eq('school_id', school_id)
        .in('student_id', studentIds);
      const byStudent = new Map<string, string[]>();
      for (const l of links ?? []) {
        const g = (Array.isArray(l.guardians) ? l.guardians[0] : l.guardians) as { user_id: string } | null;
        if (g?.user_id) byStudent.set(l.student_id, [...(byStudent.get(l.student_id) ?? []), g.user_id]);
      }
      const notifs = alerted.flatMap((e) =>
        (byStudent.get(e.student_id) ?? []).map((parentId) => ({
          school_id,
          type: 'absence_late',
          channel: 'in_app',
          delivery_status: 'queued',
          recipient_user_id: parentId,
          message: `Absence/retard enregistré le ${e.attendance_date} : merci de déposer un justificatif si nécessaire.`,
          idempotency_key: `absence-${e.student_id}-${e.attendance_date}-${e.timetable_slot_id ?? 'noslot'}-${parentId.slice(0, 8)}`,
        })),
      );
      if (notifs.length > 0) await db.from('notifications_log').insert(notifs);
    }
  }

  revalidatePath('/school/attendance');
  const qs = new URLSearchParams({
    school: school_id,
    year: academic_year_id,
    class: class_id,
    date: attendance_date,
  });
  if (timetable_slot_id) qs.set('slot', timetable_slot_id);
  if (error) qs.set('error', 'attendance_save_failed');
  else qs.set('saved', '1');
  redirect(`/school/attendance?${qs.toString()}`);
}

export async function submitJustification(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const ctx = await requireSchoolPermission(school_id, 'attendance.manage');
  const { db, user } = ctx;

  const parsed = justificationSchema.safeParse({
    attendance_id: field(formData, 'attendance_id'),
    reason: field(formData, 'reason'),
    attachment_path: field(formData, 'attachment_path') || null,
  });

  if (!parsed.success) {
    redirect(
      `/school/attendance?school=${encodeURIComponent(school_id)}&year=${encodeURIComponent(academic_year_id)}&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`
    );
  }

  const { error } = await db.from('attendance_justifications').insert({
    school_id,
    attendance_record_id: parsed.data.attendance_id,
    reason: parsed.data.reason,
    attachment_path: parsed.data.attachment_path,
    submitted_by: user.id,
    status: 'pending',
  });

  revalidatePath('/school/attendance');
  redirect(
    `/school/attendance?school=${encodeURIComponent(school_id)}&year=${encodeURIComponent(academic_year_id)}${error ? '&error=1' : '&saved=justification'}`
  );
}

export async function reviewJustification(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const review_status = field(formData, 'review_status') as 'accepted' | 'rejected';

  await requireAnySchoolPermission(school_id, ['attendance.review', 'attendance.manage']);
  const db = await createSupabaseServerClient();

  if (!['accepted', 'rejected'].includes(review_status)) {
    redirect(
      `/school/attendance?school=${encodeURIComponent(school_id)}&year=${encodeURIComponent(academic_year_id)}&error=invalid_status`
    );
  }

  const { error } = await db.rpc('sms_review_attendance_justification', {
    p_school: school_id, p_year: academic_year_id, p_id: id, p_status: review_status,
  });
  if (error) redirect('/school/attendance?error=review_denied');

  // Circuit Absences : notification du déposant après décision (acceptée ou rejetée).
  const { data: justif } = await db
    .from('attendance_justifications')
    .select('submitted_by, reason')
    .eq('id', id)
    .maybeSingle();
  if (justif?.submitted_by) {
    await db.from('notifications_log').insert({
      school_id,
      type: 'info',
      channel: 'in_app',
      delivery_status: 'queued',
      recipient_user_id: justif.submitted_by,
      message: `Justificatif ${review_status === 'accepted' ? 'accepté' : 'rejeté'} : ${justif.reason ?? ''}`,
      idempotency_key: `justif-review-${id}-${review_status}`,
    });
  }

  revalidatePath('/school/attendance');
  redirect(
    `/school/attendance?school=${encodeURIComponent(school_id)}&year=${encodeURIComponent(academic_year_id)}${error ? '&error=1' : '&saved=review'}`
  );
}
