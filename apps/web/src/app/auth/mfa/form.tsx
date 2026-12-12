'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

const button = 'rounded bg-[#087F78] px-3 py-2 text-sm font-semibold text-white disabled:opacity-50';

export function MfaForm({ returnTo }: { returnTo: string }) {
  const [factorId, setFactorId] = useState<string>();
  const [qr, setQr] = useState<string>();
  const [code, setCode] = useState('');
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const db = createSupabaseBrowserClient();
    let cancelled = false;
    void (async () => {
      const { data, error } = await db.auth.mfa.listFactors();
      if (cancelled) return;
      if (error) {
        setError('Impossible de charger vos méthodes. Rechargez la page pour réessayer.');
        return;
      }
      setFactorId(data.totp[0]?.id);
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, []);

  async function enroll() {
    setBusy(true);
    setError('');
    try {
      const { data, error } = await createSupabaseBrowserClient().auth.mfa.enroll({ factorType: 'totp' });
      if (error || !data) {
        setError('Impossible de configurer l’application d’authentification. Réessayez.');
        return;
      }
      const svg = data.totp.qr_code.replace(/^data:image\/svg\+xml;utf-8,/, '');
      setQr('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
      setFactorId(data.id);
    } finally {
      setBusy(false);
    }
  }

  async function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!factorId || busy || !/^\d{6}$/.test(code)) return;
    setBusy(true);
    setError('');
    try {
      const { error } = await createSupabaseBrowserClient().auth.mfa.challengeAndVerify({ factorId, code });
      if (error) {
        setError('Code refusé. Saisissez le code actuel affiché dans votre application.');
        return;
      }
      window.location.assign(returnTo);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!ready && !error && <p role="status">Chargement…</p>}
      {ready && !factorId && (
        <>
          <p>Associez une application d’authentification pour poursuivre l’ouverture de l’établissement.</p>
          <button type="button" className={button} disabled={busy} onClick={enroll}>Configurer une application</button>
        </>
      )}
      {factorId && (
        <form className="space-y-3" onSubmit={verify}>
          {qr && (
            <>
              <p>Scannez ce QR code avec votre application d’authentification.</p>
              {/* The image is supplied as an inline data URL by Supabase. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} width={200} height={200} alt="QR code de configuration de la double authentification" />
            </>
          )}
          <label className="block">
            Code à six chiffres
            <input className="mt-1 block rounded border border-[#DCE4ED] p-2" type="text"
              inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}"
              maxLength={6} required value={code} dir="ltr"
              onChange={event => setCode(event.target.value.replace(/\D/g, ''))} />
          </label>
          <button type="submit" className={button} disabled={busy}>Vérifier et continuer</button>
        </form>
      )}
      <Link className="block text-sm text-[#087F78] underline" href={returnTo}>Retour à l’ouverture</Link>
    </div>
  );
}
