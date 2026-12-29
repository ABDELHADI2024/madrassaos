import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createEnrollment, updateEnrollment } from '../actions';

export const dynamic = 'force-dynamic';
const statuses = { enrolled: 'Inscrit', promoted: 'Promu', retained: 'Redoublant', transferred: 'Transféré', withdrawn: 'Retiré' };

export default async function EnrollmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const q = await searchParams;
  const { db, user, schools, school, years, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(
    q.school,
    q.year,
    'read'
  );

  if (!school) {
    return <main className="p-6">Aucun établissement accessible.</main>;
  }

  await requireSchoolModule('M02', school.id);

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canReadAdmissions = hasEffectivePermission(effective, 'admissions.read');
  const canManageAdmissions = hasEffectivePermission(effective, 'admissions.manage');

  if (!canReadAdmissions) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Accès refusé : permission admissions.read requise pour consulter les inscriptions.
        </p>
      </main>
    );
  }

  const year = years.find((y) => y.id === q.year) ?? activeYear;
  const [students, classes, enrollments] = await Promise.all([
    db.from('students').select('id,first_name,last_name,matricule').eq('school_id', school.id).order('last_name'),
    db
      .from('classes')
      .select('id,name')
      .eq('school_id', school.id)
      .eq('academic_year_id', year?.id ?? '00000000-0000-0000-0000-000000000000')
      .order('name'),
    db
      .from('enrollments')
      .select('id,student_id,class_id,status')
      .eq('school_id', school.id)
      .eq('academic_year_id', year?.id ?? '00000000-0000-0000-0000-000000000000'),
  ]);
  const rows = enrollments.data ?? [];
  const names = new Map((students.data ?? []).map((s) => [s.id, s.last_name + ' ' + s.first_name]));
  const options = (classes.data ?? []).map((c) => (
    <option key={c.id} value={c.id}>
      {c.name}
    </option>
  ));

  return (
    <main className="mx-auto max-w-6xl space-y-5 p-5">
      <h1 className="text-2xl font-bold">Inscriptions annuelles — SMS PRO</h1>
      <Link href={'/school/admissions?school=' + school.id} className="underline">
        Admissions
      </Link>
      <nav className="flex flex-wrap gap-3">
        {schools.map((s) => (
          <Link key={s.id} href={'?school=' + s.id}>
            {s.commercial_name || s.name}
          </Link>
        ))}
      </nav>
      <nav className="flex flex-wrap gap-3">
        {years.map((y) => (
          <Link key={y.id} href={'?school=' + school.id + '&year=' + y.id}>
            {y.label || y.name}
          </Link>
        ))}
      </nav>
      {q.error && (
        <p role="alert">
          {q.error === 'CLASS_CAPACITY_FULL'
            ? 'Classe complète : aucun siège disponible.'
            : q.error === 'TARGET_CLASS_INVALID'
              ? 'Classe cible introuvable pour cette année scolaire.'
              : q.error === 'ENROLLMENT_NOT_FOUND'
                ? 'Inscription introuvable dans cet établissement.'
                : 'Opération refusée ou impossible.'}
        </p>
      )}
      {q.saved && <p role="status">Inscription enregistrée.</p>}
      {(students.error || classes.error || enrollments.error) && <p role="alert">Chargement incomplet.</p>}
      {year && (
        <>
          <h2 className="font-semibold">{year.label || year.name}</h2>
          {canManageAdmissions && (
            <form action={createEnrollment} className="flex flex-wrap gap-3 rounded border p-4">
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="academic_year_id" value={year.id} />
              <select name="student_id" required aria-label="Élève">
                <option value="">Choisir un élève</option>
                {(students.data ?? [])
                  .filter((s) => !rows.some((e) => e.student_id === s.id))
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.last_name} {s.first_name} — {s.matricule}
                    </option>
                  ))}
              </select>
              <select name="class_id" required aria-label="Classe">
                <option value="">Choisir une classe</option>
                {options}
              </select>
              <button className="rounded bg-teal-700 px-3 py-2 text-white">Inscrire</button>
            </form>
          )}
          {rows.map((e) =>
            canManageAdmissions ? (
              <form key={e.id} action={updateEnrollment} className="flex flex-wrap items-center gap-3 border-b py-3">
                <input type="hidden" name="id" value={e.id} />
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="academic_year_id" value={year.id} />
                <span>{names.get(e.student_id) ?? 'Élève'}</span>
                <select name="class_id" required defaultValue={e.class_id} aria-label="Classe">
                  {options}
                </select>
                <select name="status" defaultValue={e.status} aria-label="Statut">
                  {Object.entries(statuses).map(([v, l]) => (
                    <option key={v} value={v}>
                      {l}
                    </option>
                  ))}
                </select>
                <button className="rounded border px-3 py-1">Enregistrer</button>
              </form>
            ) : (
              <div key={e.id} className="flex flex-wrap items-center gap-3 border-b py-3">
                <span>{names.get(e.student_id) ?? 'Élève'}</span>
                <span>{(classes.data ?? []).find((c) => c.id === e.class_id)?.name ?? e.class_id}</span>
                <span>{statuses[e.status as keyof typeof statuses] ?? e.status}</span>
              </div>
            )
          )}
          {rows.length === 0 && <p>Aucune inscription pour cette année.</p>}
        </>
      )}
    </main>
  );
}
