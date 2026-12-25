import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { School, Search, Shield, Mail } from 'lucide-react';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const schoolSchema = z.object({
  school_name: z.string().min(2, 'Le nom est requis'),
  code: z.string().min(2, 'Le code est requis'),
  commercial_name: z.string().optional(),
  status: z.enum(['draft', 'trial', 'active', 'suspended', 'archived']),
  owner_email: z.string().email('Email invalide'),
  country_code: z.string().default('MA'),
  currency_code: z.string().default('MAD'),
});

export default async function CreateSchoolPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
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

  if (q.saved) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">École créée</h1>
        <p className="mt-2 text-sm text-slate-500">L'établissement a été créé avec succès.</p>
        <Link href="/platform/schools" className="text-sm text-teal-700 underline">
          Voir la liste des établissements
        </Link>
      </div>
    );
  }

  if (q.error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur</h1>
        <p className="mt-2 text-sm text-slate-500">{q.error}</p>
        <Link href="/platform/schools" className="text-sm text-teal-700 underline">
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-4 md:p-6">
      <div className="rounded-xl border bg-white shadow-sm p-6">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-bold text-slate-900">
            <School className="mr-2" /> Créer une école
          </h2>
        </div>
        <form
          action={async (formData: FormData) => {
            'use server';
            const raw = {
              school_name: formData.get('school_name') as string,
              code: formData.get('code') as string,
              commercial_name: formData.get('commercial_name') as string,
              status: formData.get('status') as string,
              owner_email: formData.get('owner_email') as string,
              country_code: formData.get('country_code') as string,
              currency_code: formData.get('currency_code') as string,
            };
            const parsed = schoolSchema.safeParse(raw);
            if (!parsed.success) {
              redirect('/platform/schools/create?error=' + encodeURIComponent('Données invalides'));
            }
            const { error } = await supabase
              .from('schools')
              .insert({
                name: parsed.data.school_name,
                code: parsed.data.code,
                commercial_name: parsed.data.commercial_name || null,
                status: parsed.data.status,
                owner_email: parsed.data.owner_email,
                country_code: parsed.data.country_code,
                currency_code: parsed.data.currency_code,
              });
            if (error) redirect('/platform/schools/create?error=' + encodeURIComponent(error.message));
            redirect(`/platform/schools?saved=1`);
          }}
          className="space-y-6 p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nom de l'établissement
              </label>
              <input
                name="school_name"
                required
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Code établissement
              </label>
              <input
                name="code"
                required
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nom commercial
              </label>
              <input
                name="commercial_name"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Statut
              </label>
              <select
                name="status"
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="draft">Brouillon</option>
                <option value="trial">Essai</option>
                <option value="active">Actif</option>
                <option value="suspended">Suspendu</option>
                <option value="archived">Archivé</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email propriétaire
              </label>
              <input
                name="owner_email"
                type="email"
                required
                className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Pays
              </label>
              <select name="country_code" className="w-full rounded border border-slate-300 px-3 py-2 text-sm">
                <option value="MA">Maroc</option>
                <option value="FR">France</option>
                <option value="TN">Tunisie</option>
                <option value="DZ">Algérie</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Devise
              </label>
              <select name="currency_code" className="w-full rounded border border-slate-300 px-3 py-2 text-sm">
                <option value="MAD">MAD</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <Link
              href="/platform/schools"
              className="ml-2 rounded border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Annuler
            </Link>
            <button
              type="submit"
              className="rounded bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              Créer l'école
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
