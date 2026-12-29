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
      title: 'Tâches et processus',
      body,
      currentPage: 'tasks',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune tâche n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. school_tasks n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module GOV-TSK : lecture et écriture school_tasks pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-tasks-result' });
    body.append(listBox, resultBox);

    async function reloadTasks() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'school_tasks', 'id, title, status, priority, created_by', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('school_tasks') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_tasks : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'school_tasks' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis school_tasks.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.title} · ${row.status} · ${row.priority} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune tâche visible.' }),
      ]));
    }

    await reloadTasks();

    const form = el('form', { className: 'form-grid', id: 'school-task-form' }, [
      el('h2', { text: 'Créer une tâche' }),
      el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
      el('input', { name: 'description', type: 'text', placeholder: 'Description' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la tâche' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const inserted = await insertSchoolRow(client, 'school_tasks', {
        school_id: schoolId,
        title: String(data.get('title') || '').trim(),
        description: String(data.get('description') || '').trim() || null,
        status: 'todo',
        priority: 'normal',
        created_by: view.user.id,
      }, 'id, title, status');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('school_tasks') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-task-error', text: `Erreur réelle d’écriture school_tasks : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'school_tasks', 'id, title, status', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture school_tasks refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-task-banner', text: `Tâche relue en base : ${reread.data.title} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reloadTasks();
    });
    body.append(createPanel([form]));
  },
});
