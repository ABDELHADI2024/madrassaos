import Link from 'next/link';
import { recordAttendance } from '../actions';
import { getTeacherPortalContext } from '../lib';

export const dynamic = 'force-dynamic';

export default async function TeacherAttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; class?: string; date?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);

  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <main className="p-6 text-sm text-amber-800">Accès enseignant requis.</main>;

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;
  const selectedClass = ctx.assignedClasses.find((c) => c.id === q.class) ?? ctx.assignedClasses[0] ?? null;
  const selectedDate = q.date && /^\d{4}-\d{2}-\d{2}$/.test(q.date) ? q.date : new Date().toISOString().slice(0, 10);

  const [{ data: enrollments }, { data: existingAttendance }] =
    selectedClass && yearId
      ? await Promise.all([
          ctx.db
            .from('enrollments')
            .select('student_id, students!inner(id, first_name, last_name, student_number)')
            .eq('school_id', schoolId)
            .eq('academic_year_id', yearId)
            .eq('class_id', selectedClass.id)
            .in('status', ['enrolled', 'active']),
          ctx.db
            .from('attendance_records')
            .select('student_id, status, late_minutes, note')
            .eq('school_id', schoolId)
            .eq('class_id', selectedClass.id)
            .eq('attendance_date', selectedDate),
        ])
      : [{ data: [] }, { data: [] }];

  const roster = (enrollments ?? [])
    .map((e) => {
      const st = Array.isArray(e.students) ? e.students[0] : e.students;
      return st ? { id: st.id, first_name: st.first_name, last_name: st.last_name, student_number: st.student_number } : null;
    })
    .filter((s): s is { id: string; first_name: string; last_name: string; student_number: string | null } => s !== null)
    .sort((a, b) => a.last_name.localeCompare(b.last_name, 'fr'));

  const attendanceMap = new Map((existingAttendance ?? []).map((a) => [a.student_id, a]));
  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">Portail Enseignant · COM-TPO-02</p>
          <h1 className="text-2xl font-bold text-slate-900">Appel & Présences</h1>
        </div>
        <Link href={`/portal/teacher?${qs}`} className="text-sm text-teal-700 underline">
          ← Tableau de bord enseignant
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">Appel enregistré.</p>}
      {q.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="flex flex-wrap gap-2">
        {ctx.assignedClasses.map((c) => (
          <Link
            key={c.id}
            href={`?${qs}&class=${c.id}&date=${selectedDate}`}
            className={`rounded-lg border px-3 py-1.5 text-sm ${c.id === selectedClass?.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {selectedClass && yearId ? (
        <form action={recordAttendance} className="space-y-4 rounded-xl border bg-white p-5 shadow-sm">
          <input type="hidden" name="school_id" value={schoolId} />
          <input type="hidden" name="academic_year_id" value={yearId} />
          <input type="hidden" name="class_id" value={selectedClass.id} />
          <input type="hidden" name="attendance_date" value={selectedDate} />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">{selectedClass.name}</h2>
              <p className="text-xs text-slate-500">Date : {selectedDate} · {roster.length} élève(s) inscrit(s)</p>
            </div>
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
              Enregistrer l’appel
            </button>
          </div>

          {roster.length === 0 ? (
            <p className="text-sm text-slate-500">Aucun élève inscrit dans cette classe pour l’année sélectionnée.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b text-xs uppercase text-slate-500">
                  <tr>
                    <th className="py-2 pe-3">Élève</th>
                    <th className="py-2 pe-3">Statut</th>
                    <th className="py-2 pe-3">Retard (min)</th>
                    <th className="py-2">Remarque</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {roster.map((st) => {
                    const prev = attendanceMap.get(st.id);
                    return (
                      <tr key={st.id}>
                        <td className="py-2.5 pe-3 font-medium">
                          {st.last_name} {st.first_name}
                        </td>
                        <td className="py-2.5 pe-3">
                          <select
                            name={`status_${st.id}`}
                            defaultValue={prev?.status ?? 'present'}
                            className="rounded border border-slate-300 px-2 py-1 text-sm"
                          >
                            <option value="present">Présent</option>
                            <option value="absent">Absent</option>
                            <option value="late">En retard</option>
                            <option value="excused">Excusé</option>
                          </select>
                        </td>
                        <td className="py-2.5 pe-3">
                          <input
                            type="number"
                            min={0}
                            name={`late_${st.id}`}
                            defaultValue={prev?.late_minutes ?? 0}
                            className="w-20 rounded border border-slate-300 px-2 py-1 text-sm"
                          />
                        </td>
                        <td className="py-2.5">
                          <input
                            name={`note_${st.id}`}
                            defaultValue={prev?.note ?? ''}
                            placeholder="Note optionnelle"
                            className="w-full rounded border border-slate-300 px-2 py-1 text-sm"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </form>
      ) : (
        <p className="text-sm text-slate-500">Aucune classe affectée.</p>
      )}
    </div>
  );
}



