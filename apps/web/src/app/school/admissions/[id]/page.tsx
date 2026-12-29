import Link from 'next/link';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { requireSchoolContext } from '@/lib/school-context';
import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import { parseAdmissionChecklist } from '../checklist';
import { enrollAdmittedStudent, updateAdmissionChecklist, updateAdmissionStatus } from '../actions';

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

function formatTimestamp(value: string | null | undefined) {
  return value ? new Date(value).toLocaleString('fr-FR') : '—';
}

export default async function AdmissionDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ school?: string; year?: string; error?: string; saved?: string }>;
}) {
  const { id } = await params;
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

  if (!z.string().uuid().safeParse(id).success) notFound();

  const listHref = `/school/admissions?school=${encodeURIComponent(school.id)}${
    activeYear ? `&year=${encodeURIComponent(activeYear.id)}` : ''
  }`;

  if (!activeYear) {
    return (
      <main className="mx-auto max-w-5xl space-y-4 p-6">
        <Link href={listHref} className="text-sm font-medium text-teal-700 hover:underline">
          Retour aux candidatures
        </Link>
        <p className="rounded-lg border bg-white p-6 text-slate-600">Aucune année scolaire sélectionnée.</p>
      </main>
    );
  }

  const [{ data: admission, error: admissionError }, { data: classes }] = await Promise.all([
    db
      .from('admissions')
      .select(
        'id, candidate_first_name, candidate_last_name, guardian_name, guardian_phone, guardian_email, desired_level, stage, documents_checklist, converted_student_id, created_at, updated_at'
      )
      .eq('id', id)
      .eq('school_id', school.id)
      .eq('target_academic_year_id', activeYear.id)
      .maybeSingle(),
    db
      .from('classes')
      .select('id, name')
      .eq('school_id', school.id)
      .eq('academic_year_id', activeYear.id)
      .order('name'),
  ]);

  if (admissionError) {
    return (
      <main className="mx-auto max-w-5xl space-y-4 p-6">
        <Link href={listHref} className="text-sm font-medium text-teal-700 hover:underline">
          Retour aux candidatures
        </Link>
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900" role="alert">
          Impossible de charger cette candidature.
        </p>
      </main>
    );
  }

  if (!admission) notFound();

  const checklist = parseAdmissionChecklist(admission.documents_checklist);
  const checklistWritable = checklist !== null;

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      <header className="space-y-2">
        <Link href={listHref} className="text-sm font-medium text-teal-700 hover:underline">
          Retour aux candidatures
        </Link>
        <p className="text-sm font-semibold text-teal-700">SMS PRO · Admissions</p>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-slate-900">
            {admission.candidate_last_name} {admission.candidate_first_name}
          </h1>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[admission.stage] || 'bg-slate-100'}`}>
            {STATUS_LABELS[admission.stage] || admission.stage}
          </span>
        </div>
        <p className="text-sm text-slate-500">Dossier de candidature réel, distinct de l’inscription annuelle (C06).</p>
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

      <nav className="flex flex-wrap gap-2">
        {schools.map((s) => (
          <Link
            key={s.id}
            href={`/school/admissions/${admission.id}?school=${encodeURIComponent(s.id)}`}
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
            href={`/school/admissions/${admission.id}?school=${encodeURIComponent(school.id)}&year=${encodeURIComponent(y.id)}`}
            className={`rounded border px-3 py-1.5 text-sm ${
              y.id === activeYear.id ? 'border-teal-600 bg-teal-50 text-teal-800' : 'bg-white'
            }`}
          >
            {y.label ?? y.name}
          </Link>
        ))}
      </section>

      <section className="grid gap-4 rounded-xl border bg-white p-5 shadow-sm md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Candidat</h2>
          <p className="mt-2 text-lg font-medium text-slate-900">
            {admission.candidate_last_name} {admission.candidate_first_name}
          </p>
          <p className="mt-1 text-sm text-slate-600">Niveau visé : {admission.desired_level}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Responsable légal</h2>
          <p className="mt-2 text-lg font-medium text-slate-900">{admission.guardian_name}</p>
          <p className="mt-1 text-sm text-slate-600">{admission.guardian_phone}</p>
          {admission.guardian_email ? <p className="text-sm text-slate-600">{admission.guardian_email}</p> : null}
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Étape</h2>
          <p className="mt-2 text-sm text-slate-800">{STATUS_LABELS[admission.stage] || admission.stage}</p>
          {admission.converted_student_id ? (
            <p className="mt-1 text-sm">
              <Link
                href={`/school/students/${admission.converted_student_id}?school=${encodeURIComponent(school.id)}`}
                className="text-teal-800 hover:underline"
              >
                Ouvrir le dossier élève
              </Link>
            </p>
          ) : null}
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Horodatage</h2>
          <p className="mt-2 text-sm text-slate-800">Créée le {formatTimestamp(admission.created_at)}</p>
          <p className="mt-1 text-sm text-slate-800">Mise à jour le {formatTimestamp(admission.updated_at)}</p>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Pièces du dossier</h2>
        {!checklistWritable ? (
          <div className="mt-3 space-y-2">
            <p className="text-sm text-slate-700">
              La valeur enregistrée dans documents_checklist n’est pas une liste de pièces au format attendu
              (libellé, obligatoire, fournie). Elle est affichée en lecture seule et n’est pas modifiée depuis cet
              écran.
            </p>
            <pre className="overflow-x-auto rounded-md bg-slate-50 p-3 text-xs text-slate-700">
              {JSON.stringify(admission.documents_checklist, null, 2)}
            </pre>
          </div>
        ) : checklist.length === 0 && !canManageAdmissions ? (
          <p className="mt-3 text-sm text-slate-600">Aucune pièce enregistrée sur ce dossier.</p>
        ) : canManageAdmissions ? (
          <form action={updateAdmissionChecklist} className="mt-4 space-y-3">
            <input type="hidden" name="school_id" value={school.id} />
            <input type="hidden" name="academic_year_id" value={activeYear.id} />
            <input type="hidden" name="id" value={admission.id} />
            <input type="hidden" name="item_count" value={checklist.length} />
            {checklist.length === 0 ? (
              <p className="text-sm text-slate-600">Aucune pièce enregistrée sur ce dossier.</p>
            ) : (
              <ul className="divide-y divide-slate-100 rounded-lg border">
                {checklist.map((item, index) => (
                  <li key={`${item.label}-${index}`} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.required ? 'Obligatoire' : 'Facultative'}</p>
                    </div>
                    <input type="hidden" name={`label_${index}`} value={item.label} />
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        name={`required_${index}`}
                        value="1"
                        defaultChecked={item.required}
                      />
                      Obligatoire
                    </label>
                    <label className="flex items-center gap-2 text-sm text-slate-700">
                      <input type="checkbox" name={`provided_${index}`} defaultChecked={item.provided} />
                      Fournie
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <div className="grid gap-2 rounded-lg border border-dashed border-slate-200 p-3 md:grid-cols-[1fr_auto_auto_auto]">
              <input
                name="new_label"
                maxLength={120}
                placeholder="Ajouter une pièce saisie (libellé)"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" name="new_required" />
                Obligatoire
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" name="new_provided" />
                Fournie
              </label>
              <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800">
                Enregistrer les pièces
              </button>
            </div>
          </form>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 rounded-lg border">
            {checklist.map((item, index) => (
              <li key={`${item.label}-${index}`} className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 text-sm">
                <span className="font-medium text-slate-900">{item.label}</span>
                <span className="text-slate-500">{item.required ? 'Obligatoire' : 'Facultative'}</span>
                <span className={item.provided ? 'text-green-700' : 'text-amber-700'}>
                  {item.provided ? 'Fournie' : 'Manquante'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {canManageAdmissions && admission.stage !== 'converted' && (
        <section className="rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Décision</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {(admission.stage === 'submitted' || admission.stage === 'rejected' || admission.stage === 'waitlist') && (
              <form action={updateAdmissionStatus}>
                <input type="hidden" name="school_id" value={school.id} />
                <input type="hidden" name="academic_year_id" value={activeYear.id} />
                <input type="hidden" name="id" value={admission.id} />
                <input type="hidden" name="return_to" value="detail" />
                <input type="hidden" name="status" value="reviewing" />
                <button type="submit" className="rounded border px-3 py-1.5 text-sm hover:bg-slate-50">
                  {admission.stage === 'rejected' ? 'Réouvrir' : 'Revue'}
                </button>
              </form>
            )}
            {admission.stage !== 'rejected' && (
              <>
                <form action={updateAdmissionStatus}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="academic_year_id" value={activeYear.id} />
                  <input type="hidden" name="id" value={admission.id} />
                  <input type="hidden" name="return_to" value="detail" />
                  <input type="hidden" name="status" value="waitlist" />
                  <button type="submit" className="rounded border px-3 py-1.5 text-sm hover:bg-blue-50">
                    Liste d’attente
                  </button>
                </form>
                <form action={updateAdmissionStatus}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="academic_year_id" value={activeYear.id} />
                  <input type="hidden" name="id" value={admission.id} />
                  <input type="hidden" name="return_to" value="detail" />
                  <input type="hidden" name="status" value="admitted" />
                  <button type="submit" className="rounded border border-green-600 px-3 py-1.5 text-sm text-green-700 hover:bg-green-50">
                    Admettre
                  </button>
                </form>
                <form action={updateAdmissionStatus}>
                  <input type="hidden" name="school_id" value={school.id} />
                  <input type="hidden" name="academic_year_id" value={activeYear.id} />
                  <input type="hidden" name="id" value={admission.id} />
                  <input type="hidden" name="return_to" value="detail" />
                  <input type="hidden" name="status" value="rejected" />
                  <button type="submit" className="rounded border border-red-600 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50">
                    Refuser
                  </button>
                </form>
              </>
            )}
          </div>
          {admission.stage === 'accepted' && (
            <form action={enrollAdmittedStudent} className="mt-4 flex flex-wrap gap-2">
              <input type="hidden" name="school_id" value={school.id} />
              <input type="hidden" name="academic_year_id" value={activeYear.id} />
              <input type="hidden" name="admission_id" value={admission.id} />
              <input type="hidden" name="return_to" value="detail" />
              <select name="class_id" required aria-label="Classe" className="rounded border px-2 py-1.5 text-sm">
                <option value="">Choisir une classe</option>
                {(classes || []).map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.name}
                  </option>
                ))}
              </select>
              <button type="submit" className="rounded bg-teal-700 px-3 py-1.5 text-sm text-white">
                Inscrire
              </button>
            </form>
          )}
        </section>
      )}
    </main>
  );
}
