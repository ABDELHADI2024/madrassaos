import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function EvaluationsPage() {
  const ctx = await requireSchoolContext(undefined, undefined, 'read');
  if (!ctx.school) {
    redirect('/director');
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  if (!hasEffectivePermission(effective, 'evaluations.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les évaluations.
        </p>
      </div>
    );
  }

  const [{ data: evaluations }] = await Promise.all([
    ctx.db
      .from('evaluations')
      .select('id, name, class_id, subject_id, date, type, max_score')
      .eq('school_id', ctx.school.id)
      .order('date', { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Évaluations</h1>
          <p className="mt-1 text-slate-500">
            Création et suivi des évaluations de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Évaluation</th>
              <th className="py-3">Type</th>
              <th className="py-3">Classe</th>
              <th className="py-3">Matière</th>
              <th className="py-3">Date</th>
              <th className="py-3">Score max</th>
            </tr>
          </thead>
          <tbody>
            {(evaluations ?? []).map((e) => (
              <tr key={e.id} className="border-b hover:bg-slate-50">
                <td className="py-3 font-medium text-slate-900">{e.name}</td>
                <td className="py-3 text-slate-500">{e.type}</td>
                <td className="py-3 text-slate-500">{e.class_id}</td>
                <td className="py-3 text-slate-500">{e.subject_id}</td>
                <td className="py-3 text-slate-500">
                  {new Date(e.date).toLocaleDateString('fr-FR')}
                </td>
                <td className="py-3 text-slate-500 text-right">{e.max_score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {evaluations?.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucune évaluation configurée.
        </div>
      )}
    </div>
  );
}
