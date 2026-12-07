'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-2xl p-6 lg:p-12">
      <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-slate-200 bg-white shadow-sm p-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600 mb-4">
          <RefreshCw className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-[#10243A]">Une erreur est survenue</h2>
        <p className="mt-2 text-sm text-slate-500 max-w-md">
          Impossible de charger cette page. Veuillez réessayer ou revenir au tableau de bord.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={() => reset()} className="w-auto">
            Réessayer
          </Button>
          <Button variant="outline" onClick={() => router.push('/school/dashboard')} className="w-auto">
            Retour au tableau de bord
          </Button>
        </div>
      </div>
    </div>
  );
}