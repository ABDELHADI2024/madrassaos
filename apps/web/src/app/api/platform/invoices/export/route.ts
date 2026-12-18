import { createSupabaseServerClient } from '@/lib/supabase/server';

/** M01-008 : export CSV des factures SaaS (métadonnées uniquement, aucun secret). */
export async function GET() {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return Response.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) return Response.json({ error: 'FORBIDDEN' }, { status: 403 });

  // Stable ordering prevents ambiguous page boundaries for equal timestamps.
  const pageSize = 500;
  const invoices: any[] = [];
  const schools: any[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await db.from('saas_invoices')
      .select('invoice_number, school_id, period_start, period_end, amount_cents, paid_cents, status')
      .order('created_at', { ascending: false }).order('id')
      .range(offset, offset + pageSize - 1);
    if (error || !data) return Response.json({ error: 'EXPORT_FAILED' }, { status: 500 });
    invoices.push(...data);
    if (data.length < pageSize) break;
  }
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await db.from('schools').select('id, name, commercial_name')
      .order('id').range(offset, offset + pageSize - 1);
    if (error || !data) return Response.json({ error: 'EXPORT_FAILED' }, { status: 500 });
    schools.push(...data);
    if (data.length < pageSize) break;
  }
  const nameById = new Map(schools.map(s => [s.id, s.commercial_name ?? s.name]));
  const esc = (v: unknown) => {
    const raw = String(v ?? '');
    const safe = /^[\s\uFEFF]*[=+\-@＝＋－＠]|^[\t\r\n]/u.test(raw) ? "'" + raw : raw;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const rows = [
    ['numero', 'etablissement', 'periode_debut', 'periode_fin', 'montant_centimes', 'paye_centimes', 'solde_centimes', 'statut'].join(','),
    ...(((invoices ?? []) as any[]).map((i: any) => [
      esc(i.invoice_number), esc(nameById.get(i.school_id) ?? i.school_id), esc(i.period_start), esc(i.period_end),
      i.amount_cents ?? 0, i.paid_cents ?? 0, Math.max(0, (i.amount_cents ?? 0) - (i.paid_cents ?? 0)), esc(i.status),
    ].join(','))),
  ];
  return new Response(rows.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="factures-saas.csv"',
    },
  });
}
