import { createSupabaseServerClient } from '@/lib/supabase/server';
import { formatMoneyCents } from '@sms-pro/ui';

/** M01-008 : téléchargement du document facture SaaS (texte, sans données scolaires). */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return Response.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) return Response.json({ error: 'FORBIDDEN' }, { status: 403 });

  const { data: invoice } = await db.from('saas_invoices').select('*').eq('id', id).maybeSingle();
  if (!invoice) return Response.json({ error: 'NOT_FOUND' }, { status: 404 });
  const inv = invoice as any;
  const { data: school } = await db.from('schools').select('name, commercial_name, code').eq('id', inv.school_id).maybeSingle();
  const { data: payments } = await db
    .from('saas_payments')
    .select('amount_cents, method, reference, paid_at, currency_code')
    .eq('saas_invoice_id', inv.id)
    .order('paid_at', { ascending: true });

  const lines = [
    'MadrassaOS — Facture SaaS',
    `Facture : ${inv.invoice_number ?? inv.id}`,
    `Établissement : ${(school as any)?.commercial_name ?? (school as any)?.name ?? inv.school_id} (${(school as any)?.code ?? '—'})`,
    `Abonnement : ${inv.subscription_id ?? '—'}`,
    `Période : ${inv.period_start ?? '—'} → ${inv.period_end ?? '—'}`,
    `Montant : ${formatMoneyCents(inv.amount_cents ?? 0)} (dont payé : ${formatMoneyCents(inv.paid_cents ?? 0)})`,
    `Statut : ${inv.status}`,
    '',
    'Règlements :',
    ...(((payments ?? []) as any[]).length
      ? ((payments ?? []) as any[]).map((p: any) => `- ${p.paid_at ?? '—'} · ${formatMoneyCents(p.amount_cents ?? 0)} · ${p.method ?? '—'} · réf. ${p.reference ?? '—'}`)
      : ['- aucun règlement enregistré']),
  ];
  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="facture-${inv.invoice_number ?? inv.id}.txt"`,
    },
  });
}
