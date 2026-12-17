import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function SubjectsPage() {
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

  if (!hasEffectivePermission(effective, 'subjects.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les matières.
        </p>
      </div>
    );
  }

  const [{ data: subjects }] = await Promise.all([
    ctx.db
      .from('subjects')
      .select('id, name, code, coefficient, level_id')
      .eq('school_id', ctx.school.id)
      .order('name'),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Matières et coefficients</h1>
          <p className="mt-1 text-slate-500">
            Configuration des matières par niveau de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Matière</th>
              <th className="py-3">Code</th>
              <th className="py-3">Coefficient</th>
              <th className="py-3">Niveau</th>
            </tr>
          </thead>
          <tbody>
            {(subjects ?? []).map((s) => (
              <tr key={s.id} className="border-b hover:bg-slate-50">
                <td className="py-3 font-medium text-slate-900">{s.name}</td>
                <td className="py-3 text-slate-500 text-mono">{s.code}</td>
                <td className="py-3 text-slate-500">{s.coefficient}</td>
                <td className="py-3 text-slate-500">{s.level_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {subjects?.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucune matière configurée.
        </div>
      )}
    </div>
  );
}
