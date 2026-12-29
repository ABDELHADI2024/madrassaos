import { bootCatalogModule } from '../catalog-module.js';
import { createPanel, el } from '../layout.js';
import { describeError } from '../errors.js';

bootCatalogModule({
  code: 'FIN-DUN',
  title: 'Impayés et relances',
  pageId: 'dunning',
  hint: 'lecture school_invoices scolaires, distincte de saas_*',
  tables: ['dunning_cases', 'payment_reminders', 'school_invoices'],
  columns: '*',
  describe: (row) => `${row.invoice_number || row.label || row.status || ''} · payé ${row.paid_cents ?? ''} / ${row.total_cents ?? ''} · id ${row.id}`,
  write: false,
  readOnlyNote: 'FIN-DUN : lecture des soldes scolaires. Aucune relance n’est inventée.',
  extra: async ({ client, schoolId, body }) => {
    const invoices = await client
      .from('school_invoices')
      .select('id, invoice_number, status, total_cents, paid_cents, student_id')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false });
    if (invoices.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_invoices : ${describeError(invoices.error)}` }),
      ]));
      return;
    }
    const rows = invoices.data ?? [];
    const unpaid = rows.filter((row) => Number(row.paid_cents || 0) < Number(row.total_cents || 0));
    body.append(createPanel([
      el('h2', { text: 'Soldes school_invoices' }),
      el('p', { id: 'dunning-balance', text: `${unpaid.length} facture(s) avec solde restant sur ${rows.length} lue(s).` }),
      unpaid.length
        ? el('ul', { className: 'plain' }, unpaid.map((row) =>
            el('li', { text: `${row.invoice_number} · ${row.status} · reste ${(row.total_cents || 0) - (row.paid_cents || 0)} · id ${row.id}` }),
          ))
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune facture avec solde restant.' }),
    ]));
  },
});
