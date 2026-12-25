import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Plus, Search, Calendar, Phone, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SaaSProspectsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; school?: string; status?: string; saved?: string; error?: string }>;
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
  const status = q.status ?? 'all';

  let query = supabase
    .from('saas_prospects')
    .select('id, school_name, contact_name, contact_email, contact_phone, city, country_code, stage, assigned_to, notes, created_at')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('school_name', `%${search}%`).or(`contact_email.ilike.%${search}%,contact_name.ilike.%${search}%`);
  }
  if (status !== 'all') {
    query = query.eq('stage', status);
  }

  const { data: prospects, error } = await query;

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

  const stageLabels: Record<string, string> = {
    lead: 'Prospect',
    qualified: 'Qualifié',
    proposal: 'Proposition',
    won: 'Gagné',
    lost: 'Perdu',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Liste des prospects</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les établissements prospects et leur conversion en clients.
          </p>
        </div>
        <Link
          href="/platform/prospects?stage=lead"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Plus className="w-4 h-4" /> Nouveau prospect
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Prospect enregistré avec succès.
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
              placeholder="Rechercher un établissement…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <select
            name="status"
            defaultValue={status}
            className="rounded border border-slate-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="lead">Prospect</option>
            <option value="qualified">Qualifié</option>
            <option value="proposal">Proposition</option>
            <option value="won">Gagné</option>
            <option value="lost">Perdu</option>
          </select>
        </div>
        <div className="px-5 py-3 text-sm font-semibold text-slate-900">
          {prospects?.length ?? 0} établissement(s)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Établissement</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Ville</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Assigné à</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(prospects ?? []).map((p: any) => (
                <tr key={p.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/platform/prospects/${p.id}`}
                      className="font-medium text-slate-900 hover:text-teal-600"
                    >
                      {p.school_name}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3 h-3 text-slate-400" />
                      <span className="text-sm text-slate-600">{p.contact_email}</span>
                    </div>
                    <p className="text-xs text-slate-400">{p.contact_name}</p>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {p.city ?? '—'}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        p.stage === 'won'
                          ? 'bg-green-100 text-green-700'
                          : p.stage === 'lost'
                          ? 'bg-red-100 text-red-700'
                          : p.stage === 'proposal'
                          ? 'bg-amber-100 text-amber-700'
                          : p.stage === 'qualified'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {stageLabels[p.stage] ?? p.stage}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {p.assigned_to ?? '—'}
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {new Date(p.created_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/platform/prospects/${p.id}`}
                      className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                    >
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
              {(prospects ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={7}>
                    Aucun prospect trouvé.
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
