import { isTeacherAuthorizedForClassSubject } from '@sms-pro/domain';
import Link from 'next/link';
import { createEvaluation, enterGrades, publishEvaluation } from '../actions';
import { TeacherAccessDenied } from '../access';
import {
  getTeacherPortalContext,
  loadTeacherClassRoster,
  TEACHER_CLASS_DENIED,
  TEACHER_CLASS_OR_SUBJECT_DENIED,
  TEACHER_SUBJECT_DENIED,
  teacherCanUseClass,
} from '../lib';

export const dynamic = 'force-dynamic';

export default async function TeacherGradesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; class?: string; subject?: string; evaluation?: string; saved?: string; error?: string }>;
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
    return <TeacherAccessDenied message={TEACHER_CLASS_OR_SUBJECT_DENIED} />;
  }
  const classMap = new Map(ctx.assignedClasses.map((c) => [c.id, c.name]));
  const subjectMap = new Map(ctx.assignedSubjects.map((s) => [s.id, s.name]));

  const { data: evaluations } = yearId
    ? await ctx.db
        .from('evaluations')
        .select('id, title, class_id, subject_id, term, max_score, weight, is_formative, status, created_at')
        .eq('school_id', schoolId)
        .eq('academic_year_id', yearId)
        .order('created_at', { ascending: false })
        .limit(40)
    : { data: [] };

  const visibleEvaluations = (evaluations ?? []).filter((ev) => {
    if (q.class && ev.class_id !== q.class) return false;
    if (q.subject && ev.subject_id !== q.subject) return false;
    return (
      teacherCanUseClass(ctx.assignedClasses, ev.class_id) &&
      isTeacherAuthorizedForClassSubject(ctx.scope, ev.class_id, ev.subject_id, ctx.isManagement)
    );
  });
  if (q.evaluation && !visibleEvaluations.some((evaluation) => evaluation.id === q.evaluation)) {
    return <TeacherAccessDenied message={TEACHER_CLASS_OR_SUBJECT_DENIED} />;
  }
  const selectedEval = visibleEvaluations.find((e) => e.id === q.evaluation) ?? visibleEvaluations[0] ?? null;

  const [roster, existingEntriesResult] =
    selectedEval && yearId
      ? await Promise.all([
          loadTeacherClassRoster(ctx.db, schoolId, yearId, selectedEval.class_id),
          ctx.db
            .from('grade_entries')
            .select('student_id, score, special_status, comment')
            .eq('school_id', schoolId)
            .eq('evaluation_id', selectedEval.id),
        ])
      : [[], { data: [] }];

  const existingEntries = existingEntriesResult.data;

  const entryMap = new Map((existingEntries ?? []).map((g) => [g.student_id, g]));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">Portail Enseignant · COM-TPO-02</p>
          <h1 className="text-2xl font-bold text-slate-900">Évaluations & Saisie des Notes</h1>
        </div>
        <Link href={`/portal/teacher?${qs}`} className="text-sm text-teal-700 underline">
          ← Tableau de bord enseignant
        </Link>
      </header>

      {q.saved && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">Opération enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {yearId && ctx.assignedClasses.length > 0 && ctx.assignedSubjects.length > 0 && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Nouvelle évaluation (brouillon)</h2>
          <form action={createEvaluation} className="grid gap-3 sm:grid-cols-6">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="academic_year_id" value={yearId} />
            <select name="class_id" defaultValue={q.class ?? ''} required className="rounded border border-slate-300 px-3 py-2 text-sm">
              <option value="">Classe…</option>
              {ctx.assignedClasses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select name="subject_id" defaultValue={q.subject ?? ''} required className="rounded border border-slate-300 px-3 py-2 text-sm">
              <option value="">Matière…</option>
              {ctx.assignedSubjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <input name="title" required placeholder="Contrôle 1" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <select name="term" defaultValue="1" className="rounded border border-slate-300 px-3 py-2 text-sm">
              <option value="1">Trimestre 1</option>
              <option value="2">Trimestre 2</option>
              <option value="3">Trimestre 3</option>
            </select>
            <input type="number" step="0.5" min="1" name="max_score" defaultValue="20" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800">
              Créer
            </button>
          </form>
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        {visibleEvaluations.map((ev) => (
          <Link
            key={ev.id}
            href={`?${qs}&evaluation=${ev.id}`}
            className={`rounded-lg border px-3 py-1.5 text-xs ${ev.id === selectedEval?.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {ev.title} ({classMap.get(ev.class_id) ?? 'Classe'} · {ev.status})
          </Link>
        ))}
      </div>

      {selectedEval ? (
        <section className="space-y-4 rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">
                {selectedEval.title} — {classMap.get(selectedEval.class_id) ?? 'Classe'} · {subjectMap.get(selectedEval.subject_id) ?? 'Matière'}
              </h2>
              <p className="text-xs text-slate-500">
                Barème : /{selectedEval.max_score} · Trimestre {selectedEval.term} · Statut : <strong>{selectedEval.status}</strong>
              </p>
            </div>
            {selectedEval.status === 'draft' && (
              <form action={publishEvaluation}>
                <input type="hidden" name="school_id" value={schoolId} />
                <input type="hidden" name="evaluation_id" value={selectedEval.id} />
                <button className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-medium text-white hover:bg-amber-700">
                  Publier aux élèves & parents
                </button>
              </form>
            )}
          </div>

          <form action={enterGrades} className="space-y-4">
            <input type="hidden" name="school_id" value={schoolId} />
            <input type="hidden" name="evaluation_id" value={selectedEval.id} />

            {roster.length === 0 ? (
              <p className="text-sm text-slate-500">Aucun élève inscrit dans cette classe.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead className="border-b text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-2 pe-3">Élève</th>
                      <th className="py-2 pe-3">Statut</th>
                      <th className="py-2 pe-3">Note /{selectedEval.max_score}</th>
                      <th className="py-2">Appréciation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {roster.map((st) => {
                      const prev = entryMap.get(st.id);
                      return (
                        <tr key={st.id}>
                          <td className="py-2 pe-3 font-medium">{st.last_name} {st.first_name}</td>
                          <td className="py-2 pe-3">
                            <select
                              name={`special_${st.id}`}
                              defaultValue={prev?.special_status ?? 'numeric'}
                              disabled={selectedEval.status === 'locked'}
                              className="rounded border border-slate-300 px-2 py-1 text-sm"
                            >
                              <option value="numeric">Note</option>
                              <option value="absent">Absent</option>
                              <option value="exempt">Dispensé</option>
                              <option value="not_entered">Non saisi</option>
                            </select>
                          </td>
                          <td className="py-2 pe-3">
                            <input
                              type="number"
                              step="0.25"
                              min="0"
                              max={selectedEval.max_score}
                              name={`score_${st.id}`}
                              defaultValue={prev?.score ?? ''}
                              disabled={selectedEval.status === 'locked'}
                              className="w-24 rounded border border-slate-300 px-2 py-1 text-sm"
                            />
                          </td>
                          <td className="py-2">
                            <input
                              name={`comment_${st.id}`}
                              defaultValue={prev?.comment ?? ''}
                              disabled={selectedEval.status === 'locked'}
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

            {selectedEval.status !== 'locked' && roster.length > 0 && (
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer les notes
              </button>
            )}
          </form>
        </section>
      ) : (
        <p className="text-sm text-slate-500">Aucune évaluation créée pour cette année.</p>
      )}
    </div>
  );
}
