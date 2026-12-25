import type { SchoolInvoice, SchoolPayment } from '@sms-pro/types';

export function calculateBalanceCents(amountCents: number, paidCents: number): number {
  if (!Number.isSafeInteger(amountCents) || !Number.isSafeInteger(paidCents)) {
    throw new Error('AMOUNTS_MUST_BE_INTEGER_CENTS');
  }
  return Math.max(0, amountCents - paidCents);
}

/**
 * Exact decimal MAD -> integer centimes parser (max 2 decimal places, no float drift).
 * Examples: "1500" -> 150000, "1500.5" -> 150050, "1500,25" -> 150025.
 */
export function parseMadToCents(input: string | number): number {
  const raw = typeof input === 'number' ? String(input) : input.trim();
  const normalized = raw.replace(/\s+/g, '').replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    throw new Error('INVALID_MAD_AMOUNT');
  }
  const [whole, frac = ''] = normalized.split('.');
  const cents = Number(whole) * 100 + Number(frac.padEnd(2, '0'));
  if (!Number.isSafeInteger(cents) || cents < 0) {
    throw new Error('INVALID_MAD_AMOUNT');
  }
  return cents;
}

/**
 * Splits an integer centime amount across `count` installments,
 * assigning any remainder to the final installment so the sum is exact.
 */
export function splitInstallmentsCents(totalCents: number, count: number): number[] {
  if (!Number.isSafeInteger(totalCents) || totalCents < 0) {
    throw new Error('INVALID_TOTAL_CENTS');
  }
  if (!Number.isSafeInteger(count) || count <= 0) {
    throw new Error('INVALID_INSTALLMENT_COUNT');
  }
  const base = Math.floor(totalCents / count);
  const remainder = totalCents - base * count;
  return Array.from({ length: count }, (_, idx) => (idx === count - 1 ? base + remainder : base));
}

/**
 * Applies a scholarship discount (either percentage or fixed cents) to a base amount in cents.
 */
export function applyScholarshipDiscount(
  totalCents: number,
  discountPercent: number | null | undefined,
  discountCents: number | null | undefined
): number {
  if (!Number.isSafeInteger(totalCents) || totalCents < 0) {
    throw new Error('INVALID_TOTAL_CENTS');
  }
  if (discountPercent != null && discountCents != null) {
    throw new Error('AMBIGUOUS_DISCOUNT_MODE');
  }
  if (discountPercent != null) {
    if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
      throw new Error('INVALID_DISCOUNT_PERCENT');
    }
    const discount = Math.round((totalCents * discountPercent) / 100);
    return Math.max(0, totalCents - discount);
  }
  if (discountCents != null) {
    if (!Number.isSafeInteger(discountCents) || discountCents < 0) {
      throw new Error('INVALID_DISCOUNT_CENTS');
    }
    return Math.max(0, totalCents - discountCents);
  }
  return totalCents;
}

export function deriveInvoiceStatus(
  amountCents: number,
  paidCents: number,
  currentStatus: SchoolInvoice['status']
): SchoolInvoice['status'] {
  if (currentStatus === 'cancelled') return 'cancelled';
  if (paidCents <= 0) {
    if (currentStatus === 'draft') return 'draft';
    if (currentStatus === 'overdue') return 'overdue';
    return 'issued';
  }
  if (paidCents >= amountCents) return 'paid';
  return 'partial';
}

/**
 * Validates a school payment against an invoice:
 * - Rejects non-integer or non-positive cents
 * - Rejects cancelled invoices
 * - Prevents overpayment
 * - Prevents duplicate replay via idempotencyKey and rejects payload conflicts
 */
export function validateSchoolPayment(
  invoice: SchoolInvoice,
  amountCents: number,
  idempotencyKey: string,
  existingPayments: readonly SchoolPayment[],
  method?: SchoolPayment['method'],
  reference?: string | null
): { valid: boolean; reason?: string; isReplay?: boolean } {
  if (!Number.isSafeInteger(amountCents) || amountCents <= 0) {
    return { valid: false, reason: 'INVALID_AMOUNT_CENTS' };
  }
  if (!idempotencyKey.trim()) {
    return { valid: false, reason: 'IDEMPOTENCY_KEY_REQUIRED' };
  }
  const replay = existingPayments.find((p) => p.idempotencyKey === idempotencyKey);
  if (replay) {
    const sameInvoice = replay.invoiceId === invoice.id;
    const sameAmount = replay.amountCents === amountCents;
    const sameMethod = method === undefined || replay.method === method;
    const sameRef = reference === undefined || (replay.reference ?? null) === (reference ?? null);
    if (!sameInvoice || !sameAmount || !sameMethod || !sameRef || replay.status !== 'recorded') {
      return { valid: false, reason: 'IDEMPOTENCY_CONFLICT' };
    }
    return { valid: true, isReplay: true };
  }
  if (invoice.status === 'cancelled') {
    return { valid: false, reason: 'INVOICE_CANCELLED' };
  }
  const remaining = calculateBalanceCents(invoice.amountCents, invoice.paidCents);
  if (amountCents > remaining) {
    return { valid: false, reason: 'OVERPAYMENT_REJECTED' };
  }
  return { valid: true, isReplay: false };
}

export function computeCashReconciliation(
  openingCents: number,
  cashInCents: number,
  cashOutCents: number,
  declaredCents: number
): { theoreticalCents: number; discrepancyCents: number } {
  for (const v of [openingCents, cashInCents, cashOutCents, declaredCents]) {
    if (!Number.isSafeInteger(v) || v < 0) {
      throw new Error('INVALID_CASH_BALANCE_CENTS');
    }
  }
  const theoreticalCents = openingCents + cashInCents - cashOutCents;
  const discrepancyCents = declaredCents - theoreticalCents;
  return { theoreticalCents, discrepancyCents };
}

export type ExpenseStatus = 'pending' | 'approved' | 'paid' | 'rejected';

/**
 * DEV02 — Mandat de validation de dépense borné (ex. Ahmed, directeur DEMO1) :
 * un approbateur agissant sous délégation plafonnée ne peut approuver que les
 * demandes de TIERS strictement inférieures au plafond du mandat
 * (montant en centimes >= plafond ⇒ refus, transmission au titulaire).
 * Le plafond ne s'applique pas au détenteur direct du rôle finance.
 * Même règle que le contrôle SQL de sms_approve_school_expense (migration DEV02).
 */
export function evaluateExpenseApprovalMandate(params: {
  amountCents: number;
  requestedBy: string;
  approverId: string;
  /** Plafond exclusif en centimes, ou null = aucun plafond de délégation. */
  mandateLimitCents: number | null;
  hasDirectFinanceRole: boolean;
  currentStatus?: ExpenseStatus;
}): { allowed: boolean; reason?: string } {
  const transition = validateExpenseTransition(
    params.currentStatus ?? 'pending',
    'approved',
    params.requestedBy,
    params.approverId,
  );
  if (!transition.valid) return { allowed: false, reason: transition.reason };
  if (!Number.isInteger(params.amountCents) || params.amountCents <= 0) {
    return { allowed: false, reason: 'INVALID_EXPENSE_AMOUNT' };
  }
  if (
    params.mandateLimitCents != null &&
    !params.hasDirectFinanceRole &&
    params.amountCents >= params.mandateLimitCents
  ) {
    return { allowed: false, reason: 'AMOUNT_EXCEEDS_MANDATE_LIMIT' };
  }
  return { allowed: true };
}

export function validateExpenseTransition(
  currentStatus: ExpenseStatus,
  nextStatus: ExpenseStatus,
  requestedBy: string,
  actorId: string
): { valid: boolean; reason?: string } {
  if (!requestedBy || !actorId) {
    return { valid: false, reason: 'ACTOR_REQUIRED' };
  }
  if (nextStatus === 'approved' || nextStatus === 'rejected') {
    if (currentStatus !== 'pending') {
      return { valid: false, reason: 'EXPENSE_NOT_PENDING' };
    }
    if (requestedBy === actorId) {
      return { valid: false, reason: 'SELF_APPROVAL_FORBIDDEN' };
    }
    return { valid: true };
  }
  if (nextStatus === 'paid') {
    if (currentStatus !== 'approved') {
      return { valid: false, reason: 'EXPENSE_NOT_APPROVED' };
    }
    return { valid: true };
  }
  return { valid: false, reason: 'INVALID_EXPENSE_TRANSITION' };
}

/**
 * C04 SaaS Finance rule: 0-cent invoice/period is only allowed on Trial plans;
 * no fictitious payment is ever recorded for a Trial.
 */
export function validateSaasTrialZeroRule(
  planPriceCents: number,
  isTrial: boolean,
  attemptedPaymentCents: number
): { valid: boolean; reason?: string } {
  if (attemptedPaymentCents > 0 && isTrial && planPriceCents === 0) {
    return { valid: false, reason: 'NO_FICTITIOUS_TRIAL_PAYMENT' };
  }
  if (!isTrial && planPriceCents <= 0) {
    return { valid: false, reason: 'NON_TRIAL_REQUIRES_POSITIVE_PRICE' };
  }
  return { valid: true };
}
