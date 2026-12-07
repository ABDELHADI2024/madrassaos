import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission, requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const classInputSchema = z.object({
  school_id: z.string().uuid(),
  academic_year_id: z.string().uuid(),
  name: z.string().min(1).max(60),
  level_name: z.string().min(1).max(80),
  capacity: z.coerce.number().int().min(1).max(500),
});

async function createClass(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '').trim();
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  const parsed = classInputSchema.safeParse({
    school_id,
    academic_year_id: String(formData.get('academic_year_id') ?? '').trim(),
    name: String(formData.get('name') ?? '').trim(),
    level_name: String(formData.get('level_name') ?? '').trim(),
    capacity: formData.get('capacity') ?? 30,
  });

  if (!parsed.success) {
    redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + '&error=INVALID_CLASS_DATA');
  }

  const { error } = await db.from('classes').insert({
    school_id: parsed.data.school_id,
    academic_year_id: parsed.data.academic_year_id,
    name: parsed.data.name,
    level: parsed.data.level_name,
    level_name: parsed.data.level_name,
    capacity: parsed.data.capacity,
    max_students: parsed.data.capacity,
  });

  revalidatePath('/school/academics/classes');
  redirect(
    '/school/academics/classes?school=' +
      encodeURIComponent(school_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}

async function updateClassCapacity(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '').trim();
  const class_id = String(formData.get('class_id') ?? '').trim();
  const capacity = z.coerce.number().int().min(1).max(500).safeParse(formData.get('capacity'));
  const { db } = await requireSchoolPermission(school_id, 'academics.manage', 'mutation');

  if (!z.string().uuid().safeParse(class_id).success || !capacity.success) {
    redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + '&error=INVALID_CLASS_CAPACITY');
  }

  const { error } = await db
    .from('classes')
    .update({ capacity: capacity.data, max_students: capacity.data })
    .eq('id', class_id)
    .eq('school_id', school_id);

  revalidatePath('/school/academics/classes');
  redirect(
    '/school/academics/classes?school=' +
      encodeURIComponent(school_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}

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
  const canManageClasses = hasEffectivePermission(effective, 'academics.manage');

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
                  <td className="px-4 py-3 font-semibold text-[#10243A]">{c.name}</td>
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
