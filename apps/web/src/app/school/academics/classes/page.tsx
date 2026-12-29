import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { createClass, updateClassCapacity } from './actions';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';

export const dynamic = 'force-dynamic';

export default async function ClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user, school, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(
    q.school,
    undefined,
    'read'
  );
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  await requireSchoolModule('M03', school.id);

  if (!activeYear) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-[#10243A]">
            Classes &amp; Groupes · {school.commercial_name ?? school.name}
          </h1>
        </header>
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Créez ou activez une année scolaire avant de gérer les classes de cet établissement.
        </p>
      </div>
    );
  }

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canReadClasses = hasEffectivePermission(effective, 'academics.read');
  const canManageClasses = hasEffectivePermission(effective, 'academics.manage');

  if (!canReadClasses) {
    return (
      <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Accès refusé : permission academics.read requise pour consulter les classes.
      </p>
    );
  }

  const [{ data: classes }, { data: enrollments }] = await Promise.all([
    db
      .from('classes')
      .select('id, name, level_name, level, capacity, max_students, academic_year_id')
      .eq('school_id', school.id)
      .eq('academic_year_id', activeYear.id)
      .order('name'),
    db
      .from('enrollments')
      .select('class_id')
      .eq('school_id', school.id)
      .eq('academic_year_id', activeYear.id)
      .in('status', ['enrolled', 'active']),
  ]);

  const countByClass = new Map<string, number>();
  for (const e of enrollments ?? []) {
    if (e.class_id) countByClass.set(e.class_id, (countByClass.get(e.class_id) ?? 0) + 1);
  }

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">
          Classes &amp; Groupes · {school.commercial_name ?? school.name}
        </h1>
        <p className="text-sm text-slate-500">
          Gestion des classes et capacités pour {activeYear.label ?? activeYear.name}.
        </p>
      </header>
      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Classe enregistrée.
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {canManageClasses && (
        <form action={createClass} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={activeYear.id} />
          <label className="block text-xs font-medium">
            Nom
            <input required name="name" className={input} placeholder="6A" />
          </label>
          <label className="block text-xs font-medium">
            Niveau
            <input required name="level_name" className={input} placeholder="6ème Primaire" />
          </label>
          <label className="block text-xs font-medium">
            Capacité
            <input required type="number" min="1" max="500" name="capacity" defaultValue={30} className={input} />
          </label>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Ajouter
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#DCE4ED] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DCE4ED] bg-[#F4F7FB] text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Classe</th>
              <th className="px-4 py-3">Niveau</th>
              <th className="px-4 py-3">Effectif / Capacité</th>
              {canManageClasses && <th className="px-4 py-3">Ajuster capacité</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(classes ?? []).map((c) => {
              const cap = c.capacity ?? c.max_students ?? 30;
              const enrolled = countByClass.get(c.id) ?? 0;
              return (
                <tr key={c.id}>
                  <td className="px-4 py-3">
                    <Link
                      href={'/school/academics/classes/' + c.id + '?school=' + encodeURIComponent(school.id)}
                      className="font-semibold text-[#087F78] underline-offset-2 hover:underline"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">{c.level_name ?? c.level}</td>
                  <td className="px-4 py-3">
                    <span className={enrolled >= cap ? 'font-semibold text-amber-700' : ''}>
                      {enrolled} / {cap}
                    </span>
                  </td>
                  {canManageClasses && (
                    <td className="px-4 py-3">
                      <form action={updateClassCapacity} className="flex items-center gap-2">
                        <input type="hidden" name="school_id" value={school.id} />
                        <input type="hidden" name="class_id" value={c.id} />
                        <input
                          type="number"
                          name="capacity"
                          min={Math.max(1, enrolled)}
                          max={500}
                          defaultValue={cap}
                          className="w-20 rounded border border-[#DCE4ED] px-2 py-1 text-xs"
                          aria-label="Capacité"
                        />
                        <button type="submit" className="rounded border border-[#DCE4ED] px-2.5 py-1 text-xs font-medium">
                          OK
                        </button>
                      </form>
                    </td>
                  )}
                </tr>
              );
            })}
            {(classes ?? []).length === 0 && (
              <tr>
                <td colSpan={canManageClasses ? 4 : 3} className="px-4 py-6 text-center text-slate-400">
                  Aucune classe créée.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
