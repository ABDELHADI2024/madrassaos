import { bootProtectedPage } from '../boot.js';
import { dateInputAttrs, requireSchoolIsoDate, todayIso } from '../dates.js';
import { describeError } from '../errors.js';
import { evaluationPayload, insertEvaluation, loadEvaluations, rereadEvaluation } from '../evaluations.js';
import { formatGradeDisplay } from '../c05.js';
import {
  attendancePayload,
  describeAttendanceRow,
  insertAttendanceRecord,
  loadAttendanceRecords,
  loadTimetableSlots,
  rereadAttendanceRecord,
} from '../attendance.js';
import { describeGradeRow, gradePayload, insertGradeEntry, loadGradeEntries, rereadGradeEntry } from '../grades.js';
import { canOpenTeacherSpace } from '../permissions.js';
import { loadClassesByIds, loadStudentsForClasses, loadTeacherAssignments, pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { asLiveUuid, insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow, updateSchoolRow } from '../live-table.js';
import { denyFamilyRole, studentsTable } from './family-guard.js';

bootProtectedPage({
  space: 'family',
  async onReady({ client, view, root }) {
    if (!canOpenTeacherSpace(view.snapshot)) {
      denyFamilyRole(
        root,
        renderAppShell,
        createPanel,
        el,
        view,
        client,
        'Espace enseignant',
        'teacher',
        'Cette session n’a pas le rôle enseignant. Aucune classe n’est inventée.',
      );
      return;
    }

    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'family',
      client,
      title: 'Espace enseignant',
      body,
      currentPage: 'teacher',
    });
    body.append(el('p', {
      className: 'muted',
      id: 'teacher-space-label',
      text: 'Libellé d’espace de cette page : Enseignant.',
    }));

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun établissement lu. Les classes ne sont pas interrogées.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Classes affectées lues en base pour l’établissement ${schoolId}. Un enseignant ne voit que ses classes et les élèves de ces classes.`,
    }));

    const assignments = await loadTeacherAssignments(client, view.user.id, schoolId);
    if (assignments.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture des affectations : ${describeError(assignments.error)}` }),
      ]));
      return;
    }

    if (!assignments.classIds.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: 'Aucune classe affectée n’a été lue pour cette session.' }),
      ]));
      return;
    }

    const classes = await loadClassesByIds(client, schoolId, assignments.classIds);
    if (classes.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes : ${describeError(classes.error)}` }),
      ]));
      return;
    }

    const classRows = classes.data ?? [];
    body.append(createPanel([
      el('h2', { text: 'Classes affectées' }),
      el('p', { text: `${classRows.length} classe(s) lue(s) depuis classes.` }),
      classRows.length
        ? el('ul', { className: 'plain' }, classRows.map((row) =>
            el('li', { text: `${row.name} · ${row.level_name || row.level || ''} · ${row.academic_year || ''} · id ${row.id}` }),
          ))
        : el('p', { className: 'muted', text: 'Les identifiants d’affectation n’ont retourné aucune classe visible.' }),
    ]));

    const roster = await loadStudentsForClasses(client, schoolId, assignments.classIds);
    if (roster.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture des élèves : ${describeError(roster.error)}` }),
      ]));
      return;
    }

    const students = roster.data ?? [];
    body.append(createPanel([
      el('h2', { text: 'Élèves des classes affectées' }),
      students.length
        ? studentsTable(el, students)
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun élève visible pour ces classes.' }),
      el('p', { className: 'muted', text: `${students.length} élève(s) lu(s) depuis students / enrollments.` }),
    ]));

    const homeworkBox = el('div', { className: 'stack' });
    const homeworkResult = el('div', { className: 'stack', id: 'teacher-homework-result' });
    body.append(homeworkBox, homeworkResult);
    async function reloadHomework() {
      homeworkBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'homework_submissions', 'id, assignment_id, student_id, content, status, teacher_feedback', schoolId, 'submitted_at');
      if (listed.missing) {
        homeworkBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('homework_submissions') }),
        ]));
        return;
      }
      if (listed.error) {
        homeworkBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture homework_submissions : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      homeworkBox.append(createPanel([
        el('h2', { text: 'Rendus de devoir visibles' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis homework_submissions.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.content || ''} · ${row.status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun rendu visible.' }),
      ]));
    }
    await reloadHomework();
    const homeworkForm = el('form', { className: 'form-grid', id: 'teacher-homework-correct-form' }, [
      el('h2', { text: 'Corriger un rendu submitted' }),
      el('input', { name: 'teacher_feedback', type: 'text', required: 'required', placeholder: 'Appréciation' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la correction' }),
    ]);
    homeworkForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      homeworkResult.replaceChildren();
      const listed = await client.from('homework_submissions').select('id, content, status').eq('school_id', schoolId).eq('status', 'submitted').order('submitted_at', { ascending: false }).limit(1).maybeSingle();
      if (listed.error || !listed.data?.id) {
        homeworkResult.append(createPanel([
          el('p', { className: listed.error ? 'status status-error' : 'status status-warn', text: listed.error ? `Lecture homework_submissions refusée : ${describeError(listed.error)}` : 'Aucun rendu submitted lu. La correction n’invente aucune ligne.' }),
        ]));
        return;
      }
      const data = new FormData(homeworkForm);
      const updated = await updateSchoolRow(client, 'homework_submissions', listed.data.id, {
        status: 'reviewed',
        teacher_feedback: String(data.get('teacher_feedback') || '').trim(),
        graded_by: view.user.id,
        graded_at: new Date().toISOString(),
      }, 'id, content, status, teacher_feedback');
      if (updated.error || !updated.data) {
        homeworkResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de correction homework_submissions : ${describeError(updated.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'homework_submissions', 'id, content, status, teacher_feedback', updated.data.id);
      if (reread.error || !reread.data) {
        homeworkResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture homework_submissions n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      homeworkResult.append(createPanel([
        el('p', { className: 'status status-ok', id: 'teacher-homework-banner', text: `Rendu relu en base : ${reread.data.content} · ${reread.data.status} · ${reread.data.teacher_feedback || ''} · id ${reread.data.id}` }),
      ]));
      await reloadHomework();
    });
    body.append(createPanel([homeworkForm]));

    const publishBox = el('div', { className: 'stack' });
    const publishResult = el('div', { className: 'stack', id: 'teacher-homework-publish-result' });
    body.append(publishBox, publishResult);
    async function reloadTeacherAssignments() {
      publishBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'homework_assignments', 'id, title, class_id, is_published, teacher_user_id', schoolId, 'created_at');
      if (listed.missing) {
        publishBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('homework_assignments') }),
        ]));
        return;
      }
      if (listed.error) {
        publishBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture homework_assignments : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = (listed.data ?? []).filter((row) => row.teacher_user_id === view.user.id);
      publishBox.append(createPanel([
        el('h2', { text: 'Devoirs publiés par cette session' }),
        el('p', { text: `${rows.length} ligne(s) relue(s) depuis homework_assignments.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.title} · publié ${row.is_published ? 'oui' : 'non'} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun devoir de cette session.' }),
      ]));
    }
    await reloadTeacherAssignments();
    const assignedClassIds = (assignments.classIds || []).map(asLiveUuid).filter(Boolean);
    const subjects = await client.from('subjects').select('id, name, code').eq('school_id', schoolId).order('name');
    if (subjects.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture subjects : ${describeError(subjects.error)}` }),
      ]));
    } else if (!assignedClassIds.length || !(subjects.data ?? []).length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Classe affectée ou matière absente. L’écriture homework_assignments enseignant n’est pas tentée.' }),
      ]));
    } else {
      const publishForm = el('form', { className: 'form-grid', id: 'teacher-homework-publish-form' }, [
        el('h2', { text: 'Publier un devoir' }),
        el('select', { name: 'class_id', required: 'required' }, assignedClassIds.map((id) =>
          el('option', { value: id, text: id }),
        )),
        el('select', { name: 'subject_id', required: 'required' }, (subjects.data ?? []).map((row) =>
          el('option', { value: row.id, text: `${row.name} · ${row.code || ''}` }),
        )),
        el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
        el('input', { name: 'instructions', type: 'text', required: 'required', placeholder: 'Consigne' }),
        el('input', { name: 'due_at', type: 'datetime-local', required: 'required' }),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le devoir enseignant' }),
      ]);
      publishForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        publishResult.replaceChildren();
        const data = new FormData(publishForm);
        const classId = asLiveUuid(data.get('class_id'));
        const subjectId = asLiveUuid(data.get('subject_id'));
        const selectedClass = classRows.find((row) => row.id === classId);
        const academicYearId = asLiveUuid(selectedClass?.academic_year_id);
        if (!classId || !subjectId) {
          publishResult.append(createPanel([
            el('p', { className: 'status status-error', text: 'Classe ou matière sans uuid. L’écriture homework_assignments n’est pas tentée.' }),
          ]));
          return;
        }
        if (!academicYearId) {
          publishResult.append(createPanel([
            el('p', { className: 'status status-error', text: 'Année scolaire sans uuid. L’écriture homework_assignments n’est pas tentée, car le rendu élève exige academic_year_id.' }),
          ]));
          return;
        }
        const due = String(data.get('due_at') || '');
        const inserted = await insertSchoolRow(client, 'homework_assignments', {
          school_id: schoolId,
          class_id: classId,
          subject_id: subjectId,
          academic_year_id: academicYearId,
          teacher_user_id: view.user.id,
          title: String(data.get('title') || '').trim(),
          instructions: String(data.get('instructions') || '').trim(),
          due_at: due ? new Date(due).toISOString() : null,
          is_published: true,
        }, 'id, title, is_published');
        if (inserted.missing) {
          publishResult.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel('homework_assignments') }),
          ]));
          return;
        }
        if (inserted.error || !inserted.data?.id) {
          publishResult.append(createPanel([
            el('p', { className: 'status status-error', id: 'teacher-homework-publish-error', text: `Erreur réelle d’écriture homework_assignments : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        const reread = await rereadSchoolRow(client, 'homework_assignments', 'id, title, is_published, teacher_user_id', inserted.data.id);
        if (reread.error || !reread.data) {
          publishResult.append(createPanel([
            el('p', { className: 'status status-error', text: reread.error ? `Relecture homework_assignments refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        publishResult.append(createPanel([
          el('p', { className: 'status status-ok', id: 'teacher-homework-publish-banner', text: `Devoir enseignant relu en base : ${reread.data.title} · id ${reread.data.id}` }),
        ]));
        await reloadTeacherAssignments();
      });
      body.append(createPanel([publishForm]));
    }

    const evalBox = el('div', { className: 'stack' });
    const evalResult = el('div', { className: 'stack' });
    body.append(evalBox, evalResult);

    async function reloadEvaluations() {
      evalBox.replaceChildren();
      const listed = await loadEvaluations(client, schoolId, assignments.classIds);
      if (listed.error) {
        evalBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture evaluations : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      evalBox.append(createPanel([
        el('h2', { text: 'Évaluations des classes affectées' }),
        el('p', { text: `${rows.length} évaluation(s) lue(s) depuis evaluations.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.title} · ${row.evaluation_date || ''} · ${row.status || ''} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'Aucune évaluation visible pour les classes affectées.' }),
      ]));
    }

    await reloadEvaluations();

    const form = el('form', { className: 'form-grid', id: 'teacher-evaluation-form' }, [
      el('h2', { text: 'Saisir une évaluation' }),
      el('p', { className: 'muted', text: 'Écriture evaluations limitée aux classes affectées. Un refus RLS est affiché tel quel.' }),
      el('label', { for: 'title', text: 'Titre' }),
      el('input', { id: 'title', name: 'title', type: 'text', required: 'required' }),
      el('label', { for: 'class_id', text: 'Classe affectée' }),
      el('select', { id: 'class_id', name: 'class_id', required: 'required' }, classRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’évaluation' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      evalResult.replaceChildren();
      const data = new FormData(form);
      const classId = String(data.get('class_id') || '');
      const selected = classRows.find((row) => row.id === classId);
      const payload = evaluationPayload({
        schoolId,
        classId,
        academicYearId: selected?.academic_year_id,
        title: String(data.get('title') || ''),
        teacherUserId: view.user.id,
      });
      if (!payload.title || !payload.class_id) {
        evalResult.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Titre et classe sont requis.' }),
        ]));
        return;
      }
      const inserted = await insertEvaluation(client, payload);
      if (inserted.error) {
        evalResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture evaluations : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      if (!inserted.data?.id) {
        evalResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const reread = await rereadEvaluation(client, inserted.data.id);
      if (reread.error) {
        evalResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture evaluations refusée : ${describeError(reread.error)}` }),
        ]));
        return;
      }
      if (!reread.data) {
        evalResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      evalResult.append(createPanel([
        el('p', {
          className: 'status status-ok',
          text: `Ligne relue en base : ${reread.data.title} · classe ${reread.data.class_id} · id ${reread.data.id}`,
        }),
      ]));
      await reloadEvaluations();
    });

    body.append(createPanel([form]));

    const gradeBox = el('div', { className: 'stack' });
    const gradeResult = el('div', { className: 'stack' });
    body.append(gradeBox, gradeResult);

    async function reloadGrades() {
      gradeBox.replaceChildren();
      const evaluationIds = ((await loadEvaluations(client, schoolId, assignments.classIds)).data ?? []).map((row) => row.id);
      const listed = await loadGradeEntries(client, schoolId, evaluationIds);
      if (listed.error) {
        gradeBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture grade_entries : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      gradeBox.append(createPanel([
        el('h2', { text: 'Notes des classes affectées' }),
        el('p', { text: `${rows.length} note(s) lue(s) depuis grade_entries. 0 reste distinct d’absent ou dispensé.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${formatGradeDisplay(row)} · ${row.special_status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'Aucune note visible pour les évaluations des classes affectées.' }),
      ]));
    }

    await reloadGrades();

    const teacherEvals = await loadEvaluations(client, schoolId, assignments.classIds);
    const teacherEvalRows = teacherEvals.data ?? [];
    const attendanceBox = el('div', { className: 'stack' });
    const attendanceResult = el('div', { className: 'stack' });
    body.append(attendanceBox, attendanceResult);

    async function reloadAttendance() {
      attendanceBox.replaceChildren();
      const listed = await loadAttendanceRecords(client, schoolId, students.map((row) => row.id));
      if (listed.error) {
        attendanceBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture attendance_records : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      attendanceBox.append(createPanel([
        el('h2', { text: 'Absences des élèves des classes affectées' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis attendance_records.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: describeAttendanceRow(row) }),
            ))
          : el('p', { className: 'status status-info', text: 'Aucune absence visible pour les élèves lus.' }),
      ]));
    }

    await reloadAttendance();

    const teacherSlots = await loadTimetableSlots(client, schoolId, assignments.classIds);
    const slotRows = teacherSlots.data ?? [];
    if (teacherSlots.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture timetable_slots : ${describeError(teacherSlots.error)}` }),
      ]));
    } else if (students.length && classRows.length) {
      const defaultSlot = slotRows[0] || null;
      const attendanceForm = el('form', { className: 'form-grid', id: 'teacher-attendance-form' }, [
        el('h2', { text: 'Saisir une absence' }),
        el('p', { className: 'muted', text: 'Écriture attendance_records. Un refus RLS ou un créneau manquant est affiché tel quel.' }),
        el('label', { for: 'att_class_id', text: 'Classe affectée' }),
        el('select', { id: 'att_class_id', name: 'att_class_id', required: 'required' }, classRows.map((row) =>
          el('option', { value: row.id, text: row.name }),
        )),
        el('label', { for: 'att_student_id', text: 'Élève' }),
        el('select', { id: 'att_student_id', name: 'att_student_id', required: 'required' }, students.map((row) =>
          el('option', { value: row.id, text: `${row.first_name} ${row.last_name} · ${row.matricule}` }),
        )),
        el('label', { for: 'att_slot_id', text: 'Créneau' }),
        el('select', { id: 'att_slot_id', name: 'att_slot_id' }, [
          el('option', { value: '', text: slotRows.length ? 'Aucun créneau sélectionné' : 'Aucun créneau lu' }),
          ...slotRows.map((row) =>
            el('option', { value: row.id, text: `jour ${row.day_of_week} · ${row.start_time}` }),
          ),
        ]),
        el('label', { for: 'att_date', text: 'Date' }),
        el('input', dateInputAttrs({ id: 'att_date', name: 'att_date', value: todayIso() })),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’absence' }),
      ]);
      if (defaultSlot) attendanceForm.querySelector('#att_slot_id').value = defaultSlot.id;
      attendanceForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        attendanceResult.replaceChildren();
        const data = new FormData(attendanceForm);
        const classId = String(data.get('att_class_id') || '');
        const selected = classRows.find((row) => row.id === classId);
        const payload = attendancePayload({
          schoolId,
          academicYearId: selected?.academic_year_id,
          classId,
          studentId: String(data.get('att_student_id') || ''),
          timetableSlotId: String(data.get('att_slot_id') || '') || null,
          attendanceDate: String(data.get('att_date') || ''),
          status: 'absent',
          recordedBy: view.user.id,
        });
        const checkedDate = requireSchoolIsoDate(payload.attendance_date, 'Date d’absence');
        if (!checkedDate.ok) {
          attendanceResult.append(createPanel([
            el('p', { className: 'status status-error', text: checkedDate.error }),
          ]));
          return;
        }
        payload.attendance_date = checkedDate.value;
        const inserted = await insertAttendanceRecord(client, payload);
        if (inserted.error) {
          attendanceResult.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_records : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        if (!inserted.data?.id) {
          attendanceResult.append(createPanel([
            el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        const reread = await rereadAttendanceRecord(client, inserted.data.id);
        if (reread.error || !reread.data) {
          attendanceResult.append(createPanel([
            el('p', { className: 'status status-error', text: reread.error ? `Relecture attendance_records refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        attendanceResult.append(createPanel([
          el('p', { className: 'status status-ok', text: `Ligne relue en base : ${describeAttendanceRow(reread.data)}` }),
        ]));
        await reloadAttendance();
      });
      body.append(createPanel([attendanceForm]));
    }

    if (!teacherEvalRows.length || !students.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune évaluation ou aucun élève lu. La saisie de note enseignant n’est pas tentée.' }),
      ]));
      return;
    }

    const gradeForm = el('form', { className: 'form-grid', id: 'teacher-grade-form' }, [
      el('h2', { text: 'Saisir une note' }),
      el('p', { className: 'muted', text: 'Écriture grade_entries sur une évaluation existante. Un refus RLS est affiché tel quel. Aucun bulletin certifié.' }),
      el('label', { for: 'evaluation_id', text: 'Évaluation existante' }),
      el('select', { id: 'evaluation_id', name: 'evaluation_id', required: 'required' }, teacherEvalRows.map((row) =>
        el('option', { value: row.id, text: row.title }),
      )),
      el('label', { for: 'student_id', text: 'Élève de la classe affectée' }),
      el('select', { id: 'student_id', name: 'student_id', required: 'required' }, students.map((row) =>
        el('option', { value: row.id, text: `${row.first_name} ${row.last_name} · ${row.matricule}` }),
      )),
      el('label', { for: 'special_status', text: 'Statut' }),
      el('select', { id: 'special_status', name: 'special_status', required: 'required' }, [
        el('option', { value: 'numeric', text: 'Note numérique (0 autorisé)' }),
        el('option', { value: 'absent', text: 'Absent' }),
        el('option', { value: 'exempt', text: 'Dispensé' }),
      ]),
      el('label', { for: 'score', text: 'Note /20 (vide si absent ou dispensé)' }),
      el('input', { id: 'score', name: 'score', type: 'number', min: '0', max: '20', step: '0.25' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la note' }),
    ]);

    gradeForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      gradeResult.replaceChildren();
      const data = new FormData(gradeForm);
      const payload = gradePayload({
        schoolId,
        evaluationId: String(data.get('evaluation_id') || ''),
        studentId: String(data.get('student_id') || ''),
        specialStatus: String(data.get('special_status') || 'numeric'),
        score: data.get('score'),
        enteredBy: view.user.id,
      });
      if (payload.special_status === 'numeric' && (payload.score === null || !Number.isFinite(payload.score))) {
        gradeResult.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Une note numérique, y compris 0, est requise.' }),
        ]));
        return;
      }
      const inserted = await insertGradeEntry(client, payload);
      if (inserted.error) {
        gradeResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture grade_entries : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      if (!inserted.data?.id) {
        gradeResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const reread = await rereadGradeEntry(client, inserted.data.id);
      if (reread.error) {
        gradeResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture grade_entries refusée : ${describeError(reread.error)}` }),
        ]));
        return;
      }
      if (!reread.data) {
        gradeResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      gradeResult.append(createPanel([
        el('p', {
          className: 'status status-ok',
          text: `Ligne relue en base : ${describeGradeRow(reread.data)}`,
        }),
      ]));
      await reloadGrades();
    });

    body.append(createPanel([gradeForm]));
  },
});
