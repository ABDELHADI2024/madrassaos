import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function tableOrEmpty(el, columns, rows, emptyText) {
  if (!rows.length) {
    return el('p', { className: 'status status-info', text: emptyText });
  }
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, columns.map((column) => el('th', { text: column.label }))),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, columns.map((column) => el('td', { text: column.value(row) }))),
    )),
  ]);
}

bootProtectedPage({
  space: 'platform',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'platform',
      client,
      title: 'Espace plateforme',
      body,
      currentPage: 'platform',
    });

    body.append(createPanel([
      el('p', { text: 'Console Super Admin. Les listes viennent uniquement des tables schools, school_groups et saas_* lues sous RLS.' }),
      el('p', { className: 'muted', text: 'Aucune école, aucun groupe et aucun plan n’est inventé.' }),
    ]));

    const schools = await client
      .from('schools')
      .select('id, code, name, commercial_name, status, is_active, group_id, enabled_modules')
      .order('code');
    if (schools.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture schools : ${describeError(schools.error)}` }),
      ]));
    } else {
      const rows = schools.data ?? [];
      body.append(createPanel([
        el('h2', { text: 'Écoles' }),
        el('p', { text: `${rows.length} école(s) lue(s) depuis schools.` }),
        tableOrEmpty(
          el,
          [
            { label: 'Code', value: (row) => row.code || '' },
            { label: 'Nom', value: (row) => row.commercial_name || row.name || '' },
            { label: 'Statut', value: (row) => row.status || '' },
            { label: 'Groupe', value: (row) => row.group_id || 'hors groupe' },
          ],
          rows,
          'La requête a réussi et n’a retourné aucune école visible pour cette session.',
        ),
      ]));
    }

    const groups = await client
      .from('school_groups')
      .select('id, code, name, owner_user_id')
      .order('code');
    if (groups.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_groups : ${describeError(groups.error)}` }),
      ]));
    } else {
      const rows = groups.data ?? [];
      body.append(createPanel([
        el('h2', { text: 'Groupes' }),
        el('p', { text: `${rows.length} groupe(s) lu(s) depuis school_groups.` }),
        tableOrEmpty(
          el,
          [
            { label: 'Code', value: (row) => row.code || '' },
            { label: 'Nom', value: (row) => row.name || '' },
            { label: 'Identifiant', value: (row) => row.id || '' },
          ],
          rows,
          'La requête a réussi et n’a retourné aucun groupe visible pour cette session.',
        ),
      ]));
    }

    const plans = await client
      .from('saas_plans')
      .select('id, code, name, price_cents, is_trial_plan, is_active')
      .order('code');
    if (plans.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture saas_plans : ${describeError(plans.error)}` }),
      ]));
    } else {
      const rows = plans.data ?? [];
      body.append(createPanel([
        el('h2', { text: 'Plans SaaS' }),
        el('p', { text: `${rows.length} plan(s) lu(s) depuis saas_plans.` }),
        tableOrEmpty(
          el,
          [
            { label: 'Code', value: (row) => row.code || '' },
            { label: 'Nom', value: (row) => row.name || '' },
            { label: 'Essai', value: (row) => (row.is_trial_plan ? 'oui' : 'non') },
            { label: 'Actif', value: (row) => (row.is_active ? 'oui' : 'non') },
          ],
          rows,
          'La requête a réussi et n’a retourné aucun plan visible pour cette session.',
        ),
      ]));
    }

    const subscriptions = await client
      .from('saas_subscriptions')
      .select('id, school_id, plan_id, status, starts_on, ends_on')
      .order('starts_on');
    if (subscriptions.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture saas_subscriptions : ${describeError(subscriptions.error)}` }),
      ]));
    } else {
      const rows = subscriptions.data ?? [];
      body.append(createPanel([
        el('h2', { text: 'Abonnements SaaS' }),
        el('p', { text: `${rows.length} abonnement(s) lu(s) depuis saas_subscriptions.` }),
        tableOrEmpty(
          el,
          [
            { label: 'École', value: (row) => row.school_id || '' },
            { label: 'Plan', value: (row) => row.plan_id || '' },
            { label: 'Statut', value: (row) => row.status || '' },
            { label: 'Début', value: (row) => row.starts_on || '' },
          ],
          rows,
          'La requête a réussi et n’a retourné aucun abonnement visible pour cette session.',
        ),
      ]));
    }

    const invoices = await client
      .from('saas_invoices')
      .select('id, school_id, invoice_number, amount_cents, status')
      .order('invoice_number');
    if (invoices.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture saas_invoices : ${describeError(invoices.error)}` }),
      ]));
    } else {
      const rows = invoices.data ?? [];
      body.append(createPanel([
        el('h2', { text: 'Factures SaaS' }),
        el('p', { text: `${rows.length} facture(s) lue(s) depuis saas_invoices.` }),
        tableOrEmpty(
          el,
          [
            { label: 'Numéro', value: (row) => row.invoice_number || '' },
            { label: 'École', value: (row) => row.school_id || '' },
            { label: 'Montant', value: (row) => (row.amount_cents == null ? '' : String(row.amount_cents)) },
            { label: 'Statut', value: (row) => row.status || '' },
          ],
          rows,
          'La requête a réussi et n’a retourné aucune facture visible pour cette session.',
        ),
      ]));
    }
  },
});
