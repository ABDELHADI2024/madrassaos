import { isTeacherAuthorizedForClassSubject } from '@sms-pro/domain';
import Link from 'next/link';
import { createHomework, gradeHomework } from '../actions';
import { TeacherAccessDenied } from '../access';
import {
  getTeacherPortalContext,
  TEACHER_CLASS_DENIED,
  TEACHER_SUBJECT_DENIED,
  teacherCanUseClass,
} from '../lib';

export const dynamic = 'force-dynamic';

export default async function TeacherHomeworkPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; class?: string; subject?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);

  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <TeacherAccessDenied message="rôle Enseignant ou Direction requis." />;

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;
  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;
  if (q.class && !teacherCanUseClass(ctx.assignedClasses, q.class)) {
    return <TeacherAccessDenied message={TEACHER_CLASS_DENIED} />;
  }
  if (q.subject && !ctx.assignedSubjects.some((subject) => subject.id === q.subject)) {
    return <TeacherAccessDenied message={TEACHER_SUBJECT_DENIED} />;
  }
  if (
    q.class &&
    q.subject &&
    !isTeacherAuthorizedForClassSubject(ctx.scope, q.class, q.subject, ctx.isManagement)
  ) {
    return <TeacherAccessDenied message={TEACHER_SUBJECT_DENIED} />;
  }
  const classMap = new Map(ctx.assignedClasses.map((c) => [c.id, c.name]));
  const subjectMap = new Map(ctx.assignedSubjects.map((s) => [s.id, s.name]));

  const { data: assignments } = await ctx.db
    .from('homework_assignments')
    .select('id, title, instructions, due_at, class_id, subject_id, is_published')
    .eq('school_id', schoolId)
    .eq('teacher_user_id', ctx.user.id)
    .order('due_at', { ascending: false })
    .limit(30);

  const visibleAssignments = (assignments ?? []).filter((assignment) => {
    if (q.class && assignment.class_id !== q.class) return false;
    if (q.subject && assignment.subject_id !== q.subject) return false;
    return (
      ctx.isManagement ||
      isTeacherAuthorizedForClassSubject(ctx.scope, assignment.class_id, assignment.subject_id, false)
    );
  });
  const assignmentIds = visibleAssignments.map((a) => a.id);
  const { data: submissions } =
    assignmentIds.length > 0
      ? await ctx.db
          .from('homework_submissions')
          .select('id, assignment_id, student_id, content, submitted_at, teacher_feedback, status, students(first_name, last_name)')
          .eq('school_id', schoolId)
          .in('assignment_id', assignmentIds)
          .order('submitted_at', { ascending: false })
      : { data: [] };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">Portail Enseignant · COM-TPO-03</p>
          <h1 className="text-2xl font-bold text-slate-900">Devoirs & Corrections</h1>
        </div>
        <Link href={`/portal/teacher?${qs}`} className="text-sm text-teal-700 underline">
          ← Tableau de bord enseignant
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {ctx.assignedClasses.length > 0 && ctx.assignedSubjects.length > 0 && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Publier un devoir</h2>
          <form action={createHomework} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={yearId ?? ''} />
            <select name="class_id" defaultValue={q.class ?? ''} required className="rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="">Classe…</option>
              {ctx.assignedClasses.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <select name="subject_id" defaultValue={q.subject ?? ''} required className="rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="">Matière…</option>
              {ctx.assignedSubjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <input name="title" required minLength={2} placeholder="Titre du devoir" className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <input type="date" name="due_at" required className="rounded-md border border-slate-300 px-3 py-2 text-sm" />
            <textarea name="instructions" required rows={3} placeholder="Consignes détaillées…" className="rounded-md border border-slate-300 px-3 py-2 text-sm md:col-span-2" />
            <div className="md:col-span-2">
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Publier le devoir
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">Devoirs assignés ({visibleAssignments.length})</h2>
        {visibleAssignments.length === 0 && <p className="text-sm text-slate-500">Aucun devoir assigné.</p>}
        {visibleAssignments.map((a) => {
          const subs = (submissions ?? []).filter((s) => s.assignment_id === a.id);
          return (
            <div key={a.id} className="space-y-3 rounded-xl border bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">{a.title}</p>
                  <p className="text-xs text-slate-500">
                    {classMap.get(a.class_id) ?? 'Classe'} · {subjectMap.get(a.subject_id) ?? 'Matière'} · Échéance :{' '}
                    {a.due_at ? new Date(a.due_at).toLocaleDateString('fr-FR') : '—'}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700">{subs.length} rendu(s)</span>
              </div>
              <p className="text-sm text-slate-700">{a.instructions}</p>

              {subs.length > 0 && (
                <div className="space-y-2 border-t pt-3">
                  {subs.map((sub) => {
                    const st = Array.isArray(sub.students) ? sub.students[0] : sub.students;
                    return (
                      <form key={sub.id} action={gradeHomework} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-slate-50 p-3 text-xs">
                        <input type="hidden" name="school_id" value={schoolId} />
                        <input type="hidden" name="assignment_id" value={a.id} />
                        <input type="hidden" name="student_id" value={sub.student_id} />
                        <div className="max-w-xl space-y-1">
                          <p className="font-semibold text-slate-900">
                            {st ? `${st.last_name} ${st.first_name}` : sub.student_id} · <span className="text-teal-700">{sub.status}</span>
                          </p>
                          <p className="text-slate-700">{sub.content || '(sans texte)'}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            name="teacher_feedback"
                            defaultValue={sub.teacher_feedback ?? ''}
                            placeholder="Appréciation / correction"
                            className="w-56 rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                          />
                          <button type="submit" className="rounded bg-slate-800 px-3 py-1 text-xs text-white hover:bg-slate-900">
                            Corriger
                          </button>
                        </div>
                      </form>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
