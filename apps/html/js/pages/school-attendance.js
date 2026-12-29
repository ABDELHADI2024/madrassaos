import { bootProtectedPage } from '../boot.js';
import {
  attendancePayload,
  describeAttendanceRow,
  insertAttendanceRecord,
  loadAttendanceRecords,
  loadTimetableSlots,
  rereadAttendanceRecord,
} from '../attendance.js';
import { dateInputAttrs, requireSchoolIsoDate } from '../dates.js';
import { describeError } from '../errors.js';
import { canListSchoolLife, canWriteSchoolAttendance } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function attendanceTable(rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Statut' }),
        el('th', { text: 'Date' }),
        el('th', { text: 'Élève' }),
        el('th', { text: 'Classe' }),
        el('th', { text: 'Créneau' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: row.status || '' }),
        el('td', { text: row.attendance_date || '' }),
        el('td', { text: row.student_id || '' }),
        el('td', { text: row.class_id || '' }),
        el('td', { text: row.timetable_slot_id || '' }),
      ]),
    )),
  ]);
}

function matchingDateForSlot(slot) {
  const today = new Date();
  for (let offset = 0; offset < 14; offset += 1) {
    const candidate = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + offset));
    const isoDow = candidate.getUTCDay() === 0 ? 7 : candidate.getUTCDay();
    if (!slot || Number(slot.day_of_week) === isoDow) {
      return candidate.toISOString().slice(0, 10);
    }
  }
  return today.toISOString().slice(0, 10);
}

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Absences',
      body,
      currentPage: 'attendance',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune absence n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. attendance_records n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Lecture attendance_records pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Table métier existante, aucune table parallèle.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    async function reloadList() {
      listBox.replaceChildren();
      const listed = await loadAttendanceRecords(client, schoolId);
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture attendance_records : ${describeError(listed.error)}` }),
        ]));
        return [];
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('p', { text: `${rows.length} absence(s) ou présence(s) lue(s) depuis attendance_records.` }),
        rows.length
          ? attendanceTable(rows)
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune ligne visible.' }),
      ]));
      return rows;
    }

    await reloadList();

    const classes = await client
      .from('classes')
      .select('id, name, academic_year_id')
      .eq('school_id', schoolId)
      .order('name');
    if (classes.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes : ${describeError(classes.error)}` }),
      ]));
      return;
    }
    const classRows = classes.data ?? [];

    const students = await client
      .from('students')
      .select('id, first_name, last_name, matricule, class_id')
      .eq('school_id', schoolId)
      .order('last_name');
    if (students.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(students.error)}` }),
      ]));
      return;
    }
    const studentRows = students.data ?? [];

    const slots = await loadTimetableSlots(client, schoolId);
    if (slots.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture timetable_slots : ${describeError(slots.error)}` }),
      ]));
      return;
    }
    const slotRows = slots.data ?? [];

    async function showReread(recordId) {
      const reread = await rereadAttendanceRecord(client, recordId);
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture attendance_records refusée : ${describeError(reread.error)}` }),
        ]));
        return;
      }
      if (!reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', {
          className: 'status status-ok',
          text: `Ligne relue en base : ${describeAttendanceRow(reread.data)}`,
        }),
      ]));
    }

    async function attemptWrite(payload) {
      const inserted = await insertAttendanceRecord(client, payload);
      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_records : ${describeError(inserted.error)}` }),
        ]));
        return null;
      }
      if (!inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return null;
      }
      await showReread(inserted.data.id);
      await reloadList();
      return inserted.data;
    }

    function fallbackPayload() {
      const slot = slotRows[0] || null;
      const classRow = classRows.find((row) => row.id === slot?.class_id) || classRows[0] || null;
      const student = studentRows.find((row) => row.class_id === classRow?.id) || studentRows[0] || null;
      if (!classRow || !student) return null;
      return attendancePayload({
        schoolId,
        academicYearId: classRow.academic_year_id || slot?.academic_year_id,
        classId: classRow.id,
        studentId: student.id,
        timetableSlotId: slot?.id || null,
        attendanceDate: matchingDateForSlot(slot),
        status: 'absent',
        recordedBy: view.user.id,
        note: `PROBE-ATT-${Date.now()}`,
      });
    }

    if (!canWriteSchoolAttendance(view.snapshot)) {
      const denyBox = el('div', { className: 'stack' });
      const probe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'attendance-write-probe',
        text: 'Tenter une écriture attendance_records',
      });
      probe.addEventListener('click', async () => {
        resultBox.replaceChildren();
        denyBox.replaceChildren();
        const payload = fallbackPayload();
        if (!payload) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-warn', text: 'Aucune classe ou aucun élève lu. L’écriture n’est pas tentée.' }),
          ]));
          return;
        }
        const inserted = await insertAttendanceRecord(client, payload);
        if (inserted.error) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_records : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        denyBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert a réussi alors qu’un refus RLS était attendu. Aucun succès n’est simulé.' }),
        ]));
      });
      body.append(createPanel([
        el('p', {
          className: 'status status-info',
          text: 'Cette session peut éventuellement lire les absences, sans rôle d’écriture côté interface. Un refus RLS doit s’afficher tel quel.',
        }),
        probe,
      ]));
      body.append(denyBox);
      return;
    }

    if (!classRows.length || !studentRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune classe ou aucun élève lu. La saisie d’absence n’est pas tentée.' }),
      ]));
      return;
    }

    const defaultSlot = slotRows[0] || null;
    const form = el('form', { className: 'form-grid', id: 'attendance-create-form' }, [
      el('h2', { text: 'Saisir une absence' }),
      el('p', { className: 'muted', text: `Écriture attendance_records pour l’établissement ${schoolId}. En cas de refus RLS ou de créneau manquant, l’erreur réelle est affichée.` }),
      el('label', { for: 'class_id', text: 'Classe' }),
      el('select', { id: 'class_id', name: 'class_id', required: 'required' }, classRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('label', { for: 'student_id', text: 'Élève' }),
      el('select', { id: 'student_id', name: 'student_id', required: 'required' }, studentRows.map((row) =>
        el('option', { value: row.id, text: `${row.first_name} ${row.last_name} · ${row.matricule}` }),
      )),
      el('label', { for: 'timetable_slot_id', text: 'Créneau (si la base l’exige)' }),
      el('select', { id: 'timetable_slot_id', name: 'timetable_slot_id' }, [
        el('option', { value: '', text: slotRows.length ? 'Aucun créneau sélectionné' : 'Aucun créneau lu' }),
        ...slotRows.map((row) =>
          el('option', { value: row.id, text: `jour ${row.day_of_week} · ${row.start_time} · ${row.id}` }),
        ),
      ]),
      el('label', { for: 'attendance_date', text: 'Date' }),
      el('input', dateInputAttrs({
        id: 'attendance_date',
        name: 'attendance_date',
        value: matchingDateForSlot(defaultSlot),
      })),
      el('label', { for: 'note', text: 'Note' }),
      el('input', { id: 'note', name: 'note', type: 'text' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’absence' }),
    ]);

    if (defaultSlot) {
      form.querySelector('#timetable_slot_id').value = defaultSlot.id;
      const classSelect = form.querySelector('#class_id');
      if (classSelect && defaultSlot.class_id) classSelect.value = defaultSlot.class_id;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const classId = String(data.get('class_id') || '');
      const selectedClass = classRows.find((row) => row.id === classId);
      const payload = attendancePayload({
        schoolId,
        academicYearId: selectedClass?.academic_year_id,
        classId,
        studentId: String(data.get('student_id') || ''),
        timetableSlotId: String(data.get('timetable_slot_id') || '') || null,
        attendanceDate: String(data.get('attendance_date') || ''),
        status: 'absent',
        recordedBy: view.user.id,
        note: String(data.get('note') || ''),
      });
      if (!payload.class_id || !payload.student_id || !payload.attendance_date) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Classe, élève et date sont requis.' }),
        ]));
        return;
      }
      const checkedDate = requireSchoolIsoDate(payload.attendance_date, 'Date d’absence');
      if (!checkedDate.ok) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: checkedDate.error }),
        ]));
        return;
      }
      payload.attendance_date = checkedDate.value;
      await attemptWrite(payload);
    });

    body.append(createPanel([form]));
  },
});
