import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { hasEffectivePermission } from '@/lib/rbac-core';

export default async function DirectorLayout({
  children,
  requiredRole,
}: {
  children: React.ReactNode;
  requiredRole?: 'director' | 'pedagogical_director';
}) {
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

  const isDirector = effective.permissions.has('director.access') || ctx.isOwner;
  const isPedagogicalDirector =
    effective.permissions.has('pedagogical_director.access') || ctx.isOwner;

  if (requiredRole === 'director' && !isDirector) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès réservé au directeur</h1>
        <p className="mt-4 text-slate-500">
          Vous devez être directeur de cet établissement pour accéder à cet espace.
        </p>
      </div>
    );
  }

  if (requiredRole === 'pedagogical_director' && !isPedagogicalDirector) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Accès réservé au directeur pédagogique
        </h1>
        <p className="mt-4 text-slate-500">
          Vous devez être directeur pédagogique de cet établissement pour accéder à cet espace.
        </p>
      </div>
    );
  }

  return <div className="min-h-full">{children}</div>;
}
