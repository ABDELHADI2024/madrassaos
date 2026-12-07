export interface AuthorizedParentChild {
  id: string;
  school_id: string;
  first_name: string;
  last_name: string;
  student_number: string | null;
  class_id: string | null;
  school_name: string;
}

export function selectAuthorizedChild(
  children: readonly AuthorizedParentChild[],
  requestedStudentId?: string | null
): { selected: AuthorizedParentChild | null; unauthorizedRequest: boolean } {
  const sorted = [...children].sort((a, b) =>
    `${a.last_name} ${a.first_name}`.localeCompare(`${b.last_name} ${b.first_name}`, 'fr')
  );
  if (sorted.length === 0) {
    return { selected: null, unauthorizedRequest: Boolean(requestedStudentId) };
  }
  if (!requestedStudentId) {
    return { selected: sorted[0] ?? null, unauthorizedRequest: false };
  }
  const match = sorted.find((c) => c.id === requestedStudentId) ?? null;
  if (!match) {
    return { selected: sorted[0] ?? null, unauthorizedRequest: true };
  }
  return { selected: match, unauthorizedRequest: false };
}

const ALLOWED_JUSTIFICATION_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const MAX_JUSTIFICATION_BYTES = 5 * 1024 * 1024;

export function validateJustificationAttachment(file: {
  name: string;
  type: string;
  size: number;
}): { valid: boolean; reason?: string; safeName?: string } {
  if (!ALLOWED_JUSTIFICATION_MIMES.has(file.type)) {
    return { valid: false, reason: 'UNSUPPORTED_FILE_TYPE' };
  }
  if (!Number.isFinite(file.size) || file.size <= 0 || file.size > MAX_JUSTIFICATION_BYTES) {
    return { valid: false, reason: 'FILE_TOO_LARGE' };
  }
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80) || 'justificatif';
  return { valid: true, safeName };
}

export function computeParentFinanceSummary(
  invoices: ReadonlyArray<{ total_cents: number; credit_cents?: number | null; paid_cents: number; status: string }>
): {
  totalNetCents: number;
  totalPaidCents: number;
  balanceCents: number;
  overdueCount: number;
} {
  let totalNetCents = 0;
  let totalPaidCents = 0;
  let overdueCount = 0;

  for (const inv of invoices) {
    if (inv.status === 'cancelled') continue;
    const net = Math.max(0, (inv.total_cents ?? 0) - (inv.credit_cents ?? 0));
    totalNetCents += net;
    totalPaidCents += inv.paid_cents ?? 0;
    if (inv.status === 'overdue') overdueCount += 1;
  }

  return {
    totalNetCents,
    totalPaidCents,
    balanceCents: Math.max(0, totalNetCents - totalPaidCents),
    overdueCount,
  };
}
