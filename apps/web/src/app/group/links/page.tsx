import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Link as LinkIcon, Search, Building2, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function GroupLinksPage({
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
    .from('group_school_links')
    .select('id, group_id, school_id, status, created_at, groups(code, name), schools(school_name, code)')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('groups.name', `%${search}%`).or(`schools.school_name.ilike.%${search}%`);
  }

  const { data: links, error } = await query;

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
    active: 'Actif',
    suspended: 'Suspendu',
    revoked: 'Révoqué',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Espace Groupe</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Rattachements écoles</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les rattachements entre groupes et établissements.
          </p>
        </div>
        <Link
          href="/group/links"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Building2 className="w-4 h-4" /> Nouveau rattachement
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Rattachement enregistré avec succès.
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
              placeholder="Rechercher un rattachement…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <select
            name="status"
            defaultValue={status}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actif</option>
            <option value="pending">En attente</option>
            <option value="suspended">Suspendu</option>
            <option value="revoked">Révoqué</option>
          </select>
        </div>
        <div className="px-5 py-3 text-sm font-semibold text-slate-900">
          {links?.length ?? 0} rattachement(s)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Groupe</th>
                <th className="px-5 py-3">Établissement</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(links ?? []).map((l: any) => {
                const group = l.groups as any;
                const school = l.schools as any;
                return (
                  <tr key={l.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3">
                      <Link
                        href={`/group/${l.group_id}`}
                        className="font-medium text-slate-900 hover:text-teal-600"
                      >
                        {group?.name || group?.code}
                      </Link>
                    </td>
                    <td className="px-5 py-3">
                      <Link
                        href={`/schools/${l.school_id}`}
                        className="font-medium text-slate-900 hover:text-teal-600"
                      >
                        {school?.school_name || school?.code}
                      </Link>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          l.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : l.status === 'pending'
                            ? 'bg-blue-100 text-blue-700'
                            : l.status === 'suspended'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {statusLabels[l.status] ?? l.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(l.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/group/links/${l.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {(links ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                    Aucun rattachement trouvé.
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
