import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { User, Mail, Phone, Building2, Clock } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function TeacherProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await ctx.auth.getUser();

  if (!user || authError) {
    return redirect('/auth/login');
  }

  const { data: profile, error } = await ctx
    .from('profiles')
    .select('id, email, full_name, phone, role, preferred_locale, created_at, updated_at, school_id, schools(name, code)')
    .eq('id', user.id)
    .single();

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur de chargement</h1>
        <p className="mt-2 text-sm text-slate-500">{error.message}</p>
        <Link href="/portal/teacher" className="text-sm text-teal-700 underline">
          ← Retour au tableau de bord enseignant
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-4 md:p-6">
      <div className="rounded-xl border bg-white shadow-sm p-6">
        <div className="border-b px-5 py-3">
          <h2 className="text-lg font-bold text-slate-900">
            <User className="mr-2" /> Mon profil enseignant
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nom complet
              </label>
              <p className="text-sm text-slate-600">{profile?.full_name || '—'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email
              </label>
              <p className="text-sm text-slate-600">{profile?.email || '—'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Téléphone
              </label>
              <p className="text-sm text-slate-600">{profile?.phone || '—'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Rôle
              </label>
              <p className="text-sm text-slate-600">{profile?.role || '—'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Langue préférée
              </label>
              <p className="text-sm text-slate-600">{profile?.preferred_locale || 'fr'}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                École
              </label>
              <p className="text-sm text-slate-600">
                {((profile?.schools as any)?.[0]?.name ?? (profile?.schools as any)?.name) || ((profile?.schools as any)?.[0]?.code ?? (profile?.schools as any)?.code) || '—'}
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Créé le
              </label>
              <p className="text-sm text-slate-600">
                {new Date(profile?.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Modifié le
              </label>
              <p className="text-sm text-slate-600">
                {new Date(profile?.updated_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-100">
            <Link
              href="/portal/teacher"
              className="text-sm text-teal-700 underline flex items-center gap-1"
            >
              <Clock className="w-3 h-3" /> Retour au tableau de bord
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
