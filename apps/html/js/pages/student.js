import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canOpenStudentSpace } from '../permissions.js';
import { loadOwnStudentRecords } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { denyFamilyRole } from './family-guard.js';

bootProtectedPage({
  space: 'family',
  async onReady({ client, view, root }) {
    if (!canOpenStudentSpace(view.snapshot)) {
      denyFamilyRole(
        root,
        renderAppShell,
        createPanel,
        el,
        view,
        client,
        'Espace élève',
        'student',
        'Cette session n’a pas le rôle élève. Aucune fiche n’est inventée.',
      );
      return;
    }

    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'family',
      client,
      title: 'Espace élève',
      body,
      currentPage: 'student',
    });

    body.append(el('p', {
      className: 'muted',
      text: 'Fiche personnelle lue dans students.user_id. Un élève ne voit que sa propre fiche.',
    }));

    const records = await loadOwnStudentRecords(client, view.user.id);
    if (records.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(records.error)}` }),
      ]));
      return;
    }

    const rows = records.data ?? [];
    if (!rows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune fiche liée à cette session.' }),
      ]));
      return;
    }

    for (const row of rows) {
      body.append(createPanel([
        el('h2', { text: `${row.last_name ?? ''} ${row.first_name ?? ''}`.trim() }),
        el('ul', { className: 'plain' }, [
          el('li', { text: `Matricule : ${row.matricule ?? ''}` }),
          el('li', { text: `N° élève : ${row.student_number ?? ''}` }),
          el('li', { text: `Statut : ${row.status ?? ''}` }),
          el('li', { text: `École : ${row.school_id ?? ''}` }),
          el('li', { text: `Classe : ${row.class_id ?? 'non renseignée'}` }),
          el('li', { text: `Identifiant : ${row.id}` }),
        ]),
      ]));
    }
  },
});
