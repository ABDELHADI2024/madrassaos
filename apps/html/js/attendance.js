/**
 * Absences : table réelle attendance_records.
 * Un insert peut exiger un timetable_slots. Aucune absence n'est inventée.
 */

export const ATTENDANCE_TABLE = 'attendance_records';

export async function loadAttendanceRecords(client, schoolId, studentIds = null) {
  let query = client
    .from(ATTENDANCE_TABLE)
    .select('id, school_id, academic_year_id, class_id, student_id, timetable_slot_id, attendance_date, status, late_minutes, recorded_by, note')
    .eq('school_id', schoolId)
    .order('attendance_date', { ascending: false });
  if (Array.isArray(studentIds)) {
    if (!studentIds.length) return { error: null, data: [] };
    query = query.in('student_id', studentIds);
  }
  return query;
}

export async function loadTimetableSlots(client, schoolId, classIds = null) {
  let query = client
    .from('timetable_slots')
    .select('id, school_id, class_id, subject_id, teacher_user_id, academic_year_id, day_of_week, start_time, end_time')
    .eq('school_id', schoolId)
    .order('day_of_week');
  if (Array.isArray(classIds)) {
    if (!classIds.length) return { error: null, data: [] };
    query = query.in('class_id', classIds);
  }
  return query;
}

export async function insertAttendanceRecord(client, payload) {
  return client
    .from(ATTENDANCE_TABLE)
    .insert(payload)
    .select('id, school_id, class_id, student_id, timetable_slot_id, attendance_date, status, note')
    .maybeSingle();
}

export async function rereadAttendanceRecord(client, recordId) {
  return client
    .from(ATTENDANCE_TABLE)
    .select('id, school_id, academic_year_id, class_id, student_id, timetable_slot_id, attendance_date, status, late_minutes, recorded_by, note')
    .eq('id', recordId)
    .maybeSingle();
}

export function attendancePayload({
  schoolId,
  academicYearId,
  classId,
  studentId,
  timetableSlotId,
  attendanceDate,
  status = 'absent',
  recordedBy,
  note,
}) {
  return {
    school_id: schoolId,
    academic_year_id: academicYearId,
    class_id: classId,
    student_id: studentId,
    timetable_slot_id: timetableSlotId || null,
    attendance_date: attendanceDate,
    status: status || 'absent',
    late_minutes: 0,
    recorded_by: recordedBy || null,
    note: note ? String(note).trim() : null,
  };
}

export function describeAttendanceRow(row) {
  return `${row.status} · élève ${row.student_id} · ${row.attendance_date} · créneau ${row.timetable_slot_id || 'aucun'} · id ${row.id}`;
}
