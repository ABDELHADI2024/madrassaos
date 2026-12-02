'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const feeScheduleSchema = z.object({
  name: z.string().min(2).max(100),
  fee_type: z.enum(['registration', 'tuition', 'transport', 'canteen', 'activity', 'other']),
  amount_cents: z.coerce.number().int().nonnegative(),
  installments_count: z.coerce.number().int().positive().default(1),
  academic_year_id: z.string().uuid(),
});

const scholarshipSchema = z.object({
  student_id: z.string().uuid(),
  label: z.string().min(2).max(100),
  discount_percent: z.coerce.number().min(0).max(100).nullable().optional(),
  discount_cents: z.coerce.number().int().nonnegative().nullable().optional(),
  academic_year_id: z.string().uuid(),
}).refine(data => data.discount_percent !== null || data.discount_cents !== null, {
  message: 'Either discount_percent or discount_cents must be provided',
});

const invoiceSchema = z.object({
  student_id: z.string().uuid(),
  label: z.string().min(2).max(200),
  amount_cents: z.coerce.number().int().positive(),
  due_date: z.string().date(),
  academic_year_id: z.string().uuid(),
});

const paymentSchema = z.object({
  invoice_id: z.string().uuid(),
  amount_cents: z.coerce.number().int().positive(),
  method: z.enum(['cash', 'check', 'transfer', 'online']),
  reference: z.string().optional(),
  idempotency_key: z.string().min(1),
});

const cashRegisterSchema = z.object({
  opening_balance_cents: z.coerce.number().int().default(0),
});

export async function createFeeSchedule(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = feeScheduleSchema.safeParse({
    name: field(formData, 'name'),
    fee_type: field(formData, 'fee_type'),
    amount_cents: field(formData, 'amount_cents'),
    installments_count: field(formData, 'installments_count'),
    academic_year_id,
  });

  if (!parsed.success) {
    redirect('/school/finance/fees?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_fee_schedules')
    .insert({ school_id, ...parsed.data });

  revalidatePath('/school/finance/fees');
  redirect('/school/finance/fees?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateFeeSchedule(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const parsed = feeScheduleSchema.safeParse({
    name: field(formData, 'name'),
    fee_type: field(formData, 'fee_type'),
    amount_cents: field(formData, 'amount_cents'),
    installments_count: field(formData, 'installments_count'),
    academic_year_id,
  });

  if (!parsed.success) {
    redirect('/school/finance/fees?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_fee_schedules')
    .update(parsed.data)
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/finance/fees');
  redirect('/school/finance/fees?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createScholarship(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = scholarshipSchema.safeParse({
    student_id: field(formData, 'student_id'),
    label: field(formData, 'label'),
    discount_percent: field(formData, 'discount_percent') || null,
    discount_cents: field(formData, 'discount_cents') || null,
    academic_year_id,
  });

  if (!parsed.success) {
    redirect('/school/finance/scholarships?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_scholarships')
    .insert({ school_id, ...parsed.data, approved_by: user.id });

  revalidatePath('/school/finance/scholarships');
  redirect('/school/finance/scholarships?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createInvoice(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = invoiceSchema.safeParse({
    student_id: field(formData, 'student_id'),
    label: field(formData, 'label'),
    amount_cents: field(formData, 'amount_cents'),
    due_date: field(formData, 'due_date'),
    academic_year_id,
  });

  if (!parsed.success) {
    redirect('/school/finance/invoices?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // BUG-011 fix : passer par le RPC sms_create_school_invoice.
  // L'INSERT direct sur school_invoices est révoqué depuis BUG-002, la table
  // n'a pas de colonnes label/amount_cents, et la numérotation doit passer
  // par school_invoice_counters (le comptage en direct était soumis aux
  // conditions de course). Le libellé est désormais persisté via p_label.
  const { error } = await db.rpc('sms_create_school_invoice', {
    p_school_id: school_id,
    p_student_id: parsed.data.student_id,
    p_academic_year_id: parsed.data.academic_year_id,
    p_amount_cents: parsed.data.amount_cents,
    p_due_date: parsed.data.due_date,
    p_label: parsed.data.label,
  });

  revalidatePath('/school/finance/invoices');
  redirect('/school/finance/invoices?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function recordPayment(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = paymentSchema.safeParse({
    invoice_id: field(formData, 'invoice_id'),
    amount_cents: field(formData, 'amount_cents'),
    method: field(formData, 'method'),
    reference: field(formData, 'reference') || null,
    idempotency_key: field(formData, 'idempotency_key'),
  });

  if (!parsed.success) {
    redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // BUG-012 fix : passer par le RPC sms_record_school_payment.
  // L'ancien code lisait une colonne inexistante (amount_cents au lieu de
  // total_cents), insérait directement dans school_payments (INSERT révoqué
  // depuis BUG-002) et recalculait le statut de la facture en direct, en
  // contournant le verrou atomique du RPC (validation, idempotence, statuts).
  const { error } = await db.rpc('sms_record_school_payment', {
    p_school_id: school_id,
    p_year_id: academic_year_id,
    p_invoice_id: parsed.data.invoice_id,
    p_amount: parsed.data.amount_cents,
    p_method: parsed.data.method,
    p_reference: parsed.data.reference || null,
    p_key: parsed.data.idempotency_key,
  });

  revalidatePath('/school/finance/payments');
  revalidatePath('/school/finance/invoices');
  redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function openCashRegister(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const parsed = cashRegisterSchema.safeParse({
    opening_balance_cents: field(formData, 'opening_balance_cents'),
  });

  if (!parsed.success) {
    redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // BUG-012 fix : INSERT direct révoqué sur school_cash_registers (BUG-002).
  // Le RPC gère le contrôle d'unicité du registre ouvert.
  const { error } = await db.rpc('sms_open_school_cash_register', {
    p_school_id: school_id,
    p_opening_balance_cents: parsed.data.opening_balance_cents,
  });

  revalidatePath('/school/finance/cash');
  redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function closeCashRegister(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const closing_balance_cents = Number(field(formData, 'closing_balance_cents'));

  // BUG-012 fix : UPDATE direct révoqué sur school_cash_registers (BUG-002).
  const { error } = await db.rpc('sms_close_school_cash_register', {
    p_school_id: school_id,
    p_register_id: id,
    p_closing_balance_cents: closing_balance_cents,
  });

  revalidatePath('/school/finance/cash');
  redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export async function createExpense(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');

  const { error } = await db
    .from('school_expenses')
    .insert({
      school_id,
      label: field(formData, 'label'),
      category: field(formData, 'category'),
      amount_cents: Number(field(formData, 'amount_cents')),
      status: 'pending',
      requested_by: user.id,
    });

  revalidatePath('/school/finance/expenses');
  redirect('/school/finance/expenses?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function approveExpense(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('school_expenses')
    .update({
      status: 'approved',
      approved_by: user.id,
    })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/finance/expenses');
  redirect('/school/finance/expenses?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}