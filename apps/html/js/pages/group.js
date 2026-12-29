import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function kpiTable(rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Code' }),
        el('th', { text: 'Nom' }),
        el('th', { text: 'Statut' }),
        el('th', { text: 'Élèves' }),
        el('th', { text: 'Inscriptions' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: row.school_code || '' }),
        el('td', { text: row.school_name || '' }),
        el('td', { text: row.school_status || '' }),
        el('td', { text: row.student_count == null ? '' : String(row.student_count) }),
        el('td', { text: row.active_enrollment_count == null ? '' : String(row.active_enrollment_count) }),
      ]),
    )),
  ]);
}

bootProtectedPage({
  space: 'group',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'group',
      client,
      title: 'Espace groupe',
      body,
      currentPage: 'group',
    });

    body.append(createPanel([
      el('p', { text: 'Gouvernance de groupe. Les écoles du groupe sont lues depuis school_groups, group_memberships, group_school_links, schools et la RPC get_group_consolidated_kpis.' }),
      el('p', { className: 'muted', text: 'Aucune école n’est inventée. Un refus RLS est affiché tel quel.' }),
    ]));

    const memberships = view.snapshot.groupMemberships || [];
    const owned = view.snapshot.groups || [];
    const groupIds = [...new Set([
      ...memberships.filter((row) => !row.status || row.status === 'active').map((row) => row.group_id),
      ...owned.map((row) => row.id),
    ].filter(Boolean))];

    if (!groupIds.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun groupe lu pour cette session. Les écoles du groupe ne sont pas interrogées.' }),
      ]));
      return;
    }

    const groups = await client
      .from('school_groups')
      .select('id, code, name, owner_user_id')
      .in('id', groupIds)
      .order('code');
    if (groups.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_groups : ${describeError(groups.error)}` }),
      ]));
      return;
    }

    const groupRows = groups.data ?? [];
    body.append(createPanel([
      el('h2', { text: 'Groupes lus' }),
      groupRows.length
        ? el('ul', { className: 'plain' }, groupRows.map((row) =>
            el('li', { text: `${row.code} · ${row.name} · id ${row.id}` }),
          ))
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun groupe visible.' }),
    ]));

    for (const group of groupRows) {
      const links = await client
        .from('group_school_links')
        .select('id, group_id, school_id, status')
        .eq('group_id', group.id)
        .order('status');
      if (links.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture group_school_links : ${describeError(links.error)}` }),
        ]));
      } else {
        const linkRows = links.data ?? [];
        body.append(createPanel([
          el('h2', { text: `Rattachements ${group.code}` }),
          el('p', { text: `${linkRows.length} lien(s) lu(s) depuis group_school_links.` }),
          linkRows.length
            ? el('ul', { className: 'plain' }, linkRows.map((row) =>
                el('li', { text: `école ${row.school_id} · statut ${row.status}` }),
              ))
            : el('p', { className: 'status status-info', text: 'Aucun rattachement visible pour ce groupe.' }),
        ]));
      }

      const kpis = await client.rpc('get_group_consolidated_kpis', { p_group_id: group.id });
      if (kpis.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle RPC get_group_consolidated_kpis : ${describeError(kpis.error)}` }),
        ]));
      } else {
        const kpiRows = kpis.data ?? [];
        body.append(createPanel([
          el('h2', { text: `Écoles du groupe ${group.code}` }),
          el('p', { text: `${kpiRows.length} école(s) lue(s) depuis get_group_consolidated_kpis.` }),
          kpiRows.length
            ? kpiTable(kpiRows)
            : el('p', { className: 'status status-info', text: 'La RPC a réussi et n’a retourné aucune école pour ce groupe.' }),
        ]));
      }

      const schools = await client
        .from('schools')
        .select('id, code, name, commercial_name, status, group_id')
        .eq('group_id', group.id)
        .order('code');
      if (schools.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture schools : ${describeError(schools.error)}` }),
        ]));
      } else {
        const schoolRows = schools.data ?? [];
        body.append(createPanel([
          el('h2', { text: `Lecture schools filtrée sur ${group.code}` }),
          el('p', { text: `${schoolRows.length} ligne(s) schools visible(s) pour group_id de ce groupe.` }),
          schoolRows.length
            ? el('ul', { className: 'plain' }, schoolRows.map((row) =>
                el('li', { text: `${row.code || ''} · ${row.commercial_name || row.name || ''} · ${row.status || ''}` }),
              ))
            : el('p', {
                className: 'status status-info',
                text: 'La requête schools a réussi et n’a retourné aucune ligne. Si la RPC groupe liste des écoles, la RLS schools n’ouvre pas encore cette lecture au mandat groupe.',
              }),
        ]));
      }

      const outside = await client
        .from('schools')
        .select('id, code, name, group_id')
        .is('group_id', null)
        .order('code');
      if (outside.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture schools hors groupe : ${describeError(outside.error)}` }),
        ]));
      } else {
        const outsideRows = outside.data ?? [];
        body.append(createPanel([
          el('h2', { text: 'Écoles hors groupe visibles pour cette session' }),
          el('p', { text: `${outsideRows.length} école(s) hors groupe visible(s) depuis schools.` }),
          outsideRows.length
            ? el('ul', { className: 'plain' }, outsideRows.map((row) =>
                el('li', { text: `${row.code || ''} · ${row.name || ''} · id ${row.id}` }),
              ))
            : el('p', { className: 'status status-info', text: 'Aucune école hors groupe n’est visible pour cette session.' }),
        ]));
      }
    }
  },
});
