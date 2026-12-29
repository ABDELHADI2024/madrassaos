import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { missingRpcLabel, probeRpc } from '../live-table.js';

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
      el('p', { className: 'muted', text: 'Aucune école, aucun groupe et aucun plan n’est inventé. La création d’école passe uniquement par saas_create_school sur la stack locale.' }),
    ]));

    const schoolsBox = el('div', { className: 'stack' });
    const createBox = el('div', { className: 'stack' });
    body.append(schoolsBox, createBox);

    async function reloadSchools() {
      schoolsBox.replaceChildren();
      const schools = await client
        .from('schools')
        .select('id, code, name, commercial_name, status, is_active, group_id, enabled_modules')
        .order('code');
      if (schools.error) {
        schoolsBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture schools : ${describeError(schools.error)}` }),
        ]));
        return [];
      }
      const rows = schools.data ?? [];
      schoolsBox.append(createPanel([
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
      return rows;
    }

    await reloadSchools();

    const createRpc = await probeRpc(client, 'saas_create_school', { p_name: 'x', p_code: 'x' });
    if (!createRpc.present) {
      createBox.append(createPanel([
        el('p', { className: 'status status-warn', text: missingRpcLabel('saas_create_school') }),
        el('p', { className: 'muted', text: 'La création d’école n’est pas tentée : la RPC live est absente.' }),
      ]));
    } else {
      const resultBox = el('div', { className: 'stack' });
      const form = el('form', { className: 'form-grid', id: 'platform-create-school-form' }, [
        el('h2', { text: 'Créer une école locale' }),
        el('p', { className: 'muted', text: 'RPC saas_create_school. Un refus est affiché tel quel. Aucune base distante n’est contactée.' }),
        el('label', { for: 'platform_school_name', text: 'Nom' }),
        el('input', { id: 'platform_school_name', name: 'name', type: 'text', required: 'required' }),
        el('label', { for: 'platform_school_code', text: 'Code' }),
        el('input', { id: 'platform_school_code', name: 'code', type: 'text', required: 'required' }),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Créer l’école' }),
      ]);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        resultBox.replaceChildren();
        const data = new FormData(form);
        const created = await client.rpc('saas_create_school', {
          p_name: String(data.get('name') || '').trim(),
          p_code: String(data.get('code') || '').trim(),
          p_country_code: 'MA',
        });
        if (created.error) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle RPC saas_create_school : ${describeError(created.error)}` }),
          ]));
          return;
        }
        const reread = await client.from('schools').select('id, code, name, status').eq('id', created.data).maybeSingle();
        if (reread.error || !reread.data) {
          resultBox.append(createPanel([
            el('p', { className: 'status status-error', text: reread.error ? `Relecture schools refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        resultBox.append(createPanel([
          el('p', { className: 'status status-ok', text: `École relue en base : ${reread.data.code} · ${reread.data.name} · ${reread.data.status} · id ${reread.data.id}` }),
        ]));
        await reloadSchools();
      });
      createBox.append(createPanel([form]), resultBox);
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
