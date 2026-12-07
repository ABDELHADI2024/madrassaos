import { describe, expect, it } from 'vitest';
import type { SchoolInvoice, SchoolPayment } from '@sms-pro/types';
import {
  applyScholarshipDiscount,
  calculateBalanceCents,
  computeCashReconciliation,
  deriveInvoiceStatus,
  parseMadToCents,
  splitInstallmentsCents,
  validateExpenseTransition,
  validateSchoolPayment,
} from './finance';

const baseInvoice: SchoolInvoice = {
  id: 'inv-1',
  schoolId: 'sch-1',
  studentId: 'stu-1',
  academicYearId: 'yr-1',
  invoiceNumber: 'INV-000001',
  amountCents: 150000,
  paidCents: 50000,
  status: 'partial',
  dueDate: '2026-10-05',
};

describe('LOT-08 Finance Domain', () => {
  it('parses MAD decimal strings to exact integer cents without float drift', () => {
    expect(parseMadToCents('500')).toBe(50000);
    expect(parseMadToCents('1500.5')).toBe(150050);
    expect(parseMadToCents('1 234,75')).toBe(123475);
    expect(() => parseMadToCents('-10')).toThrow('INVALID_MAD_AMOUNT');
    expect(() => parseMadToCents('10.123')).toThrow('INVALID_MAD_AMOUNT');
    expect(() => parseMadToCents('abc')).toThrow('INVALID_MAD_AMOUNT');
  });

  it('splits installments in exact integer cents with remainder on last installment', () => {
    const parts = splitInstallmentsCents(100000, 3);
    expect(parts).toEqual([33333, 33333, 33334]);
    expect(parts.reduce((a, b) => a + b, 0)).toBe(100000);
  });

  it('applies percentage or fixed scholarship discounts safely', () => {
    expect(applyScholarshipDiscount(100000, 25, null)).toBe(75000);
    expect(applyScholarshipDiscount(100000, null, 30000)).toBe(70000);
    expect(applyScholarshipDiscount(20000, null, 50000)).toBe(0);
    expect(() => applyScholarshipDiscount(100000, 10, 1000)).toThrow('AMBIGUOUS_DISCOUNT_MODE');
  });

  it('validates idempotent replays and rejects payload conflicts', () => {
    const existing: SchoolPayment[] = [
      {
        id: 'pay-1',
        schoolId: 'sch-1',
        invoiceId: 'inv-1',
        amountCents: 50000,
        method: 'cash',
        reference: 'REC-1',
        idempotencyKey: 'key-1',
        status: 'recorded',
        recordedBy: 'u-1',
        recordedAt: '2026-10-01T10:00:00Z',
      },
    ];

    expect(validateSchoolPayment(baseInvoice, 50000, 'key-1', existing, 'cash', 'REC-1')).toEqual({
      valid: true,
      isReplay: true,
    });

    expect(validateSchoolPayment(baseInvoice, 60000, 'key-1', existing, 'cash', 'REC-1')).toEqual({
      valid: false,
      reason: 'IDEMPOTENCY_CONFLICT',
    });

    expect(validateSchoolPayment(baseInvoice, 50000, 'key-1', existing, 'transfer', 'REC-1')).toEqual({
      valid: false,
      reason: 'IDEMPOTENCY_CONFLICT',
    });
  });

  it('allows payment on overdue invoices and rejects overpayment', () => {
    const overdue: SchoolInvoice = { ...baseInvoice, status: 'overdue', paidCents: 0 };
    expect(validateSchoolPayment(overdue, 150000, 'key-2', [])).toEqual({
      valid: true,
      isReplay: false,
    });
    expect(validateSchoolPayment(overdue, 150001, 'key-3', [])).toEqual({
      valid: false,
      reason: 'OVERPAYMENT_REJECTED',
    });
    expect(deriveInvoiceStatus(150000, 0, 'overdue')).toBe('overdue');
    expect(calculateBalanceCents(150000, 50000)).toBe(100000);
  });

  it('computes cash register theoretical balance and discrepancy', () => {
    expect(computeCashReconciliation(50000, 100000, 10000, 139000)).toEqual({
      theoreticalCents: 140000,
      discrepancyCents: -1000,
    });
  });

  it('enforces separation of duties on expense approval and payment', () => {
    expect(validateExpenseTransition('pending', 'approved', 'u1', 'u1')).toEqual({
      valid: false,
      reason: 'SELF_APPROVAL_FORBIDDEN',
    });
    expect(validateExpenseTransition('pending', 'approved', 'u1', 'u2')).toEqual({
      valid: true,
    });
    expect(validateExpenseTransition('pending', 'paid', 'u1', 'u2')).toEqual({
      valid: false,
      reason: 'EXPENSE_NOT_APPROVED',
    });
    expect(validateExpenseTransition('approved', 'paid', 'u1', 'u3')).toEqual({
      valid: true,
    });
  });
});
