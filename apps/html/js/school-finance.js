/**
 * Finance scolaire réelle. Distincte de saas_*.
 * Lecture : school_fee_schedules, school_invoices, school_payments.
 * Écriture tarifs : insert school_fee_schedules sous RLS.
 * Écriture factures et paiements : RPC live, car aucune policy INSERT n’existe.
 */

export const FEE_SCHEDULE_TABLE = 'school_fee_schedules';
export const INVOICE_TABLE = 'school_invoices';
export const PAYMENT_TABLE = 'school_payments';
export const CREATE_INVOICE_RPC = 'sms_create_school_invoice';
export const RECORD_PAYMENT_RPC = 'sms_record_school_payment';

const FEE_COLUMNS = 'id, school_id, academic_year_id, level_name, fee_type, label, amount_cents, installments_count, created_at';
const INVOICE_COLUMNS = 'id, school_id, academic_year_id, student_id, invoice_number, due_date, total_cents, paid_cents, status, label, fee_schedule_id, installment_no, credit_cents, created_at';
const PAYMENT_COLUMNS = 'id, school_id, invoice_id, amount_cents, method, reference, status, recorded_by, paid_at, cash_register_id';

export async function loadFeeSchedules(client, schoolId) {
  return client
    .from(FEE_SCHEDULE_TABLE)
    .select(FEE_COLUMNS)
    .eq('school_id', schoolId)
    .order('created_at', { ascending: false });
}

export async function loadSchoolInvoices(client, schoolId) {
  return client
    .from(INVOICE_TABLE)
    .select(INVOICE_COLUMNS)
    .eq('school_id', schoolId)
    .order('created_at', { ascending: false });
}

export async function loadSchoolPayments(client, schoolId) {
  return client
    .from(PAYMENT_TABLE)
    .select(PAYMENT_COLUMNS)
    .eq('school_id', schoolId)
    .order('paid_at', { ascending: false });
}

export async function insertFeeSchedule(client, payload) {
  return client
    .from(FEE_SCHEDULE_TABLE)
    .insert(payload)
    .select(FEE_COLUMNS)
    .maybeSingle();
}

export async function rereadFeeSchedule(client, scheduleId) {
  return client
    .from(FEE_SCHEDULE_TABLE)
    .select(FEE_COLUMNS)
    .eq('id', scheduleId)
    .maybeSingle();
}

export async function insertInvoiceDirect(client, payload) {
  return client
    .from(INVOICE_TABLE)
    .insert(payload)
    .select('id, invoice_number, total_cents, status')
    .maybeSingle();
}

export async function insertPaymentDirect(client, payload) {
  return client
    .from(PAYMENT_TABLE)
    .insert(payload)
    .select('id, invoice_id, amount_cents, method, status')
    .maybeSingle();
}

export async function createSchoolInvoice(client, payload) {
  return client.rpc(CREATE_INVOICE_RPC, payload);
}

export async function rereadSchoolInvoice(client, invoiceId) {
  return client
    .from(INVOICE_TABLE)
    .select(INVOICE_COLUMNS)
    .eq('id', invoiceId)
    .maybeSingle();
}

export async function recordSchoolPayment(client, payload) {
  return client.rpc(RECORD_PAYMENT_RPC, payload);
}

export async function rereadSchoolPayment(client, paymentId) {
  return client
    .from(PAYMENT_TABLE)
    .select(PAYMENT_COLUMNS)
    .eq('id', paymentId)
    .maybeSingle();
}

export function feeSchedulePayload({
  schoolId,
  academicYearId,
  levelName,
  feeType,
  label,
  amountCents,
  installmentsCount = 1,
}) {
  return {
    school_id: schoolId,
    academic_year_id: academicYearId,
    level_name: String(levelName || '').trim(),
    fee_type: feeType || 'tuition',
    label: String(label || '').trim(),
    amount_cents: Number(amountCents),
    installments_count: Number(installmentsCount) || 1,
  };
}

export function invoiceRpcPayload({
  schoolId,
  studentId,
  academicYearId,
  amountCents,
  dueDate,
  label,
  idempotencyKey,
}) {
  return {
    p_school_id: schoolId,
    p_student_id: studentId,
    p_academic_year_id: academicYearId,
    p_amount_cents: Number(amountCents),
    p_due_date: dueDate,
    p_label: label ? String(label).trim() : null,
    p_idempotency_key: idempotencyKey || null,
  };
}

export function paymentRpcPayload({
  schoolId,
  yearId,
  invoiceId,
  amountCents,
  method = 'transfer',
  reference,
  key,
  cashRegisterId = null,
}) {
  return {
    p_school_id: schoolId,
    p_year_id: yearId,
    p_invoice_id: invoiceId,
    p_amount: Number(amountCents),
    p_method: method,
    p_reference: reference ? String(reference).trim() : null,
    p_key: key,
    p_cash_register_id: cashRegisterId,
  };
}

export function describeFeeSchedule(row) {
  return `${row.label} · ${row.fee_type} · ${row.amount_cents} centimes · ${row.level_name} · id ${row.id}`;
}

export function describeInvoice(row) {
  return `${row.invoice_number} · ${row.status} · ${row.total_cents} centimes · payé ${row.paid_cents} · élève ${row.student_id} · id ${row.id}`;
}

export function describePayment(row) {
  return `${row.amount_cents} centimes · ${row.method} · ${row.status} · facture ${row.invoice_id} · id ${row.id}`;
}
