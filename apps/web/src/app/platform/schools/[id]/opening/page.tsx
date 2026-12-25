import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Clock, Search, Shield, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolOpeningPage({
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
    .from('school_opening_requests')
    .select('id, school_id, version, status, families_open, created_at, schools(school_name, code)')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('status', `%${search}%`);
  }

  const { data: openings, error } = await query;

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

  const statusLabels: Record<string, string> = {
    draft: 'Brouillon',
    submitted: 'Soumis',
    approved: 'Approuvé',
    opened: 'Ouvert',
    closed: 'Fermé',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Ouverture d'école</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestion des ouvertures d'établissements scolaires.
          </p>
        </div>
        <Link
          href="/platform/schools/[id]/opening"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Clock className="w-4 h-4" /> Nouvelle ouverture
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Ouverture enregistrée avec succès.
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
              placeholder="Rechercher une ouverture…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <select
            name="status"
            defaultValue={status}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="draft">Brouillon</option>
            <option value="submitted">Soumis</option>
            <option value="approved">Approuvé</option>
            <option value="opened">Ouvert</option>
            <option value="closed">Fermé</option>
          </select>
        </div>
        <div className="px-5 py-3 text-sm font-semibold text-slate-900">
          {openings?.length ?? 0} ouverture(s)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Établissement</th>
                <th className="px-5 py-3">Version</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Familles ouvertes</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(openings ?? []).map((o: any) => {
                const school = o.schools as any;
                return (
                  <tr key={o.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3">
                      <Link
                        href={`/platform/schools/${o.school_id}`}
                        className="font-medium text-slate-900 hover:text-teal-600"
                      >
                        {school?.school_name || school?.code}
                      </Link>
                    </td>
                    <td className="px-5 py-3 font-mono text-sm">{o.version}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          o.status === 'opened'
                            ? 'bg-green-100 text-green-700'
                            : o.status === 'approved'
                            ? 'bg-blue-100 text-blue-700'
                            : o.status === 'draft'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {statusLabels[o.status] ?? o.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {o.families_open ? 'Oui' : 'Non'}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(o.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/platform/schools/[id]/opening/${o.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {(openings ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucune ouverture trouvée.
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
