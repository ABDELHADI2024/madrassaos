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
      title: 'Discipline et valorisation',
      body,
      currentPage: 'discipline',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun événement n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. discipline_events n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-DIS : lecture et écriture discipline_events pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-discipline-result' });
    body.append(listBox, resultBox);

    async function reloadEvents() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'discipline_events', 'id, student_id, event_type, severity, description', schoolId, 'occurred_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('discipline_events') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture discipline_events : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'discipline_events' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis discipline_events.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.event_type} · ${row.severity} · ${row.description} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun événement visible.' }),
      ]));
    }

    await reloadEvents();

    const students = await client.from('students').select('id, first_name, last_name').eq('school_id', schoolId).order('last_name');
    if (students.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(students.error)}` }),
      ]));
      return;
    }
    if (!(students.data ?? []).length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun élève lu. L’écriture discipline_events n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-discipline-form' }, [
      el('h2', { text: 'Enregistrer un événement' }),
      el('select', { name: 'student_id', required: 'required' }, (students.data ?? []).map((row) =>
        el('option', { value: row.id, text: `${row.last_name} ${row.first_name}` }),
      )),
      el('select', { name: 'event_type', required: 'required' }, ['incident', 'warning', 'sanction', 'reward'].map((value) =>
        el('option', { value, text: value }),
      )),
      el('select', { name: 'severity', required: 'required' }, ['low', 'medium', 'high'].map((value) =>
        el('option', { value, text: value }),
      )),
      el('input', { name: 'description', type: 'text', required: 'required', placeholder: 'Description' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’événement' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const studentId = asLiveUuid(data.get('student_id'));
      if (!studentId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Élève sans uuid. L’écriture discipline_events n’est pas tentée.' }),
        ]));
        return;
      }
      const inserted = await insertSchoolRow(client, 'discipline_events', {
        school_id: schoolId,
        student_id: studentId,
        event_type: String(data.get('event_type') || '').trim(),
        severity: String(data.get('severity') || 'low'),
        description: String(data.get('description') || '').trim(),
        recorded_by: view.user.id,
      }, 'id, event_type, severity, description');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('discipline_events') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-discipline-error', text: `Erreur réelle d’écriture discipline_events : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'discipline_events', 'id, event_type, severity, description', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture discipline_events refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-discipline-banner', text: `Événement relu en base : ${reread.data.event_type} · ${reread.data.severity} · id ${reread.data.id}` }),
      ]));
      await reloadEvents();
    });
    body.append(createPanel([form]));
  },
});
