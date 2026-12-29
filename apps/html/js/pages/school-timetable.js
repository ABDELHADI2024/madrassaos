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
      title: 'Emplois du temps',
      body,
      currentPage: 'timetable',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun créneau n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. timetable_slots n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-TIM : lecture et écriture timetable_slots pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-timetable-result' });
    body.append(listBox, resultBox);

    async function reloadSlots() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'timetable_slots', 'id, class_id, subject_id, day_of_week, start_time, end_time', schoolId, 'day_of_week');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('timetable_slots') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture timetable_slots : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'timetable_slots' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis timetable_slots.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `jour ${row.day_of_week} · ${row.start_time}–${row.end_time} · classe ${row.class_id} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun créneau visible.' }),
      ]));
    }

    await reloadSlots();

    const [classes, subjects] = await Promise.all([
      client.from('classes').select('id, name').eq('school_id', schoolId).order('name'),
      client.from('subjects').select('id, name, code').eq('school_id', schoolId).order('name'),
    ]);
    if (classes.error || subjects.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes/subjects : ${describeError(classes.error || subjects.error)}` }),
      ]));
      return;
    }
    if (!(classes.data ?? []).length || !(subjects.data ?? []).length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Classe ou matière absente. L’écriture timetable_slots n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-timetable-form' }, [
      el('h2', { text: 'Créer un créneau' }),
      el('select', { name: 'class_id', required: 'required' }, (classes.data ?? []).map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('select', { name: 'subject_id', required: 'required' }, (subjects.data ?? []).map((row) =>
        el('option', { value: row.id, text: `${row.name} · ${row.code || ''}` }),
      )),
      el('input', { name: 'day_of_week', type: 'number', min: '1', max: '7', required: 'required', value: '3' }),
      el('input', { name: 'start_time', type: 'time', required: 'required', value: '09:00' }),
      el('input', { name: 'end_time', type: 'time', required: 'required', value: '10:00' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le créneau' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const classId = asLiveUuid(data.get('class_id'));
      const subjectId = asLiveUuid(data.get('subject_id'));
      if (!classId || !subjectId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Classe ou matière sans uuid. L’écriture timetable_slots n’est pas tentée.' }),
        ]));
        return;
      }
      const inserted = await insertSchoolRow(client, 'timetable_slots', {
        school_id: schoolId,
        class_id: classId,
        subject_id: subjectId,
        teacher_user_id: view.user.id,
        day_of_week: Number(data.get('day_of_week') || 3),
        start_time: String(data.get('start_time') || '09:00'),
        end_time: String(data.get('end_time') || '10:00'),
      }, 'id, day_of_week, start_time, end_time');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('timetable_slots') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-timetable-error', text: `Erreur réelle d’écriture timetable_slots : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'timetable_slots', 'id, day_of_week, start_time, end_time', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture timetable_slots refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-timetable-banner', text: `Créneau relu en base : jour ${reread.data.day_of_week} · ${reread.data.start_time}–${reread.data.end_time} · id ${reread.data.id}` }),
      ]));
      await reloadSlots();
    });
    body.append(createPanel([form]));
  },
});
