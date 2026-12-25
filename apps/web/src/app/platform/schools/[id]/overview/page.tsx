import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Building2, Search, Shield, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (!user || authError) {
    return redirect('/auth/login');
  }

  const schoolId = q.school;

  const query = supabase
    .from('schools')
    .select('id, name, commercial_name, code, slug, status, enabled_modules, owner_user_id, country_code, currency_code, created_at')
    .eq('id', schoolId)
    .single();

  const { data: school, error } = await query;

  if (error || !school) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">École non trouvée</h1>
        <p className="mt-2 text-sm text-slate-500">{error?.message || 'L\'école n\'existe pas.'}</p>
        <Link href="/platform/schools" className="text-sm text-teal-700 underline">
          ← Retour à la liste des établissements
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Vue d'ensemble - {school.commercial_name || school.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Vue d'ensemble de l'établissement {school.code}.
          </p>
        </div>
        <Link
          href="/platform/schools"
          className="text-sm text-teal-700 underline"
        >
          ← Retour à la liste des établissements
        </Link>
      </header>

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-bold text-slate-900">
            <Building2 className="mr-2" /> Informations générales
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          <div>
            <p className="text-xs text-slate-500 uppercase">Nom</p>
            <p className="text-sm font-medium text-slate-900">{school.name}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Code</p>
            <p className="text-sm font-mono text-slate-600">{school.code}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Nom commercial</p>
            <p className="text-sm text-slate-600">{school.commercial_name || '—'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Statut</p>
            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
              school.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
            }`}>
              {school.status}
            </span>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Pays</p>
            <p className="text-sm text-slate-600">{school.country_code}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Devise</p>
            <p className="text-sm text-slate-600">{school.currency_code}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Modules activés</p>
            <p className="text-sm text-slate-600">
              {school.enabled_modules?.join(', ') || 'Aucun'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase">Créé le</p>
            <p className="text-sm text-slate-600">
              {new Date(school.created_at).toLocaleDateString('fr-FR')}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
