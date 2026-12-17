import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function GradesPage() {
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

  if (!hasEffectivePermission(effective, 'grades.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les notes.
        </p>
      </div>
    );
  }

  const [{ data: grades }] = await Promise.all([
    ctx.db
      .from('grade_entries')
      .select('id, student_id, evaluation_id, score, out_of, recorded_at')
      .eq('school_id', ctx.school.id)
      .order('recorded_at', { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notes et bulletins</h1>
          <p className="mt-1 text-slate-500">
            Saisie et validation des notes de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Élève</th>
              <th className="py-3">Évaluation</th>
              <th className="py-3">Note</th>
              <th className="py-3">Sur</th>
              <th className="py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {(grades ?? []).map((g) => (
              <tr key={g.id} className="border-b hover:bg-slate-50">
                <td className="py-3 font-medium text-slate-900">{g.student_id}</td>
                <td className="py-3 text-slate-500">{g.evaluation_id}</td>
                <td className="py-3 text-slate-500">{g.score}</td>
                <td className="py-3 text-slate-500">{g.out_of}</td>
                <td className="py-3 text-slate-500">
                  {new Date(g.recorded_at).toLocaleDateString('fr-FR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {grades?.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucune note enregistrée.
        </div>
      )}
    </div>
  );
}
