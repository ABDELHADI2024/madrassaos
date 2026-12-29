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
      title: 'Notifications',
      body,
      currentPage: 'notifications',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune notification n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. notifications_log n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module COM-NTF : lecture et écriture notifications_log pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-notification-result' });
    body.append(listBox, resultBox);

    async function reloadNotifications() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'notifications_log', 'id, type, message, student_id', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('notifications_log') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture notifications_log : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'notifications_log' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis notifications_log.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.type} · ${row.message} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune notification visible.' }),
      ]));
    }

    await reloadNotifications();

    const form = el('form', { className: 'form-grid', id: 'school-notification-form' }, [
      el('h2', { text: 'Enregistrer une notification' }),
      el('input', { name: 'type', type: 'text', required: 'required', value: 'info' }),
      el('input', { name: 'message', type: 'text', required: 'required', placeholder: 'Message' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la notification' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const inserted = await insertSchoolRow(client, 'notifications_log', {
        school_id: schoolId,
        type: String(data.get('type') || 'info').trim(),
        message: String(data.get('message') || '').trim(),
      }, 'id, type, message');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('notifications_log') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-notification-error', text: `Erreur réelle d’écriture notifications_log : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'notifications_log', 'id, type, message', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture notifications_log refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-notification-banner', text: `Notification relue en base : ${reread.data.type} · ${reread.data.message} · id ${reread.data.id}` }),
      ]));
      await reloadNotifications();
    });
    body.append(createPanel([form]));
  },
});
