'use client';

import { useRouter } from 'next/navigation';

/**
 * Error boundary racine — filet de dernier recours pour toutes les routes
 * non couvertes par les error boundaries des sous-segments
 * (portal, school, platform, group).
 */
export default function RootAppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-xl p-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-[#10243A]">Une erreur est survenue</h2>
        <p className="mt-2 text-sm text-slate-500">
          Impossible d&apos;afficher cette page. Réessayez ou retournez à l&apos;accueil.
        </p>
        {process.env.NODE_ENV === 'development' && error?.message ? (
          <p className="mt-3 break-all text-xs text-slate-400" role="status">
            {error.message}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white"
          >
            Réessayer
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Accueil
          </button>
        </div>
      </div>
    </div>
  );
}
