import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canOpenParentSpace } from '../permissions.js';
import { loadParentChildren } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { denyFamilyRole, studentsTable } from './family-guard.js';

bootProtectedPage({
  space: 'family',
  async onReady({ client, view, root }) {
    if (!canOpenParentSpace(view.snapshot)) {
      denyFamilyRole(
        root,
        renderAppShell,
        createPanel,
        el,
        view,
        client,
        'Espace parent',
        'parent',
        'Cette session n’a pas le rôle parent. Aucun enfant n’est inventé.',
      );
      return;
    }

    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'family',
      client,
      title: 'Espace parent',
      body,
      currentPage: 'parent',
    });

    body.append(el('p', {
      className: 'muted',
      text: 'Enfants liés lus en base (students.parent_user_id, guardian_relationships, student_guardians). La RLS filtre le reste.',
    }));

    const children = await loadParentChildren(client, view.user.id);
    if (children.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture des enfants : ${describeError(children.error)}` }),
      ]));
      return;
    }

    const rows = children.data ?? [];
    if (!rows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun enfant lié visible pour cette session.' }),
      ]));
      return;
    }

    body.append(createPanel([
      el('h2', { text: 'Enfants liés' }),
      el('p', { text: `${rows.length} enfant(s) lu(s) depuis students.` }),
      studentsTable(el, rows),
    ]));
  },
});
