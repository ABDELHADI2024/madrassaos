import Link from 'next/link';
import { TeacherAccessDenied } from '../access';
import {
  getTeacherPortalContext,
  loadTeacherClassRoster,
  resolveTeacherClassSelection,
  TEACHER_CLASS_DENIED,
} from '../lib';

export const dynamic = 'force-dynamic';

export default async function TeacherRosterPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; class?: string }>;
}) {
  const q = await searchParams;
  const ctx = await getTeacherPortalContext(q.school, q.year);

  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;
  if (!ctx.authorized) return <TeacherAccessDenied message="rôle Enseignant ou Direction requis." />;

  const schoolId = ctx.school.id;
  const yearId = ctx.activeYear?.id;
  const qs = `school=${schoolId}${yearId ? `&year=${yearId}` : ''}`;
  const { selected, denied } = resolveTeacherClassSelection(ctx.assignedClasses, q.class);

  if (denied) {
    return <TeacherAccessDenied message={TEACHER_CLASS_DENIED} />;
  }

  const roster = selected && yearId ? await loadTeacherClassRoster(ctx.db, schoolId, yearId, selected.id) : [];
  const subjectIds = selected ? Array.from(ctx.scope.subjectIdsByClass.get(selected.id) ?? []) : [];
  const subjectMap = new Map(ctx.assignedSubjects.map((s) => [s.id, s.name]));

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">Portail Enseignant · COM-TPO-01</p>
          <h1 className="text-2xl font-bold text-slate-900">Liste des élèves</h1>
        </div>
        <Link href={`/portal/teacher?${qs}`} className="text-sm text-teal-700 underline">
          ← Tableau de bord enseignant
        </Link>
      </header>

      <div className="flex flex-wrap gap-2">
        {ctx.assignedClasses.map((cls) => (
          <Link
            key={cls.id}
            href={`?${qs}&class=${cls.id}`}
            className={`rounded-lg border px-3 py-1.5 text-sm ${cls.id === selected?.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white'}`}
          >
            {cls.name}
          </Link>
        ))}
      </div>

      {ctx.assignedClasses.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune classe affectée dans cet établissement.</p>
      ) : !yearId ? (
        <p className="text-sm text-slate-500">Aucune année scolaire active pour afficher les inscriptions.</p>
      ) : selected ? (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{selected.name}</h2>
              <p className="text-xs text-slate-500">
                {selected.level_name ? `${selected.level_name} · ` : ''}
                {roster.length} élève(s) inscrit(s)
                {subjectIds.length > 0
                  ? ` · ${subjectIds.map((id) => subjectMap.get(id) ?? id).join(', ')}`
                  : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link href={`/portal/teacher/attendance?${qs}&class=${selected.id}`} className="font-medium text-teal-700 underline">
                Faire l’appel →
              </Link>
              <Link href={`/portal/teacher/homework?${qs}&class=${selected.id}`} className="font-medium text-teal-700 underline">
                Devoirs →
              </Link>
              <Link href={`/portal/teacher/grades?${qs}&class=${selected.id}`} className="font-medium text-teal-700 underline">
                Notes →
              </Link>
            </div>
          </div>
          {roster.length === 0 ? (
            <p className="text-sm text-slate-500">Aucun élève inscrit dans cette classe pour l’année sélectionnée.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b text-xs uppercase text-slate-500">
                  <tr>
                    <th className="py-2 pe-3">Élève</th>
                    <th className="py-2">Matricule</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {roster.map((student) => (
                    <tr key={student.id}>
                      <td className="py-2.5 pe-3 font-medium">
                        {student.last_name} {student.first_name}
                      </td>
                      <td className="py-2.5 text-slate-600">{student.student_number ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        <p className="text-sm text-slate-500">Sélectionnez une classe affectée.</p>
      )}
    </div>
  );
}
