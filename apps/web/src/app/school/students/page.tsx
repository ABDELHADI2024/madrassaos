import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createStudent } from './actions';

export const dynamic = 'force-dynamic';

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; q?: string; error?: string; saved?: string }>;
}) {
  const sp = await searchParams;
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: schools } = await db
    .from('schools')
    .select('id, commercial_name')
    .order('commercial_name');

  const school = schools?.find((s) => s.id === sp.school) ?? schools?.[0];
  if (!school) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun établissement accessible.</p>
      </main>
    );
  }

  let query = db
    .from('students')
    .select('id, first_name, last_name, student_number, birth_date, gender, created_at')
    .eq('school_id', school.id)
    .order('last_name')
    .limit(300);

  if (sp.q && sp.q.trim().length >= 2) {
    const term = sp.q.trim();
    query = query.or(`last_name.ilike.%${term}%,first_name.ilike.%${term}%,student_number.ilike.%${term}%`);
  }

  const { data: students, error } = await query;

  // Guardians count per student (best-effort)
  const studentIds = (students || []).map((s) => s.id);
  const { data: links } =
    studentIds.length > 0
      ? await db.from('student_guardians').select('student_id').in('student_id', studentIds)
      : { data: [] };
  const guardianCount = new Map<string, number>();
  for (const l of links || []) {
    guardianCount.set(l.student_id, (guardianCount.get(l.student_id) || 0) + 1);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header>
        <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Pédagogie</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Élèves & familles</h1>
        <p className="mt-1 text-sm text-slate-500">
          PED-STU — Dossier élève permanent, responsables légaux, recherche. L’inscription annuelle se gère via
          Admissions / Enrollments.
        </p>
      </header>

      {sp.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {sp.error}
        </p>
      )}
      {sp.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Élève enregistré.
        </p>
      )}
      {error && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {error.message}
        </p>
      )}

      <nav className="flex flex-wrap gap-2">
        {schools?.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${
              s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white hover:bg-slate-50'
            }`}
          >
            {s.commercial_name}
          </Link>
        ))}
      </nav>

      <section className="flex flex-wrap items-end gap-3 rounded-xl border bg-white p-4">
        <form className="flex flex-wrap items-end gap-2">
          <input type="hidden" name="school" value={school.id} />
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Recherche</label>
            <input
              name="q"
              defaultValue={sp.q || ''}
              placeholder="Nom, prénom, n°…"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button type="submit" className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-white">
            Filtrer
          </button>
        </form>
        <p className="text-sm text-slate-500">{students?.length ?? 0} élève(s)</p>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Nouvel élève (dossier permanent)</h2>
        <form action={createStudent} className="grid gap-3 md:grid-cols-3">
          <input type="hidden" name="school_id" value={school.id} />
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Prénom</label>
            <input name="first_name" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Nom</label>
            <input name="last_name" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">N° élève (optionnel)</label>
            <input name="student_number" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Date de naissance</label>
            <input type="date" name="birth_date" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Genre</label>
            <select name="gender" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
              <option value="">—</option>
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
              <option value="X">Autre / non précisé</option>
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
              Créer le dossier
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">Élève</th>
                <th className="px-4 py-2">N°</th>
                <th className="px-4 py-2">Naissance</th>
                <th className="px-4 py-2">Responsables</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(students || []).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                    Aucun élève trouvé.
                  </td>
                </tr>
              )}
              {(students || []).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {s.last_name} {s.first_name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{s.student_number || '—'}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {s.birth_date ? new Date(s.birth_date + 'T12:00:00').toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{guardianCount.get(s.id) || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
