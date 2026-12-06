import { requireSchoolContext } from '@/lib/school-context';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function createClass(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const academic_year_id = String(formData.get('academic_year_id') ?? '');
  const name = String(formData.get('name') ?? '').trim();
  const level_name = String(formData.get('level_name') ?? '').trim();
  const capacity = Number(formData.get('capacity') ?? 30);
  const { db } = await requireSchoolContext(school_id);

  const { error } = await db.from('classes').insert({
    school_id,
    academic_year_id,
    name,
    level: level_name,
    level_name,
    capacity,
    max_students: capacity,
  });

  revalidatePath('/school/academics/classes');
  redirect('/school/academics/classes?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function ClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, school, activeYear } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  if (!activeYear) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-[#10243A]">Classes &amp; Groupes · {school.commercial_name ?? school.name}</h1>
        </header>
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Créez ou activez une année scolaire avant de gérer les classes de cet établissement.
        </p>
      </div>
    );
  }

  const { data: classes } = await db
    .from('classes')
    .select('id, name, level_name, level, capacity, max_students, academic_year_id')
    .eq('school_id', school.id)
    .eq('academic_year_id', activeYear.id)
    .order('name');

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Classes &amp; Groupes · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Gestion des classes par année scolaire.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Classe enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      {activeYear && (
        <form action={createClass} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="academic_year_id" value={activeYear.id} />
          <label className="block text-xs font-medium">Nom<input required name="name" className={input} placeholder="6A" /></label>
          <label className="block text-xs font-medium">Niveau<input required name="level_name" className={input} placeholder="6ème Primaire" /></label>
          <label className="block text-xs font-medium">Capacité<input required type="number" min="1" name="capacity" defaultValue={30} className={input} /></label>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Ajouter</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#DCE4ED] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DCE4ED] bg-[#F4F7FB] text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">Classe</th><th className="px-4 py-3">Niveau</th><th className="px-4 py-3">Capacité</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(classes ?? []).map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold text-[#10243A]">{c.name}</td>
                <td className="px-4 py-3">{c.level_name ?? c.level}</td>
                <td className="px-4 py-3">{c.capacity ?? c.max_students}</td>
              </tr>
            ))}
            {(classes ?? []).length === 0 && <tr><td colSpan={3} className="px-4 py-6 text-center text-slate-400">Aucune classe créée.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
