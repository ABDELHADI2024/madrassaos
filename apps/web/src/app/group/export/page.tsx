import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Download, Search, FileText, Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function GroupExportPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; group?: string; saved?: string; error?: string }>;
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
    .from('group_exports')
    .select('id, export_type, status, record_count, file_url, created_at, groups(code, name)')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('export_type', `%${search}%`);
  }

  const { data: exports, error } = await query;

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/group" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord groupe
        </Link>
      </div>
    );
  }

  const statusLabels: Record<string, string> = {
    pending: 'En attente',
    completed: 'Terminé',
    failed: 'Échoué',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Groupe</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Export CSV groupe</h1>
          <p className="mt-1 text-sm text-slate-500">
            Exportez les données du groupe au format CSV.
          </p>
        </div>
        <Link
          href="/group/export"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Download className="w-4 h-4" /> Nouvel export
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Export enregistré avec succès.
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
              placeholder="Rechercher un export…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {exports?.length ?? 0} export(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Type d'export</th>
                <th className="px-5 py-3">Groupe</th>
                <th className="px-5 py-3">Registres</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(exports ?? []).map((e: any) => {
                const group = e.groups as any;
                return (
                  <tr key={e.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-mono text-sm">{e.export_type}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {group?.name || group?.code}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">{e.record_count ?? 0}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          e.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : e.status === 'failed'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {statusLabels[e.status] ?? e.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(e.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {e.file_url ? (
                        <Link
                          href={e.file_url}
                          className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Télécharger
                        </Link>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                )
              })}
              {(exports ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucun export trouvé.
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
