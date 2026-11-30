import type { SchoolInvoice, SchoolPayment } from '@sms-pro/types';

export function calculateBalanceCents(amountCents: number, paidCents: number): number {
  if (!Number.isSafeInteger(amountCents) || !Number.isSafeInteger(paidCents)) {
    throw new Error('AMOUNTS_MUST_BE_INTEGER_CENTS');
  }
  return Math.max(0, amountCents - paidCents);
}

export function deriveInvoiceStatus(
  amountCents: number,
  paidCents: number,
  currentStatus: SchoolInvoice['status']
): SchoolInvoice['status'] {
  if (currentStatus === 'cancelled') return 'cancelled';
  if (paidCents <= 0) return currentStatus === 'draft' ? 'draft' : 'issued';
  if (paidCents >= amountCents) return 'paid';
  return 'partial';
}

/**
 * Validates a school payment against an invoice:
 * - Rejects non-integer or non-positive cents
 * - Rejects cancelled invoices
 * - Prevents overpayment
 * - Prevents duplicate replay via idempotencyKey
 */
export function validateSchoolPayment(
  invoice: SchoolInvoice,
  amountCents: number,
  idempotencyKey: string,
  existingPayments: readonly SchoolPayment[]
): { valid: boolean; reason?: string; isReplay?: boolean } {
  if (!Number.isSafeInteger(amountCents) || amountCents <= 0) {
    return { valid: false, reason: 'INVALID_AMOUNT_CENTS' };
  }
  if (!idempotencyKey.trim()) {
    return { valid: false, reason: 'IDEMPOTENCY_KEY_REQUIRED' };
  }
  const replay = existingPayments.find((p) => p.idempotencyKey === idempotencyKey);
  if (replay) {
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
