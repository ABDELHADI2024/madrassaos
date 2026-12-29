import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { describeAttendanceRow, loadAttendanceRecords } from '../attendance.js';
import { canOpenStudentSpace } from '../permissions.js';
import { loadOwnStudentRecords, pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { denyFamilyRole } from './family-guard.js';
import { asLiveUuid, insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';
import { renderFamilyBulletins, renderFamilyFinance } from './school-space.js';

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

    const schoolId = pickSchoolId(view) || rows[0]?.school_id;
    if (!schoolId) {
      await renderFamilyFinance(body, client, null, rows.map((row) => row.id));
      await renderFamilyBulletins(body, client, null, rows.map((row) => row.id));
      return;
    }
    const attendance = await loadAttendanceRecords(client, schoolId, rows.map((row) => row.id));
    if (attendance.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture attendance_records : ${describeError(attendance.error)}` }),
      ]));
      return;
    }
    const attendanceRows = attendance.data ?? [];
    body.append(createPanel([
      el('h2', { text: 'Absences visibles' }),
      el('p', { className: 'muted', text: 'Lecture attendance_records filtrée par la RLS. Aucune ligne n’est inventée.' }),
      el('p', { text: `${attendanceRows.length} ligne(s) lue(s) depuis attendance_records.` }),
      attendanceRows.length
        ? el('ul', { className: 'plain' }, attendanceRows.map((row) =>
            el('li', { text: describeAttendanceRow(row) }),
          ))
        : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune absence visible pour cette session.' }),
    ]));

    await renderFamilyFinance(body, client, schoolId, rows.map((row) => row.id));
    await renderFamilyBulletins(body, client, schoolId, rows.map((row) => row.id));

    const requestBox = el('div', { className: 'stack' });
    const requestResult = el('div', { className: 'stack' });
    body.append(requestBox, requestResult);
    const own = rows[0];
    async function reloadRequests() {
      requestBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'student_requests', 'id, student_id, request_type, subject, status', schoolId, 'id');
      if (listed.missing) {
        requestBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('student_requests') }),
        ]));
        return;
      }
      if (listed.error) {
        requestBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture student_requests : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const requestRows = listed.data ?? [];
      requestBox.append(createPanel([
        el('h2', { text: 'Demandes de documents' }),
        el('p', { text: `${requestRows.length} ligne(s) lue(s) depuis student_requests.` }),
        requestRows.length
          ? el('ul', { className: 'plain' }, requestRows.map((row) =>
              el('li', { text: `${row.subject} · ${row.request_type} · ${row.status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune demande visible.' }),
      ]));
    }
    await reloadRequests();
    const requestForm = el('form', { className: 'form-grid', id: 'student-request-form' }, [
      el('h2', { text: 'Demander un document' }),
      el('input', { name: 'subject', type: 'text', required: 'required', placeholder: 'Sujet' }),
      el('input', { name: 'details', type: 'text', required: 'required', placeholder: 'Détails' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la demande' }),
    ]);
    requestForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      requestResult.replaceChildren();
      const data = new FormData(requestForm);
      const inserted = await insertSchoolRow(client, 'student_requests', {
        school_id: schoolId,
        student_id: own.id,
        request_type: 'certificate',
        subject: String(data.get('subject') || '').trim(),
        details: String(data.get('details') || '').trim(),
        status: 'pending',
      }, 'id, subject, status');
      if (inserted.missing) {
        requestResult.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('student_requests') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        requestResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture student_requests : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'student_requests', 'id, subject, status', inserted.data.id);
      if (reread.error || !reread.data) {
        requestResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      requestResult.append(createPanel([
        el('p', { className: 'status status-ok', text: `Ligne relue en base : ${reread.data.subject} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reloadRequests();
    });
    body.append(createPanel([requestForm]));

    const homeworkBox = el('div', { className: 'stack' });
    const homeworkResult = el('div', { className: 'stack', id: 'student-homework-result' });
    body.append(homeworkBox, homeworkResult);
    async function reloadHomework() {
      homeworkBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'homework_submissions', 'id, assignment_id, student_id, content, status', schoolId, 'id');
      if (listed.missing) {
        homeworkBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('homework_submissions') }),
        ]));
        return [];
      }
      if (listed.error) {
        homeworkBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture homework_submissions : ${describeError(listed.error)}` }),
        ]));
        return [];
      }
      const submissionRows = (listed.data ?? []).filter((row) => row.student_id === own.id);
      homeworkBox.append(createPanel([
        el('h2', { text: 'Rendus de devoirs' }),
        el('p', { text: `${submissionRows.length} ligne(s) visible(s) depuis homework_submissions.` }),
        submissionRows.length
          ? el('ul', { className: 'plain' }, submissionRows.map((row) =>
              el('li', { text: `${row.content || ''} · ${row.status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun rendu visible.' }),
      ]));
      return submissionRows;
    }
    await reloadHomework();
    let classId = asLiveUuid(own.class_id);
    if (!classId) {
      const enrollment = await client
        .from('enrollments')
        .select('id, class_id, status')
        .eq('school_id', schoolId)
        .eq('student_id', own.id)
        .order('id', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (enrollment.error) {
        body.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture enrollments : ${describeError(enrollment.error)}` }),
        ]));
      } else {
        classId = asLiveUuid(enrollment.data?.class_id);
      }
    }
    let assignments = { error: null, data: [] };
    if (!classId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune classe uuid relue pour cette fiche. homework_assignments n’est pas interrogée avec un uuid null.' }),
      ]));
    } else {
      assignments = await client.from('homework_assignments').select('id, title, class_id, is_published').eq('school_id', schoolId).eq('class_id', classId).eq('is_published', true);
    }
    const assignmentRows = assignments.error ? [] : (assignments.data ?? []);
    if (assignments.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture homework_assignments : ${describeError(assignments.error)}` }),
      ]));
    } else if (!classId) {
      // déjà affiché : aucune classe uuid, requête non envoyée
    } else if (!assignmentRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: `La requête homework_assignments a réussi pour la classe ${classId} et n’a retourné aucun devoir publié.` }),
      ]));
    } else {
      body.append(createPanel([
        el('h2', { text: 'Devoirs publiés' }),
        el('p', { text: `${assignmentRows.length} devoir(s) lu(s) depuis homework_assignments.` }),
        el('ul', { className: 'plain', id: 'student-homework-assignments' }, assignmentRows.map((row) =>
          el('li', { text: `${row.title} · classe ${row.class_id} · id ${row.id}` }),
        )),
      ]));
      const homeworkForm = el('form', { className: 'form-grid', id: 'student-homework-form' }, [
        el('h2', { text: 'Rendre un devoir' }),
        el('select', { name: 'assignment_id', required: 'required' }, assignmentRows.map((row) =>
          el('option', { value: row.id, text: `${row.title} · id ${row.id}` }),
        )),
        el('input', { name: 'content', type: 'text', required: 'required', placeholder: 'Rendu texte' }),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le rendu' }),
      ]);
      homeworkForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        homeworkResult.replaceChildren();
        const data = new FormData(homeworkForm);
        const inserted = await insertSchoolRow(client, 'homework_submissions', {
          school_id: schoolId,
          assignment_id: String(data.get('assignment_id') || ''),
          student_id: own.id,
          content: String(data.get('content') || '').trim(),
          status: 'submitted',
        }, 'id, content, status');
        if (inserted.missing) {
          homeworkResult.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel('homework_submissions') }),
          ]));
          return;
        }
        if (inserted.error || !inserted.data?.id) {
          homeworkResult.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture homework_submissions : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        const reread = await rereadSchoolRow(client, 'homework_submissions', 'id, content, status', inserted.data.id);
        if (reread.error || !reread.data) {
          homeworkResult.append(createPanel([
            el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        homeworkResult.append(createPanel([
          el('p', { className: 'status status-ok', id: 'student-homework-banner', text: `Rendu relu en base : ${reread.data.content} · ${reread.data.status} · devoir ${String(data.get('assignment_id') || '')} · id ${reread.data.id}` }),
        ]));
        await reloadHomework();
      });
      body.append(createPanel([homeworkForm]));
    }
  },
});
