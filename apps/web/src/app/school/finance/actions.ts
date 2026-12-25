'use server';
import { startCircuitInstance } from '@/lib/workflows';

import { requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolContext } from '@/lib/school-context';
import { parseMadToCents } from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function assertModuleM05(enabledModules: string[] | null | undefined) {
  if (Array.isArray(enabledModules) && !enabledModules.includes('M05')) {
    throw new Error('MODULE_DISABLED:M05');
  }
}

function parseOptionalMad(raw: string): number | null {
  if (!raw) return null;
  return parseMadToCents(raw);
}

function redirectWithParams(
  basePath: string,
  schoolId: string,
  yearId: string,
  extra: { error?: string; saved?: string }
): never {
  const params = new URLSearchParams();
  if (schoolId) params.set('school', schoolId);
  if (yearId) params.set('year', yearId);
  if (extra.error) params.set('error', extra.error);
  if (extra.saved) params.set('saved', extra.saved);
  redirect(`${basePath}?${params.toString()}`);
}

const feeScheduleSchema = z.object({
  label: z.string().min(2).max(100),
  level_name: z.string().min(1).max(80),
  fee_type: z.enum(['registration', 'tuition', 'transport', 'canteen', 'activity', 'other']),
  amount_cents: z.number().int().nonnegative(),
  installments_count: z.coerce.number().int().positive().max(24).default(1),
  academic_year_id: z.string().uuid(),
});

const scholarshipSchema = z
  .object({
    student_id: z.string().uuid(),
    label: z.string().min(2).max(100),
    discount_percent: z.coerce.number().positive().max(100).nullable().optional(),
    discount_cents: z.number().int().positive().nullable().optional(),
    academic_year_id: z.string().uuid(),
  })
  .refine((data) => (data.discount_percent != null) !== (data.discount_cents != null), {
    message: 'Fournir soit un pourcentage de remise, soit un montant fixe en MAD',
  });

const invoiceSchema = z.object({
  student_id: z.string().uuid(),
  label: z.string().min(2).max(200),
  amount_cents: z.number().int().positive(),
  due_date: z.string().date(),
  academic_year_id: z.string().uuid(),
  idempotency_key: z.string().min(1).max(200),
});

const paymentSchema = z.object({
  invoice_id: z.string().uuid(),
  amount_cents: z.number().int().positive(),
  method: z.enum(['cash', 'check', 'transfer', 'online']),
  reference: z.string().max(200).nullable().optional(),
  idempotency_key: z.string().min(1).max(200),
  cash_register_id: z.string().uuid().nullable().optional(),
});

export async function createFeeSchedule(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const parsed = feeScheduleSchema.safeParse({
    label: field(formData, 'label'),
    level_name: field(formData, 'level_name') || 'Général',
    fee_type: field(formData, 'fee_type'),
    amount_cents,
    installments_count: field(formData, 'installments_count') || 1,
    academic_year_id,
  });

  if (!parsed.success) {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db
    .from('school_fee_schedules')
    .insert({ school_id, ...parsed.data });

  revalidatePath('/school/finance/fees');
  redirectWithParams('/school/finance/fees', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function updateFeeSchedule(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const parsed = feeScheduleSchema.safeParse({
    label: field(formData, 'label'),
    level_name: field(formData, 'level_name') || 'Général',
    fee_type: field(formData, 'fee_type'),
    amount_cents,
    installments_count: field(formData, 'installments_count') || 1,
    academic_year_id,
  });

  if (!parsed.success) {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { data: updated, error } = await db
    .from('school_fee_schedules')
    .update(parsed.data)
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('academic_year_id', academic_year_id)
    .select('id');

  revalidatePath('/school/finance/fees');
  if (error || !updated?.length) {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, {
      error: error?.message ?? 'Tarif introuvable',
    });
  }
  redirectWithParams('/school/finance/fees', school_id, academic_year_id, { saved: '1' });
}

export async function createScholarship(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, user, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  let discount_cents: number | null = null;
  try {
    discount_cents = parseOptionalMad(field(formData, 'discount_mad'));
  } catch {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, { error: 'Montant de remise MAD invalide' });
  }

  const rawPct = field(formData, 'discount_percent');
  const parsed = scholarshipSchema.safeParse({
    student_id: field(formData, 'student_id'),
    label: field(formData, 'label'),
    discount_percent: rawPct ? Number(rawPct) : null,
    discount_cents,
    academic_year_id,
  });

  if (!parsed.success) {
    redirectWithParams('/school/finance/fees', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db
    .from('school_scholarships')
    .insert({ school_id, ...parsed.data, approved_by: user.id });

  revalidatePath('/school/finance/fees');
  redirectWithParams('/school/finance/fees', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function generateScheduleInvoices(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const fee_schedule_id = field(formData, 'fee_schedule_id');
  const student_id = field(formData, 'student_id');
  const first_due_date = field(formData, 'first_due_date');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  const schema = z.object({
    fee_schedule_id: z.string().uuid(),
    student_id: z.string().uuid(),
    first_due_date: z.string().date(),
  });
  const parsed = schema.safeParse({ fee_schedule_id, student_id, first_due_date });
  if (!parsed.success) {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db.rpc('sms_generate_schedule_invoices', {
    p_school_id: school_id,
    p_fee_schedule_id: parsed.data.fee_schedule_id,
    p_student_id: parsed.data.student_id,
    p_first_due_date: parsed.data.first_due_date,
  });

  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/invoices', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function createInvoice(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const parsed = invoiceSchema.safeParse({
    student_id: field(formData, 'student_id'),
    label: field(formData, 'label'),
    amount_cents,
    due_date: field(formData, 'due_date'),
    academic_year_id,
    idempotency_key: field(formData, 'idempotency_key') || crypto.randomUUID(),
  });

  if (!parsed.success) {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db.rpc('sms_create_school_invoice', {
    p_school_id: school_id,
    p_student_id: parsed.data.student_id,
    p_academic_year_id: parsed.data.academic_year_id,
    p_amount_cents: parsed.data.amount_cents,
    p_due_date: parsed.data.due_date,
    p_label: parsed.data.label,
    p_idempotency_key: parsed.data.idempotency_key,
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'facturation', `Facture ${parsed.data.label}`, null, { student_id: parsed.data.student_id, amount_cents: parsed.data.amount_cents });
  }

  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/invoices', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function cancelInvoice(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const invoice_id = field(formData, 'invoice_id');
  const reason = field(formData, 'reason');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  if (!invoice_id || reason.length < 3) {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, {
      error: 'Motif d’annulation requis (min. 3 caractères)',
    });
  }

  const { error } = await db.rpc('sms_cancel_school_invoice', {
    p_school_id: school_id,
    p_invoice_id: invoice_id,
    p_reason: reason,
  });

  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/invoices', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function createCreditNote(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const invoice_id = field(formData, 'invoice_id');
  const reason = field(formData, 'reason');
  const idempotency_key = field(formData, 'idempotency_key') || crypto.randomUUID();
  const { db, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, { error: 'Montant d’avoir MAD invalide' });
  }

  if (!invoice_id || amount_cents <= 0 || reason.length < 3) {
    redirectWithParams('/school/finance/invoices', school_id, academic_year_id, {
      error: 'Facture, montant positif et motif requis pour un avoir',
    });
  }

  const { error } = await db.rpc('sms_create_school_credit_note', {
    p_school_id: school_id,
    p_invoice_id: invoice_id,
    p_amount_cents: amount_cents,
    p_reason: reason,
    p_idempotency_key: idempotency_key,
  });

  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/invoices', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function markOverdueInvoices(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  const { error } = await db.rpc('sms_mark_overdue_school_invoices', {
    p_school_id: school_id,
  });

  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/invoices', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function recordPayment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/payments', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const method = field(formData, 'method') as 'cash' | 'check' | 'transfer' | 'online';
  let cashRegisterId: string | null = field(formData, 'cash_register_id') || null;

  if (method === 'cash' && !cashRegisterId) {
    const { data: openReg } = await db
      .from('school_cash_registers')
      .select('id')
      .eq('school_id', school_id)
      .eq('status', 'open')
      .maybeSingle();
    cashRegisterId = openReg?.id ?? null;
    if (!cashRegisterId) {
      redirectWithParams('/school/finance/payments', school_id, academic_year_id, {
        error: 'Aucune caisse ouverte pour un encaissement en espèces',
      });
    }
  }

  const parsed = paymentSchema.safeParse({
    invoice_id: field(formData, 'invoice_id'),
    amount_cents,
    method,
    reference: field(formData, 'reference') || null,
    idempotency_key: field(formData, 'idempotency_key') || crypto.randomUUID(),
    cash_register_id: cashRegisterId,
  });

  if (!parsed.success) {
    redirectWithParams('/school/finance/payments', school_id, academic_year_id, {
      error: parsed.error.errors.map((e) => e.message).join(', '),
    });
  }

  const { error } = await db.rpc('sms_record_school_payment', {
    p_school_id: school_id,
    p_year_id: academic_year_id,
    p_invoice_id: parsed.data.invoice_id,
    p_amount: parsed.data.amount_cents,
    p_method: parsed.data.method,
    p_reference: parsed.data.reference ?? null,
    p_key: parsed.data.idempotency_key,
    p_cash_register_id: parsed.data.method === 'cash' ? parsed.data.cash_register_id : null,
  });

  // Circuit Facturation : l'encaissement termine le parcours facture→paiement→reçu.
  if (!error) {
    await startCircuitInstance(db, school_id, 'facturation', `Paiement facture ${parsed.data.invoice_id.slice(0, 8)}`, null, { invoice_id: parsed.data.invoice_id, amount_cents: parsed.data.amount_cents }, { completed: true });
  }

  revalidatePath('/school/finance/payments');
  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance/cash');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/payments', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function reversePayment(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const payment_id = field(formData, 'payment_id');
  const reason = field(formData, 'reason') || 'Annulation / contrepassation';
  const idempotency_key = field(formData, 'idempotency_key') || crypto.randomUUID();
  const { db, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  const { error } = await db.rpc('sms_reverse_school_payment', {
    p_school_id: school_id,
    p_payment_id: payment_id,
    p_reason: reason,
    p_idempotency_key: idempotency_key,
  });

  revalidatePath('/school/finance/payments');
  revalidatePath('/school/finance/invoices');
  revalidatePath('/school/finance/cash');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/payments', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function openCashRegister(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let opening_balance_cents = 0;
  try {
    opening_balance_cents = parseMadToCents(field(formData, 'opening_balance_mad') || '0');
  } catch {
    redirectWithParams('/school/finance/cash', school_id, academic_year_id, { error: 'Fond de caisse MAD invalide' });
  }

  const { error } = await db.rpc('sms_open_school_cash_register', {
    p_school_id: school_id,
    p_opening_balance_cents: opening_balance_cents,
  });

  revalidatePath('/school/finance/cash');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/cash', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function closeCashRegister(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let closing_balance_cents = 0;
  try {
    closing_balance_cents = parseMadToCents(field(formData, 'closing_balance_mad'));
  } catch {
    redirectWithParams('/school/finance/cash', school_id, academic_year_id, { error: 'Solde de clôture MAD invalide' });
  }

  const { data: closed, error } = await db.rpc('sms_close_school_cash_register', {
    p_school_id: school_id,
    p_register_id: id,
    p_closing_balance_cents: closing_balance_cents,
  });

  revalidatePath('/school/finance/cash');
  revalidatePath('/school/finance');
  redirectWithParams(
    '/school/finance/cash',
    school_id,
    academic_year_id,
    error || !closed ? { error: error?.message ?? 'Clôture impossible' } : { saved: '1' }
  );
}

export async function createExpense(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/expenses', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const label = field(formData, 'label');
  const category = field(formData, 'category');
  if (amount_cents <= 0 || label.length < 2 || category.length < 2) {
    redirectWithParams('/school/finance/expenses', school_id, academic_year_id, {
      error: 'Catégorie, libellé et montant positif requis',
    });
  }

  const { error } = await db.rpc('sms_create_school_expense', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id || null,
    p_category: category,
    p_label: label,
    p_amount_cents: amount_cents,
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'depenses', `Dépense ${label}`, null, { category, amount_cents });
  }

  revalidatePath('/school/finance/expenses');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/expenses', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function approveExpense(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  const { error } = await db.rpc('sms_approve_school_expense', {
    p_school_id: school_id,
    p_expense_id: id,
  });

  revalidatePath('/school/finance/expenses');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/expenses', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function rejectExpense(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const reason = field(formData, 'reason') || 'Rejetée par la direction';
  const { db, school } = await requireSchoolPermission(school_id, 'finance.approve', 'mutation');
  assertModuleM05(school.enabled_modules);

  const { error } = await db.rpc('sms_reject_school_expense', {
    p_school_id: school_id,
    p_expense_id: id,
    p_reason: reason,
  });

  revalidatePath('/school/finance/expenses');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/expenses', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

export async function payExpense(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const id = field(formData, 'id');
  const { db, school } = await requireSchoolPermission(school_id, 'finance.write', 'mutation');
  assertModuleM05(school.enabled_modules);

  let cashRegisterId = field(formData, 'cash_register_id') || null;
  if (!cashRegisterId) {
    const { data: openReg } = await db
      .from('school_cash_registers')
      .select('id')
      .eq('school_id', school_id)
      .eq('status', 'open')
      .maybeSingle();
    cashRegisterId = openReg?.id ?? null;
  }

  if (!cashRegisterId) {
    redirectWithParams('/school/finance/expenses', school_id, academic_year_id, {
      error: 'Aucune caisse ouverte pour décaisser la dépense',
    });
  }

  const { error } = await db.rpc('sms_pay_school_expense', {
    p_school_id: school_id,
    p_expense_id: id,
    p_cash_register_id: cashRegisterId,
  });

  revalidatePath('/school/finance/expenses');
  revalidatePath('/school/finance/cash');
  revalidatePath('/school/finance');
  redirectWithParams('/school/finance/expenses', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}

/**
 * DEV02 — Demande personnelle de dépense (ex. R21 staff) : aucun droit finance
 * global requis ; le RPC sms_create_personal_school_expense impose une
 * affiliation active (ou propriété) et force requested_by = utilisateur.
 * Le demandeur ne voit ensuite que ses propres demandes (page /expenses/personal).
 */
export async function createPersonalExpense(formData: FormData) {
  const school_id = field(formData, 'school_id');
  const academic_year_id = field(formData, 'academic_year_id');
  const { db, school } = await requireSchoolContext(school_id, academic_year_id || undefined, 'mutation');
  if (!school) throw new Error('Explicit authorized school required');
  assertModuleM05(school.enabled_modules);

  let amount_cents = 0;
  try {
    amount_cents = parseMadToCents(field(formData, 'amount_mad'));
  } catch {
    redirectWithParams('/school/finance/expenses/personal', school_id, academic_year_id, { error: 'Montant MAD invalide' });
  }

  const label = field(formData, 'label');
  const category = field(formData, 'category');
  if (amount_cents <= 0 || label.length < 2 || category.length < 2) {
    redirectWithParams('/school/finance/expenses/personal', school_id, academic_year_id, {
      error: 'Catégorie, libellé et montant positif requis',
    });
  }

  const { error } = await db.rpc('sms_create_personal_school_expense', {
    p_school_id: school_id,
    p_academic_year_id: academic_year_id || null,
    p_category: category,
    p_label: label,
    p_amount_cents: amount_cents,
  });

  revalidatePath('/school/finance/expenses/personal');
  redirectWithParams('/school/finance/expenses/personal', school_id, academic_year_id, error ? { error: error.message } : { saved: '1' });
}
