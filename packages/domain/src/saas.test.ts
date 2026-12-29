import { describe, expect, it } from 'vitest';
import {
  buildSaasPaymentFingerprint,
  calculateCommercialAgreement,
  formatSaasInvoiceNumber,
  isModuleSubscribed,
  isSameTenantSchool,
  validateOwnerInvitationTransition,
  validateProspectConversion,
  validateSaasPaymentRequest,
  validateSchoolStatusTransition,
  type SaasInvoiceSnapshot,
  type SaasPaymentRecord,
} from './saas';

describe('Chantier 01 — Correctif CTO 01 (T01–T20)', () => {
  const baseInvoice: SaasInvoiceSnapshot = {
    id: 'inv-1',
    amountCents: 100000,
    paidCents: 0,
    currencyCode: 'MAD',
    status: 'issued',
  };

  it('T01 — Paiement partiel valide', () => {
    const res = validateSaasPaymentRequest(baseInvoice, 40000, 'MAD', 'transfer', 'VIR-01', 'key-1', []);
    expect(res.valid).toBe(true);
    expect(res.isReplay).toBe(false);
    expect(res.nextPaidCents).toBe(40000);
    expect(res.nextStatus).toBe('partial');
  });

  it('T02 — Paiement complet valide', () => {
    const partialInv: SaasInvoiceSnapshot = { ...baseInvoice, paidCents: 40000, status: 'partial' };
    const res = validateSaasPaymentRequest(partialInv, 60000, 'MAD', 'transfer', 'VIR-02', 'key-2', []);
    expect(res.valid).toBe(true);
    expect(res.nextPaidCents).toBe(100000);
    expect(res.nextStatus).toBe('paid');
  });

  it('T03 — Refus d’un montant négatif ou nul', () => {
    expect(validateSaasPaymentRequest(baseInvoice, -500, 'MAD', 'transfer', null, 'key-neg', []).valid).toBe(false);
    expect(validateSaasPaymentRequest(baseInvoice, 0, 'MAD', 'transfer', null, 'key-zero', []).valid).toBe(false);
  });

  it('T04 — Refus d’un dépassement de solde', () => {
    const partialInv: SaasInvoiceSnapshot = { ...baseInvoice, paidCents: 70000, status: 'partial' };
    const res = validateSaasPaymentRequest(partialInv, 35000, 'MAD', 'transfer', null, 'key-over', []);
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('OVERPAYMENT_REJECTED');
  });

  it('T05 — Rejeu d’un paiement identique (idempotence)', () => {
    const fp = buildSaasPaymentFingerprint('inv-1', 40000, 'MAD', 'transfer', 'VIR-01');
    const existing: SaasPaymentRecord[] = [
      { id: 'pay-1', idempotencyKey: 'key-1', fingerprint: fp, amountCents: 40000, currencyCode: 'MAD' },
    ];
    const res = validateSaasPaymentRequest(
      { ...baseInvoice, paidCents: 40000, status: 'partial' },
      40000,
      'MAD',
      'transfer',
      'VIR-01',
      'key-1',
      existing
    );
    expect(res.valid).toBe(true);
    expect(res.isReplay).toBe(true);
  });

  it('T06 — Rejeu avec paramètres différents refusé', () => {
    const fp = buildSaasPaymentFingerprint('inv-1', 40000, 'MAD', 'transfer', 'VIR-01');
    const existing: SaasPaymentRecord[] = [
      { id: 'pay-1', idempotencyKey: 'key-1', fingerprint: fp, amountCents: 40000, currencyCode: 'MAD' },
    ];
    const res = validateSaasPaymentRequest(baseInvoice, 50000, 'MAD', 'transfer', 'VIR-01', 'key-1', existing);
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('IDEMPOTENCY_KEY_CONFLICT_DIFFERENT_PARAMS');
  });

  it('T07 — Paiements simultanés protégés contre le dépassement de solde', () => {
    const first = validateSaasPaymentRequest(baseInvoice, 60000, 'MAD', 'transfer', 'A', 'k-a', []);
    expect(first.valid).toBe(true);
    const lockedInvoice: SaasInvoiceSnapshot = {
      ...baseInvoice,
      paidCents: first.nextPaidCents!,
      status: first.nextStatus!,
    };
    const concurrentSecond = validateSaasPaymentRequest(lockedInvoice, 60000, 'MAD', 'transfer', 'B', 'k-b', []);
    expect(concurrentSecond.valid).toBe(false);
    expect(concurrentSecond.reason).toBe('OVERPAYMENT_REJECTED');
  });

  it('T08 — Annulation transactionnelle si erreur (devise / facture annulée)', () => {
    const mismatch = validateSaasPaymentRequest(baseInvoice, 10000, 'EUR', 'transfer', null, 'k-cur', []);
    expect(mismatch.valid).toBe(false);
    expect(mismatch.reason).toBe('CURRENCY_MISMATCH');

    const cancelled = validateSaasPaymentRequest(
      { ...baseInvoice, status: 'cancelled' },
      10000,
      'MAD',
      'transfer',
      null,
      'k-can',
      []
    );
    expect(cancelled.valid).toBe(false);
    expect(cancelled.reason).toBe('SAAS_INVOICE_CANCELLED');
  });

  it('T09 — Activation avant paiement refusée', () => {
    const res = validateSchoolStatusTransition({
      currentStatus: 'draft',
      nextStatus: 'active',
      hasSubscription: true,
      subscriptionStartsOn: '2026-09-01',
      subscriptionEndsOn: '2027-08-31',
      todayIso: '2026-12-01',
      agreementStatus: 'validated',
      hasInvoice: true,
      invoiceAmountCents: 100000,
      invoicePaidCents: 50000,
      invoiceStatus: 'partial',
      isTrialPlan: false,
    });
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('PAYMENT_REQUIRED_BEFORE_ACTIVATION');
  });

  it('T10 — Activation après paiement conforme autorisée', () => {
    const res = validateSchoolStatusTransition({
      currentStatus: 'draft',
      nextStatus: 'active',
      hasSubscription: true,
      subscriptionStartsOn: '2026-09-01',
      subscriptionEndsOn: '2027-08-31',
      todayIso: '2026-12-01',
      agreementStatus: 'validated',
      hasInvoice: true,
      invoiceAmountCents: 100000,
      invoicePaidCents: 100000,
      invoiceStatus: 'paid',
      isTrialPlan: false,
    });
    expect(res.valid).toBe(true);
    expect(res.mode).toBe('paid');
  });

  it('T11 — Activation avec essai valide autorisée', () => {
    const res = validateSchoolStatusTransition({
      currentStatus: 'draft',
      nextStatus: 'trial',
      hasSubscription: true,
      subscriptionStartsOn: '2026-11-15',
      subscriptionEndsOn: '2026-12-15',
      todayIso: '2026-12-01',
      hasInvoice: true,
      invoiceAmountCents: 0,
      invoicePaidCents: 0,
      invoiceStatus: 'paid',
      isTrialPlan: true,
    });
    expect(res.valid).toBe(true);
    expect(res.mode).toBe('trial');
  });

  it('T12 — Refus d’un essai expiré', () => {
    const res = validateSchoolStatusTransition({
      currentStatus: 'draft',
      nextStatus: 'trial',
      hasSubscription: true,
      subscriptionStartsOn: '2026-10-01',
      subscriptionEndsOn: '2026-11-01',
      todayIso: '2026-12-01',
      hasInvoice: true,
      invoiceAmountCents: 0,
      invoicePaidCents: 0,
      invoiceStatus: 'paid',
      isTrialPlan: true,
    });
    expect(res.valid).toBe(false);
    expect(res.reason).toBe('SUBSCRIPTION_DATES_INVALID_OR_EXPIRED');
  });

  it('T13 — Prévention du contournement de l’activation (sans abonnement ni accord validé)', () => {
    expect(
      validateSchoolStatusTransition({
        currentStatus: 'draft',
        nextStatus: 'active',
        hasSubscription: false,
        todayIso: '2026-12-01',
        hasInvoice: false,
      }).valid
    ).toBe(false);

    expect(
      validateSchoolStatusTransition({
        currentStatus: 'suspended',
        nextStatus: 'active',
        hasSubscription: true,
        subscriptionStartsOn: '2026-09-01',
        subscriptionEndsOn: '2027-08-31',
        todayIso: '2026-12-01',
        agreementStatus: 'draft',
        hasInvoice: true,
        invoiceAmountCents: 100000,
        invoicePaidCents: 100000,
        invoiceStatus: 'paid',
      }).reason
    ).toBe('AGREEMENT_NOT_VALIDATED');
  });

  it('T14 — Calcul accord commercial (options + remise + dates)', () => {
    const calc = calculateCommercialAgreement({
      planPriceCents: 200000,
      isTrialPlan: false,
      includedModules: ['M01', 'M02', 'M03'],
      optionalModules: ['M07', 'M12'],
      optionalModulePricesCents: { M07: 70000, M12: 50000 },
      discountCents: 20000,
      currencyCode: 'MAD',
      startsOn: '2026-09-01',
      endsOn: '2027-08-31',
      billingCycleMonths: 12,
    });
    expect(calc.valid).toBe(true);
    expect(calc.agreedAmountCents).toBe(300000);
    expect(calc.modules).toEqual(['M01', 'M02', 'M03', 'M07', 'M12']);
  });

  it('T15 — Unicité & format robuste des numéros de facture SaaS', () => {
    const n1 = formatSaasInvoiceNumber(2026, 100001);
    const n2 = formatSaasInvoiceNumber(2026, 100002);
    expect(n1).toBe('SAAS-2026-100001');
    expect(n2).toBe('SAAS-2026-100002');
    expect(n1).not.toBe(n2);
  });

  it('T16 — Protection d’une invitation acceptée (immuable)', () => {
    expect(validateOwnerInvitationTransition('accepted', 'prepare', 'active').valid).toBe(false);
    expect(validateOwnerInvitationTransition('accepted', 'revoke', 'active').valid).toBe(false);
    expect(validateOwnerInvitationTransition('accepted', 'resend', 'active').valid).toBe(false);
  });

  it('T17 — Protection d’une invitation révoquée (immuable) et sent -> pending interdit', () => {
    expect(validateOwnerInvitationTransition('revoked', 'prepare', 'active').valid).toBe(false);
    expect(validateOwnerInvitationTransition('revoked', 'accept', 'active').valid).toBe(false);
    expect(validateOwnerInvitationTransition('sent', 'prepare', 'active').reason).toBe('CANNOT_RESET_SENT_TO_PENDING');
  });

  it('T18 — Conversion unique d’un prospect', () => {
    expect(validateProspectConversion(null).valid).toBe(true);
    const second = validateProspectConversion('school-uuid-1');
    expect(second.valid).toBe(false);
    expect(second.reason).toBe('PROSPECT_ALREADY_CONVERTED');
  });

  it('T19 — Protection des modules non souscrits', () => {
    expect(isModuleSubscribed(['M01', 'M02', 'M03'], 'M01')).toBe(true);
    expect(isModuleSubscribed(['M01', 'M02', 'M03'], 'M03')).toBe(true);
    expect(isModuleSubscribed(['M01', 'M02', 'M03'], 'M07')).toBe(false);
    expect(isModuleSubscribed(['M03'], 'M01')).toBe(false);
    expect(isModuleSubscribed(['M03'], 'M02')).toBe(false);
    expect(isModuleSubscribed([], 'M01')).toBe(false);
    expect(isModuleSubscribed(null, 'M02')).toBe(false);
    expect(isModuleSubscribed(['m01', 'm02'], 'M01')).toBe(true);
  });

  it('T20 — Isolation inter-établissements', () => {
    expect(isSameTenantSchool(['school-a'], 'school-a', false)).toBe(true);
    expect(isSameTenantSchool(['school-a'], 'school-b', false)).toBe(false);
    expect(isSameTenantSchool(['school-a'], 'school-b', true)).toBe(true);
  });
});

 describe('CTO 02 — additional regression cases', () => {
  const input = { currentStatus: 'draft', nextStatus: 'active', hasSubscription: true, subscriptionStartsOn: '2026-12-01', subscriptionEndsOn: '2027-12-01', todayIso: '2026-12-01', agreementStatus: 'validated', hasInvoice: true, invoiceAmountCents: 100, invoicePaidCents: 100, invoiceStatus: 'paid', isTrialPlan: false } as const;
  it('rejects future subscription', () => {
    expect(validateSchoolStatusTransition({...input, subscriptionStartsOn: '2026-12-02'}).valid).toBe(false);
  });
  it('requires validated paid agreement', () => {
    expect(validateSchoolStatusTransition({...input, agreementStatus: null}).valid).toBe(false);
  });
  it('rejects trial plan activation as paid', () => {
    expect(validateSchoolStatusTransition({...input, isTrialPlan: true, invoiceAmountCents: 0}).valid).toBe(false);
  });
  it('rejects pending invitation acceptance', () => {
    expect(validateOwnerInvitationTransition('pending', 'accept', 'active').valid).toBe(false);
    expect(validateOwnerInvitationTransition('sent', 'accept', 'active').valid).toBe(true);
  });
});
