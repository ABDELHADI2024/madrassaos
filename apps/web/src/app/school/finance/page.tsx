'use client';

import * as React from 'react';
import { calculateBalanceCents, deriveInvoiceStatus, validateSchoolPayment } from '@sms-pro/domain';
import type { SchoolInvoice, SchoolPayment } from '@sms-pro/types';
import { formatMoneyCents } from '@sms-pro/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/components/app-provider';

export default function SchoolFinancePage() {
  const { t } = useApp();
  const [invoice, setInvoice] = React.useState<SchoolInvoice>({
    id: 'inv-2026-001',
    schoolId: 'sch-1',
    studentId: 'st-1',
    academicYearId: 'y-2026',
    invoiceNumber: 'FAC-2026-001',
    amountCents: 250000, // 2 500.00 MAD
    paidCents: 100000,   // 1 000.00 MAD
    status: 'partial',
    dueDate: '2026-10-05',
  });
  const [payments, setPayments] = React.useState<SchoolPayment[]>([]);
  const [amountMad, setAmountMad] = React.useState('500');
  const [message, setMessage] = React.useState<string | null>(null);

  const handlePay = () => {
    const cents = Math.round(Number(amountMad) * 100);
    const idempotencyKey = `pay-${invoice.id}-${cents}-${payments.length + 1}`;
    const check = validateSchoolPayment(invoice, cents, idempotencyKey, payments);
    if (!check.valid) {
      setMessage(`Rejeté : ${check.reason}`);
      return;
    }
    const nextPaid = invoice.paidCents + cents;
    const nextStatus = deriveInvoiceStatus(invoice.amountCents, nextPaid, invoice.status);
    setInvoice({ ...invoice, paidCents: nextPaid, status: nextStatus });
    setPayments((prev) => [
      ...prev,
      {
        id: `p-${prev.length + 1}`,
        schoolId: invoice.schoolId,
        invoiceId: invoice.id,
        amountCents: cents,
        method: 'cash',
        reference: `REC-${prev.length + 1}`,
        idempotencyKey,
        status: 'recorded',
        recordedBy: 'cashier-1',
        recordedAt: new Date().toISOString(),
      },
    ]);
    setMessage(`Règlement de ${formatMoneyCents(cents)} enregistré avec succès.`);
  };

  const balance = calculateBalanceCents(invoice.amountCents, invoice.paidCents);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t.finance.schoolFinanceTitle}</h1>
        <p className="text-sm text-slate-500">{t.finance.strictSeparationNotice}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader><CardDescription>{t.finance.amountDue}</CardDescription><CardTitle>{formatMoneyCents(invoice.amountCents)}</CardTitle></CardHeader>
        </Card>
        <Card>
          <CardHeader><CardDescription>{t.finance.amountPaid}</CardDescription><CardTitle className="text-emerald-600">{formatMoneyCents(invoice.paidCents)}</CardTitle></CardHeader>
        </Card>
        <Card>
          <CardHeader><CardDescription>{t.finance.balance}</CardDescription><CardTitle className="text-amber-600">{formatMoneyCents(balance)}</CardTitle></CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Encaissement sur facture {invoice.invoiceNumber}</CardTitle>
              <CardDescription>Stockage en centimes entiers · Protection anti-sur-encaissement &amp; clé d&apos;idempotence</CardDescription>
            </div>
            <Badge variant={invoice.status === 'paid' ? 'success' : 'warning'}>{invoice.status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Input
              type="number"
              min="1"
              value={amountMad}
              onChange={(e) => setAmountMad(e.target.value)}
              className="max-w-[180px]"
            />
            <span className="text-xs text-slate-500">MAD</span>
            <Button onClick={handlePay}>{t.finance.recordPayment}</Button>
          </div>
          {message && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-800">
              {message}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
