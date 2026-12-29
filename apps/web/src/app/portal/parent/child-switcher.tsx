import type { AuthorizedParentChild } from '@sms-pro/domain';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export function ParentPortalEmptyState({
  title,
  moduleBlocked,
  unauthorizedRequest,
}: {
  title: string;
  moduleBlocked?: boolean;
  unauthorizedRequest?: boolean;
}) {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="rounded-xl border border-[#DCE4ED] bg-white p-8">
        <h1 className="text-xl font-bold text-[#10243A]">{title}</h1>
        {unauthorizedRequest && (
          <p role="alert" className="mt-2 text-sm text-amber-800">
            Accès refusé à l&apos;élève demandé.
          </p>
        )}
        <p className="mt-2 text-sm text-slate-500">
          {moduleBlocked
            ? 'Le portail familles (M14) n’est pas disponible pour les établissements rattachés à votre compte.'
            : 'Aucun enfant n\'est actuellement rattaché à votre compte parent. Contactez l\'administration de votre établissement.'}
        </p>
      </div>
    </main>
  );
}

export function ParentUnauthorizedBanner({ unauthorizedRequest }: { unauthorizedRequest: boolean }) {
  if (!unauthorizedRequest) return null;
  return (
    <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
      Accès refusé à l&apos;élève demandé. Affichage de votre enfant autorisé.
    </p>
  );
}

export function ParentChildSwitcher({
  items,
  selectedId,
  hrefFor,
}: {
  items: AuthorizedParentChild[];
  selectedId: string;
  hrefFor: (studentId: string) => string;
}) {
  return (
    <nav aria-label="Sélection enfant" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c) => (
        <Link
          key={c.id}
          href={hrefFor(c.id)}
          className={`rounded-xl border p-4 transition ${
            c.id === selectedId ? 'border-[#087F78] bg-teal-50/50 shadow-sm' : 'bg-white hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-900">
              {c.last_name} {c.first_name}
            </span>
            {c.id === selectedId && <Badge variant="success">Actif</Badge>}
          </div>
          <p className="mt-1 text-xs text-slate-500">{c.school_name}</p>
        </Link>
      ))}
    </nav>
  );
}
