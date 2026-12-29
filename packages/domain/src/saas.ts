export type SaasSchoolStatus = 'draft' | 'trial' | 'active' | 'suspended' | 'archived';
export type SaasInvitationStatus = 'pending' | 'sent' | 'accepted' | 'expired' | 'revoked';
export type SaasAgreementStatus = 'draft' | 'validated' | 'cancelled';

export interface CommercialAgreementInput {
  planPriceCents: number;
  isTrialPlan: boolean;
  includedModules: readonly string[];
  optionalModules: readonly string[];
  optionalModulePricesCents: Record<string, number>;
  discountCents: number;
  currencyCode: string;
  startsOn: string;
  endsOn: string;
  billingCycleMonths: number;
}

export interface CommercialAgreementCalculation {
  valid: boolean;
  reason?: string;
  currencyCode: string;
  baseAmountCents: number;
  optionsAmountCents: number;
  discountCents: number;
  agreedAmountCents: number;
  modules: string[];
}

export function calculateCommercialAgreement(input: CommercialAgreementInput): CommercialAgreementCalculation {
  const currencyCode = input.currencyCode.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(currencyCode)) {
    return {
      valid: false,
      reason: 'INVALID_CURRENCY_CODE',
      currencyCode,
      baseAmountCents: 0,
      optionsAmountCents: 0,
      discountCents: 0,
      agreedAmountCents: 0,
      modules: [],
    };
  }
  if (!input.startsOn || !input.endsOn || input.endsOn <= input.startsOn) {
    return {
      valid: false,
      reason: 'INVALID_AGREEMENT_DATES',
      currencyCode,
      baseAmountCents: 0,
      optionsAmountCents: 0,
      discountCents: 0,
      agreedAmountCents: 0,
      modules: [],
    };
  }
  if (!Number.isSafeInteger(input.billingCycleMonths) || input.billingCycleMonths <= 0) {
    return {
      valid: false,
      reason: 'INVALID_BILLING_CYCLE',
      currencyCode,
      baseAmountCents: 0,
      optionsAmountCents: 0,
      discountCents: 0,
      agreedAmountCents: 0,
      modules: [],
    };
  }
  if (!Number.isSafeInteger(input.discountCents) || input.discountCents < 0) {
    return {
      valid: false,
      reason: 'INVALID_DISCOUNT',
      currencyCode,
      baseAmountCents: 0,
      optionsAmountCents: 0,
      discountCents: 0,
      agreedAmountCents: 0,
      modules: [],
    };
  }

  const baseAmountCents = input.isTrialPlan ? 0 : input.planPriceCents;
  const uniqueOptional = Array.from(new Set(input.optionalModules.filter((m) => !input.includedModules.includes(m))));
  const optionsAmountCents = input.isTrialPlan
    ? 0
    : uniqueOptional.reduce((sum, code) => sum + Math.max(0, input.optionalModulePricesCents[code] ?? 0), 0);
  const gross = baseAmountCents + optionsAmountCents;
  const agreedAmountCents = Math.max(0, gross - input.discountCents);
  const modules = Array.from(new Set(['M01', 'M02', ...input.includedModules, ...uniqueOptional]));

  return {
    valid: true,
    currencyCode,
    baseAmountCents,
    optionsAmountCents,
    discountCents: input.discountCents,
    agreedAmountCents,
    modules,
  };
}

export interface SaasInvoiceSnapshot {
  id: string;
  amountCents: number;
  paidCents: number;
  currencyCode: string;
  status: 'draft' | 'issued' | 'partial' | 'paid' | 'cancelled';
}

export interface SaasPaymentRecord {
  id: string;
  idempotencyKey: string;
  fingerprint: string;
  amountCents: number;
  currencyCode: string;
}

export function buildSaasPaymentFingerprint(
  invoiceId: string,
  amountCents: number,
  currencyCode: string,
  method: string,
  reference?: string | null
): string {
  return [
    invoiceId,
    String(amountCents),
    currencyCode.trim().toUpperCase(),
    method.trim().toLowerCase(),
    (reference ?? '').trim(),
  ].join(':');
}

export function validateSaasPaymentRequest(
  invoice: SaasInvoiceSnapshot,
  amountCents: number,
  currencyCode: string,
  method: string,
  reference: string | null,
  idempotencyKey: string,
  existingPayments: readonly SaasPaymentRecord[]
): { valid: boolean; reason?: string; isReplay?: boolean; nextPaidCents?: number; nextStatus?: SaasInvoiceSnapshot['status'] } {
  if (!Number.isSafeInteger(amountCents) || amountCents <= 0) {
    return { valid: false, reason: 'INVALID_AMOUNT_CENTS' };
  }
  const normalizedCurrency = currencyCode.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(normalizedCurrency)) {
    return { valid: false, reason: 'INVALID_CURRENCY_CODE' };
  }
  if (!idempotencyKey.trim()) {
    return { valid: false, reason: 'IDEMPOTENCY_KEY_REQUIRED' };
  }
  if (invoice.status === 'cancelled') {
    return { valid: false, reason: 'SAAS_INVOICE_CANCELLED' };
  }
  if (invoice.currencyCode.toUpperCase() !== normalizedCurrency) {
    return { valid: false, reason: 'CURRENCY_MISMATCH' };
  }

  const fingerprint = buildSaasPaymentFingerprint(invoice.id, amountCents, normalizedCurrency, method, reference);
  const existing = existingPayments.find((p) => p.idempotencyKey === idempotencyKey);
  if (existing) {
    if (existing.fingerprint !== fingerprint) {
      return { valid: false, reason: 'IDEMPOTENCY_KEY_CONFLICT_DIFFERENT_PARAMS' };
    }
    return { valid: true, isReplay: true, nextPaidCents: invoice.paidCents, nextStatus: invoice.status };
  }

  const remaining = invoice.amountCents - invoice.paidCents;
  if (amountCents > remaining) {
    return { valid: false, reason: 'OVERPAYMENT_REJECTED' };
  }

  const nextPaidCents = invoice.paidCents + amountCents;
  const nextStatus: SaasInvoiceSnapshot['status'] = nextPaidCents >= invoice.amountCents ? 'paid' : 'partial';
  return { valid: true, isReplay: false, nextPaidCents, nextStatus };
}

export interface SchoolTransitionInput {
  currentStatus: SaasSchoolStatus;
  nextStatus: SaasSchoolStatus;
  hasSubscription: boolean;
  subscriptionStartsOn?: string;
  subscriptionEndsOn?: string;
  todayIso: string;
  agreementStatus?: SaasAgreementStatus | null;
  schoolEnabledModules?: readonly string[];
  agreementModules?: readonly string[];
  hasInvoice: boolean;
  invoiceAmountCents?: number;
  invoicePaidCents?: number;
  invoiceStatus?: string;
  isTrialPlan?: boolean;
}

export function validateSchoolStatusTransition(
  input: SchoolTransitionInput
): { valid: boolean; reason?: string; mode?: 'paid' | 'trial' | 'suspended' | 'archived' } {
  if (input.currentStatus === 'archived') {
    return { valid: false, reason: 'SCHOOL_ARCHIVED_IMMUTABLE' };
  }
  if (input.nextStatus === 'suspended') {
    return { valid: true, mode: 'suspended' };
  }
  if (input.nextStatus === 'archived') {
    return { valid: true, mode: 'archived' };
  }
  if (input.nextStatus !== 'active' && input.nextStatus !== 'trial') {
    return { valid: false, reason: 'UNSUPPORTED_STATUS_TRANSITION' };
  }

  if (!input.hasSubscription || !input.subscriptionStartsOn || !input.subscriptionEndsOn) {
    return { valid: false, reason: 'SUBSCRIPTION_REQUIRED' };
  }
  if (input.subscriptionStartsOn > input.todayIso || input.subscriptionEndsOn <= input.subscriptionStartsOn || input.subscriptionEndsOn < input.todayIso) {
    return { valid: false, reason: 'SUBSCRIPTION_DATES_INVALID_OR_EXPIRED' };
  }
  if (input.agreementStatus !== undefined && input.agreementStatus !== null && input.agreementStatus !== 'validated') {
    return { valid: false, reason: 'AGREEMENT_NOT_VALIDATED' };
  }
  if (input.isTrialPlan !== true && input.agreementStatus !== 'validated') {
    return { valid: false, reason: 'AGREEMENT_NOT_VALIDATED' };
  }
  if ((input.nextStatus === 'trial') !== (input.isTrialPlan === true)) {
    return { valid: false, reason: 'SCHOOL_STATUS_PLAN_MISMATCH' };
  }
  if (input.agreementModules && input.schoolEnabledModules) {
    const allowed = new Set(input.agreementModules);
    if (input.schoolEnabledModules.some((m) => !allowed.has(m))) {
      return { valid: false, reason: 'SCHOOL_MODULES_EXCEED_AGREEMENT' };
    }
  }
  if (!input.hasInvoice) {
    return { valid: false, reason: 'SAAS_INVOICE_REQUIRED' };
  }

  const paid = input.invoiceStatus === 'paid' && (input.invoicePaidCents ?? 0) >= (input.invoiceAmountCents ?? 0);
  const validTrial = input.isTrialPlan === true && input.invoiceAmountCents === 0;
  if (!paid && !validTrial) {
    return { valid: false, reason: 'PAYMENT_REQUIRED_BEFORE_ACTIVATION' };
  }
  if (validTrial && input.nextStatus === 'trial') {
    return { valid: true, mode: 'trial' };
  }
  if (paid || validTrial) {
    return { valid: true, mode: validTrial ? 'trial' : 'paid' };
  }
  return { valid: false, reason: 'PAYMENT_REQUIRED_BEFORE_ACTIVATION' };
}

export function formatSaasInvoiceNumber(year: number, sequenceNumber: number): string {
  if (!Number.isSafeInteger(year) || year < 2020 || !Number.isSafeInteger(sequenceNumber) || sequenceNumber <= 0) {
    throw new Error('INVALID_INVOICE_SEQUENCE');
  }
  return `SAAS-${year}-${String(sequenceNumber).padStart(6, '0')}`;
}

export function validateOwnerInvitationTransition(
  currentStatus: SaasInvitationStatus | null,
  action: 'prepare' | 'mark_sent' | 'resend' | 'accept' | 'revoke' | 'expire',
  schoolStatus: SaasSchoolStatus,
  trialValid = true
): { valid: boolean; nextStatus?: SaasInvitationStatus; reason?: string } {
  if (action !== 'revoke' && action !== 'expire') {
    if (schoolStatus === 'trial' && !trialValid) {
      return { valid: false, reason: 'TRIAL_EXPIRED_CANNOT_INVITE' };
    }
    if (schoolStatus !== 'active' && schoolStatus !== 'trial') {
      return { valid: false, reason: 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL' };
    }
  }

  if (currentStatus === 'accepted') {
    return { valid: false, reason: 'INVITATION_ALREADY_ACCEPTED' };
  }
  if (currentStatus === 'revoked') {
    return { valid: false, reason: 'INVITATION_ALREADY_REVOKED' };
  }

  switch (action) {
    case 'prepare':
      if (currentStatus === 'sent') {
        return { valid: false, reason: 'CANNOT_RESET_SENT_TO_PENDING' };
      }
      return { valid: true, nextStatus: 'pending' };
    case 'mark_sent':
    case 'resend':
      if (!currentStatus) return { valid: false, reason: 'INVITATION_NOT_FOUND' };
      return { valid: true, nextStatus: 'sent' };
    case 'accept':
      if (currentStatus !== 'sent') {
        return { valid: false, reason: 'INVITATION_NOT_ACCEPTABLE' };
      }
      return { valid: true, nextStatus: 'accepted' };
    case 'revoke':
      if (!currentStatus) return { valid: false, reason: 'INVITATION_NOT_FOUND' };
      return { valid: true, nextStatus: 'revoked' };
    case 'expire':
      if (!currentStatus || (currentStatus !== 'pending' && currentStatus !== 'sent')) {
        return { valid: false, reason: 'INVITATION_CANNOT_EXPIRE' };
      }
      return { valid: true, nextStatus: 'expired' };
  }
}

export function validateProspectConversion(convertedSchoolId: string | null | undefined): { valid: boolean; reason?: string } {
  if (convertedSchoolId) {
    return { valid: false, reason: 'PROSPECT_ALREADY_CONVERTED' };
  }
  return { valid: true };
}

export function isModuleSubscribed(enabledModules: readonly string[] | null | undefined, moduleCode: string): boolean {
  const normalized = moduleCode.trim().toUpperCase();
  if (!normalized) return false;
  if (!enabledModules || enabledModules.length === 0) return false;
  return enabledModules.some((code) => code.trim().toUpperCase() === normalized);
}

export function isSameTenantSchool(userSchoolIds: readonly string[], targetSchoolId: string, isPlatformAdmin = false): boolean {
  if (isPlatformAdmin) return true;
  return userSchoolIds.includes(targetSchoolId);
}
