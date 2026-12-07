import { describe, expect, it } from 'vitest';
import {
  computeParentFinanceSummary,
  selectAuthorizedChild,
  validateJustificationAttachment,
} from './parent-portal';

describe('LOT-09 Parent Portal Domain', () => {
  const children = [
    { id: 'stu-2', school_id: 'sch-1', first_name: 'Youssef', last_name: 'Alami', student_number: 'S2', class_id: 'c1', school_name: 'École A' },
    { id: 'stu-1', school_id: 'sch-2', first_name: 'Amina', last_name: 'Alami', student_number: 'S1', class_id: 'c2', school_name: 'École B' },
  ];

  it('sorts children alphabetically and blocks forged foreign student IDs', () => {
    const def = selectAuthorizedChild(children);
    expect(def.selected?.id).toBe('stu-1');
    expect(def.unauthorizedRequest).toBe(false);

    const valid = selectAuthorizedChild(children, 'stu-2');
    expect(valid.selected?.id).toBe('stu-2');
    expect(valid.unauthorizedRequest).toBe(false);

    const forged = selectAuthorizedChild(children, 'stu-foreign');
    expect(forged.selected?.id).toBe('stu-1');
    expect(forged.unauthorizedRequest).toBe(true);
  });

  it('validates justification attachment MIME type and size', () => {
    expect(validateJustificationAttachment({ name: 'certificat.pdf', type: 'application/pdf', size: 1024 }).valid).toBe(true);
    expect(validateJustificationAttachment({ name: 'virus.exe', type: 'application/x-msdownload', size: 1024 })).toEqual({
      valid: false,
      reason: 'UNSUPPORTED_FILE_TYPE',
    });
    expect(validateJustificationAttachment({ name: 'big.pdf', type: 'application/pdf', size: 6 * 1024 * 1024 })).toEqual({
      valid: false,
      reason: 'FILE_TOO_LARGE',
    });
  });

  it('computes parent finance summary excluding cancelled invoices', () => {
    const summary = computeParentFinanceSummary([
      { total_cents: 150000, credit_cents: 10000, paid_cents: 50000, status: 'partial' },
      { total_cents: 100000, paid_cents: 0, status: 'overdue' },
      { total_cents: 200000, paid_cents: 0, status: 'cancelled' },
    ]);
    expect(summary).toEqual({
      totalNetCents: 240000,
      totalPaidCents: 50000,
      balanceCents: 190000,
      overdueCount: 1,
    });
  });
});
