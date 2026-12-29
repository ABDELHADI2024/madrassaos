import { bootProtectedPage } from '../boot.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function diagnosticList(view) {
  const items = [];
  const diag = view.snapshot.diagnostics || {};
  if (diag.groupMembershipsError) items.push(`group_memberships : ${diag.groupMembershipsError}`);
  if (diag.ownedGroupsError) items.push(`school_groups : ${diag.ownedGroupsError}`);
  if (diag.ownedSchoolsError) items.push(`schools (propriétaire) : ${diag.ownedSchoolsError}`);
  return items;
}

function membershipPanel(view) {
  const memberships = view.snapshot.schoolMemberships || [];
  const groupMemberships = view.snapshot.groupMemberships || [];
  const body = [];
  if (memberships.length === 0) {
    body.push(el('p', { className: 'muted', text: 'Aucun membership école lu pour cette session.' }));
  } else {
    body.push(el('ul', { className: 'plain' }, memberships.map((row) =>
      el('li', {
        text: `${row.roleCode || 'rôle illisible'} · école ${row.schoolId} · statut ${row.status || 'inconnu'}`,
      }),
    )));
  }
  if (groupMemberships.length === 0) {
    body.push(el('p', { className: 'muted', text: 'Aucun membership groupe lu pour cette session.' }));
  } else {
    body.push(el('ul', { className: 'plain' }, groupMemberships.map((row) =>
      el('li', { text: `${row.role_code} · groupe ${row.group_id} · statut ${row.status}` }),
    )));
  }
  return createPanel([el('h2', { text: 'Appartenances lues' }), ...body]);
}

export function mountSpacePage({ space, title, intro, extra }) {
  bootProtectedPage({
    space,
    async onReady({ client, view, root }) {
      const diagnostics = diagnosticList(view);
      const body = el('div', { className: 'stack' }, [
        createPanel([
          el('p', { text: intro }),
          el('p', {
            className: 'muted',
            text: 'Écran squelette : aucune donnée métier n’est inventée. Les listes ci-dessous viennent uniquement de la session et des lectures autorisées.',
          }),
        ]),
        membershipPanel(view),
        diagnostics.length
          ? createPanel([
              el('h2', { text: 'Lectures partielles' }),
              el('ul', { className: 'plain' }, diagnostics.map((text) => el('li', { text }))),
            ])
          : null,
        extra ? extra({ client, view }) : null,
      ]);
      renderAppShell({ root, view, currentSpace: space, client, title, body });
    },
  });
}
