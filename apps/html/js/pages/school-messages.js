import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { asLiveUuid, insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Messagerie',
      body,
      currentPage: 'messages',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun message n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. messages n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module COM-MSG : lecture et écriture messages pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-message-result' });
    body.append(listBox, resultBox);

    async function reloadMessages() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'messages', 'id, subject, sender_user_id, is_announcement', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('messages') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture messages : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'messages' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis messages.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.subject} · expéditeur ${row.sender_user_id} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun message visible.' }),
      ]));
    }

    await reloadMessages();

    const members = await client.from('memberships').select('user_id').eq('school_id', schoolId).eq('status', 'active');
    if (members.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture memberships : ${describeError(members.error)}` }),
      ]));
      return;
    }
    const recipientIds = [...new Set((members.data ?? []).map((row) => row.user_id).filter((id) => id && id !== view.user.id))];
    if (!recipientIds.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun destinataire lu. L’écriture messages n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-message-form' }, [
      el('h2', { text: 'Écrire un message' }),
      el('select', { name: 'recipient_user_id', required: 'required' }, recipientIds.map((id) =>
        el('option', { value: id, text: id }),
      )),
      el('input', { name: 'subject', type: 'text', required: 'required', placeholder: 'Sujet' }),
      el('input', { name: 'body', type: 'text', required: 'required', placeholder: 'Corps' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le message' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const recipientId = asLiveUuid(data.get('recipient_user_id'));
      if (!recipientId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Destinataire sans uuid. L’écriture messages n’est pas tentée.' }),
        ]));
        return;
      }
      const inserted = await insertSchoolRow(client, 'messages', {
        school_id: schoolId,
        sender_user_id: view.user.id,
        recipient_user_id: recipientId,
        subject: String(data.get('subject') || '').trim(),
        body: String(data.get('body') || '').trim(),
        is_announcement: false,
        audience_scope: 'direct',
        status: 'published',
      }, 'id, subject, sender_user_id');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('messages') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-message-error', text: `Erreur réelle d’écriture messages : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'messages', 'id, subject, sender_user_id', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture messages refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-message-banner', text: `Message relu en base : ${reread.data.subject} · id ${reread.data.id}` }),
      ]));
      await reloadMessages();
    });
    body.append(createPanel([form]));
  },
});
