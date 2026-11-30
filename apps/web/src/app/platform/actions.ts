'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { validateSaasTrialZeroRule } from '@sms-pro/domain';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const createSchoolSchema = z.object({
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(40).regex(/^[a-z0-9-]+$/i),
  city: z.string().max(80).optional(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().max(40).optional(),
});

export async function createPlatformSchool(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const parsed = createSchoolSchema.safeParse({
    name: field(formData, 'name'),
    code: field(formData, 'code').toLowerCase(),
    city: field(formData, 'city'),
    email: field(formData, 'email'),
    phone: field(formData, 'phone'),
  });

  if (!parsed.success) {
    redirect('/platform?error=' + encodeURIComponent('Données établissement invalides'));
  }

  const { name, code, city, email, phone } = parsed.data;
  const { error } = await db.from('schools').insert({
    name,
    official_name: name,
    commercial_name: name,
    slug: code,
    code,
    city: city || null,
    email: email || null,
    phone: phone || null,
    owner_user_id: user.id,
    status: 'trial',
    is_active: true,
    enabled_modules: ['M01', 'M02', 'M03', 'M04'],
  });

  revalidatePath('/platform');
  redirect('/platform' + (error ? '?error=' + encodeURIComponent(error.message) : '?saved=school'));
}

export async function togglePlatformSchoolStatus(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const school_id = field(formData, 'school_id');
  const next_status = field(formData, 'next_status');
  const is_active = next_status === 'active' || next_status === 'trial';

  const { error } = await db
    .from('schools')
    .update({ status: next_status, is_active })
    .eq('id', school_id);

  revalidatePath('/platform');
  redirect('/platform' + (error ? '?error=' + encodeURIComponent(error.message) : '?saved=status'));
}

export async function updateSchoolEnabledModules(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const school_id = field(formData, 'school_id');
  const modulesRaw = formData.getAll('modules').map((v) => String(v));
  const enabled_modules = Array.from(new Set(['M01', 'M02', ...modulesRaw]));

  const { error } = await db
    .from('schools')
    .update({ enabled_modules })
    .eq('id', school_id);

  revalidatePath('/platform');
  redirect('/platform' + (error ? '?error=' + encodeURIComponent(error.message) : '?saved=modules'));
}

export async function createSaasSubscription(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const school_id = field(formData, 'school_id');
  const plan_id = field(formData, 'plan_id');
  const starts_on = field(formData, 'starts_on');
  const ends_on = field(formData, 'ends_on');

  const { data: plan } = await db
    .from('saas_plans')
    .select('id, price_cents, is_trial_plan')
    .eq('id', plan_id)
    .single();

  if (!plan) redirect('/platform?error=Plan+introuvable');

  const trialCheck = validateSaasTrialZeroRule(
    plan.price_cents,
    plan.is_trial_plan,
    plan.is_trial_plan ? 0 : plan.price_cents
  );
  if (!trialCheck.valid) {
    redirect('/platform?error=' + encodeURIComponent(trialCheck.reason ?? 'Règle essai invalide'));
  }

  const { data: sub, error: subErr } = await db
    .from('saas_subscriptions')
    .insert({
      school_id,
      plan_id,
      status: plan.is_trial_plan ? 'trial' : 'active',
      starts_on,
      ends_on,
      auto_renew: true,
    })
    .select('id')
    .single();

  if (subErr || !sub) {
    redirect('/platform?error=' + encodeURIComponent(subErr?.message ?? 'Erreur abonnement'));
  }

  const invNumber = `SAAS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  await db.from('saas_invoices').insert({
    school_id,
    subscription_id: sub.id,
    invoice_number: invNumber,
    period_start: starts_on,
    period_end: ends_on,
    amount_cents: plan.is_trial_plan ? 0 : plan.price_cents,
    paid_cents: 0,
    status: plan.is_trial_plan ? 'paid' : 'issued',
  });

  revalidatePath('/platform');
  redirect('/platform?saved=subscription');
}

export async function recordSaasPayment(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const saas_invoice_id = field(formData, 'saas_invoice_id');
  const amount_cents = Number(field(formData, 'amount_cents'));
  const method = field(formData, 'method') || 'transfer';
  const reference = field(formData, 'reference') || null;

  const { data: inv } = await db
    .from('saas_invoices')
    .select('id, amount_cents, paid_cents')
    .eq('id', saas_invoice_id)
    .single();

  if (!inv || amount_cents <= 0) {
    redirect('/platform?error=Facture+SaaS+invalide');
  }

  const { error: payErr } = await db.from('saas_payments').insert({
    saas_invoice_id,
    amount_cents,
    idempotency_key: crypto.randomUUID(),
    method,
    reference,
    recorded_by: user.id,
  });

  if (payErr) {
    redirect('/platform?error=' + encodeURIComponent(payErr.message));
  }

  const nextPaid = Math.min(inv.amount_cents, inv.paid_cents + amount_cents);
  const nextStatus = nextPaid >= inv.amount_cents ? 'paid' : 'partial';
  await db
    .from('saas_invoices')
    .update({ paid_cents: nextPaid, status: nextStatus })
    .eq('id', saas_invoice_id);

  revalidatePath('/platform');
  redirect('/platform?saved=payment');
}

export async function updateProspectStage(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const id = field(formData, 'id');
  const stage = field(formData, 'stage');
  await db.from('saas_prospects').update({ stage }).eq('id', id);

  revalidatePath('/platform');
  redirect('/platform?saved=prospect');
}
