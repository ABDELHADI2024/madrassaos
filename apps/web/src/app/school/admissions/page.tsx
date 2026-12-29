import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { sanitizeIlikeTerm } from '@/lib/search-filter';
import { createAdmission, updateAdmissionStatus, enrollAdmittedStudent } from './actions';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Déclarée',
  reviewing: 'En revue',
  waitlist: 'Liste d’attente',
  accepted: 'Admise',
  rejected: 'Refusée',
  converted: 'Inscrite',
};

const STATUS_COLORS: Record<string, string> = {
  submitted: 'bg-slate-100 text-slate-700',
  reviewing: 'bg-amber-100 text-amber-800',
  waitlist: 'bg-blue-100 text-blue-800',
  accepted: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  converted: 'bg-teal-100 text-teal-800',
};

export default async function AdmissionsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; q?: string; stage?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const { db, user, schools, school, years, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(
    q.school,
    q.year,
    'read'
  );

  if (!school) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucun établissement accessible.</p>
      </main>
    );
  }

  await requireSchoolModule('M02', school.id);

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canReadAdmissions = hasEffectivePermission(effective, 'admissions.read');
  const canManageAdmissions = hasEffectivePermission(effective, 'admissions.manage');

  if (!canReadAdmissions) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Accès refusé : permission admissions.read requise pour consulter les candidatures.
        </p>
      </main>
    );
  }

  let admQuery = activeYear
    ? db
        .from('admissions')
        .select(
          'id, candidate_first_name, candidate_last_name, guardian_name, guardian_phone, desired_level, stage, created_at, documents_checklist'
        )
        .eq('school_id', school.id)
        .eq('target_academic_year_id', activeYear.id)
        .order('created_at', { ascending: false })
        .limit(200)
    : null;

  if (admQuery && q.stage && Object.prototype.hasOwnProperty.call(STATUS_LABELS, q.stage)) {
    admQuery = admQuery.eq('stage', q.stage);
  }
  const searchTerm = sanitizeIlikeTerm(q.q);
  if (admQuery && searchTerm) {
    admQuery = admQuery.or(
      `candidate_last_name.ilike.%${searchTerm}%,candidate_first_name.ilike.%${searchTerm}%,guardian_name.ilike.%${searchTerm}%`
    );
  }

  const [{ data: admissions, error: admError }, { data: classes }] = await Promise.all([
    admQuery ?? Promise.resolve({ data: null, error: null }),
    activeYear
      ? db
          .from('classes')
          .select('id, name')
          .eq('school_id', school.id)
          .eq('academic_year_id', activeYear.id)
          .order('name')
      : Promise.resolve({ data: null }),
  ]);

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">SMS PRO · Pédagogie</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Admissions</h1>
          <p className="mt-1 text-sm text-slate-500">
            PED-ADM — Candidatures, pièces, décisions, liste d’attente. Dossier élève permanent distinct de l’inscription
            annuelle (C06).
          </p>
        </div>
        <Link
          href={`/school/admissions/enrollments?school=${encodeURIComponent(school.id)}${activeYear ? '&year=' + encodeURIComponent(activeYear.id) : ''}`}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Inscriptions annuelles
        </Link>
      </header>

      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {q.error}
        </p>
      )}
      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          Enregistrement effectué.
        </p>
      )}
      {admError && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Impossible de charger les admissions.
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

      <section className="flex flex-wrap gap-2">
        {years.map((y) => (
          <Link
            key={y.id}
            href={`?school=${school.id}&year=${y.id}`}
            className={`rounded border px-3 py-1.5 text-sm ${
              y.id === activeYear?.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'
            }`}
          >
            {y.label ?? y.name}
          </Link>
        ))}
      </section>

      {activeYear && canManageAdmissions && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Nouvelle candidature</h2>
          <form action={createAdmission} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={activeYear.id} />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Prénom candidat</label>
              <input name="candidate_first_name" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Nom candidat</label>
              <input name="candidate_last_name" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Responsable légal</label>
              <input name="guardian_name" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Téléphone responsable</label>
              <input name="guardian_phone" required className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Niveau visé</label>
              <input
                name="target_level"
                required
                placeholder="Ex. 6ème année primaire"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer la candidature
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3">
          <h2 className="text-lg font-semibold">Dossiers de candidature ({admissions?.length ?? 0})</h2>
          <form method="get" className="flex flex-wrap gap-2">
            <input type="hidden" name="school" value={school.id} />
            {activeYear && <input type="hidden" name="year" value={activeYear.id} />}
            <input
              name="q"
              defaultValue={q.q ?? ''}
              placeholder="Candidat ou responsable..."
              className="rounded border border-slate-300 px-2.5 py-1 text-xs"
            />
            <select name="stage" defaultValue={q.stage ?? ''} className="rounded border border-slate-300 px-2.5 py-1 text-xs">
              <option value="">Tous statuts</option>
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
            <button type="submit" className="rounded bg-slate-800 px-3 py-1 text-xs font-semibold text-white">
              Filtrer
            </button>
          </form>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2">Candidat</th>
                <th className="px-4 py-2">Responsable</th>
                <th className="px-4 py-2">Niveau</th>
                <th className="px-4 py-2">Statut</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(admissions || []).length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Aucune candidature pour cette année.
                  </td>
                </tr>
              )}
              {(admissions || []).map((a) => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    <Link
                      href={`/school/admissions/${a.id}?school=${encodeURIComponent(school.id)}${
                        activeYear ? `&year=${encodeURIComponent(activeYear.id)}` : ''
                      }`}
                      className="text-teal-800 hover:underline"
                    >
                      {a.candidate_last_name} {a.candidate_first_name}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div>{a.guardian_name}</div>
                    <div className="text-xs text-slate-400">{a.guardian_phone}</div>
                  </td>
                  <td className="px-4 py-3">{a.desired_level}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[a.stage] || 'bg-slate-100'}`}>
                      {STATUS_LABELS[a.stage] || a.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {activeYear && canManageAdmissions && a.stage !== 'converted' && (
                      <div className="flex flex-wrap gap-1">
                        {(a.stage === 'submitted' || a.stage === 'rejected' || a.stage === 'waitlist') && (
                          <form action={updateAdmissionStatus}>
                            <input type="hidden" name="school_id" value={school.id} />
                            <input type="hidden" name="academic_year_id" value={activeYear.id} />
                            <input type="hidden" name="id" value={a.id} />
                            <input type="hidden" name="status" value="reviewing" />
                            <button type="submit" className="rounded border px-2 py-1 text-xs hover:bg-slate-50">
                              {a.stage === 'rejected' ? 'Réouvrir' : 'Revue'}
                            </button>
                          </form>
                        )}
                        {a.stage !== 'rejected' && (
                          <>
                            <form action={updateAdmissionStatus}>
                              <input type="hidden" name="school_id" value={school.id} />
                              <input type="hidden" name="academic_year_id" value={activeYear.id} />
                              <input type="hidden" name="id" value={a.id} />
                              <input type="hidden" name="status" value="waitlist" />
                              <button type="submit" className="rounded border px-2 py-1 text-xs hover:bg-blue-50">Attente</button>
                            </form>
                            <form action={updateAdmissionStatus}>
                              <input type="hidden" name="school_id" value={school.id} />
                              <input type="hidden" name="academic_year_id" value={activeYear.id} />
                              <input type="hidden" name="id" value={a.id} />
                              <input type="hidden" name="status" value="admitted" />
                              <button type="submit" className="rounded border border-green-600 px-2 py-1 text-xs text-green-700 hover:bg-green-50">Admettre</button>
                            </form>
                            <form action={updateAdmissionStatus}>
                              <input type="hidden" name="school_id" value={school.id} />
                              <input type="hidden" name="academic_year_id" value={activeYear.id} />
                              <input type="hidden" name="id" value={a.id} />
                              <input type="hidden" name="status" value="rejected" />
                              <button type="submit" className="rounded border border-red-600 px-2 py-1 text-xs text-red-700 hover:bg-red-50">Refuser</button>
                            </form>
                          </>
                        )}
                      </div>
                    )}
                    {activeYear && canManageAdmissions && a.stage === 'accepted' && (
                      <form action={enrollAdmittedStudent} className="mt-2 flex flex-wrap gap-2">
                        <input type="hidden" name="school_id" value={school.id} />
                        <input type="hidden" name="academic_year_id" value={activeYear.id} />
                        <input type="hidden" name="admission_id" value={a.id} />
                        <select name="class_id" required aria-label="Classe" className="rounded border px-2 py-1 text-xs">
                          <option value="">Choisir une classe</option>
                          {(classes || []).map((cl) => (
                            <option key={cl.id} value={cl.id}>
                              {cl.name}
                            </option>
                          ))}
                        </select>
                        <button type="submit" className="rounded bg-teal-700 px-2 py-1 text-xs text-white">
                          Inscrire
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
