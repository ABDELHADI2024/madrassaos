import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';
import { redirect } from 'next/navigation';

export default async function DirectorPage() {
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

  const canViewAdmissions = hasEffectivePermission(effective, 'admissions.read');
  const canViewPersonnel = hasEffectivePermission(effective, 'hr.read');
  const canViewAttendance = hasEffectivePermission(effective, 'attendance.read');
  const canViewDiscipline = hasEffectivePermission(effective, 'discipline.read');
  const canViewCommunication = hasEffectivePermission(effective, 'communication.read');
  const canViewFinance = hasEffectivePermission(effective, 'finance.read');

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord directeur</h1>
          <p className="mt-1 text-slate-500">
            Pilotage de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-700">
            Directeur d'établissement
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
          <p className="text-xs text-slate-500">Modules activés</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {(ctx.school.enabled_modules?.length ?? 0)}
          </p>
        </div>
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs text-slate-500">Années scolaires</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ctx.years.length}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        {canViewAdmissions && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Admissions</h2>
            <p className="mt-2 text-sm text-slate-500">Suivi des admissions</p>
            <a
              href="/school/admissions"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewPersonnel && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Personnel</h2>
            <p className="mt-2 text-sm text-slate-500">Suivi du personnel RH</p>
            <a
              href="/school/hr"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewAttendance && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Présences</h2>
            <p className="mt-2 text-sm text-slate-500">Suivi assiduité</p>
            <a
              href="/school/attendance"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewDiscipline && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Discipline</h2>
            <p className="mt-2 text-sm text-slate-500">Événements disciplinaires</p>
            <a
              href="/school/discipline"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewCommunication && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Communication</h2>
            <p className="mt-2 text-sm text-slate-500">Messages et annonces</p>
            <a
              href="/school/communication"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
        {canViewFinance && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Finance</h2>
            <p className="mt-2 text-sm text-slate-500">Indicateurs financiers</p>
            <a
              href="/school/finance"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Voir →
            </a>
          </div>
        )}
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-700">Décisions en attente</h2>
        <p className="mt-2 text-sm text-slate-500">
          Aucun élément en attente pour le moment.
        </p>
      </div>
    </div>
  );
}
