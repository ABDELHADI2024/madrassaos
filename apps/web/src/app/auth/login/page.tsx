'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldAlert, Lock, Mail, GraduationCap, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/components/app-provider';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const { t, locale, setLocale } = useApp();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [status, setStatus] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setStatus(`Erreur : ${error.message}`);
      } else {
        window.location.assign('/auth/continue');
      }
    } catch {
      setStatus('Configuration Supabase requise (.env.local) pour l’authentification distante.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="premium-login">
      <section className="premium-login-brand"><Link href="/" className="flex items-center gap-3 text-xl font-bold"><GraduationCap size={30}/> MadrassaOS</Link><div><p className="premium-eyebrow">HORIZON</p><h1 className="mt-5 text-5xl font-semibold tracking-tight">Votre établissement, à portée de main.</h1><p className="mt-5 text-lg text-slate-200">Un espace de travail pour les équipes et les familles.</p></div><Link href="/" className="flex items-center gap-2 text-sm"><ArrowLeft size={16}/> Retour au site</Link></section>
      <section className="mx-auto flex w-full max-w-lg flex-col justify-center gap-5 p-6 sm:p-10"><div className="flex justify-end gap-2">{(['fr','ar','en'] as const).map(l=><button key={l} type="button" aria-pressed={locale===l} onClick={()=>setLocale(l)} className="rounded-lg border px-3 py-2 text-xs font-semibold uppercase">{l}</button>)}</div>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">Espace sécurisé</Badge>
            
          </div>
          <CardTitle className="mt-2 text-xl">{t.auth.loginTitle}</CardTitle>
          <CardDescription>{t.auth.loginSubtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-medium text-slate-700">{t.auth.email}</label>
              <div className="relative">
                <Mail className="absolute start-3 top-3.5 h-4 w-4 text-slate-400" />
                <Input
                  id="login-email" autoComplete="username" type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@etablissement.ma"
                  className="ps-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-sm font-medium text-slate-700">{t.auth.password}</label>
              <div className="relative">
                <Lock className="absolute start-3 top-3.5 h-4 w-4 text-slate-400" />
                <Input
                  id="login-password" autoComplete="current-password" type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="ps-9"
                />
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t.auth.mfaRequired}</span>
            </div>

            {status && (
              <p role="alert" className="rounded-lg bg-slate-100 p-2.5 text-xs font-medium text-slate-800">{status}</p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t.common.loading : t.auth.signIn}
            </Button>
          </form>
        </CardContent>
      </Card></section>
    </div>
  );
}



