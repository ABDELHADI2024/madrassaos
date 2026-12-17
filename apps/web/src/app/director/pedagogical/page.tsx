import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function PedagogicalDirectorPage() {
  const ctx = await requireSchoolContext(undefined, undefined, 'read');
  if (!ctx.school) {
    redirect('/director');
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  const canViewAcademics = hasEffectivePermission(effective, 'academics.read');
  const canViewClasses = hasEffectivePermission(effective, 'classes.read');
  const canViewSubjects = hasEffectivePermission(effective, 'subjects.read');
  const canViewEvaluations = hasEffectivePermission(effective, 'evaluations.read');
  const canViewGrades = hasEffectivePermission(effective, 'grades.read');
  const canViewHomework = hasEffectivePermission(effective, 'homework.read');
  const canViewCompetencies = hasEffectivePermission(effective, 'competencies.read');

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord directeur pédagogique</h1>
          <p className="mt-1 text-slate-500">
            Pilotage pédagogique de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
            Directeur pédagogique
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs text-slate-500">Établissement</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs text-slate-500">Statut</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ctx.school.status}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs text-slate-500">Années scolaires</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ctx.years.length}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs text-slate-500">Modules activés</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {(ctx.school.enabled_modules?.length ?? 0)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {canViewAcademics && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Académique</h2>
            <p className="mt-2 text-sm text-slate-500">Années, niveaux, classes</p>
            <a
              href="/school/academics"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewClasses && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Classes</h2>
            <p className="mt-2 text-sm text-slate-500">Gestion des classes et groupes</p>
            <a
              href="/school/academics/classes"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewSubjects && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Matières</h2>
            <p className="mt-2 text-sm text-slate-500">Matières et coefficients</p>
            <a
              href="/school/academics/subjects"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewEvaluations && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Évaluations</h2>
            <p className="mt-2 text-sm text-slate-500">Création et suivi</p>
            <a
              href="/school/academics/exams"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewGrades && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Notes</h2>
            <p className="mt-2 text-sm text-slate-500">Saisie et bulletins</p>
            <a
              href="/school/grades"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewHomework && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Devoirs</h2>
            <p className="mt-2 text-sm text-slate-500">Cahier de texte et rendu</p>
            <a
              href="/school/homework"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Voir →
            </a>
          </div>
        )}
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-700">Progression pédagogique</h2>
        <p className="mt-2 text-sm text-slate-500">
          Consultez les indicateurs de progression par classe et par matière.
        </p>
      </div>
    </div>
  );
}
