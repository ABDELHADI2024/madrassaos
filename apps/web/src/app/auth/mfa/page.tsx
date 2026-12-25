'use client';

import * as React from 'react';
import { ShieldAlert, KeyRound, LogOut } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

type Factor = { id: string; factor_type: string; status: string };

export default function MfaPage() {
  const [state, setState] = React.useState<'loading' | 'challenge' | 'enroll' | 'error'>('loading');
  const [factorId, setFactorId] = React.useState<string | null>(null);
  const [enrollSecret, setEnrollSecret] = React.useState<string | null>(null);
  const [enrollUri, setEnrollUri] = React.useState<string | null>(null);
  const [code, setCode] = React.useState('');
  const [challengeId, setChallengeId] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  async function startChallenge(fid: string) {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase.auth.mfa.challenge({ factorId: fid });
    if (error || !data) throw new Error(error?.message || 'Challenge impossible');
    setChallengeId(data.id);
    setFactorId(fid);
    setState('challenge');
  }

  React.useEffect(() => {
    (async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { window.location.assign('/auth/login'); return; }
        const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
        if (assurance?.currentLevel === 'aal2') { window.location.assign('/auth/continue'); return; }
        const { data: factorsData } = await supabase.auth.mfa.listFactors();
        const factors = (factorsData?.all || []) as Factor[];
        const verified = factors.find(f => f.factor_type === 'totp' && f.status === 'verified');
        if (verified) {
          await startChallenge(verified.id);
        } else {
          setState('enroll');
        }
      } catch {
        setState('error');
        setMessage('Impossible de charger la vérification MFA.');
      }
    })();
  }, []);

  async function handleEnroll() {
    setBusy(true); setMessage(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.mfa.enroll({ factorType: 'totp' });
      if (error || !data) throw new Error(error?.message || 'Enrôlement impossible');
      if (data.totp) {
        setEnrollSecret(data.totp.secret);
        setEnrollUri(data.totp.uri);
        await startChallenge(data.id);
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Enrôlement impossible');
    } finally { setBusy(false); }
  }

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (!factorId || !challengeId) return;
    setBusy(true); setMessage(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.mfa.verify({ factorId, challengeId, code: code.trim() });
      if (error) throw new Error(error.message);
      window.location.assign('/auth/continue');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Code invalide');
    } finally { setBusy(false); }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">Sécurité renforcée</Badge>
          </div>
          <CardTitle className="mt-2 flex items-center gap-2 text-xl text-slate-900">
            <ShieldAlert className="h-5 w-5 text-amber-600" />
            Vérification MFA requise
          </CardTitle>
          <CardDescription>
            Votre rôle sensible exige une vérification en deux étapes (AAL2) pour continuer.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-600">
          {state === 'loading' && <p>Chargement de la vérification…</p>}
          {state === 'error' && <p role="alert" className="rounded-lg bg-slate-100 p-2.5 text-xs font-medium text-slate-800">{message}</p>}
          {state === 'enroll' && (
            <div className="space-y-3">
              <p>Aucun facteur TOTP vérifié n&apos;est associé à votre compte. Activez l&apos;authentification par application (Google Authenticator, Microsoft Authenticator…) pour continuer.</p>
              <Button onClick={handleEnroll} disabled={busy} className="w-full">
                <KeyRound className="me-2 h-4 w-4" /> Activer le TOTP
              </Button>
              {message && <p role="alert" className="rounded-lg bg-slate-100 p-2.5 text-xs font-medium text-slate-800">{message}</p>}
            </div>
          )}
          {state === 'challenge' && (
            <form onSubmit={handleVerify} className="space-y-3">
              {enrollSecret && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  <p className="font-medium">Scannez ce secret dans votre application d&apos;authentification (ou saisissez-le manuellement) :</p>
                  <p className="mt-1 break-all font-mono">{enrollSecret}</p>
                  {enrollUri && <p className="mt-1 break-all font-mono opacity-70">{enrollUri}</p>}
                </div>
              )}
              <label htmlFor="mfa-code" className="text-sm font-medium text-slate-700">Code à 6 chiffres</label>
              <Input id="mfa-code" inputMode="numeric" autoComplete="one-time-code" required value={code} onChange={e => setCode(e.target.value)} placeholder="123456" />
              {message && <p role="alert" className="rounded-lg bg-slate-100 p-2.5 text-xs font-medium text-slate-800">{message}</p>}
              <Button type="submit" disabled={busy} className="w-full">Vérifier et continuer</Button>
            </form>
          )}
          <form action="/auth/logout" method="post">
            <button type="submit" className="inline-flex h-9 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-medium text-white hover:bg-primary-hover">
              <LogOut className="h-4 w-4" /> Se déconnecter
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}



