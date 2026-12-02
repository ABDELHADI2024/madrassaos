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
}).refine(data => data.discount_percent != null || data.discount_cents != null, {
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
  reference: z.string().max(200).nullable().optional(),
  idempotency_key: z.string().min(1),
});

const cashRegisterSchema = z.object({
  opening_balance_cents: z.coerce.number().int().nonnegative().default(0),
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

  // Generate invoice number
  const { count } = await db
    .from('school_invoices')
    .select('*', { count: 'exact', head: true })
    .eq('school_id', school_id);

  const invoiceNumber = `INV-${school_id.slice(0, 8).toUpperCase()}-${String((count ?? 0) + 1).padStart(6, '0')}`;

  const { error } = await db
    .from('school_invoices')
    .insert({ school_id, invoice_number: invoiceNumber, student_id: parsed.data.student_id, academic_year_id, due_date: parsed.data.due_date, total_cents: parsed.data.amount_cents, status: 'issued' });

  revalidatePath('/school/finance/invoices');
  redirect('/school/finance/invoices?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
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

  // Check if invoice exists and get its details
  const { data: invoice, error: invoiceError } = await db
    .from('school_invoices')
    .select('total_cents, paid_cents, status')
    .eq('id', parsed.data.invoice_id)
    .eq('school_id', school_id)
    .single();

  if (invoiceError || !invoice) {
    redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Invoice+not+found');
  }

  // Validate payment amount
  const remaining = invoice.total_cents - invoice.paid_cents;
  if (parsed.data.amount_cents > remaining) {
    redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Overpayment+rejected');
  }

  if (invoice.status === 'cancelled') {
    redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Invoice+cancelled');
  }

  // Check idempotency
  const { data: existingPayment } = await db
    .from('school_payments')
    .select('id')
    .eq('school_id', school_id)
    .eq('idempotency_key', parsed.data.idempotency_key)
    .single();

  if (existingPayment) {
    redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&saved=1'); // Idempotent replay
  }

  // Record payment
  const { error } = await db
    .from('school_payments')
    .insert({
      school_id,
      ...parsed.data,
      status: 'recorded',
      recorded_by: user.id,
    });

  if (error) redirect('/school/finance/payments?error=payment_failed');

  // Update invoice paid amount and status
  const newPaidCents = invoice.paid_cents + parsed.data.amount_cents;
  let newStatus = invoice.status;
  if (newPaidCents >= invoice.total_cents) newStatus = 'paid';
  else if (newPaidCents > 0) newStatus = 'partial';

  const { data: updatedInvoice, error: updateError } = await db
    .from('school_invoices')
    .update({ paid_cents: newPaidCents, status: newStatus })
    .eq('id', parsed.data.invoice_id)
    .eq('school_id', school_id)
    .eq('paid_cents', invoice.paid_cents)
    .select('id').maybeSingle();
  if (updateError || !updatedInvoice) redirect('/school/finance/payments?error=reconciliation_required');

  revalidatePath('/school/finance/payments');
  revalidatePath('/school/finance/invoices');
  redirect('/school/finance/payments?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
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

  // Check if there's already an open register
  const { data: openRegister } = await db
    .from('school_cash_registers')
    .select('id')
    .eq('school_id', school_id)
    .eq('status', 'open')
    .single();

  if (openRegister) {
    redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + '&error=Register+already+open');
  }

  const { error } = await db
    .from('school_cash_registers')
    .insert({
      school_id,
      opened_by: user.id,
      opening_balance_cents: parsed.data.opening_balance_cents,
      status: 'open',
    });

  revalidatePath('/school/finance/cash');
  redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error ? '&error=1' : '&saved=1'));
}

export async function closeCashRegister(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const closing_balance_cents = Number(field(formData, 'closing_balance_cents'));

  if (!field(formData, 'closing_balance_cents') || !Number.isSafeInteger(closing_balance_cents) || closing_balance_cents < 0) redirect('/school/finance/cash?error=invalid_balance');
  const { data: closed, error } = await db
    .from('school_cash_registers')
    .update({
      closed_by: user.id,
      closing_balance_cents,
      closed_at: new Date().toISOString(),
      status: 'closed',
    })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('status', 'open')
    .select('id').maybeSingle();

  revalidatePath('/school/finance/cash');
  redirect('/school/finance/cash?school=' + encodeURIComponent(school_id) + '&year=' + encodeURIComponent(academic_year_id) + (error || !closed ? '&error=1' : '&saved=1'));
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