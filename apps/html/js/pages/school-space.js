import { bootProtectedPage } from '../boot.js';
import {
  attendancePayload,
  describeAttendanceRow,
  insertAttendanceRecord,
  loadAttendanceRecords,
  loadTimetableSlots,
  rereadAttendanceRecord,
} from '../attendance.js';
import { dateInputAttrs, requireSchoolIsoDate, todayIso } from '../dates.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import {
  SCHOOL_SPACE_PAGES,
  canOpenSchoolRoleSpace,
  schoolRoleSpaceRefusal,
  surveillanceTitle,
} from '../role-spaces.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import {
  insertSchoolRow,
  isMissingTableError,
  loadSchoolRows,
  missingTableLabel,
  rereadSchoolRow,
} from '../live-table.js';
import { loadSchoolInvoices, loadSchoolPayments } from '../school-finance.js';
import { formatGradeDisplay } from '../c05.js';

function simpleTable(headers, rows, cells) {
  return el('table', {}, [
    el('thead', {}, [el('tr', {}, headers.map((text) => el('th', { text })))]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, cells(row).map((text) => el('td', { text: text == null ? '' : String(text) }))),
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

async function renderTableOperation(body, client, schoolId, spec) {
  const listed = await loadSchoolRows(client, spec.table, spec.columns, schoolId, spec.orderColumn || 'id');
  if (listed.missing) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel(spec.table) }),
      el('p', { className: 'muted', text: 'Aucune table n’est inventée. Aucune liste n’est affichée.' }),
    ]));
    return { missing: true, rows: [] };
  }
  if (listed.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture ${spec.table} : ${describeError(listed.error)}` }),
    ]));
    return { missing: false, rows: [], error: listed.error };
  }
  const rows = listed.data ?? [];
  body.append(createPanel([
    el('h2', { text: spec.table }),
    el('p', { text: `${rows.length} ligne(s) lue(s) depuis ${spec.table}.` }),
    rows.length
      ? simpleTable(spec.headers, rows, spec.cells)
      : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune ligne visible.' }),
  ]));
  return { missing: false, rows };
}

async function renderWriteForm(body, client, schoolId, spec, context) {
  const listed = await loadSchoolRows(client, spec.table, 'id', schoolId, null);
  if (listed.missing) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel(spec.table) }),
      el('p', { className: 'muted', text: 'L’écriture n’est pas tentée : la table live est absente.' }),
    ]));
    return;
  }

  const resultBox = el('div', { className: 'stack', id: spec.resultId || `${spec.formId}-result` });
  const fields = spec.fields(context);
  if (fields.blocked) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: fields.blocked }),
    ]));
    return;
  }

  const form = el('form', { className: 'form-grid', id: spec.formId }, [
    el('h2', { text: spec.writeTitle }),
    el('p', { className: 'muted', text: `Écriture ${spec.table} pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel.` }),
    ...fields.nodes,
    el('button', { className: 'btn btn-primary', type: 'submit', text: spec.submitLabel }),
  ]);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    resultBox.replaceChildren();
    const payload = spec.payload(new FormData(form), context);
    if (payload.error) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-warn', text: payload.error }),
      ]));
      return;
    }
    const inserted = await insertSchoolRow(client, spec.table, payload.data, spec.columns);
    if (inserted.missing) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-warn', text: missingTableLabel(spec.table) }),
      ]));
      return;
    }
    if (inserted.error) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle d’écriture ${spec.table} : ${describeError(inserted.error)}` }),
      ]));
      return;
    }
    if (!inserted.data?.id) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
      ]));
      return;
    }
    const reread = await rereadSchoolRow(client, spec.table, spec.columns, inserted.data.id);
    if (reread.error) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Relecture ${spec.table} refusée : ${describeError(reread.error)}` }),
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
      el('p', { className: 'status status-ok', id: spec.bannerId || `${spec.formId}-banner`, text: `Ligne relue en base : ${spec.describe(reread.data)}` }),
    ]));
    if (typeof spec.onSuccess === 'function') await spec.onSuccess(reread.data);
  });

  body.prepend(resultBox);
  body.append(createPanel([form]));
}

async function loadContext(client, schoolId) {
  const [years, students, classes] = await Promise.all([
    client.from('academic_years').select('id, name').eq('school_id', schoolId).order('name'),
    client.from('students').select('id, first_name, last_name, matricule, class_id').eq('school_id', schoolId).order('last_name'),
    client.from('classes').select('id, name, academic_year_id').eq('school_id', schoolId).order('name'),
  ]);
  return { years, students, classes };
}

function optionNodes(rows, label) {
  return (rows || []).map((row) => el('option', { value: row.id, text: label(row) }));
}

async function renderAttendanceOps(body, client, view, schoolId) {
  body.append(el('p', {
    className: 'muted',
    text: `Lecture attendance_records pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel.`,
  }));

  const listBox = el('div', { className: 'stack' });
  const resultBox = el('div', { className: 'stack' });
  body.append(listBox, resultBox);

  async function reloadList() {
    listBox.replaceChildren();
    const listed = await loadAttendanceRecords(client, schoolId);
    if (listed.error && isMissingTableError(listed.error)) {
      listBox.append(createPanel([
        el('p', { className: 'status status-warn', text: missingTableLabel('attendance_records') }),
      ]));
      return [];
    }
    if (listed.error) {
      listBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture attendance_records : ${describeError(listed.error)}` }),
      ]));
      return [];
    }
    const rows = listed.data ?? [];
    listBox.append(createPanel([
      el('h2', { text: 'attendance_records' }),
      el('p', { text: `${rows.length} absence(s) ou présence(s) lue(s) depuis attendance_records.` }),
      rows.length
        ? simpleTable(
          ['Statut', 'Date', 'Élève', 'Classe'],
          rows,
          (row) => [row.status, row.attendance_date, row.student_id, row.class_id],
        )
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune ligne visible.' }),
    ]));
    return rows;
  }

  await reloadList();

  const context = await loadContext(client, schoolId);
  if (context.classes.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes : ${describeError(context.classes.error)}` }),
    ]));
    return;
  }
  if (context.students.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(context.students.error)}` }),
    ]));
    return;
  }
  const slots = await loadTimetableSlots(client, schoolId);
  if (slots.error && isMissingTableError(slots.error)) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel('timetable_slots') }),
    ]));
  } else if (slots.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture timetable_slots : ${describeError(slots.error)}` }),
    ]));
  }

  const classRows = context.classes.data ?? [];
  const studentRows = context.students.data ?? [];
  const slotRows = slots.data ?? [];
  if (!classRows.length || !studentRows.length) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: 'Aucune classe ou aucun élève lu. La saisie d’absence n’est pas tentée.' }),
    ]));
    return;
  }

  const defaultSlot = slotRows[0] || null;
  const form = el('form', { className: 'form-grid', id: 'space-attendance-form' }, [
    el('h2', { text: 'Saisir une absence' }),
    el('p', { className: 'muted', text: 'Écriture attendance_records. Un refus RLS est affiché tel quel.' }),
    el('label', { for: 'class_id', text: 'Classe' }),
    el('select', { id: 'class_id', name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
    el('label', { for: 'student_id', text: 'Élève' }),
    el('select', { id: 'student_id', name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name} · ${row.matricule}`)),
    el('label', { for: 'timetable_slot_id', text: 'Créneau' }),
    el('select', { id: 'timetable_slot_id', name: 'timetable_slot_id' }, [
      el('option', { value: '', text: slotRows.length ? 'Aucun créneau sélectionné' : 'Aucun créneau lu' }),
      ...slotRows.map((row) => el('option', { value: row.id, text: `jour ${row.day_of_week} · ${row.start_time}` })),
    ]),
    el('label', { for: 'attendance_date', text: 'Date' }),
    el('input', dateInputAttrs({ id: 'attendance_date', name: 'attendance_date', value: matchingDateForSlot(defaultSlot) })),
    el('label', { for: 'note', text: 'Note' }),
    el('input', { id: 'note', name: 'note', type: 'text' }),
    el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’absence' }),
  ]);
  if (defaultSlot) {
    form.querySelector('#timetable_slot_id').value = defaultSlot.id;
    if (defaultSlot.class_id) form.querySelector('#class_id').value = defaultSlot.class_id;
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
    const checkedDate = requireSchoolIsoDate(payload.attendance_date, 'Date d’absence');
    if (!checkedDate.ok) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: checkedDate.error }),
      ]));
      return;
    }
    payload.attendance_date = checkedDate.value;
    const inserted = await insertAttendanceRecord(client, payload);
    if (inserted.error) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_records : ${describeError(inserted.error)}` }),
      ]));
      return;
    }
    if (!inserted.data?.id) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
      ]));
      return;
    }
    const reread = await rereadAttendanceRecord(client, inserted.data.id);
    if (reread.error || !reread.data) {
      resultBox.append(createPanel([
        el('p', { className: 'status status-error', text: reread.error
          ? `Relecture attendance_records refusée : ${describeError(reread.error)}`
          : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
      ]));
      return;
    }
    resultBox.append(createPanel([
      el('p', { className: 'status status-ok', id: 'space-attendance-banner', text: `Ligne relue en base : ${describeAttendanceRow(reread.data)}` }),
    ]));
    await reloadList();
  });
  body.append(createPanel([form]));
}

function enrollmentSpecs() {
  return [
    {
      table: 'admissions',
      columns: 'id, school_id, target_academic_year_id, candidate_first_name, candidate_last_name, desired_level, guardian_name, guardian_phone, stage, created_at',
      orderColumn: 'created_at',
      headers: ['Candidat', 'Niveau', 'Tuteur', 'Étape'],
      cells: (row) => [`${row.candidate_last_name} ${row.candidate_first_name}`, row.desired_level, row.guardian_name, row.stage],
    },
    {
      table: 'enrollments',
      columns: 'id, school_id, student_id, academic_year_id, class_id, status, enrolled_at',
      orderColumn: 'enrolled_at',
      headers: ['Élève', 'Classe', 'Statut', 'Date'],
      cells: (row) => [row.student_id, row.class_id, row.status, row.enrolled_at],
    },
    {
      table: 'student_enrollments',
      columns: 'id, school_id, student_id, academic_year_id, class_id, status, enrolled_on',
      orderColumn: 'enrolled_on',
      headers: ['Élève', 'Classe', 'Statut', 'Date'],
      cells: (row) => [row.student_id, row.class_id, row.status, row.enrolled_on],
    },
  ];
}

async function renderEnrollmentOps(body, client, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadLists() {
    listBox.replaceChildren();
    for (const spec of enrollmentSpecs()) {
      await renderTableOperation(listBox, client, schoolId, spec);
    }
  }
  await reloadLists();

  const context = await loadContext(client, schoolId);
  const yearRows = context.years.error ? [] : (context.years.data ?? []);
  if (context.years.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture academic_years : ${describeError(context.years.error)}` }),
    ]));
  }

  await renderWriteForm(body, client, schoolId, {
    table: 'admissions',
    columns: 'id, candidate_first_name, candidate_last_name, desired_level, stage',
    formId: 'admission-create-form',
    writeTitle: 'Enregistrer une candidature',
    submitLabel: 'Enregistrer la candidature',
    describe: (row) => `${row.candidate_last_name} ${row.candidate_first_name} · ${row.desired_level} · ${row.stage} · id ${row.id}`,
    fields: () => {
      if (!yearRows.length) {
        return { blocked: 'Aucune année scolaire lue. L’écriture admissions n’est pas tentée.' };
      }
      return {
        nodes: [
          el('label', { for: 'candidate_last_name', text: 'Nom du candidat' }),
          el('input', { id: 'candidate_last_name', name: 'candidate_last_name', type: 'text', required: 'required' }),
          el('label', { for: 'candidate_first_name', text: 'Prénom du candidat' }),
          el('input', { id: 'candidate_first_name', name: 'candidate_first_name', type: 'text', required: 'required' }),
          el('label', { for: 'desired_level', text: 'Niveau souhaité' }),
          el('input', { id: 'desired_level', name: 'desired_level', type: 'text', required: 'required' }),
          el('label', { for: 'guardian_name', text: 'Nom du tuteur' }),
          el('input', { id: 'guardian_name', name: 'guardian_name', type: 'text', required: 'required' }),
          el('label', { for: 'guardian_phone', text: 'Téléphone du tuteur' }),
          el('input', { id: 'guardian_phone', name: 'guardian_phone', type: 'text', required: 'required' }),
          el('label', { for: 'target_academic_year_id', text: 'Année scolaire' }),
          el('select', { id: 'target_academic_year_id', name: 'target_academic_year_id', required: 'required' }, optionNodes(yearRows, (row) => row.name)),
        ],
      };
    },
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        target_academic_year_id: String(data.get('target_academic_year_id') || ''),
        candidate_first_name: String(data.get('candidate_first_name') || '').trim(),
        candidate_last_name: String(data.get('candidate_last_name') || '').trim(),
        desired_level: String(data.get('desired_level') || '').trim(),
        guardian_name: String(data.get('guardian_name') || '').trim(),
        guardian_phone: String(data.get('guardian_phone') || '').trim(),
        stage: 'submitted',
      };
      if (!payload.candidate_first_name || !payload.candidate_last_name || !payload.desired_level || !payload.guardian_name || !payload.guardian_phone || !payload.target_academic_year_id) {
        return { error: 'Nom, prénom, niveau, tuteur, téléphone et année sont requis.' };
      }
      return { data: payload };
    },
    onSuccess: reloadLists,
  }, { schoolId });

  const studentRows = context.students.error ? [] : (context.students.data ?? []);
  const classRows = context.classes.error ? [] : (context.classes.data ?? []);
  await renderWriteForm(body, client, schoolId, {
    table: 'enrollments',
    columns: 'id, student_id, class_id, status',
    formId: 'enrollment-create-form',
    writeTitle: 'Enregistrer une inscription',
    submitLabel: 'Enregistrer l’inscription',
    describe: (row) => `élève ${row.student_id} · classe ${row.class_id} · ${row.status} · id ${row.id}`,
    fields: () => {
      if (!yearRows.length || !studentRows.length || !classRows.length) {
        return { blocked: 'Année, élève ou classe manquants. L’écriture enrollments n’est pas tentée.' };
      }
      return {
        nodes: [
          el('label', { for: 'enroll_student_id', text: 'Élève' }),
          el('select', { id: 'enroll_student_id', name: 'student_id', required: 'required' }, optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name} · ${row.matricule}`)),
          el('label', { for: 'enroll_class_id', text: 'Classe' }),
          el('select', { id: 'enroll_class_id', name: 'class_id', required: 'required' }, optionNodes(classRows, (row) => row.name)),
          el('label', { for: 'enroll_year_id', text: 'Année scolaire' }),
          el('select', { id: 'enroll_year_id', name: 'academic_year_id', required: 'required' }, optionNodes(yearRows, (row) => row.name)),
        ],
      };
    },
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        student_id: String(data.get('student_id') || ''),
        class_id: String(data.get('class_id') || ''),
        academic_year_id: String(data.get('academic_year_id') || ''),
        status: 'enrolled',
      };
      if (!payload.student_id || !payload.class_id || !payload.academic_year_id) {
        return { error: 'Élève, classe et année sont requis.' };
      }
      return { data: payload };
    },
    onSuccess: reloadLists,
  }, { schoolId });
}

async function renderJustifications(body, client, view, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadJustifications() {
    listBox.replaceChildren();
    return renderTableOperation(listBox, client, schoolId, {
      table: 'attendance_justifications',
      columns: 'id, school_id, attendance_record_id, submitted_by, reason, status, created_at',
      orderColumn: 'created_at',
      headers: ['Motif', 'Statut', 'Absence', 'Soumis par'],
      cells: (row) => [row.reason, row.status, row.attendance_record_id, row.submitted_by],
    });
  }
  const listed = await reloadJustifications();
  if (listed.missing) return;

  const attendance = await loadAttendanceRecords(client, schoolId);
  const attendanceRows = attendance.error ? [] : (attendance.data ?? []);
  await renderWriteForm(body, client, schoolId, {
    table: 'attendance_justifications',
    columns: 'id, attendance_record_id, reason, status',
    formId: 'justification-create-form',
    writeTitle: 'Enregistrer un justificatif',
    submitLabel: 'Enregistrer le justificatif',
    describe: (row) => `${row.reason} · ${row.status} · id ${row.id}`,
    fields: () => {
      if (!attendanceRows.length) {
        return { blocked: 'Aucune absence lue. L’écriture attendance_justifications n’est pas tentée.' };
      }
      return {
        nodes: [
          el('label', { for: 'attendance_record_id', text: 'Absence' }),
          el('select', { id: 'attendance_record_id', name: 'attendance_record_id', required: 'required' }, optionNodes(attendanceRows, (row) => `${row.attendance_date} · ${row.status} · ${row.id}`)),
          el('label', { for: 'reason', text: 'Motif' }),
          el('input', { id: 'reason', name: 'reason', type: 'text', required: 'required' }),
        ],
      };
    },
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        attendance_record_id: String(data.get('attendance_record_id') || ''),
        submitted_by: view.user.id,
        reason: String(data.get('reason') || '').trim(),
        status: 'pending',
      };
      if (!payload.attendance_record_id || !payload.reason) {
        return { error: 'Absence et motif sont requis.' };
      }
      return { data: payload };
    },
    onSuccess: reloadJustifications,
  }, { schoolId });
}

async function renderNurseOps(body, client, view, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadNurse() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'logistics_infirmary',
      columns: 'id, school_id, student_id, visit_date, reason, treatment, status, nurse_id',
      orderColumn: 'visit_date',
      headers: ['Date', 'Motif', 'Statut', 'Élève'],
      cells: (row) => [row.visit_date, row.reason, row.status, row.student_id],
    });
  }
  await reloadNurse();
  const context = await loadContext(client, schoolId);
  const studentRows = context.students.error ? [] : (context.students.data ?? []);
  await renderWriteForm(body, client, schoolId, {
    table: 'logistics_infirmary',
    columns: 'id, visit_date, reason, status, student_id',
    formId: 'infirmary-create-form',
    writeTitle: 'Enregistrer une visite',
    submitLabel: 'Enregistrer la visite',
    describe: (row) => `${row.visit_date} · ${row.reason} · ${row.status} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'visit_date', text: 'Date' }),
        el('input', dateInputAttrs({ id: 'visit_date', name: 'visit_date', value: todayIso() })),
        el('label', { for: 'reason', text: 'Motif' }),
        el('input', { id: 'reason', name: 'reason', type: 'text', required: 'required' }),
        el('label', { for: 'treatment', text: 'Soin' }),
        el('input', { id: 'treatment', name: 'treatment', type: 'text' }),
        el('label', { for: 'student_id', text: 'Élève (si lu)' }),
        el('select', { id: 'student_id', name: 'student_id' }, [
          el('option', { value: '', text: studentRows.length ? 'Aucun élève sélectionné' : 'Aucun élève lu' }),
          ...optionNodes(studentRows, (row) => `${row.first_name} ${row.last_name} · ${row.matricule}`),
        ]),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        visit_date: String(data.get('visit_date') || ''),
        reason: String(data.get('reason') || '').trim(),
        treatment: String(data.get('treatment') || '').trim() || null,
        student_id: String(data.get('student_id') || '') || null,
        nurse_id: view.user.id,
        status: 'pending',
      };
      const checked = requireSchoolIsoDate(payload.visit_date, 'Date de visite');
      if (!checked.ok) return { error: checked.error };
      payload.visit_date = checked.value;
      if (!payload.visit_date || !payload.reason) return { error: 'Date et motif sont requis.' };
      return { data: payload };
    },
    onSuccess: reloadNurse,
  }, { schoolId });
}

async function renderLibraryOps(body, client, schoolId, userId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadLibrary() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'library_books',
      columns: 'id, school_id, isbn, title, author, copies_total, copies_available',
      orderColumn: 'title',
      headers: ['Titre', 'Auteur', 'ISBN', 'Dispo'],
      cells: (row) => [row.title, row.author, row.isbn, row.copies_available],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'library_loans',
      columns: 'id, school_id, book_id, borrower_profile_id, due_date, returned_at',
      orderColumn: 'due_date',
      headers: ['Livre', 'Emprunteur', 'Échéance', 'Retour'],
      cells: (row) => [row.book_id, row.borrower_profile_id, row.due_date, row.returned_at],
    });
  }
  await reloadLibrary();
  await renderWriteForm(body, client, schoolId, {
    table: 'library_books',
    columns: 'id, title, author, copies_total, copies_available',
    formId: 'library-book-form',
    writeTitle: 'Ajouter un livre',
    submitLabel: 'Enregistrer le livre',
    describe: (row) => `${row.title} · ${row.author} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'title', text: 'Titre' }),
        el('input', { id: 'title', name: 'title', type: 'text', required: 'required' }),
        el('label', { for: 'author', text: 'Auteur' }),
        el('input', { id: 'author', name: 'author', type: 'text', required: 'required' }),
        el('label', { for: 'isbn', text: 'ISBN' }),
        el('input', { id: 'isbn', name: 'isbn', type: 'text' }),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        title: String(data.get('title') || '').trim(),
        author: String(data.get('author') || '').trim(),
        isbn: String(data.get('isbn') || '').trim() || null,
        copies_total: 1,
        copies_available: 1,
      };
      if (!payload.title || !payload.author) return { error: 'Titre et auteur sont requis.' };
      return { data: payload };
    },
    onSuccess: reloadLibrary,
  }, { schoolId });
  const context = await loadContext(client, schoolId);
  const listedBooks = await loadSchoolRows(client, 'library_books', 'id, title', schoolId, 'title');
  const bookRows = listedBooks.missing || listedBooks.error ? [] : (listedBooks.data ?? []);
  await renderWriteForm(body, client, schoolId, {
    table: 'library_loans',
    columns: 'id, book_id, borrower_profile_id, due_date, returned_at',
    formId: 'library-loan-form',
    resultId: 'library-loan-result',
    bannerId: 'library-loan-banner',
    writeTitle: 'Enregistrer un emprunt',
    submitLabel: 'Enregistrer l’emprunt',
    describe: (row) => `livre ${row.book_id} · ${row.due_date} · id ${row.id}`,
    fields: () => {
      if (!bookRows.length) return { blocked: 'Aucun livre lu. L’emprunt n’est pas tenté.' };
      return {
        nodes: [
          el('label', { for: 'book_id', text: 'Livre' }),
          el('select', { id: 'book_id', name: 'book_id', required: 'required' }, optionNodes(bookRows, (row) => row.title)),
          el('label', { for: 'due_date', text: 'Échéance' }),
          el('input', dateInputAttrs({ id: 'due_date', name: 'due_date', value: todayIso() })),
        ],
      };
    },
    payload: (data, ctx) => {
      const due = requireSchoolIsoDate(data.get('due_date'), 'Échéance d’emprunt');
      if (!due.ok) return { error: due.error };
      return {
        data: {
          school_id: schoolId,
          book_id: String(data.get('book_id') || ''),
          borrower_profile_id: ctx.userId,
          due_date: due.value,
        },
      };
    },
    onSuccess: reloadLibrary,
  }, { schoolId, userId });
  const returnBox = el('div', { className: 'stack', id: 'library-return-result' });
  const returnForm = el('form', { className: 'form-grid', id: 'library-return-form' }, [
    el('h2', { text: 'Restituer un emprunt' }),
    el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la restitution' }),
  ]);
  returnForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    returnBox.replaceChildren();
    const listed = await client.from('library_loans').select('id, book_id, returned_at').eq('school_id', schoolId).is('returned_at', null).order('id', { ascending: false }).limit(1).maybeSingle();
    if (listed.error || !listed.data?.id) {
      returnBox.append(createPanel([
        el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture library_loans refusée : ${describeError(listed.error)}` : 'Aucun emprunt ouvert lu. La restitution n’invente aucune ligne.' }),
      ]));
      return;
    }
    const updated = await client.from('library_loans').update({ returned_at: new Date().toISOString() }).eq('id', listed.data.id).select('id, returned_at').maybeSingle();
    if (updated.error || !updated.data) {
      returnBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de restitution library_loans : ${describeError(updated.error || { message: 'aucune ligne mise à jour' })}` }),
      ]));
      return;
    }
    const reread = await rereadSchoolRow(client, 'library_loans', 'id, returned_at', updated.data.id);
    if (reread.error || !reread.data) {
      returnBox.append(createPanel([
        el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
      ]));
      return;
    }
    returnBox.append(createPanel([
      el('p', { className: 'status status-ok', id: 'library-return-banner', text: `Restitution relue en base : ${reread.data.returned_at} · id ${reread.data.id}` }),
    ]));
    await reloadLibrary();
  });
  body.prepend(returnBox);
  body.append(createPanel([returnForm]));
}

async function renderCanteenOps(body, client, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadCanteen() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'canteen_menus',
      columns: 'id, school_id, menu_date, title, items',
      orderColumn: 'menu_date',
      headers: ['Date', 'Titre'],
      cells: (row) => [row.menu_date, row.title],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'canteen_reservations',
      columns: 'id, school_id, student_id, service_date, status',
      orderColumn: 'service_date',
      headers: ['Date', 'Élève', 'Statut'],
      cells: (row) => [row.service_date, row.student_id, row.status],
    });
  }
  await reloadCanteen();
  await renderWriteForm(body, client, schoolId, {
    table: 'canteen_menus',
    columns: 'id, menu_date, title',
    formId: 'canteen-menu-form',
    writeTitle: 'Enregistrer un menu',
    submitLabel: 'Enregistrer le menu',
    describe: (row) => `${row.menu_date} · ${row.title} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'menu_date', text: 'Date' }),
        el('input', dateInputAttrs({ id: 'menu_date', name: 'menu_date', value: todayIso() })),
        el('label', { for: 'title', text: 'Titre' }),
        el('input', { id: 'title', name: 'title', type: 'text', required: 'required' }),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        menu_date: String(data.get('menu_date') || ''),
        title: String(data.get('title') || '').trim(),
        items: [],
      };
      const checked = requireSchoolIsoDate(payload.menu_date, 'Date de menu');
      if (!checked.ok) return { error: checked.error };
      payload.menu_date = checked.value;
      if (!payload.menu_date || !payload.title) return { error: 'Date et titre sont requis.' };
      return { data: payload };
    },
    onSuccess: reloadCanteen,
  }, { schoolId });
}

async function renderTransportOps(body, client, schoolId) {
  const bannerKey = `sms-html-transport-route-banner:${schoolId}`;
  const persistedBanner = el('div', { className: 'stack', id: 'transport-route-persisted' });
  const listBox = el('div', { className: 'stack' });
  body.append(persistedBanner, listBox);
  async function showTransportBanner(row) {
    persistedBanner.replaceChildren(createPanel([
      el('p', {
        className: 'status status-ok',
        id: 'transport-route-banner',
        text: `Ligne relue en base : ${row.code} · ${row.label} · id ${row.id}`,
      }),
    ]));
    sessionStorage.setItem(bannerKey, JSON.stringify({ id: row.id }));
  }
  async function restoreTransportBanner() {
    let stored = null;
    try {
      stored = JSON.parse(sessionStorage.getItem(bannerKey) || 'null');
    } catch {
      stored = null;
    }
    if (!stored?.id) return;
    const reread = await rereadSchoolRow(client, 'transport_routes', 'id, code, label', stored.id);
    if (reread.error || !reread.data) return;
    await showTransportBanner(reread.data);
  }
  async function reloadTransport() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'transport_routes',
      columns: 'id, school_id, code, label, driver_name, vehicle_plate, capacity',
      orderColumn: 'code',
      headers: ['Code', 'Libellé', 'Chauffeur', 'Capacité'],
      cells: (row) => [row.code, row.label, row.driver_name, row.capacity],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'transport_enrollments',
      columns: 'id, school_id, route_id, student_id, stop_name, active',
      orderColumn: 'id',
      headers: ['Ligne', 'Élève', 'Arrêt', 'Actif'],
      cells: (row) => [row.route_id, row.student_id, row.stop_name, row.active],
    });
    await restoreTransportBanner();
  }
  await reloadTransport();
  await renderWriteForm(body, client, schoolId, {
    table: 'transport_routes',
    columns: 'id, code, label, capacity',
    formId: 'transport-route-form',
    resultId: 'transport-route-result',
    bannerId: 'transport-route-banner',
    writeTitle: 'Enregistrer une ligne',
    submitLabel: 'Enregistrer la ligne',
    describe: (row) => `${row.code} · ${row.label} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'code', text: 'Code' }),
        el('input', { id: 'code', name: 'code', type: 'text', required: 'required' }),
        el('label', { for: 'label', text: 'Libellé' }),
        el('input', { id: 'label', name: 'label', type: 'text', required: 'required' }),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        code: String(data.get('code') || '').trim(),
        label: String(data.get('label') || '').trim(),
        capacity: 30,
      };
      if (!payload.code || !payload.label) return { error: 'Code et libellé sont requis.' };
      return { data: payload };
    },
    onSuccess: async (row) => {
      await showTransportBanner(row);
      await reloadTransport();
    },
  }, { schoolId });
}

async function renderHrOps(body, client, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadHr() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'hr_employees',
      columns: 'id, school_id, employee_code, full_name, job_title, contract_type, hired_on',
      orderColumn: 'hired_on',
      headers: ['Code', 'Nom', 'Poste', 'Contrat'],
      cells: (row) => [row.employee_code, row.full_name, row.job_title, row.contract_type],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'hr_leaves',
      columns: 'id, school_id, employee_id, starts_on, ends_on, reason, status',
      orderColumn: 'starts_on',
      headers: ['Employé', 'Début', 'Fin', 'Statut'],
      cells: (row) => [row.employee_id, row.starts_on, row.ends_on, row.status],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'hr_contracts',
      columns: 'id, school_id, employee_id, contract_type, starts_on, status',
      orderColumn: 'starts_on',
      headers: ['Employé', 'Type', 'Début', 'Statut'],
      cells: (row) => [row.employee_id, row.contract_type, row.starts_on, row.status],
    });
  }
  await reloadHr();
  await renderWriteForm(body, client, schoolId, {
    table: 'hr_employees',
    columns: 'id, employee_code, full_name, job_title',
    formId: 'hr-employee-form',
    writeTitle: 'Enregistrer un employé',
    submitLabel: 'Enregistrer l’employé',
    describe: (row) => `${row.employee_code} · ${row.full_name} · ${row.job_title} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'employee_code', text: 'Code employé' }),
        el('input', { id: 'employee_code', name: 'employee_code', type: 'text', required: 'required' }),
        el('label', { for: 'full_name', text: 'Nom' }),
        el('input', { id: 'full_name', name: 'full_name', type: 'text', required: 'required' }),
        el('label', { for: 'job_title', text: 'Poste' }),
        el('input', { id: 'job_title', name: 'job_title', type: 'text', required: 'required' }),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        employee_code: String(data.get('employee_code') || '').trim(),
        full_name: String(data.get('full_name') || '').trim(),
        job_title: String(data.get('job_title') || '').trim(),
        contract_type: 'CDI',
      };
      if (!payload.employee_code || !payload.full_name || !payload.job_title) {
        return { error: 'Code, nom et poste sont requis.' };
      }
      return { data: payload };
    },
    onSuccess: reloadHr,
  }, { schoolId });
}

async function renderCommunicationOps(body, client, view, schoolId) {
  const listBox = el('div', { className: 'stack' });
  body.append(listBox);
  async function reloadCommunication() {
    listBox.replaceChildren();
    await renderTableOperation(listBox, client, schoolId, {
      table: 'announcements',
      columns: 'id, school_id, title, content, target, created_by, created_at',
      orderColumn: 'created_at',
      headers: ['Titre', 'Cible', 'Auteur'],
      cells: (row) => [row.title, row.target, row.created_by],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'messages',
      columns: 'id, school_id, sender_user_id, recipient_user_id, subject, is_announcement, created_at',
      orderColumn: 'created_at',
      headers: ['Sujet', 'Expéditeur', 'Destinataire', 'Annonce'],
      cells: (row) => [row.subject, row.sender_user_id, row.recipient_user_id, row.is_announcement],
    });
    await renderTableOperation(listBox, client, schoolId, {
      table: 'notifications_log',
      columns: 'id, school_id, student_id, type, message, created_at',
      orderColumn: 'created_at',
      headers: ['Type', 'Message', 'Élève', 'Id'],
      cells: (row) => [row.type, row.message, row.student_id, row.id],
    });
  }
  await reloadCommunication();
  await renderWriteForm(body, client, schoolId, {
    table: 'announcements',
    columns: 'id, title, target',
    formId: 'announcement-create-form',
    writeTitle: 'Publier une annonce',
    submitLabel: 'Enregistrer l’annonce',
    describe: (row) => `${row.title} · ${row.target} · id ${row.id}`,
    fields: () => ({
      nodes: [
        el('label', { for: 'title', text: 'Titre' }),
        el('input', { id: 'title', name: 'title', type: 'text', required: 'required' }),
        el('label', { for: 'content', text: 'Contenu' }),
        el('input', { id: 'content', name: 'content', type: 'text' }),
      ],
    }),
    payload: (data) => {
      const payload = {
        school_id: schoolId,
        title: String(data.get('title') || '').trim(),
        content: String(data.get('content') || '').trim() || null,
        target: 'all',
        created_by: view.user.id,
      };
      if (!payload.title) return { error: 'Le titre est requis.' };
      return { data: payload };
    },
    onSuccess: reloadCommunication,
  }, { schoolId });
}

async function renderPedagogyOps(body, client, schoolId) {
  await renderTableOperation(body, client, schoolId, {
    table: 'classes',
    columns: 'id, school_id, name, academic_year_id',
    orderColumn: 'name',
    headers: ['Classe', 'Année'],
    cells: (row) => [row.name, row.academic_year_id],
  });
  await renderTableOperation(body, client, schoolId, {
    table: 'evaluations',
    columns: 'id, school_id, class_id, title, evaluation_date, status',
    orderColumn: 'evaluation_date',
    headers: ['Titre', 'Classe', 'Date', 'Statut'],
    cells: (row) => [row.title, row.class_id, row.evaluation_date, row.status],
  });
  await renderTableOperation(body, client, schoolId, {
    table: 'grade_entries',
    columns: 'id, school_id, evaluation_id, student_id, special_status, score',
    orderColumn: 'id',
    headers: ['Évaluation', 'Élève', 'Statut', 'Note'],
    cells: (row) => [row.evaluation_id, row.student_id, row.special_status, row.score],
  });
}

function spaceTitle(spaceKey, snapshot) {
  if (spaceKey === 'surveillance') return surveillanceTitle(snapshot);
  return SCHOOL_SPACE_PAGES[spaceKey]?.title || 'Espace établissement';
}

export function bootSchoolSpace(spaceKey) {
  bootProtectedPage({
    space: 'school',
    async onReady({ client, view, root }) {
      const space = SCHOOL_SPACE_PAGES[spaceKey];
      const body = el('div', { className: 'stack' });
      renderAppShell({
        root,
        view,
        currentSpace: 'school',
        client,
        title: spaceTitle(spaceKey, view.snapshot),
        body,
        currentPage: space?.pageId || spaceKey,
      });

      if (!canListSchoolLife(view.snapshot)) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune opération n’est tentée.' }),
        ]));
        return;
      }

      if (!canOpenSchoolRoleSpace(view.snapshot, spaceKey)) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', id: 'role-space-denied', text: schoolRoleSpaceRefusal(spaceKey) }),
        ]));
        return;
      }

      const schoolId = pickSchoolId(view);
      if (!schoolId) {
        body.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. Aucune table métier n’est interrogée.' }),
        ]));
        return;
      }

      body.append(el('p', {
        className: 'muted',
        text: `Opérations réelles pour l’établissement ${schoolId}. Si une table live manque, l’écran l’indique explicitement. Un refus RLS est affiché tel quel. Aucune liste n’est inventée.`,
      }));

      if (spaceKey === 'surveillance') {
        await renderAttendanceOps(body, client, view, schoolId);
        await renderTableOperation(body, client, schoolId, {
          table: 'enrollments',
          columns: 'id, school_id, student_id, class_id, status',
          orderColumn: 'id',
          headers: ['Élève', 'Classe', 'Statut'],
          cells: (row) => [row.student_id, row.class_id, row.status],
        });
        if ((view.roles || []).includes('surveillant_general')) {
          await renderJustifications(body, client, view, schoolId);
        }
        return;
      }
      if (spaceKey === 'admissions' || spaceKey === 'secretariat') {
        await renderEnrollmentOps(body, client, schoolId);
        return;
      }
      if (spaceKey === 'nurse') {
        await renderNurseOps(body, client, view, schoolId);
        return;
      }
      if (spaceKey === 'library') {
        await renderLibraryOps(body, client, schoolId, view.user.id);
        return;
      }
      if (spaceKey === 'canteen') {
        await renderCanteenOps(body, client, schoolId);
        return;
      }
      if (spaceKey === 'transport') {
        await renderTransportOps(body, client, schoolId);
        return;
      }
      if (spaceKey === 'hr') {
        await renderHrOps(body, client, schoolId);
        return;
      }
      if (spaceKey === 'communication') {
        await renderCommunicationOps(body, client, view, schoolId);
        return;
      }
      if (spaceKey === 'staff') {
        await renderAttendanceOps(body, client, view, schoolId);
        return;
      }
      if (spaceKey === 'pedagogy') {
        await renderPedagogyOps(body, client, schoolId);
        return;
      }
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Espace inconnu. Aucune opération n’est tentée.' }),
      ]));
    },
  });
}

export async function renderFamilyFinance(body, client, schoolId, studentIds) {
  if (!schoolId) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: 'Aucun établissement lu. school_invoices et school_payments ne sont pas interrogées.' }),
    ]));
    return;
  }

  const invoiceProbe = await loadSchoolInvoices(client, schoolId);
  if (invoiceProbe.error && isMissingTableError(invoiceProbe.error)) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel('school_invoices') }),
    ]));
  } else if (invoiceProbe.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_invoices : ${describeError(invoiceProbe.error)}` }),
    ]));
  } else {
    const rows = (invoiceProbe.data ?? []).filter((row) => !studentIds?.length || studentIds.includes(row.student_id));
    body.append(createPanel([
      el('h2', { text: 'Factures scolaires visibles' }),
      el('p', { className: 'muted', text: 'Lecture school_invoices. Aucune écriture finance n’est proposée. La RLS filtre les lignes.' }),
      el('p', { text: `${rows.length} facture(s) lue(s) depuis school_invoices.` }),
      rows.length
        ? simpleTable(
          ['Numéro', 'Statut', 'Total', 'Payé', 'Élève', 'Id'],
          rows,
          (row) => [row.invoice_number, row.status, row.total_cents, row.paid_cents, row.student_id, row.id],
        )
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune facture visible pour cette session.' }),
    ]));
  }

  const paymentProbe = await loadSchoolPayments(client, schoolId);
  if (paymentProbe.error && isMissingTableError(paymentProbe.error)) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel('school_payments') }),
    ]));
    return;
  }
  if (paymentProbe.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_payments : ${describeError(paymentProbe.error)}` }),
    ]));
    return;
  }
  const invoices = invoiceProbe.error ? [] : (invoiceProbe.data ?? []);
  const visibleInvoiceIds = new Set(
    invoices
      .filter((row) => !studentIds?.length || studentIds.includes(row.student_id))
      .map((row) => row.id),
  );
  const payments = (paymentProbe.data ?? []).filter((row) => visibleInvoiceIds.has(row.invoice_id) || !studentIds?.length);
  body.append(createPanel([
    el('h2', { text: 'Paiements scolaires visibles' }),
    el('p', { className: 'muted', text: 'Lecture school_payments. Aucune écriture finance n’est proposée. La RLS filtre les lignes.' }),
    el('p', { text: `${payments.length} paiement(s) lu(s) depuis school_payments.` }),
    payments.length
      ? simpleTable(
        ['Montant', 'Méthode', 'Statut', 'Facture'],
        payments,
        (row) => [row.amount_cents, row.method, row.status, row.invoice_id],
      )
      : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun paiement visible pour cette session.' }),
  ]));

  const denyBox = el('div', { className: 'stack', id: 'family-finance-write-result' });
  const probe = el('button', {
    className: 'btn btn-primary',
    type: 'button',
    id: 'family-finance-write-probe',
    text: 'Tenter une écriture school_invoices',
  });
  probe.addEventListener('click', async () => {
    denyBox.replaceChildren();
    const studentId = studentIds?.[0];
    if (!studentId) {
      denyBox.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune fiche élève lue. L’écriture n’est pas tentée.' }),
      ]));
      return;
    }
    const inserted = await client.from('school_invoices').insert({
      school_id: schoolId,
      student_id: studentId,
      invoice_number: `PROBE-FAM-${Date.now()}`,
      due_date: todayIso(),
      total_cents: 1000,
      paid_cents: 0,
      status: 'issued',
    }).select('id').maybeSingle();
    if (inserted.error) {
      denyBox.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle d’écriture school_invoices : ${describeError(inserted.error)}` }),
      ]));
      return;
    }
    denyBox.append(createPanel([
      el('p', { className: 'status status-error', text: 'L’insert a réussi alors qu’aucune écriture finance n’est autorisée pour ce portail. Aucun succès n’est simulé.' }),
    ]));
  });
  body.append(createPanel([
    el('p', { className: 'status status-info', text: 'Ce portail lit les factures et paiements de sa fiche. L’écriture finance n’est pas proposée comme opération. Un refus RLS doit s’afficher tel quel.' }),
    probe,
  ]));
  body.append(denyBox);

  const rereadBox = el('div', { className: 'stack' });
  const rereadForm = el('form', { className: 'form-grid', id: 'family-invoice-reread-form' }, [
    el('h3', { text: 'Relire une facture par identifiant' }),
    el('p', { className: 'muted', text: 'Lecture school_invoices par id. La RLS décide. Aucune ligne n’est inventée.' }),
    el('label', { for: 'family_invoice_id', text: 'Identifiant de facture' }),
    el('input', { id: 'family_invoice_id', name: 'invoice_id', type: 'text', required: 'required' }),
    el('button', { className: 'btn btn-primary', type: 'submit', text: 'Relire la facture' }),
  ]);
  rereadForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    rereadBox.replaceChildren();
    const invoiceId = String(new FormData(rereadForm).get('invoice_id') || '').trim();
    if (!invoiceId) {
      rereadBox.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Un identifiant de facture relu est requis. Aucun identifiant n’est inventé.' }),
      ]));
      return;
    }
    const reread = await client
      .from('school_invoices')
      .select('id, invoice_number, status, total_cents, paid_cents, student_id')
      .eq('id', invoiceId)
      .maybeSingle();
    if (reread.error) {
      rereadBox.append(createPanel([
        el('p', { className: 'status status-error', id: 'family-invoice-reread-error', text: `Erreur réelle de lecture school_invoices : ${describeError(reread.error)}` }),
      ]));
      return;
    }
    if (!reread.data?.id) {
      rereadBox.append(createPanel([
        el('p', { className: 'status status-warn', id: 'family-invoice-reread-empty', text: `Aucune facture visible pour l’identifiant ${invoiceId}. La RLS a filtré la ligne ou elle n’existe pas pour cette session.` }),
      ]));
      return;
    }
    rereadBox.append(createPanel([
      el('p', { className: 'status status-ok', id: 'family-invoice-reread-banner', text: `Facture relue en base : ${reread.data.invoice_number} · ${reread.data.status} · élève ${reread.data.student_id} · id ${reread.data.id}` }),
    ]));
  });
  body.append(createPanel([rereadForm]));
  body.append(rereadBox);
}

export async function renderFamilyBulletins(body, client, schoolId, studentIds) {
  if (!schoolId) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: 'Aucun établissement lu. report_card_snapshots n’est pas interrogée.' }),
    ]));
    return;
  }

  const snapshots = await client
    .from('report_card_snapshots')
    .select('id, student_id, term, version, general_average, is_published_to_family, payload')
    .eq('school_id', schoolId)
    .order('created_at', { ascending: false });
  if (snapshots.error && isMissingTableError(snapshots.error)) {
    body.append(createPanel([
      el('p', { className: 'status status-warn', text: missingTableLabel('report_card_snapshots') }),
    ]));
  } else if (snapshots.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', id: 'family-bulletin-error', text: `Erreur réelle de lecture report_card_snapshots : ${describeError(snapshots.error)}` }),
    ]));
  } else {
    const rows = (snapshots.data ?? []).filter((row) => !studentIds?.length || studentIds.includes(row.student_id));
    const published = rows.filter((row) => row.is_published_to_family === true);
    body.append(createPanel([
      el('h2', { text: 'Clichés de bulletin visibles' }),
      el('p', { className: 'muted', text: 'Lecture report_card_snapshots. La RLS filtre les lignes. Aucun bulletin certifié. 0 numérique reste distinct d’absent et de dispensé.' }),
      el('p', { text: `${rows.length} cliché(s) lu(s) depuis report_card_snapshots, dont ${published.length} publié(s) famille.` }),
      published.length
        ? simpleTable(
          ['Période', 'Version', 'Moyenne', 'Publié famille', 'Élève', 'Id'],
          published,
          (row) => [row.term, row.version, row.general_average, row.is_published_to_family ? 'oui' : 'non', row.student_id, row.id],
        )
        : el('p', { className: 'status status-info', id: 'family-bulletin-empty', text: rows.length ? 'Des clichés ont été lus, aucun n’est publié à la famille pour cette session.' : 'La requête a réussi et n’a retourné aucun cliché visible pour cette session.' }),
      published[0]
        ? el('p', { className: 'status status-ok', id: 'family-bulletin-banner', text: `Cliché relu en base : période ${published[0].term} · version ${published[0].version} · moyenne ${published[0].general_average} · publié famille oui · id ${published[0].id}. Aucun bulletin certifié.` })
        : null,
    ]));

    const pdfBox = el('div', { className: 'stack', id: 'family-bulletin-pdf-result' });
    const pdfBtn = el('button', {
      className: 'btn btn-primary',
      type: 'button',
      id: 'family-bulletin-pdf-probe',
      text: 'Tenter le PDF du cliché relu',
    });
    pdfBtn.addEventListener('click', async () => {
      pdfBox.replaceChildren();
      const snap = published[0];
      if (!snap?.id) {
        pdfBox.append(createPanel([
          el('p', { className: 'status status-warn', id: 'family-bulletin-pdf-unattempted', text: 'PDF non tenté : aucun cliché publié famille relu.' }),
        ]));
        return;
      }
      const payload = snap.payload && typeof snap.payload === 'object' ? snap.payload : {};
      const path = payload.pdf_path || payload.storage_path || payload.pdfPath || null;
      if (!path) {
        pdfBox.append(createPanel([
          el('p', { className: 'status status-warn', id: 'family-bulletin-pdf-unattempted', text: `PDF non tenté : le cliché relu ${snap.id} ne contient aucun chemin PDF. Aucun PDF n’est inventé.` }),
        ]));
        return;
      }
      const downloaded = await client.storage.from('school-documents').download(path);
      if (downloaded.error) {
        pdfBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture PDF : ${describeError(downloaded.error)}` }),
        ]));
        return;
      }
      pdfBox.append(createPanel([
        el('p', { className: 'status status-ok', text: `PDF relu depuis le stockage pour le cliché ${snap.id}.` }),
      ]));
    });
    body.append(createPanel([
      el('p', { className: 'muted', text: 'Le PDF n’est tenté que si le cliché relu contient un chemin réel. Aucun fichier n’est généré côté navigateur.' }),
      pdfBtn,
    ]));
    body.append(pdfBox);
  }

  const grades = await client
    .from('grade_entries')
    .select('id, student_id, evaluation_id, special_status, score')
    .eq('school_id', schoolId);
  if (grades.error) {
    body.append(createPanel([
      el('p', { className: 'status status-error', id: 'family-c05-error', text: `Erreur réelle de lecture grade_entries : ${describeError(grades.error)}` }),
    ]));
    return;
  }
  const gradeRows = (grades.data ?? []).filter((row) => !studentIds?.length || studentIds.includes(row.student_id));
  body.append(createPanel([
    el('h2', { text: 'Notes visibles C05' }),
    el('p', { className: 'muted', text: '0 numérique, absent et dispensé restent distincts. Aucune note n’est inventée.' }),
    el('p', { text: `${gradeRows.length} note(s) lue(s) depuis grade_entries.` }),
    gradeRows.length
      ? simpleTable(
        ['Statut', 'Affichage', 'Élève', 'Id'],
        gradeRows,
        (row) => [row.special_status, formatGradeDisplay(row), row.student_id, row.id],
      )
      : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune note visible pour cette session.' }),
  ]));
}
