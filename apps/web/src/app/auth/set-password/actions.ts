'use server';

import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { z } from 'zod';

const ALLOWED_NEXT = new Set([
  '/auth/login',
  '/auth/continue',
  '/auth/accept-invitation',
  '/school/dashboard',
]);

const setPasswordSchema = z
  .object({
    password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères.'),
    confirmPassword: z.string(),
    school_id: z.string().uuid().optional().or(z.literal('')),
    next: z.string().optional().or(z.literal('')),
    lang: z.string().optional().or(z.literal('')),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Les deux mots de passe sont différents.',
    path: ['confirmPassword'],
  });

export async function setPasswordAction(formData: FormData): Promise<void> {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();

  if (!user) {
    redirect('/auth/login');
  }

  const rawSchoolId = String(formData.get('school_id') ?? '').trim();
  const rawNext = String(formData.get('next') ?? '').trim();
  const rawLang = String(formData.get('lang') ?? 'fr').trim();

  const parsed = setPasswordSchema.safeParse({
    password: formData.get('password') ?? '',
    confirmPassword: formData.get('confirm_password') ?? '',
    school_id: rawSchoolId || undefined,
    next: rawNext || undefined,
    lang: rawLang || 'fr',
  });

  if (!parsed.success) {
    const query = new URLSearchParams();
    if (rawSchoolId) query.set('school_id', rawSchoolId);
    if (rawNext) query.set('next', rawNext);
    if (rawLang) query.set('lang', rawLang);
    query.set('error', parsed.error.errors[0]?.message ?? 'Données invalides.');
    query.set('lang', rawLang);
    redirect('/auth/set-password?' + query.toString());
  }

  const { password } = parsed.data;
  const school_id = rawSchoolId || undefined;
  const next = rawNext || undefined;
  const lang = rawLang || 'fr';

  const { error } = await db.auth.updateUser({ password });
  if (error) {
    const query = new URLSearchParams();
    if (school_id) query.set('school_id', school_id);
    if (next) query.set('next', next);
    if (lang) query.set('lang', lang);
    query.set('error', 'Échec de la définition du mot de passe. Veuillez réessayer.');
    redirect('/auth/set-password?' + query.toString());
  }

  const requestedNext = school_id ? '/auth/accept-invitation' : (next && ALLOWED_NEXT.has(next) ? next : '/auth/continue');
  const target = new URL(requestedNext, 'http://localhost');
  if (school_id) {
    target.searchParams.set('school_id', school_id);
  }
  target.searchParams.set('welcome', 'owner');
  if (lang) target.searchParams.set('lang', lang);
  redirect(target.pathname + target.search);
}
