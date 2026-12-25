import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Headset, Search, Mail, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolSupportPage({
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
    .from('saas_support_tickets')
    .select('id, ticket_number, subject, status, created_at, schools(school_name, code)')
    .eq('school_id', q.school)
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('subject', `%${search}%`).or(`ticket_number.ilike.%${search}%`);
  }

  const { data: tickets, error } = await query;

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
    open: 'Ouvert',
    in_progress: 'En cours',
    resolved: 'Résolu',
    closed: 'Fermé',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Tickets support</h1>
          <p className="mt-1 text-sm text-slate-500">
            Suivi des tickets de support de l'établissement.
          </p>
        </div>
        <Link
          href="/platform/schools/[id]/support"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Headset className="w-4 h-4" /> Nouveau ticket
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Ticket enregistré avec succès.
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
              placeholder="Rechercher un ticket…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {tickets?.length ?? 0} ticket(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Numéro</th>
                <th className="px-5 py-3">Sujet</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(tickets ?? []).map((t: any) => (
                <tr key={t.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-mono text-sm">
                    {t.ticket_number}
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href={`/platform/schools/[id]/support/${t.id}`}
                      className="font-medium text-slate-900 hover:text-teal-600"
                    >
                      {t.subject}
                    </Link>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        t.status === 'open'
                          ? 'bg-blue-100 text-blue-700'
                          : t.status === 'in_progress'
                          ? 'bg-amber-100 text-amber-700'
                          : t.status === 'resolved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                      >
                        {statusLabels[t.status] ?? t.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(t.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/platform/schools/[id]/support/${t.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              )}
              {(tickets ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={5}>
                    Aucun ticket trouvé.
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
