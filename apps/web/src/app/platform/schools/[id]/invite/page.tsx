import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Mail, User, Search } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolInvitePage({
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
    .from('saas_owner_invitations')
    .select('id, school_id, email, first_name, last_name, status, resend_count, expires_at, created_at')
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('email', `%${search}%`).or(`first_name.ilike.%${search}%,last_name.ilike.%${search}%`);
  }

  const { data: invitations, error } = await query;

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

  const statusLabels: Record<string, string> = {
    pending: 'En attente',
    accepted: 'Accepté',
    expired: 'Expiré',
    cancelled: 'Annulé',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Invitations propriétaires</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les invitations des propriétaires d'établissements.
          </p>
        </div>
        <Link
          href="/platform/schools/[id]/invite"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Mail className="w-4 h-4" /> Nouvelle invitation
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Invitation envoyée avec succès.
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
              placeholder="Rechercher une invitation…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {invitations?.length ?? 0} invitation(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Nom</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Renvois</th>
                <th className="px-5 py-3">Expire le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(invitations ?? []).map((inv: any) => (
                <tr key={inv.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-mono text-sm">{inv.email}</td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {inv.first_name} {inv.last_name}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        inv.status === 'accepted'
                          ? 'bg-green-100 text-green-700'
                          : inv.status === 'expired'
                          ? 'bg-red-100 text-red-700'
                          : inv.status === 'cancelled'
                          ? 'bg-gray-100 text-gray-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {statusLabels[inv.status] ?? inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">{inv.resend_count ?? 0}</td>
                  <td className="px-5 py-3 text-sm text-slate-600">
                    {new Date(inv.expires_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link
                      href={`/platform/schools/[id]/invite/${inv.id}`}
                      className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                    >
                      Voir
                    </Link>
                  </td>
                </tr>
              ))}
              {(invitations ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucune invitation trouvée.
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
