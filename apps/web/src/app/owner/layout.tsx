import { requireSchoolContext } from '@/lib/school-context';

export default async function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await requireSchoolContext(undefined, undefined, 'mutation');
  if (!ctx.school || !ctx.isOwner) {
    return (
      <div className="mx-auto max-w-4xl py-12 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Accès réservé au propriétaire</h1>
        <p className="mt-4 text-slate-500">
          Vous devez être propriétaire de cet établissement pour accéder à cet espace.
        </p>
      </div>
    );
  }
  return <div className="min-h-full">{children}</div>;
}
