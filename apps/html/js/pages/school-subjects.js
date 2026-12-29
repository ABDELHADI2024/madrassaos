import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Matières',
      body,
      currentPage: 'subjects',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune matière n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. subjects n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-CUR : lecture et écriture subjects pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-subject-result' });
    body.append(listBox, resultBox);

    async function reloadSubjects() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'subjects', 'id, name, code, is_active', schoolId, 'name');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('subjects') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture subjects : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'subjects' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis subjects.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.name} · ${row.code || ''} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune matière visible.' }),
      ]));
    }

    await reloadSubjects();

    const form = el('form', { className: 'form-grid', id: 'school-subject-form' }, [
      el('h2', { text: 'Créer une matière' }),
      el('input', { name: 'name', type: 'text', required: 'required', placeholder: 'Nom' }),
      el('input', { name: 'code', type: 'text', required: 'required', placeholder: 'Code' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la matière' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const inserted = await insertSchoolRow(client, 'subjects', {
        school_id: schoolId,
        name: String(data.get('name') || '').trim(),
        code: String(data.get('code') || '').trim(),
        is_active: true,
      }, 'id, name, code, is_active');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('subjects') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-subject-error', text: `Erreur réelle d’écriture subjects : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'subjects', 'id, name, code, is_active', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture subjects refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-subject-banner', text: `Matière relue en base : ${reread.data.name} · ${reread.data.code} · id ${reread.data.id}` }),
      ]));
      await reloadSubjects();
    });
    body.append(createPanel([form]));
  },
});
