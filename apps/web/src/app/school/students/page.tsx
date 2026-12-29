import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { sanitizeIlikeTerm } from '@/lib/search-filter';
import { createStudent, linkGuardianToStudent, unlinkGuardianFromStudent } from './actions';
import { StudentsExportButton } from './students-export-button';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 25;

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; q?: string; page?: string; error?: string; saved?: string }>;
}) {
  const sp = await searchParams;
  const { db, user, schools, school, isPlatformAdmin, isOwner } = await requireSchoolContext(
    sp.school,
    undefined,
    'read'
  );

  if (!school) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun établissement accessible.</p>
      </main>
    );
  }

  await requireSchoolModule('M01', school.id);

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canReadStudents = hasEffectivePermission(effective, 'students.read');
  const canWriteStudents = hasEffectivePermission(effective, 'students.write');

  if (!canReadStudents) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Accès refusé : permission students.read requise pour consulter les dossiers élèves.
        </p>
      </main>
    );
  }

  const page = Math.max(1, Number(sp.page) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;
  const searchTerm = sanitizeIlikeTerm(sp.q);

  let query = db
    .from('students')
    .select('id, first_name, last_name, student_number, birth_date, gender, created_at', { count: 'exact' })
    .eq('school_id', school.id)
    .order('last_name')
    .range(from, to);

  if (searchTerm) {
    query = query.or(`last_name.ilike.%${searchTerm}%,first_name.ilike.%${searchTerm}%,student_number.ilike.%${searchTerm}%`);
  }

  const { data: students, count, error } = await query;
  const totalCount = count ?? (students?.length ?? 0);
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  const studentIds = (students || []).map((s) => s.id);
  const { data: links } =
    studentIds.length > 0
      ? await db
          .from('student_guardians')
          .select('id, student_id, relationship, is_primary, guardians(full_name, phone)')
          .eq('school_id', school.id)
          .in('student_id', studentIds)
      : { data: [] };

  const guardiansByStudent = new Map<
    string,
    Array<{ id: string; relationship: string | null; isPrimary: boolean; fullName: string; phone: string | null }>
  >();

  for (const l of links || []) {
    const rawG = l.guardians as unknown as
      | { full_name: string; phone: string | null }
      | { full_name: string; phone: string | null }[]
      | null;
    const g = Array.isArray(rawG) ? rawG[0] : rawG;
    const list = guardiansByStudent.get(l.student_id) ?? [];
    list.push({
      id: l.id,
      relationship: l.relationship,
      isPrimary: Boolean(l.is_primary),
      fullName: g?.full_name ?? 'Responsable',
      phone: g?.phone ?? null,
    });
    guardiansByStudent.set(l.student_id, list);
  }

  const exportRows = (students ?? []).map((s) => ({
    studentNumber: s.student_number,
    lastName: s.last_name,
    firstName: s.first_name,
    birthDate: s.birth_date,
    gender: s.gender,
    guardianCount: (guardiansByStudent.get(s.id) ?? []).length,
  }));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Pédagogie</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Élèves &amp; familles</h1>
          <p className="mt-1 text-sm text-slate-500">
            PED-STU — Dossier élève permanent, responsables légaux, recherche et pagination.
          </p>
        </div>
        <StudentsExportButton schoolCode={school.code ?? school.slug ?? 'ecole'} rows={exportRows} />
      </header>

      {sp.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {sp.error}
        </p>
      )}
      {sp.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Enregistrement effectué.
        </p>
      )}
      {error && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {error.message}
        </p>
      )}

      <nav className="flex flex-wrap gap-2">
        {schools.map((s) => (
          <Link
            key={s.id}
            href={`?school=${s.id}`}
            className={`rounded-lg border px-4 py-2 text-sm ${
              s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white hover:bg-slate-50'
            }`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

      <section className="flex flex-wrap items-end justify-between gap-3 rounded-xl border bg-white p-4">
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
        <p className="text-sm text-slate-500">
          {totalCount} élève(s) · Page {page} / {totalPages}
        </p>
      </section>

      {canWriteStudents && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Nouvel élève (dossier permanent)</h2>
            <form action={createStudent} className="grid gap-3 md:grid-cols-2">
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
                <button type="submit" className="w-full rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                  Créer le dossier
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-xl border bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-semibold">Associer un responsable légal</h2>
            <form action={linkGuardianToStudent} className="grid gap-3 md:grid-cols-2">
              <input type="hidden" name="school_id" value={school.id} />
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-medium text-slate-500">Élève</label>
                <select required name="student_id" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                  <option value="">Sélectionner un élève</option>
                  {(students ?? []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.last_name} {s.first_name} ({s.student_number})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Nom complet</label>
                <input required name="full_name" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Téléphone</label>
                <input required name="phone" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Lien</label>
                <select name="relationship" className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm">
                  <option value="parent">Parent</option>
                  <option value="mother">Mère</option>
                  <option value="father">Père</option>
                  <option value="guardian">Tuteur légal</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              <div className="flex items-end gap-3">
                <label className="flex items-center gap-1.5 text-xs">
                  <input type="checkbox" name="is_primary" /> Principal
                </label>
                <button type="submit" className="flex-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                  Associer
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">Élève</th>
                <th className="px-4 py-2">N°</th>
                <th className="px-4 py-2">Naissance</th>
                <th className="px-4 py-2">Responsables légaux</th>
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
              {(students || []).map((s) => {
                const studentGuardians = guardiansByStudent.get(s.id) ?? [];
                return (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <Link
                        href={`/school/students/${s.id}?school=${encodeURIComponent(school.id)}`}
                        className="text-teal-800 hover:underline"
                      >
                        {s.last_name} {s.first_name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">{s.student_number || '—'}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {s.birth_date ? new Date(s.birth_date + 'T12:00:00').toLocaleDateString('fr-FR') : '—'}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {studentGuardians.length === 0 ? (
                        <span className="text-slate-400">Aucun</span>
                      ) : (
                        <div className="space-y-1">
                          {studentGuardians.map((g) => (
                            <div key={g.id} className="flex items-center justify-between gap-2">
                              <span>
                                {g.fullName} {g.phone ? `(${g.phone})` : ''} {g.isPrimary ? '· Principal' : ''}
                              </span>
                              {canWriteStudents && (
                                <form action={unlinkGuardianFromStudent}>
                                  <input type="hidden" name="school_id" value={school.id} />
                                  <input type="hidden" name="link_id" value={g.id} />
                                  <button type="submit" className="text-[11px] text-red-600 hover:underline">
                                    Retirer
                                  </button>
                                </form>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs">
          <Link
            href={`?school=${encodeURIComponent(school.id)}${sp.q ? '&q=' + encodeURIComponent(sp.q) : ''}&page=${Math.max(1, page - 1)}`}
            className="rounded border bg-white px-3 py-1.5 font-medium"
          >
            Précédent
          </Link>
          <span className="text-slate-500">
            Page {page} / {totalPages}
          </span>
          <Link
            href={`?school=${encodeURIComponent(school.id)}${sp.q ? '&q=' + encodeURIComponent(sp.q) : ''}&page=${Math.min(totalPages, page + 1)}`}
            className="rounded border bg-white px-3 py-1.5 font-medium"
          >
            Suivant
          </Link>
        </div>
      )}
    </main>
  );
}
