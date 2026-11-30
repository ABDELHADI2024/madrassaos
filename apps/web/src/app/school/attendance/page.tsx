import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { recordAttendance, submitJustification, reviewJustification } from './actions';
import { DataTable } from '@sms-pro/ui';

export const dynamic = 'force-dynamic';

export default async function AttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; class?: string; date?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db.from('schools').select('id,commercial_name,owner_user_id').order('commercial_name');
  const school = schools?.find(s => s.id === q.school) ?? schools?.[0];

  if (!school) return <div className="p-6">Aucun établissement accessible.</div>;

  const { data: years } = await db
    .from('academic_years')
    .select('id,label,status')
    .eq('school_id', school.id)
    .order('label', { ascending: false });

  const selectedYear = years?.find(y => y.id === q.year) ?? years?.[0];

  const { data: classes } = selectedYear ? await db
    .from('classes')
    .select('id,name,level_name')
    .eq('school_id', school.id)
    .eq('academic_year_id', selectedYear.id)
    .order('name') : { data: null };

  const selectedClass = classes?.find(c => c.id === q.class) ?? classes?.[0];

  const attendanceDate = q.date || new Date().toISOString().split('T')[0] || '';

  const { data: students } = selectedClass ? await db
    .from('enrollments')
    .select('student_id,students!inner(id,first_name,last_name,student_number)')
    .eq('class_id', selectedClass.id)
    .eq('status', 'enrolled')
    .order('students.last_name') : { data: null };

  const { data: attendance } = selectedClass ? await db
    .from('attendance_records')
    .select('id,student_id,status,minutes_late,note,recorded_by,created_at,profiles:recorded_by!inner(full_name)')
    .eq('school_id', school.id)
    .eq('academic_year_id', selectedYear!.id)
    .eq('class_id', selectedClass.id)
    .eq('attendance_date', attendanceDate) : { data: null };

  const attendanceMap = new Map((attendance || []).map(a => [a.student_id, a]));

  const { data: justifications } = selectedClass ? await db
    .from('attendance_justifications')
    .select('id,attendance_id,reason,attachment_path,review_status,submitted_by,reviewed_by,created_at,profiles:submitted_by!inner(full_name),reviewer:profiles!reviewed_by(full_name)')
    .eq('school_id', school.id)
    .in('attendance_id', attendance?.map(a => a.id) || []) : { data: null };

  const justificationMap = new Map((justifications || []).map(j => [j.attendance_id, j]));

  const statusOptions = ['present', 'absent', 'late', 'excused'] as const;
  const statusLabels = { present: 'Présent', absent: 'Absent', late: 'Retard', excused: 'Excusé' };
  const statusColors = { present: 'bg-green-100 text-green-800', absent: 'bg-red-100 text-red-800', late: 'bg-amber-100 text-amber-800', excused: 'bg-blue-100 text-blue-800' };

  const input = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent';

  return (
    <main className="mx-auto max-w-7xl space-y-6">
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Vie Scolaire</p>
          <h1 className="mt-1 text-3xl font-bold">Présences & Retards</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select value={q.year || ''} onChange={e => window.location.href = `?school=${school.id}&year=${e.target.value}`} className={input}>
            <option value="">Année</option>
            {years?.map(y => <option key={y.id} value={y.id}>{y.label}</option>)}
          </select>
          <select value={q.class || ''} onChange={e => window.location.href = `?school=${school.id}&year=${q.year}&class=${e.target.value}`} className={input}>
            <option value="">Classe</option>
            {classes?.map(c => <option key={c.id} value={c.id}>{c.name} ({c.level_name})</option>)}
          </select>
          <input type="date" value={attendanceDate} onChange={e => window.location.href = `?school=${school.id}&year=${q.year}&class=${q.class}&date=${e.target.value}`} className={input} />
        </div>
      </header>

      {q.error && <p className="rounded-lg bg-red-50 p-4 text-red-700" role="alert">Erreur: {q.error}</p>}
      {q.saved && <p className="rounded-lg bg-green-50 p-4 text-green-700" role="status">Enregistrement effectué.</p>}

      <nav className="flex flex-wrap gap-2">
        {schools?.map(s => (
          <a key={s.id} href={`?school=${s.id}`} className={`rounded-lg border px-4 py-2 ${s.id === school?.id ? 'bg-teal-700 text-white' : 'bg-white'}`}>
            {s.commercial_name}
          </a>
        ))}
      </nav>

      {selectedClass && selectedYear && (
        <form action={recordAttendance} className="rounded-xl border bg-white p-5 space-y-4">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={selectedYear.id} />
          <input type="hidden" name="class_id" value={selectedClass.id} />
          <input type="hidden" name="attendance_date" value={attendanceDate} />
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Appel du {new Date(attendanceDate).toLocaleDateString('fr-FR')} - {selectedClass.name}</h3>
            <button type="submit" className="rounded bg-teal-700 px-4 py-2 text-white">Enregistrer l'appel</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Élève</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Statut</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Retard (min)</th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students?.map(enr => {
                  const student: any = Array.isArray(enr.students) ? enr.students[0] : enr.students;
                  if (!student) return null;
                  const att = attendanceMap.get(student.id);
                  return (
                    <tr key={student.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">{student.last_name} {student.first_name} <span className="text-slate-400 text-sm ml-2">({student.student_number})</span></td>
                      <td className="px-4 py-3">
                        <select name={`entries_json`} className="hidden" defaultValue={JSON.stringify([{ student_id: student.id, status: att?.status || 'present', minutes_late: att?.minutes_late || 0, note: att?.note || '' }])} />
                        <select name={`entries_json`} className="w-full rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" defaultValue={att?.status || 'present'}>
                          {statusOptions.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3"><input type="number" name={`entries_json`} min="0" defaultValue={att?.minutes_late || 0} className="w-24 rounded border border-slate-300 px-2 py-1 text-sm" /></td>
                      <td className="px-4 py-3"><input type="text" name={`entries_json`} defaultValue={att?.note || ''} className="w-full rounded border border-slate-300 px-2 py-1 text-sm" placeholder="Note..." /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </form>
      )}

      {attendance && attendance.length > 0 && (
        <section className="rounded-xl border bg-white">
          <div className="border-b border-slate-200 px-6 py-3"><h2 className="text-lg font-semibold">Justificatifs</h2></div>
          <div className="p-4 space-y-3">
            {justifications?.map(j => {
              const att = attendance.find(a => a.id === j.attendance_id);
              const matchedEnr = students?.find(e => {
                const st: any = Array.isArray(e.students) ? e.students[0] : e.students;
                return st?.id === att?.student_id;
              });
              const student: any = matchedEnr ? (Array.isArray(matchedEnr.students) ? matchedEnr.students[0] : matchedEnr.students) : null;
              const submitter: any = Array.isArray(j.profiles) ? j.profiles[0] : j.profiles;
              const reviewer: any = Array.isArray(j.reviewer) ? j.reviewer[0] : j.reviewer;
              return (
                <div key={j.id} className="rounded-lg border border-slate-200 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{student?.last_name} {student?.first_name}</p>
                      <p className="text-sm text-slate-500">{j.reason}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${j.review_status === 'accepted' ? 'bg-green-100 text-green-800' : j.review_status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                        {j.review_status === 'pending' ? 'En attente' : j.review_status === 'accepted' ? 'Accepté' : 'Rejeté'}
                      </span>
                      {j.review_status === 'pending' && (
                        <form action={reviewJustification} className="inline-flex gap-2">
                          <input type="hidden" name="school_id" value={school.id} />
                          <input type="hidden" name="id" value={j.id} />
                          <select name="review_status" className="rounded border border-slate-300 px-2 py-1 text-sm" onChange={e => e.target.form?.requestSubmit()}>
                            <option value="accepted">Accepter</option>
                            <option value="rejected">Rejeter</option>
                          </select>
                        </form>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500">
                    Soumis par {submitter?.full_name} le {new Date(j.created_at).toLocaleString('fr-FR')}
                    {j.reviewed_by && <span> · Validé par {reviewer?.full_name}</span>}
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