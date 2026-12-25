import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Package, Search, Shield, CreditCard } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolModulesPage({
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
    .from('school_modules')
    .select('id, school_id, module_id, is_active, configured_at, saas_modules(code, name, description)')
    .order('module_id', { ascending: true });

  if (search) {
    query = query.ilike('saas_modules.name', `%${search}%`).or(`saas_modules.code.ilike.%${search}%`);
  }

  const { data: modules, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/platform/schools" className="text-sm text-teal-700 underline">
          ← Retour à la liste des établissements
        </Link>
      </div>
    );
  }

  const activeCount = modules?.filter((m: any) => m.is_active).length ?? 0;

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Gestion des modules</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les modules activés pour cet établissement.
          </p>
        </div>
        <Link
          href="/platform/schools/[id]/modules"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Package className="w-4 h-4" /> Configurer les modules
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Modules mis à jour avec succès.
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
              placeholder="Rechercher un module…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {activeCount} / {modules?.length ?? 0} module(s) actif(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Module</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(modules ?? []).map((m: any) => {
                const sm = m.saas_modules as any;
                return (
                  <tr key={m.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-mono text-sm">{sm?.code || m.module_id}</td>
                    <td className="px-5 py-3">
                      <Link
                        href={`/platform/schools/[id]/modules/${m.module_id}`}
                        className="font-medium text-slate-900 hover:text-teal-600"
                      >
                        {sm?.name || m.module_id}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {sm?.description || '—'}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          m.is_active
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {m.is_active ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        className={`rounded-md px-3 py-1 text-xs ${m.is_active ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                      >
                        {m.is_active ? 'Désactiver' : 'Activer'}
                      </button>
                    </td>
                  </tr>
                )
              })}
              {(modules ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                    Aucun module configuré.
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
