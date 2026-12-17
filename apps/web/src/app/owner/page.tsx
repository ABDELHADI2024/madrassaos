import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';

export default async function OwnerPage() {
  const ctx = await requireSchoolContext(undefined, undefined, 'read');
  if (!ctx.school) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Aucun établissement</h1>
        <p className="mt-4 text-slate-500">Aucun établissement accessible pour ce compte.</p>
      </div>
    );
  }

  const effective = await getEffectivePermissionsForUser(
    ctx.db,
    ctx.school.id,
    ctx.user.id,
    ctx.isPlatformAdmin,
    ctx.isOwner
  );

  const canManageMembers = hasEffectivePermission(effective, 'members.manage');
  const canManageRoles = hasEffectivePermission(effective, 'roles.manage');
  const canManageResponsibilities = hasEffectivePermission(
    effective,
    'responsibilities.manage'
  );
  const canManageDelegations = hasEffectivePermission(
    effective,
    'delegations.manage'
  );

  return (
    <div className="mx-auto max-w-7xl py-8 px-4 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tableau de bord propriétaire
          </h1>
          <p className="mt-1 text-slate-500">
            Gouvernance de {ctx.school.commercial_name ?? ctx.school.name}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-700">
            {ctx.isOwner ? 'Propriétaire' : 'Super Admin'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
            {ctx.school.status}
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {canManageMembers && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Membres</h2>
            <p className="mt-2 text-sm text-slate-500">
              Gérer les collaborateurs et leurs rôles
            </p>
            <a
              href="/owner/members"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Gérer →
            </a>
          </div>
        )}
        {canManageRoles && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Rôles & Permissions</h2>
            <p className="mt-2 text-sm text-slate-500">
              Consulter et configurer les rôles canoniques
            </p>
            <a
              href="/owner/roles"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Configurer →
            </a>
          </div>
        )}
        {canManageResponsibilities && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Responsabilités</h2>
            <p className="mt-2 text-sm text-slate-500">
              Attribuer des responsabilités complémentaires
            </p>
            <a
              href="/owner/governance"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Configurer →
            </a>
          </div>
        )}
        {canManageDelegations && (
          <div className="rounded-xl border bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-700">Délégations</h2>
            <p className="mt-2 text-sm text-slate-500">
              Délégations temporaires et permanents
            </p>
            <a
              href="/owner/governance"
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Configurer →
            </a>
          </div>
        )}
      </div>

      <div className="rounded-xl border bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-700">Modules activés par le SaaS</h2>
        <p className="mt-2 text-sm text-slate-500">
          Les modules suivants sont activés pour cet établissement :
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(ctx.school.enabled_modules ?? []).map((m) => (
            <span key={m} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
