import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Settings, Search, Shield, Globe } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SaaSSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; school?: string; saved?: string; error?: string }>;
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

  const search = (q.search ?? '').trim();

  let query = supabase
    .from('saas_platform_settings')
    .select('id, setting_key, setting_value, description, updated_at, updated_by')
    .order('setting_key', { ascending: true });

  if (search) {
    query = query.ilike('setting_key', `%${search}%`).or(
      `description.ilike.%${search}%`
    );
  }

  const { data: settings, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/platform" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord SaaS
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Paramètres plateforme</h1>
          <p className="mt-1 text-sm text-slate-500">
            Configurez les paramètres globaux de la plateforme SaaS.
          </p>
        </div>
        <Link
          href="/platform/settings?status=active"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Shield className="w-4 h-4" /> Nouveau paramètre
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Paramètre enregistré avec succès.
        </p>
      )}
      {q.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {q.error}
        </p>
      )}

      <section className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-3 flex flex-wrap items-center gap-4 sm:flex-row sm:justify-between">
          <div className="relative sm:w-72">
            <Search className="ml-3 h-4 w-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Rechercher un paramètre…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {settings?.length ?? 0} paramètre(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Clé</th>
                <th className="px-5 py-3">Valeur</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Mis à jour le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(settings ?? []).map((s: any) => (
                <tr key={s.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-mono text-sm">{s.setting_key}</td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {s.setting_value}
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {s.description ?? '—'}
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {new Date(s.updated_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/platform/settings/${s.id}`}
                      className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                    >
                      Modifier
                    </Link>
                  </td>
                </tr>
              ))}
              {(settings ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                    Aucun paramètre trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
