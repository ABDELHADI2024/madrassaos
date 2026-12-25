import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { recordAttendance, reviewJustification } from './actions';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

type AttendanceSlotRow = {
  id: string;
  start_time: string;
  end_time: string;
  subjects: { name: string } | { name: string }[] | null;
};
type EnrollmentRow = {
  students:
    | { id: string; first_name: string; last_name: string; student_number: string | null }
    | { id: string; first_name: string; last_name: string; student_number: string | null }[]
    | null;
};
type AttendanceStudent = { id: string; first_name: string; last_name: string; student_number: string | null };
type JustificationRow = {
  id: string;
  attendance_record_id: string;
  reason: string;
  attachment_path: string | null;
  status: string;
  created_at: string;
  reviewed_by: string | null;
  profiles: { full_name: string | null } | { full_name: string | null }[] | null;
  reviewer: { full_name: string | null } | { full_name: string | null }[] | null;
};

type Search = {
  school?: string;
  year?: string;
  class?: string;
  date?: string;
  slot?: string;
  error?: string;
  saved?: string;
};

const STATUS_OPTIONS = ['present', 'absent', 'late', 'excused'] as const;
const STATUS_LABELS: Record<(typeof STATUS_OPTIONS)[number], string> = {
  present: 'Présent',
  absent: 'Absent',
  late: 'Retard',
  excused: 'Excusé',
};

export default async function AttendancePage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db
    .from('schools')
    .select('id, commercial_name')
    .order('commercial_name');

  const school = schools?.find((s) => s.id === q.school) ?? schools?.[0];
  if (!school) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun établissement accessible.</p>
      </main>
    );
  }

  const { data: years } = await db
    .from('academic_years')
    .select('id, label, status')
    .eq('school_id', school.id)
    .order('label', { ascending: false });

  const selectedYear = years?.find((y) => y.id === q.year) ?? years?.[0] ?? null;

  const { data: classes } = selectedYear
    ? await db
        .from('classes')
        .select('id, name, level_name')
        .eq('school_id', school.id)
        .eq('academic_year_id', selectedYear.id)
        .order('name')
    : { data: null };

  const selectedClass = classes?.find((c) => c.id === q.class) ?? classes?.[0] ?? null;
  const attendanceDate = q.date || new Date().toISOString().slice(0, 10);

  // Créneaux du jour pour la classe (si table timetable_slots disponible)
  let slots: { id: string; start_time: string; end_time: string; subject_name?: string }[] = [];
  if (selectedClass && selectedYear) {
    const { data: slotRows } = await db
      .from('timetable_slots')
      .select('id, start_time, end_time, subject_id, subjects(name)')
      .eq('school_id', school.id)
      .eq('class_id', selectedClass.id)
      .eq('academic_year_id', selectedYear.id)
      .eq('day_of_week', new Date(attendanceDate+'T12:00:00Z').getUTCDay() || 7)
      .order('start_time');
    slots = (slotRows || []).map((s: AttendanceSlotRow) => ({
      id: s.id,
      start_time: s.start_time,
      end_time: s.end_time,
      subject_name: Array.isArray(s.subjects) ? s.subjects[0]?.name : s.subjects?.name,
    }));
  }
  const selectedSlotId = q.slot && slots.some((s) => s.id === q.slot) ? q.slot : null;

  const { data: enrollments } = selectedClass
    ? await db
        .from('enrollments')
        .select('student_id, students!inner(id, first_name, last_name, student_number)')
        .eq('class_id', selectedClass.id)
        .eq('status', 'enrolled')
    : { data: null };

  const students = (enrollments || [])
    .map((e: EnrollmentRow) => {
      const st = Array.isArray(e.students) ? e.students[0] : e.students;
      return st
        ? {
            id: st.id as string,
            first_name: st.first_name as string,
            last_name: st.last_name as string,
            student_number: st.student_number as string | null,
          }
        : null;
    })
    .filter((s): s is { id: string; first_name: string; last_name: string; student_number: string | null } => s !== null)
    .sort((a, b) => a.last_name.localeCompare(b.last_name, 'fr')) as AttendanceStudent[];


  // Présences du jour (filtrées par créneau si sélectionné)
  let attendanceQuery = selectedClass && selectedYear
    ? db
        .from('attendance_records')
        .select('id, student_id, status, late_minutes, note, timetable_slot_id, recorded_by, created_at')
        .eq('school_id', school.id)
        .eq('academic_year_id', selectedYear.id)
        .eq('class_id', selectedClass.id)
        .eq('attendance_date', attendanceDate)
    : null;

  if (attendanceQuery && selectedSlotId) {
    attendanceQuery = attendanceQuery.eq('timetable_slot_id', selectedSlotId);
  } else if (attendanceQuery) {
    // Mode journalier : lignes sans créneau ou toutes
    attendanceQuery = attendanceQuery.is('timetable_slot_id', null);
  }

  const { data: attendance } = attendanceQuery ? await attendanceQuery : { data: null };
  const attendanceMap = new Map((attendance || []).map((a) => [a.student_id, a]));

  const attendanceIds = (attendance || []).map((a) => a.id);
  const { data: justifications } =
    attendanceIds.length > 0
      ? await db
          .from('attendance_justifications')
          .select(
            'id, attendance_record_id, reason, attachment_path, status, submitted_by, reviewed_by, created_at, profiles:submitted_by(full_name), reviewer:profiles!reviewed_by(full_name)'
          )
          .eq('school_id', school.id)
          .in('attendance_record_id', attendanceIds)
      : { data: null };

  const baseQs = new URLSearchParams({
    school: school.id,
    ...(selectedYear ? { year: selectedYear.id } : {}),
    ...(selectedClass ? { class: selectedClass.id } : {}),
    date: attendanceDate,
    ...(selectedSlotId ? { slot: selectedSlotId } : {}),
  });

  const linkFor = (overrides: Partial<Search>) => {
    const p = new URLSearchParams(baseQs);
    Object.entries(overrides).forEach(([k, v]) => {
      if (v === undefined || v === null || v === '') p.delete(k);
      else p.set(k, String(v));
    });
    return `?${p.toString()}`;
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-teal-700">SMS PRO · Présences</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Présences & retards</h1>
          <p className="mt-1 text-sm text-slate-500">
            Appel par créneau horaire · Justificatifs liés à l’enregistrement
          </p>
        </div>
        <Link href={`/school/dashboard?school=${school.id}${selectedYear ? `&year=${selectedYear.id}` : ''}`} className="rounded-lg border bg-white px-3 py-2 text-sm hover:bg-slate-50">Tableau de bord métier</Link>
      </header>

      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          Erreur : {q.error}
        </p>
      )}
      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Enregistrement effectué.
        </p>
      )}

      {/* Établissements */}
      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${
              s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      {/* Filtres */}
      <section className="flex flex-wrap gap-3 rounded-xl border bg-white p-4">
        <div className="min-w-[160px]">
          <label className="mb-1 block text-xs font-medium text-slate-500">Année scolaire</label>
          <div className="flex flex-wrap gap-1">
            {years?.map((y) => (
              <Link
                key={y.id}
                href={linkFor({ year: y.id, class: undefined, slot: undefined })}
                className={`rounded border px-3 py-1.5 text-sm ${
                  y.id === selectedYear?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'
                }`}
              >
                {y.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="min-w-[160px]">
          <label className="mb-1 block text-xs font-medium text-slate-500">Classe</label>
          <div className="flex flex-wrap gap-1">
            {classes?.map((c) => (
              <Link
                key={c.id}
                href={linkFor({ class: c.id, slot: undefined })}
                className={`rounded border px-3 py-1.5 text-sm ${
                  c.id === selectedClass?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-500">Date</label>
          <form>
            <input type="hidden" name="school" value={school.id} />
            {selectedYear && <input type="hidden" name="year" value={selectedYear.id} />}
            {selectedClass && <input type="hidden" name="class" value={selectedClass.id} />}
            <input
              type="date"
              name="date"
              defaultValue={attendanceDate}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
            <>
              <button type="submit" className="ml-2 rounded bg-slate-800 px-3 py-2 text-sm text-white">
                Aller
              </button>
            </>
          </form>
          <p className="mt-1 text-xs text-slate-400">Utilisez les liens année/classe ou l’URL pour filtrer.</p>
        </div>

        {slots.length > 0 && (
          <div className="min-w-[200px]">
            <label className="mb-1 block text-xs font-medium text-slate-500">Créneau obligatoire</label>
            <div className="flex flex-wrap gap-1">
              <Link
                href={linkFor({ slot: undefined })}
                className={`rounded border px-3 py-1.5 text-sm ${!selectedSlotId ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'}`}
              >
                Choisir un créneau
              </Link>
              {slots.map((s) => (
                <Link
                  key={s.id}
                  href={linkFor({ slot: s.id })}
                  className={`rounded border px-3 py-1.5 text-sm ${
                    s.id === selectedSlotId ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'
                  }`}
                >
                  {s.start_time?.slice(0, 5) || '?'}–{s.end_time?.slice(0, 5) || '?'}
                  {s.subject_name ? ` · ${s.subject_name}` : ''}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Appel */}
      {selectedClass && selectedYear && selectedSlotId && students.length > 0 && (
        <form action={recordAttendance} className="rounded-xl border bg-white p-5 shadow-sm">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={selectedYear.id} />
          <input type="hidden" name="class_id" value={selectedClass.id} />
          <input type="hidden" name="attendance_date" value={attendanceDate} />
          {selectedSlotId && <input type="hidden" name="timetable_slot_id" value={selectedSlotId} />}

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Appel — {selectedClass.name}
                {selectedSlotId ? ' (créneau)' : ' (journée)'}
              </h2>
              <p className="text-sm text-slate-500">
                {new Date(attendanceDate + 'T12:00:00').toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
            >
              Enregistrer l’appel
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-600">
                  <th className="px-3 py-2 font-medium">Élève</th>
                  <th className="px-3 py-2 font-medium">Statut</th>
                  <th className="px-3 py-2 font-medium">Retard (min)</th>
                  <th className="px-3 py-2 font-medium">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((st, idx) => {
                  const att = attendanceMap.get(st.id);
                  return (
                    <tr key={st.id} className="hover:bg-slate-50">
                      <td className="px-3 py-2.5">
                        <span className="font-medium text-slate-900">
                          {st.last_name} {st.first_name}
                        </span>
                        {st.student_number && (
                          <span className="ml-2 text-xs text-slate-400">{st.student_number}</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        <select
                          name={`status_${st.id}`}
                          defaultValue={att?.status || 'present'}
                          className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                          data-student-id={st.id}
                          data-field="status"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABELS[s]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-3 py-2.5">
                        <input
                          type="number"
                          name={`late_${st.id}`}
                          min={0}
                          defaultValue={att?.late_minutes || 0}
                          className="w-24 rounded border border-slate-300 px-2 py-1.5 text-sm"
                          data-student-id={st.id}
                          data-field="minutes_late"
                        />
                      </td>
                      <td className="px-3 py-2.5">
                        <input
                          type="text"
                          name={`note_${st.id}`}
                          defaultValue={att?.note || ''}
                          placeholder="Note…"
                          className="w-full rounded border border-slate-300 px-2 py-1.5 text-sm"
                          data-student-id={st.id}
                          data-field="note"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Les valeurs du tableau sont synchronisées côté serveur via le champ entries_json au moment de la
            soumission. Pour une collecte dynamique complète, un composant client pourra être ajouté ultérieurement.
          </p>
        </form>
      )}

      {selectedClass && students.length === 0 && (
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun élève inscrit dans cette classe.</p>
      )}

      {/* Justificatifs */}
      {justifications && justifications.length > 0 && (
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-3">
            <h2 className="text-lg font-semibold">Justificatifs</h2>
          </div>
          <div className="divide-y divide-slate-100 p-4">
            {justifications.map((j: JustificationRow) => {
              const att = (attendance || []).find((a) => a.id === j.attendance_record_id);
              const student = students.find((s) => s.id === att?.student_id);
              const submitter = Array.isArray(j.profiles) ? j.profiles[0] : j.profiles;
              const reviewer = Array.isArray(j.reviewer) ? j.reviewer[0] : j.reviewer;
              return (
                <div key={j.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium text-slate-900">
                      {student ? `${student.last_name} ${student.first_name}` : 'Élève'}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-600">{j.reason}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Soumis par {submitter?.full_name || '—'} ·{' '}
                      {j.created_at ? new Date(j.created_at).toLocaleString('fr-FR') : ''}
                      {j.reviewed_by && reviewer?.full_name ? ` · Revue : ${reviewer.full_name}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        j.status === 'accepted'
                          ? 'bg-green-100 text-green-800'
                          : j.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {j.status === 'pending'
                        ? 'En attente'
                        : j.status === 'accepted'
                          ? 'Accepté'
                          : 'Rejeté'}
                    </span>
                    {j.status === 'pending' && (
                      <div className="flex gap-1">
                        <form action={reviewJustification}>
                          <input type="hidden" name="school_id" value={school.id} />
                          <input type="hidden" name="academic_year_id" value={selectedYear?.id || ''} />
                          <input type="hidden" name="id" value={j.id} />
                          <input type="hidden" name="review_status" value="accepted" />
                          <button type="submit" className="rounded border border-green-600 px-2 py-1 text-xs text-green-700 hover:bg-green-50">Accepter</button>
                        </form>
                        <form action={reviewJustification}>
                          <input type="hidden" name="school_id" value={school.id} />
                          <input type="hidden" name="academic_year_id" value={selectedYear?.id || ''} />
                          <input type="hidden" name="id" value={j.id} />
                          <input type="hidden" name="review_status" value="rejected" />
                          <button type="submit" className="rounded border border-red-600 px-2 py-1 text-xs text-red-700 hover:bg-red-50">Rejeter</button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}



