import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ShieldAlert, LogOut } from 'lucide-react';
import { getSessionView } from '@/lib/session-view';
import { needsMfaChallenge } from '@/lib/mfa-guard';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function ContinuePage() {
  const session = await getSessionView();
  if (!session) redirect('/auth/login');

  // MFA AAL2 (SMS-ARCH-027 / ANOM-004): session AAL1 avec facteur vérifié →
  // challenge TOTP ; rôle sensible sans facteur → enrôlement forcé.
  // /auth/* est exempté du middleware, ce contrôle est donc indispensable ici.
  {
    const db = await createSupabaseServerClient();
    const { data: { user } } = await db.auth.getUser();
    if (user && (await needsMfaChallenge(db, user.id))) {
      redirect('/auth/mfa');
    }
  }
  if (session.code === 'platform') redirect('/platform');
  if (['teacher', 'parent', 'student'].includes(session.code)) redirect('/portal/' + session.code);
  if (session.code.startsWith('group_')) redirect('/group');

  if (session.code === 'unknown') {
    const db = await createSupabaseServerClient();
    const {
      data: { user },
    } = await db.auth.getUser();
    const invitedSchoolId =
      typeof user?.user_metadata?.school_id === 'string' ? user.user_metadata.school_id.trim() : '';
    if (user?.user_metadata?.role === 'owner' && invitedSchoolId) {
      redirect('/auth/accept-invitation?school_id=' + encodeURIComponent(invitedSchoolId));
    }

    return (
      <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 p-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="outline">Accès restreint</Badge>
            </div>
            <CardTitle className="mt-2 flex items-center gap-2 text-xl text-slate-900">
              <ShieldAlert className="h-5 w-5 text-amber-600" />
              Aucune affectation active
            </CardTitle>
            <CardDescription>
              Compte connecté : <span className="font-medium text-slate-900">{session.name}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-600">
            <p>
              Votre compte ne dispose actuellement d’aucune adhésion active à un établissement. Si vous attendez une
              invitation ou si votre accès a été suspendu, contactez la direction de votre établissement.
            </p>
            <details className="rounded-lg border p-3">
              <summary className="cursor-pointer font-medium">Diagnostic technique</summary>
              <dl className="mt-2 space-y-1 break-words">
                <dt>memberships.error</dt><dd>{session.diagnostics.memberships ?? 'Aucune erreur'}</dd>
                <dt>schools.error</dt><dd>{session.diagnostics.schools ?? 'Aucune erreur'}</dd>
                <dt>roles.error</dt><dd>{session.diagnostics.roles ?? 'Aucune erreur'}</dd>
                <dt>count</dt><dd>{session.diagnostics.count ?? 'Indisponible'}</dd>
              </dl>
            </details>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <form action="/auth/logout" method="post">
                <button
                  type="submit"
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800"
                >
                  <LogOut className="h-4 w-4" />
                  Se déconnecter
                </button>
              </form>
              <Link href="/auth/login" className="text-xs text-slate-500 underline hover:text-slate-800">
                Changer de compte
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  redirect(session.landingRoute ?? '/school/dashboard');
}
