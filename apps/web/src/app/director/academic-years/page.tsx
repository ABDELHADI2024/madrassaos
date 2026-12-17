import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function AcademicYearsPage() {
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

  if (!hasEffectivePermission(effective, 'academic_years.manage')) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès refusé</h1>
        <p className="mt-4 text-slate-500">
          Vous n'avez pas la permission de gérer les années scolaires.
        </p>
      </div>
    );
  }

  const [{ data: years }] = await Promise.all([
    ctx.db
      .from('academic_years')
      .select('id, name, label, starts_on, ends_on, status, is_current')
      .eq('school_id', ctx.school.id)
      .order('starts_on', { ascending: false }),
  ]);

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Années scolaires</h1>
          <p className="mt-1 text-slate-500">
            Gestion des années scolaires de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-slate-500">
              <th className="py-3">Année</th>
              <th className="py-3">Période</th>
              <th className="py-3">Statut</th>
              <th className="py-3 text-right">Courante</th>
            </tr>
          </thead>
          <tbody>
            {(years ?? []).map((y) => (
              <tr key={y.id} className="border-b hover:bg-slate-50">
                <td className="py-3 font-medium text-slate-900">{y.name}</td>
                <td className="py-3 text-slate-500">
                  {new Date(y.starts_on).toLocaleDateString('fr-FR')} —{' '}
                  {new Date(y.ends_on).toLocaleDateString('fr-FR')}
                </td>
                <td className="py-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    y.status === 'active'
                      ? 'bg-emerald-100 text-emerald-700'
                      : y.status === 'closed'
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-amber-100 text-amber-700'
                  }`}>
                    {y.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  {y.is_current ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs text-emerald-700">
                      Oui
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {years?.length === 0 && (
        <div className="rounded-xl border bg-white p-6 text-center text-slate-500">
          Aucune année scolaire configurée.
        </div>
      )}
    </div>
  );
}
