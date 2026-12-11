import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { MfaForm } from './form';

export default async function MfaPage({ searchParams }: {
  searchParams: Promise<{ school?: string; space?: string }>;
}) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const { school, space } = await searchParams;
  const root = space === 'platform' ? '/platform/opening' : '/school/opening';
  const returnTo = z.string().uuid().safeParse(school).success ? root + '?school=' + school : root;

  return (
    <main className="mx-auto max-w-lg p-6">
      <section className="space-y-4 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <h1 className="text-xl font-semibold">Double authentification</h1>
        <MfaForm returnTo={returnTo} />
      </section>
    </main>
  );
}
