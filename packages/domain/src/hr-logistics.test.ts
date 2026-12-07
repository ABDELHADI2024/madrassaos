import { describe, expect, it } from 'vitest';
import {
  canBorrowLibraryBook,
  computeNetSalaryCents,
  computeStockAfterMovement,
  hasLeaveOverlap,
  hasTransportCapacity,
  validateLeaveDates,
} from './hr-logistics';

describe('LOT-12 HR & Logistics Domain', () => {
  it('validates leave dates and detects overlapping leaves', () => {
    expect(validateLeaveDates('2026-12-10', '2026-12-05')).toEqual({
      valid: false,
      reason: 'END_BEFORE_START',
    });
    expect(validateLeaveDates('2026-12-10', '2026-12-12')).toEqual({ valid: true });

    const existing = [{ starts_on: '2026-12-10', ends_on: '2026-12-15', status: 'approved' }];
    expect(hasLeaveOverlap(existing, '2026-12-14', '2026-12-20')).toBe(true);
    expect(hasLeaveOverlap(existing, '2026-12-16', '2026-12-20')).toBe(false);
  });

  it('computes net salary cents and enforces stock movement invariants', () => {
    expect(computeNetSalaryCents(800000, 50000, 100000)).toBe(750000);
    expect(computeStockAfterMovement(10, 'in', 5)).toBe(15);
    expect(computeStockAfterMovement(10, 'out', 4)).toBe(6);
    expect(() => computeStockAfterMovement(3, 'out', 5)).toThrow('INSUFFICIENT_STOCK');
  });

  it('checks transport capacity and library availability', () => {
    expect(hasTransportCapacity(23, 24)).toBe(true);
    expect(hasTransportCapacity(24, 24)).toBe(false);
    expect(canBorrowLibraryBook(1)).toBe(true);
    expect(canBorrowLibraryBook(0)).toBe(false);
  });
});
