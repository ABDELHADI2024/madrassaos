export function validateLeaveDates(startsOn: string, endsOn: string): { valid: boolean; reason?: string } {
  if (!startsOn || !endsOn) return { valid: false, reason: 'DATES_REQUIRED' };
  if (endsOn < startsOn) return { valid: false, reason: 'END_BEFORE_START' };
  return { valid: true };
}

export function hasLeaveOverlap(
  existing: ReadonlyArray<{ starts_on: string; ends_on: string; status: string }>,
  startsOn: string,
  endsOn: string
): boolean {
  return existing.some(
    (l) => l.status !== 'rejected' && !(endsOn < l.starts_on || startsOn > l.ends_on)
  );
}

export function computeNetSalaryCents(
  baseCents: number,
  allowancesCents: number,
  deductionsCents: number
): number {
  for (const v of [baseCents, allowancesCents, deductionsCents]) {
    if (!Number.isSafeInteger(v) || v < 0) {
      throw new Error('INVALID_SALARY_CENTS');
    }
  }
  return Math.max(0, baseCents + allowancesCents - deductionsCents);
}

export function computeStockAfterMovement(
  quantityOnHand: number,
  movementType: 'in' | 'out' | 'adjustment' | 'transfer',
  delta: number
): number {
  if (!Number.isSafeInteger(quantityOnHand) || quantityOnHand < 0) {
    throw new Error('INVALID_STOCK_QUANTITY');
  }
  if (!Number.isSafeInteger(delta) || delta <= 0) {
    throw new Error('INVALID_MOVEMENT_DELTA');
  }
  if (movementType === 'in') return quantityOnHand + delta;
  if (movementType === 'out' || movementType === 'transfer') {
    if (delta > quantityOnHand) throw new Error('INSUFFICIENT_STOCK');
    return quantityOnHand - delta;
  }
  return delta;
}

export function hasTransportCapacity(enrolledCount: number, capacity: number): boolean {
  if (!Number.isSafeInteger(enrolledCount) || !Number.isSafeInteger(capacity) || capacity <= 0) {
    return false;
  }
  return enrolledCount < capacity;
}

export function canBorrowLibraryBook(copiesAvailable: number): boolean {
  return Number.isSafeInteger(copiesAvailable) && copiesAvailable > 0;
}
