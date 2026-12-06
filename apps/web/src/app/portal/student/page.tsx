import { requireSchoolContext } from '@/lib/school-context';
import { submitHomework } from './actions';

export const dynamic = 'force-dynamic';

export default async function StudentPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user } = await requireSchoolContext(undefined, undefined, 'read');

  const { data: student } = await db
    .from('students')
    .select('id, school_id, first_name, last_name, student_number')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!student) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8">
        <h1 className="text-xl font-bold text-[#10243A]">Portail Élève</h1>
        <p className="mt-2 text-sm text-slate-500">Aucun dossier élève lié à ce compte utilisateur.</p>
      </div>
    );
  }

  const [{ data: homeworks }, { data: grades }, { data: attendance }] = await Promise.all([
    db.from('homework_assignments').select('id, title, instructions, due_at').eq('school_id', student.school_id).order('due_at', { ascending: false }).limit(10),
    db.from('grade_entries').select('id, score, special_status, comment').eq('student_id', student.id).limit(20),
    db.from('attendance_records').select('id, attendance_date, status, late_minutes').eq('student_id', student.id).order('attendance_date', { ascending: false }).limit(15),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Portail Élève · {student.first_name} {student.last_name}</h1>
        <p className="text-sm text-slate-500">Matricule : {student.student_number}</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Devoir rendu avec succès.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 className="font-semibold text-[#10243A]">Devoirs à faire</h2>
          {(homeworks ?? []).map((h) => (
            <form key={h.id} action={submitHomework} className="space-y-2 rounded-lg border border-[#DCE4ED] p-3 text-sm">
              <input type="hidden" name="school_id" value={student.school_id} />
              <input type="hidden" name="student_id" value={student.id} />
              <input type="hidden" name="homework_id" value={h.id} />
              <p className="font-semibold text-[#10243A]">{h.title}</p>
              <p className="text-xs text-slate-500">{h.instructions}</p>
              <textarea name="content" rows={2} className="w-full rounded border border-[#DCE4ED] p-2 text-xs" placeholder="Votre réponse..." />
              <button type="submit" className="rounded bg-[#087F78] px-3 py-1 text-xs font-semibold text-white">Rendre</button>
            </form>
          ))}
          {(homeworks ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun devoir en cours.</p>}
        </section>

        <section className="space-y-4">
          <div className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-2">
            <h2 className="font-semibold text-[#10243A]">Mes Notes ({grades?.length ?? 0})</h2>
            {(grades ?? []).map((g) => (
              <div key={g.id} className="flex justify-between border-b border-slate-100 py-1.5 text-sm">
                <span>{g.comment || 'Évaluation'}</span>
                <span className="font-semibold text-[#087F78]">{g.special_status === 'numeric' ? `${g.score}/20` : g.special_status}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#DCE4ED] bg-white p-5 space-y-2">
            <h2 className="font-semibold text-[#10243A]">Mes Présences ({attendance?.length ?? 0})</h2>
            {(attendance ?? []).map((a) => (
              <div key={a.id} className="flex justify-between border-b border-slate-100 py-1.5 text-sm">
                <span>{a.attendance_date}</span>
                <span className="font-semibold">{a.status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
