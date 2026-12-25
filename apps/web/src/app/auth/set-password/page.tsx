import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Lock, AlertTriangle, CheckCircle2, Mail } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { setPasswordAction } from './actions';

const ALLOWED_NEXT = new Set([
  '/auth/login',
  '/auth/continue',
  '/auth/accept-invitation',
  '/school/dashboard',
]);

const TRANSLATIONS = {
  fr: {
    title: 'Définir votre mot de passe',
    subtitle: 'Créez un mot de passe pour activer votre compte propriétaire.',
    email: 'Compte connecté',
    passwordLabel: 'Nouveau mot de passe',
    passwordPlaceholder: 'Au moins 8 caractères',
    confirmLabel: 'Confirmer le mot de passe',
    confirmPlaceholder: 'Retapez le mot de passe',
    submit: 'Activer mon compte',
    back: 'Retourner à mon espace',
    errorTitle: 'Erreur',
    success: 'Mot de passe défini avec succès. Redirection…',
  },
  ar: {
    title: 'تعيين كلمة المرور',
    subtitle: 'أنشئ كلمة مرور لتفعيل حساب صاحب المؤسسة.',
    email: 'الحساب المتصل',
    passwordLabel: 'كلمة المرور الجديدة',
    passwordPlaceholder: 'أحرف 8 على الأقل',
    confirmLabel: 'تأكيد كلمة المرور',
    confirmPlaceholder: 'أعد كتابة كلمة المرور',
    submit: 'تفعيل حسابي',
    back: 'العودة إلى مساحتي',
    errorTitle: 'خطأ',
    success: 'تم تعيين كلمة المرور بنجاح. جارٍ التوجيه…',
  },
  en: {
    title: 'Set your password',
    subtitle: 'Create a password to activate your owner account.',
    email: 'Connected account',
    passwordLabel: 'New password',
    passwordPlaceholder: 'At least 8 characters',
    confirmLabel: 'Confirm password',
    confirmPlaceholder: 'Re-enter the password',
    submit: 'Activate my account',
    back: 'Return to my space',
    errorTitle: 'Error',
    success: 'Password set successfully. Redirecting…',
  },
} as const;

type Lang = keyof typeof TRANSLATIONS;

function t(lang: Lang, key: keyof (typeof TRANSLATIONS)['fr']): string {
  return TRANSLATIONS[lang][key];
}

export default async function SetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{
    school_id?: string;
    next?: string;
    error?: string;
    lang?: string;
  }>;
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

  const lang: Lang = params.lang === 'ar' || params.lang === 'en' ? params.lang : 'fr';
  const schoolId = (params.school_id ?? '').trim();
  const requestedNext = (params.next ?? '').trim();
  const next = requestedNext && ALLOWED_NEXT.has(requestedNext) ? requestedNext : '/school/dashboard';
  const errorCode = (params.error ?? '').trim();

  const formAction = setPasswordAction;

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 p-6">
      <Link href="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <Mail className="h-6 w-6" />
        SMS PRO
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline">Propriétaire</Badge>
          </div>
          <CardTitle className="mt-2 text-xl">{t(lang, 'title')}</CardTitle>
          <CardDescription>
            {t(lang, 'subtitle')}
            <br />
            {t(lang, 'email')}:{' '}
            <span className="font-medium text-slate-900">{user.email}</span>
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
                {errorCode === 'INVITATION_EXPIRED'
                  ? t(lang, 'errorTitle') + ': votre invitation a expiré. Veuillez contacter l’administrateur plateforme.'
                  : t(lang, 'errorTitle') + ': ' + errorCode}
              </span>
            </div>
          )}

          <form action={formAction} className="space-y-4">
            <input type="hidden" name="school_id" defaultValue={schoolId} />
            <input type="hidden" name="next" defaultValue={next} />
            <input type="hidden" name="lang" defaultValue={lang} />

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium text-slate-700">
                {t(lang, 'passwordLabel')}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={8}
                placeholder={t(lang, 'passwordPlaceholder')}
                className="flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="confirm_password" className="text-sm font-medium text-slate-700">
                {t(lang, 'confirmLabel')}
              </label>
              <input
                id="confirm_password"
                name="confirm_password"
                type="password"
                required
                minLength={8}
                placeholder={t(lang, 'confirmPlaceholder')}
                className="flex h-9 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 text-sm font-medium text-white shadow-sm transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <Lock className="h-4 w-4" />
              {t(lang, 'submit')}
            </button>
          </form>

          <div className="pt-2 text-center text-xs text-slate-500">
            <Link
              href={`/auth/login${schoolId ? '?school_id=' + schoolId : ''}`}
              className="underline hover:text-slate-800"
            >
              {t(lang, 'back')}
            </Link>
          </div>
        </CardContent>
      </Card>

      <script
        id="set-password-success"
        dangerouslySetInnerHTML={{
          __html: `
            (function(){try{const u=new URLSearchParams(location.search);if(u.get('welcome')==='owner'){const btn=document.querySelector('button[type=submit]');if(btn){btn.textContent='${t(lang, 'success')}';btn.disabled=true;}} }catch(e){}})();
          `,
        }}
      />
    </div>
  );
}



