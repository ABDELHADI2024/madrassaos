import { PortalNav } from '../portal-view';
import { requireSchoolContext } from '@/lib/school-context';
import { canStudentViewGrade } from '@sms-pro/domain';
import Link from 'next/link';
import { createStudentRequest, submitHomework } from './actions';

export const dynamic = 'force-dynamic';

export default async function StudentPortalPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');

  const { data: student, error: studentError } = ctx.school ? await ctx.db
    .from('students')
    .select('id, school_id, first_name, last_name, student_number, class_id')
    .eq('user_id', ctx.user.id)
    .eq('is_active', true)
    .eq('school_id', ctx.school.id)
    .maybeSingle() : { data: null, error: null };

  if (!student) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8">
        <h1 className="text-xl font-bold text-[#10243A]">Portail Élève (COM-SPO)</h1>
        <p className="mt-2 text-sm text-slate-500">{studentError ? 'Dossier élève temporairement indisponible.' : 'Aucun dossier élève lié à ce compte utilisateur.'}</p>
      </div>
    );
  }

  const { data: enrollments } = await ctx.db
    .from('enrollments')
    .select('class_id, academic_year_id, classes(name)')
    .eq('school_id', student.school_id)
    .eq('student_id', student.id)
    .in('status', ['enrolled', 'active'])
    .order('enrolled_at', { ascending: false })
    .limit(1);

  const activeEnrollment = enrollments?.[0] ?? null;
  const activeClassId = activeEnrollment?.class_id ?? null;
  const activeYearId = activeEnrollment?.academic_year_id ?? ctx.activeYear?.id ?? null;
  const enrolledClassRaw = activeEnrollment?.classes as unknown as { name: string } | { name: string }[] | null;
  const activeClassName = Array.isArray(enrolledClassRaw) ? enrolledClassRaw[0]?.name : enrolledClassRaw?.name;

  const [{ data: homeworks }, { data: submissions }, { data: grades }, { data: attendance }, { data: requests }] =
    await Promise.all([
      activeClassId
        ? ctx.db
            .from('homework_assignments')
            .select('id, title, instructions, due_at, is_published, subjects(name)')
            .eq('school_id', student.school_id)
            .eq('class_id', activeClassId)
            .eq('academic_year_id', activeEnrollment!.academic_year_id)
            .eq('is_published', true)
            .order('due_at', { ascending: false })
            .limit(15)
        : Promise.resolve({ data: [] }),
      ctx.db
        .from('homework_submissions')
        .select('assignment_id, content, status, teacher_feedback, submitted_at')
        .eq('school_id', student.school_id)
        .eq('student_id', student.id),
      ctx.db
        .from('grade_entries')
        .select('id, score, special_status, comment, evaluations!inner(title, max_score, term, status, subjects!evaluations_subject_id_fkey(name))')
        .eq('school_id', student.school_id)
        .eq('student_id', student.id)
        .in('evaluations.status', ['published', 'locked'])
        .limit(30),
      ctx.db
        .from('attendance_records')
        .select('id, attendance_date, status, late_minutes')
        .eq('school_id', student.school_id)
        .eq('student_id', student.id)
        .order('attendance_date', { ascending: false })
        .limit(15),
      ctx.db
        .from('student_requests')
        .select('id, request_type, subject, status, created_at')
        .eq('school_id', student.school_id)
        .eq('student_id', student.id)
        .order('created_at', { ascending: false })
        .limit(10),
    ]);

  const submissionMap = new Map((submissions ?? []).map((s) => [s.assignment_id, s]));
  const publishedGrades = (grades ?? []).filter((g) => {
    const ev = Array.isArray(g.evaluations) ? g.evaluations[0] : g.evaluations;
    return canStudentViewGrade(ev?.status);
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <PortalNav role="student" id={student.school_id}/>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#087F78]">MadrassaOS · Portail Élève (COM-SPO)</p>
          <h1 className="text-2xl font-bold text-[#10243A]">
            {student.first_name} {student.last_name}
          </h1>
          <p className="text-sm text-slate-500">
            Matricule : {student.student_number ?? '—'} {activeClassName ? `· Classe ${activeClassName}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/portal/student/timetable?school=${student.school_id}`}
            className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            Mon emploi du temps →
          </Link>
          <Link
            href={`/portal/student/library?school=${student.school_id}`}
            className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            Bibliothèque
          </Link>
        </div>
      </header>

      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée avec succès.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 id="homework" className="font-semibold text-[#10243A]">Devoirs publiés ({(homeworks ?? []).length})</h2>
          {(homeworks ?? []).map((h) => {
            const sub = submissionMap.get(h.id);
            const subjRaw = h.subjects as unknown as { name: string } | { name: string }[] | null;
            const subjName = Array.isArray(subjRaw) ? subjRaw[0]?.name : subjRaw?.name;
            return (
              <form key={h.id} action={submitHomework} className="space-y-2 rounded-lg border border-[#DCE4ED] p-3 text-sm">
                <input type="hidden" name="school_id" value={student.school_id} />
                <input type="hidden" name="assignment_id" value={h.id} />
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#10243A]">{h.title}</p>
                  {subjName && <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{subjName}</span>}
                </div>
                <p className="text-xs text-slate-500">{h.instructions}</p>
                <p className="text-[11px] text-slate-400">
                  Échéance : {h.due_at ? new Date(h.due_at).toLocaleDateString('fr-FR') : '—'}
                </p>
                {sub?.teacher_feedback && (
                  <p className="rounded bg-teal-50 p-2 text-xs text-teal-900">
                    Correction enseignant : {sub.teacher_feedback}
                  </p>
                )}
                <textarea
                  name="content"
                  rows={2}
                  defaultValue={sub?.content ?? ''}
                  className="w-full rounded border border-[#DCE4ED] p-2 text-xs"
                  placeholder="Votre réponse..."
                />
                <button type="submit" className="rounded bg-[#087F78] px-3 py-1 text-xs font-semibold text-white">
                  {sub ? 'Mettre à jour le rendu' : 'Rendre le devoir'}
                </button>
              </form>
            );
          })}
          {(homeworks ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun devoir publié pour votre classe.</p>}
        </section>

        <section className="space-y-4">
          <div className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 id="grades" className="font-semibold text-[#10243A]">Résultats publiés ({publishedGrades.length})</h2>
            {publishedGrades.length === 0 && <p className="text-sm text-slate-400">Aucune note publiée.</p>}
            {publishedGrades.map((g) => {
              const ev = Array.isArray(g.evaluations) ? g.evaluations[0] : g.evaluations;
              const subjRaw = ev?.subjects as unknown as { name: string } | { name: string }[] | null;
              const subjName = Array.isArray(subjRaw) ? subjRaw[0]?.name : subjRaw?.name;
              const maxScore = ev?.max_score ?? 20;
              return (
                <div key={g.id} className="flex justify-between border-b border-slate-100 py-1.5 text-sm">
                  <div>
                    <span className="font-medium">{ev?.title ?? 'Évaluation'}</span>
                    {subjName && <span className="ms-2 text-xs text-slate-500">({subjName})</span>}
                    {g.comment && <p className="text-xs text-slate-500">{g.comment}</p>}
                  </div>
                  <span className="font-semibold text-[#087F78]">
                    {g.special_status === 'numeric' ? `${g.score}/${maxScore}` : g.special_status}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 id="attendance" className="font-semibold text-[#10243A]">Mon Assiduité ({attendance?.length ?? 0})</h2>
            {(attendance ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun relevé.</p>}
            {(attendance ?? []).map((a) => (
              <div key={a.id} className="flex justify-between border-b border-slate-100 py-1.5 text-sm">
                <span>{a.attendance_date}</span>
                <span className="font-semibold">
                  {a.status}
                  {a.status === 'late' && a.late_minutes > 0 ? ` (${a.late_minutes} min)` : ''}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
            <h2 id="requests" className="font-semibold text-[#10243A]">Mes Demandes (COM-SPO-04)</h2>
            <form action={createStudentRequest} className="grid gap-2 text-sm">
              <input type="hidden" name="school_id" value={student.school_id} />
              {activeYearId && <input type="hidden" name="academic_year_id" value={activeYearId} />}
              <select name="request_type" required className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs">
                <option value="certificate">Attestation de scolarité</option>
                <option value="absence_justification">Justificatif d’absence</option>
                <option value="schedule_inquiry">Question emploi du temps</option>
                <option value="other">Autre demande</option>
              </select>
              <input name="subject" required minLength={2} placeholder="Objet de la demande" className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs" />
              <textarea name="details" required minLength={3} rows={2} placeholder="Précisions…" className="rounded border border-[#DCE4ED] px-2 py-1.5 text-xs" />
              <button type="submit" className="rounded bg-slate-800 px-3 py-1.5 text-xs font-medium text-white">
                Envoyer la demande
              </button>
            </form>
            {(requests ?? []).length > 0 && (
              <div className="divide-y pt-2">
                {(requests ?? []).map((req) => (
                  <div key={req.id} className="flex justify-between py-1.5 text-xs">
                    <span>{req.subject}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5">{req.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}



