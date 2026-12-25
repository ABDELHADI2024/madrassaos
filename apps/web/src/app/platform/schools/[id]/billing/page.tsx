import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { CreditCard, Search, Wallet, Receipt } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SchoolBillingPage({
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
    .from('saas_subscriptions')
    .select('id, plan_id, status, starts_on, ends_on, auto_renew, created_at, saas_plans(name, code, price_cents)')
    .eq('school_id', q.school)
    .order('created_at', { ascending: false });

  if (search) {
    query = query.ilike('saas_plans.name', `%${search}%`).or(`saas_plans.code.ilike.%${search}%`);
  }

  const { data: subscriptions, error } = await query;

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
    trial: 'Essai',
    active: 'Actif',
    past_due: 'En retard',
    suspended: 'Suspendu',
    cancelled: 'Annulé',
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Abonnement et factures</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestion des abonnements et factures de l'établissement.
          </p>
        </div>
        <Link
          href="/platform/schools/[id]/billing"
          className="inline-flex items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
        >
          <Wallet className="w-4 h-4" /> Nouvel abonnement
        </Link>
      </header>

      {q.saved && (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Abonnement enregistré avec succès.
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
              placeholder="Rechercher un abonnement…"
              className="block w-full rounded-l border border-slate-300 bg-white px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:rounded-l-full"
            />
          </div>
          <div className="px-5 py-3 text-sm font-semibold text-slate-900">
            {subscriptions?.length ?? 0} abonnement(s)
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-semibold text-slate-500">
                <th className="px-5 py-3">Offre</th>
                <th className="px-5 py-3">Prix</th>
                <th className="px-5 py-3">Période</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Créé le</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(subscriptions ?? []).map((s: any) => {
                const plan = s.saas_plans as any;
                return (
                  <tr key={s.id} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3 font-mono text-sm">{plan?.code}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {plan?.name}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {(plan?.price_cents / 100).toLocaleString('fr-FR', {
                        style: 'currency',
                        currency: 'MAD',
                      })}
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(s.starts_on).toLocaleDateString('fr-FR')} —{' '}
                      {new Date(s.ends_on).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          s.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : s.status === 'past_due'
                            ? 'bg-amber-100 text-amber-700'
                            : s.status === 'suspended'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {statusLabels[s.status] ?? s.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">
                      {new Date(s.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Link
                        href={`/platform/schools/[id]/billing/${s.id}`}
                        className="rounded-md border border-teal-200 px-3 py-1 text-xs text-teal-700 hover:bg-teal-50"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {(subscriptions ?? []).length === 0 && (
                <tr>
                  <td className="px-5 py-8 text-center text-slate-500" colSpan={6}>
                    Aucun abonnement trouvé.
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
