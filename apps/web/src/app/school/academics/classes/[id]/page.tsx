import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { changeStudentClass, updateClass } from '../actions';

export const dynamic = 'force-dynamic';

type StudentRow = {
  id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
  matricule: string | null;
};

export default async function ClassDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const q = await searchParams;
  const { db, user, school, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  await requireSchoolModule('M03', school.id);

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

  const { data: cls } = await db
    .from('classes')
    .select('id, name, level_name, level, capacity, max_students, academic_year_id')
    .eq('id', id)
    .eq('school_id', school.id)
    .maybeSingle();

  if (!cls) {
    return (
      <div className="mx-auto max-w-6xl space-y-4">
        <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Classe introuvable pour cet établissement.
        </p>
        <Link href={'/school/academics/classes?school=' + encodeURIComponent(school.id)} className="text-sm text-[#087F78] underline">
          Retour aux classes
        </Link>
      </div>
    );
  }

  const yearId = cls.academic_year_id;
  const cap = cls.capacity ?? cls.max_students ?? 30;

  const [{ data: enrollments }, { data: siblingClasses }] = await Promise.all([
    db
      .from('enrollments')
      .select('id, student_id, status')
      .eq('school_id', school.id)
      .eq('class_id', cls.id)
      .eq('academic_year_id', yearId)
      .in('status', ['enrolled', 'active']),
    db
      .from('classes')
      .select('id, name, capacity, max_students')
      .eq('school_id', school.id)
      .eq('academic_year_id', yearId)
      .neq('id', cls.id)
      .order('name'),
  ]);

  const studentIds = [...new Set((enrollments ?? []).map((row) => row.student_id).filter(Boolean))];
  const { data: students } =
    studentIds.length > 0
      ? await db
          .from('students')
          .select('id, first_name, last_name, student_number, matricule')
          .eq('school_id', school.id)
          .in('id', studentIds)
      : { data: [] as StudentRow[] };

  const studentsById = new Map((students ?? []).map((student) => [student.id, student]));
  const enrolledRows = (enrollments ?? [])
    .map((enrollment) => {
      const student = studentsById.get(enrollment.student_id);
      return {
        enrollmentId: enrollment.id,
        studentId: enrollment.student_id,
        lastName: student?.last_name ?? 'Élève',
        firstName: student?.first_name ?? '',
        identifier: student?.student_number ?? student?.matricule ?? null,
      };
    })
    .sort((a, b) => a.lastName.localeCompare(b.lastName, 'fr') || a.firstName.localeCompare(b.firstName, 'fr'));

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';
  const otherClasses = siblingClasses ?? [];

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="space-y-2">
        <Link
          href={'/school/academics/classes?school=' + encodeURIComponent(school.id)}
          className="text-sm text-[#087F78] underline-offset-2 hover:underline"
        >
          ← Classes &amp; Groupes
        </Link>
        <h1 className="text-2xl font-bold text-[#10243A]">
          {cls.name} · {school.commercial_name ?? school.name}
        </h1>
        <p className="text-sm text-slate-500">
          Niveau {cls.level_name ?? cls.level ?? '—'} · Effectif {enrolledRows.length} / {cap}
        </p>
      </header>

      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Modifications enregistrées.
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {canManageClasses && (
        <form action={updateClass} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-3">
          <input type="hidden" name="school_id" value={school.id} />
          <input type="hidden" name="class_id" value={cls.id} />
          <label className="block text-xs font-medium">
            Nom
            <input required name="name" defaultValue={cls.name} className={input} />
          </label>
          <label className="block text-xs font-medium">
            Niveau
            <input required name="level_name" defaultValue={cls.level_name ?? cls.level ?? ''} className={input} />
          </label>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Enregistrer
            </button>
          </div>
        </form>
      )}

      <section className="overflow-x-auto rounded-xl border border-[#DCE4ED] bg-white">
        <h2 className="border-b border-[#DCE4ED] bg-[#F4F7FB] px-4 py-3 text-sm font-semibold text-[#10243A]">
          Élèves inscrits
        </h2>
        {enrolledRows.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-slate-400">Aucun élève inscrit dans cette classe.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#DCE4ED] text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Élève</th>
                <th className="px-4 py-3">Identifiant</th>
                {canManageClasses && <th className="px-4 py-3">Changement de classe</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {enrolledRows.map((row) => (
                <tr key={row.enrollmentId}>
                  <td className="px-4 py-3 font-medium text-[#10243A]">
                    {row.studentId ? (
                      <Link
                        href={`/school/students/${row.studentId}?school=${encodeURIComponent(school.id)}`}
                        className="text-[#087F78] underline-offset-2 hover:underline"
                      >
                        {row.lastName} {row.firstName}
                      </Link>
                    ) : (
                      `${row.lastName} ${row.firstName}`
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.identifier ?? '—'}</td>
                  {canManageClasses && (
                    <td className="px-4 py-3">
                      {otherClasses.length === 0 ? (
                        <span className="text-xs text-slate-400">Aucune autre classe cette année.</span>
                      ) : (
                        <form action={changeStudentClass} className="flex flex-wrap items-center gap-2">
                          <input type="hidden" name="school_id" value={school.id} />
                          <input type="hidden" name="class_id" value={cls.id} />
                          <input type="hidden" name="enrollment_id" value={row.enrollmentId} />
                          <select
                            required
                            name="target_class_id"
                            className="rounded border border-[#DCE4ED] px-2 py-1 text-xs"
                            aria-label={'Nouvelle classe pour ' + row.lastName + ' ' + row.firstName}
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Choisir une classe
                            </option>
                            {otherClasses.map((target) => (
                              <option key={target.id} value={target.id}>
                                {target.name}
                              </option>
                            ))}
                          </select>
                          <button type="submit" className="rounded border border-[#DCE4ED] px-2.5 py-1 text-xs font-medium">
                            Transférer
                          </button>
                        </form>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
