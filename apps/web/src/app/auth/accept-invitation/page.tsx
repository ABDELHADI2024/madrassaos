import Link from 'next/link';
import { redirect } from 'next/navigation';
import { GraduationCap, CheckCircle2, AlertTriangle } from 'lucide-react';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { acceptOwnerInvitationAction } from './actions';

export default async function AcceptInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ school_id?: string; error?: string }>;
}) {
  const params = await searchParams;
  // DEV01 : sans configuration Supabase, aucune session possible → login (pas de 500).
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) redirect('/auth/login');
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  const metadataSchoolId =
    typeof user.user_metadata?.school_id === 'string' ? user.user_metadata.school_id.trim() : '';
  const schoolId = (params.school_id ?? '').trim() || metadataSchoolId;
  const errorCode = (params.error ?? '').trim();
  const isExpired = errorCode === 'INVITATION_EXPIRED';

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 p-6">
      <Link href="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <GraduationCap className="h-6 w-6" />
        MadrassaOS
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">Activation Propriétaire</Badge>
          </div>
          <CardTitle className="mt-2 text-xl">Accepter votre invitation établissement</CardTitle>
          <CardDescription>
            Compte connecté : <span className="font-medium text-slate-900">{user.email}</span>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {errorCode && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {isExpired
                  ? 'Votre invitation a expiré. Veuillez contacter l’administrateur plateforme pour qu’il vous renvoie un nouveau lien.'
                  : `Impossible d’accepter l’invitation : ${errorCode}`}
              </span>
            </div>
          )}

          {!isExpired && (
            <form action={acceptOwnerInvitationAction} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="school_id" className="text-sm font-medium text-slate-700">
                  Identifiant établissement
                </label>
                <input
                  id="school_id"
                  name="school_id"
                  required
                  defaultValue={schoolId}
                  placeholder="UUID de l’établissement"
                  className="flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 text-sm font-medium text-white shadow-sm transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <CheckCircle2 className="h-4 w-4" />
                Activer mon accès propriétaire
              </button>
            </form>
          )}

          <div className="pt-2 text-center text-xs text-slate-500">
            <Link href="/auth/continue" className="underline hover:text-slate-800">
              Retourner à mon espace
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



