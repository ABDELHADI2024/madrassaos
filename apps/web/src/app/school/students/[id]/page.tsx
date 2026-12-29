import Link from 'next/link';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { linkGuardianToStudent, unlinkGuardianFromStudent, updateStudent } from '../actions';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const GENDER_LABELS: Record<string, string> = {
  M: 'Masculin',
  F: 'Féminin',
  X: 'Autre / non précisé',
};

const STATUS_LABELS: Record<string, string> = {
  active: 'Actif',
  suspended: 'Suspendu',
  inactive: 'Inactif',
};

const AUTH_TYPE_LABELS: Record<string, string> = {
  exit: 'Sortie',
  pickup: 'Récupération',
  trip: 'Sortie pédagogique',
  medical: 'Médical',
  other: 'Autre',
};

function formatDate(value: string | null | undefined) {
  if (!value) return '—';
  return new Date(value + (value.length === 10 ? 'T12:00:00' : '')).toLocaleDateString('fr-FR');
}

function display(value: string | null | undefined) {
  return value && value.trim() ? value : '—';
}

type GuardianLink = {
  id: string;
  relationship: string | null;
  is_primary: boolean | null;
  guardians:
    | { full_name: string; phone: string | null; email: string | null }
    | { full_name: string; phone: string | null; email: string | null }[]
    | null;
};

export default async function StudentDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ school?: string; error?: string; saved?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const { db, user, schools, school, activeYear, isPlatformAdmin, isOwner } = await requireSchoolContext(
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

  const listHref = `/school/students?school=${encodeURIComponent(school.id)}`;

  if (!z.string().uuid().safeParse(id).success) {
    return (
      <main className="mx-auto max-w-5xl space-y-4 p-6">
        <Link href={listHref} className="text-sm text-teal-700 underline">
          ← Retour à la liste
        </Link>
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Identifiant élève invalide.
        </p>
      </main>
    );
  }

  const studentSelect =
    'id, school_id, class_id, matricule, student_number, first_name, last_name, gender, birth_date, parent_name, parent_phone, parent_email, is_active, status, address, medical_notes, remarks, user_id, created_at, updated_at, massar_code, external_id';

  let studentResult = await db
    .from('students')
    .select(studentSelect)
    .eq('id', id)
    .eq('school_id', school.id)
    .maybeSingle();

  if (studentResult.error) {
    studentResult = await db
      .from('students')
      .select(
        'id, school_id, class_id, matricule, student_number, first_name, last_name, gender, birth_date, parent_name, parent_phone, parent_email, is_active, status, address, medical_notes, remarks, user_id, created_at, updated_at'
      )
      .eq('id', id)
      .eq('school_id', school.id)
      .maybeSingle();
  }

  const student = studentResult.data;
  if (!student) {
    return (
      <main className="mx-auto max-w-5xl space-y-4 p-6">
        <Link href={listHref} className="text-sm text-teal-700 underline">
          ← Retour à la liste
        </Link>
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          {studentResult.error
            ? `Dossier indisponible : ${studentResult.error.message}`
            : 'Élève introuvable dans cet établissement.'}
        </p>
      </main>
    );
  }

  const [{ data: links }, enrollmentQuery, authorizationsQuery] = await Promise.all([
    db
      .from('student_guardians')
      .select('id, relationship, is_primary, guardians(full_name, phone, email)')
      .eq('school_id', school.id)
      .eq('student_id', student.id),
    activeYear
      ? db
          .from('enrollments')
          .select('id, status, enrolled_at, class_id, academic_year_id, classes(name, level_name)')
          .eq('school_id', school.id)
          .eq('student_id', student.id)
          .eq('academic_year_id', activeYear.id)
          .maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    db
      .from('parent_authorizations')
      .select('id, authorization_type, title, details, valid_from, valid_until, status, created_at')
      .eq('school_id', school.id)
      .eq('student_id', student.id)
      .order('created_at', { ascending: false })
      .limit(50),
  ]);

  const guardians = (links ?? []) as GuardianLink[];
  const enrollment = enrollmentQuery.data;
  const classRaw = enrollment?.classes as unknown as
    | { name: string; level_name: string | null }
    | { name: string; level_name: string | null }[]
    | null
    | undefined;
  const enrolledClass = Array.isArray(classRaw) ? classRaw[0] : classRaw;

  let fallbackClassName: string | null = null;
  if (!enrolledClass && student.class_id) {
    const { data: cls } = await db
      .from('classes')
      .select('name, level_name')
      .eq('id', student.class_id)
      .eq('school_id', school.id)
      .maybeSingle();
    fallbackClassName = cls ? `${cls.name}${cls.level_name ? ` · ${cls.level_name}` : ''}` : null;
  }

  const fieldClass = 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm';

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS Horizon · Pédagogie</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            {student.last_name} {student.first_name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            PED-STU-01 — Dossier élève permanent. L&apos;inscription annuelle reste distincte (C06).
          </p>
        </div>
        <Link href={listHref} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-teal-800 hover:bg-slate-50">
          ← Liste des élèves
        </Link>
      </header>

      <nav className="flex flex-wrap gap-2">
        {schools.map((s) => (
          <Link
            key={s.id}
            href={`/school/students/${student.id}?school=${encodeURIComponent(s.id)}`}
            className={`rounded-lg border px-4 py-2 text-sm ${
              s.id === school.id ? 'border-teal-700 bg-teal-700 text-white' : 'bg-white hover:bg-slate-50'
            }`}
          >
            {s.commercial_name ?? s.name}
          </Link>
        ))}
      </nav>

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

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Identité et dossier</h2>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">N° élève</dt>
            <dd className="mt-1 font-mono text-sm">{display(student.student_number || student.matricule)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Matricule</dt>
            <dd className="mt-1 font-mono text-sm">{display(student.matricule)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Statut</dt>
            <dd className="mt-1 text-sm">{STATUS_LABELS[student.status] ?? display(student.status)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Date de naissance</dt>
            <dd className="mt-1 text-sm">{formatDate(student.birth_date)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Genre</dt>
            <dd className="mt-1 text-sm">{student.gender ? GENDER_LABELS[student.gender] ?? student.gender : '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Compte lié</dt>
            <dd className="mt-1 font-mono text-xs">{display(student.user_id)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Adresse</dt>
            <dd className="mt-1 text-sm">{display(student.address)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Code Massar</dt>
            <dd className="mt-1 text-sm">{display('massar_code' in student ? student.massar_code : null)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Identifiant externe</dt>
            <dd className="mt-1 text-sm">{display('external_id' in student ? student.external_id : null)}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase text-slate-500">Remarques médicales</dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm">{display(student.medical_notes)}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase text-slate-500">Remarques</dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm">{display(student.remarks)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Créé le</dt>
            <dd className="mt-1 text-sm">{formatDate(student.created_at)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Mis à jour le</dt>
            <dd className="mt-1 text-sm">{formatDate(student.updated_at)}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Inscription et classe</h2>
        {!activeYear ? (
          <p className="text-sm text-slate-500">Aucune année scolaire active : inscription annuelle indisponible.</p>
        ) : enrollmentQuery.error ? (
          <p className="text-sm text-amber-900">Inscription annuelle indisponible : {enrollmentQuery.error.message}</p>
        ) : enrollment ? (
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-xs font-medium uppercase text-slate-500">Année</dt>
              <dd className="mt-1 text-sm">{activeYear.label ?? activeYear.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-slate-500">Classe</dt>
              <dd className="mt-1 text-sm">
                {enrolledClass
                  ? `${enrolledClass.name}${enrolledClass.level_name ? ` · ${enrolledClass.level_name}` : ''}`
                  : display(enrollment.class_id)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-slate-500">Statut d&apos;inscription</dt>
              <dd className="mt-1 text-sm">{display(enrollment.status)}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase text-slate-500">Inscrit le</dt>
              <dd className="mt-1 text-sm">{formatDate(enrollment.enrolled_at)}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-slate-500">
            Aucune inscription annuelle pour {activeYear.label ?? activeYear.name}.
            {fallbackClassName ? ` Classe historique sur le dossier : ${fallbackClassName}.` : ''}
          </p>
        )}
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Responsables légaux</h2>
        {guardians.length === 0 ? (
          <p className="text-sm text-slate-500">Aucun responsable légal associé à ce dossier.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {guardians.map((link) => {
              const g = Array.isArray(link.guardians) ? link.guardians[0] : link.guardians;
              return (
                <li key={link.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                  <span>
                    {g?.full_name ?? 'Responsable'}
                    {g?.phone ? ` · ${g.phone}` : ''}
                    {g?.email ? ` · ${g.email}` : ''}
                    {link.relationship ? ` · ${link.relationship}` : ''}
                    {link.is_primary ? ' · Principal' : ''}
                  </span>
                  {canWriteStudents && (
                    <form action={unlinkGuardianFromStudent}>
                      <input type="hidden" name="school_id" value={school.id} />
                      <input type="hidden" name="student_id" value={student.id} />
                      <input type="hidden" name="link_id" value={link.id} />
                      <input type="hidden" name="return_to" value="detail" />
                      <button type="submit" className="text-xs text-red-600 hover:underline">
                        Retirer
                      </button>
                    </form>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {canWriteStudents && (
          <form action={linkGuardianToStudent} className="mt-4 grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="student_id" value={student.id} />
            <input type="hidden" name="return_to" value="detail" />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Nom complet</label>
              <input required name="full_name" className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Téléphone</label>
              <input required name="phone" className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">E-mail</label>
              <input type="email" name="email" className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Lien</label>
              <select name="relationship" className={fieldClass}>
                <option value="parent">Parent</option>
                <option value="mother">Mère</option>
                <option value="father">Père</option>
                <option value="guardian">Tuteur légal</option>
                <option value="other">Autre</option>
              </select>
            </div>
            <div className="flex items-end gap-3 md:col-span-2">
              <label className="flex items-center gap-1.5 text-xs">
                <input type="checkbox" name="is_primary" /> Principal
              </label>
              <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                Associer un responsable
              </button>
            </div>
          </form>
        )}
        <dl className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Contact dossier — nom</dt>
            <dd className="mt-1 text-sm">{display(student.parent_name)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Contact dossier — téléphone</dt>
            <dd className="mt-1 text-sm">{display(student.parent_phone)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase text-slate-500">Contact dossier — e-mail</dt>
            <dd className="mt-1 text-sm">{display(student.parent_email)}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold">Contacts et autorisations de sortie</h2>
        {authorizationsQuery.error ? (
          <p className="text-sm text-amber-900">
            Autorisations parentales indisponibles dans cette base : {authorizationsQuery.error.message}
          </p>
        ) : (authorizationsQuery.data ?? []).length === 0 ? (
          <p className="text-sm text-slate-500">Aucune autorisation de sortie enregistrée pour cet élève.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {(authorizationsQuery.data ?? []).map((row) => (
              <li key={row.id} className="rounded-lg border border-slate-100 p-3">
                <p className="font-medium">
                  {row.title} · {AUTH_TYPE_LABELS[row.authorization_type] ?? row.authorization_type} · {row.status}
                </p>
                <p className="text-slate-600">{row.details}</p>
                <p className="text-xs text-slate-500">
                  {formatDate(row.valid_from)} → {formatDate(row.valid_until)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Relations fratrie</h2>
          <p className="text-sm text-slate-500">
            Indisponible : aucune table de fratrie n&apos;existe dans le schéma. Aucun lien simulé n&apos;est affiché.
          </p>
        </section>
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Consentements</h2>
          <p className="text-sm text-slate-500">
            Indisponible : aucune table de consentements élève n&apos;existe dans le schéma. Aucun consentement simulé
            n&apos;est affiché.
          </p>
        </section>
      </div>

      {canWriteStudents && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">Modifier le dossier</h2>
          <form action={updateStudent} className="grid gap-3 md:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="id" value={student.id} />
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Prénom</label>
              <input name="first_name" required defaultValue={student.first_name} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Nom</label>
              <input name="last_name" required defaultValue={student.last_name} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">N° élève</label>
              <input
                name="student_number"
                defaultValue={student.student_number ?? student.matricule ?? ''}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Date de naissance</label>
              <input type="date" name="birth_date" defaultValue={student.birth_date ?? ''} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Genre</label>
              <select name="gender" defaultValue={student.gender ?? ''} className={fieldClass}>
                <option value="">—</option>
                <option value="M">Masculin</option>
                <option value="F">Féminin</option>
                <option value="X">Autre / non précisé</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Statut</label>
              <select name="status" defaultValue={student.status ?? 'active'} className={fieldClass}>
                <option value="active">Actif</option>
                <option value="suspended">Suspendu</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Adresse</label>
              <input name="address" defaultValue={student.address ?? ''} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Contact — nom</label>
              <input name="parent_name" defaultValue={student.parent_name ?? ''} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Contact — téléphone</label>
              <input name="parent_phone" defaultValue={student.parent_phone ?? ''} className={fieldClass} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Contact — e-mail</label>
              <input type="email" name="parent_email" defaultValue={student.parent_email ?? ''} className={fieldClass} />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Remarques médicales</label>
              <textarea name="medical_notes" rows={3} defaultValue={student.medical_notes ?? ''} className={fieldClass} />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-500">Remarques</label>
              <textarea name="remarks" rows={3} defaultValue={student.remarks ?? ''} className={fieldClass} />
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="rounded-lg bg-teal-700 px-5 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer le dossier
              </button>
            </div>
          </form>
        </section>
      )}
    </main>
  );
}
