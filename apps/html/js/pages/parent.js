import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { describeAttendanceRow, loadAttendanceRecords } from '../attendance.js';
import { canOpenParentSpace } from '../permissions.js';
import { loadParentChildren, pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { denyFamilyRole, studentsTable } from './family-guard.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';
import { renderFamilyBulletins, renderFamilyFinance } from './school-space.js';

bootProtectedPage({
  space: 'family',
  async onReady({ client, view, root }) {
    if (!canOpenParentSpace(view.snapshot)) {
      denyFamilyRole(
        root,
        renderAppShell,
        createPanel,
        el,
        view,
        client,
        'Espace parent',
        'parent',
        'Cette session n’a pas le rôle parent. Aucun enfant n’est inventé.',
      );
      return;
    }

    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'family',
      client,
      title: 'Espace parent',
      body,
      currentPage: 'parent',
    });

    body.append(el('p', {
      className: 'muted',
      text: 'Enfants liés lus en base (students.parent_user_id, guardian_relationships, student_guardians). La RLS filtre le reste.',
    }));

    const children = await loadParentChildren(client, view.user.id);
    if (children.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture des enfants : ${describeError(children.error)}` }),
      ]));
      return;
    }

    const rows = children.data ?? [];
    if (!rows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun enfant lié visible pour cette session.' }),
      ]));
      return;
    }

    body.append(createPanel([
      el('h2', { text: 'Enfants liés' }),
      el('p', { text: `${rows.length} enfant(s) lu(s) depuis students.` }),
      studentsTable(el, rows),
    ]));

    const schoolId = pickSchoolId(view) || rows[0]?.school_id;
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun établissement lu. attendance_records n’est pas interrogée.' }),
      ]));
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

    const authBox = el('div', { className: 'stack' });
    const authResult = el('div', { className: 'stack' });
    body.append(authBox, authResult);
    async function reloadAuthorizations() {
      authBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'parent_authorizations', 'id, student_id, authorization_type, title, status', schoolId, 'id');
      if (listed.missing) {
        authBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('parent_authorizations') }),
        ]));
        return;
      }
      if (listed.error) {
        authBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture parent_authorizations : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const authRows = listed.data ?? [];
      authBox.append(createPanel([
        el('h2', { text: 'Autorisations parentales' }),
        el('p', { text: `${authRows.length} ligne(s) lue(s) depuis parent_authorizations.` }),
        authRows.length
          ? el('ul', { className: 'plain' }, authRows.map((row) =>
              el('li', { text: `${row.title} · ${row.authorization_type} · ${row.status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune autorisation visible.' }),
      ]));
    }
    await reloadAuthorizations();
    const authForm = el('form', { className: 'form-grid', id: 'parent-authorization-form' }, [
      el('h2', { text: 'Demander une autorisation' }),
      el('select', { name: 'student_id', required: 'required' }, rows.map((row) =>
        el('option', { value: row.id, text: `${row.first_name} ${row.last_name}` }),
      )),
      el('select', { name: 'authorization_type' }, [
        el('option', { value: 'exit', text: 'exit' }),
        el('option', { value: 'pickup', text: 'pickup' }),
        el('option', { value: 'trip', text: 'trip' }),
        el('option', { value: 'medical', text: 'medical' }),
        el('option', { value: 'other', text: 'other' }),
      ]),
      el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
      el('input', { name: 'details', type: 'text', required: 'required', placeholder: 'Détails' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’autorisation' }),
    ]);
    authForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      authResult.replaceChildren();
      const data = new FormData(authForm);
      const inserted = await insertSchoolRow(client, 'parent_authorizations', {
        school_id: schoolId,
        student_id: String(data.get('student_id') || ''),
        guardian_user_id: view.user.id,
        authorization_type: String(data.get('authorization_type') || 'other'),
        title: String(data.get('title') || '').trim(),
        details: String(data.get('details') || '').trim(),
        status: 'pending',
      }, 'id, title, status');
      if (inserted.missing) {
        authResult.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('parent_authorizations') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        authResult.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture parent_authorizations : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'parent_authorizations', 'id, title, status', inserted.data.id);
      if (reread.error || !reread.data) {
        authResult.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      authResult.append(createPanel([
        el('p', { className: 'status status-ok', id: 'parent-authorization-banner', text: `Ligne relue en base : ${reread.data.title} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reloadAuthorizations();
    });
    body.append(createPanel([authForm]));

    const justifBox = el('div', { className: 'stack' });
    const justifResult = el('div', { className: 'stack', id: 'parent-justification-result' });
    body.append(justifBox, justifResult);
    async function reloadJustifications() {
      justifBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'attendance_justifications', 'id, attendance_record_id, reason, status', schoolId, 'id');
      if (listed.missing) {
        justifBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('attendance_justifications') }),
        ]));
        return;
      }
      if (listed.error) {
        justifBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture attendance_justifications : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const justifRows = listed.data ?? [];
      justifBox.append(createPanel([
        el('h2', { text: 'Justificatifs visibles' }),
        el('p', { text: `${justifRows.length} ligne(s) lue(s) depuis attendance_justifications.` }),
        justifRows.length
          ? el('ul', { className: 'plain' }, justifRows.map((row) =>
              el('li', { text: `${row.reason} · ${row.status} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun justificatif visible.' }),
      ]));
    }
    await reloadJustifications();
    if (!attendanceRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune absence lue. L’écriture attendance_justifications n’est pas tentée.' }),
      ]));
    } else {
      const justifForm = el('form', { className: 'form-grid', id: 'parent-justification-form' }, [
        el('h2', { text: 'Déposer un justificatif' }),
        el('select', { name: 'attendance_record_id', required: 'required' }, attendanceRows.map((row) =>
          el('option', { value: row.id, text: `${row.attendance_date} · ${row.status} · ${row.id}` }),
        )),
        el('input', { name: 'reason', type: 'text', required: 'required', placeholder: 'Motif' }),
        el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le justificatif' }),
      ]);
      justifForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        justifResult.replaceChildren();
        const data = new FormData(justifForm);
        const inserted = await insertSchoolRow(client, 'attendance_justifications', {
          school_id: schoolId,
          attendance_record_id: String(data.get('attendance_record_id') || ''),
          submitted_by: view.user.id,
          reason: String(data.get('reason') || '').trim(),
          status: 'pending',
        }, 'id, reason, status');
        if (inserted.missing) {
          justifResult.append(createPanel([
            el('p', { className: 'status status-warn', text: missingTableLabel('attendance_justifications') }),
          ]));
          return;
        }
        if (inserted.error || !inserted.data?.id) {
          justifResult.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture attendance_justifications : ${describeError(inserted.error)}` }),
          ]));
          return;
        }
        const reread = await rereadSchoolRow(client, 'attendance_justifications', 'id, reason, status', inserted.data.id);
        if (reread.error || !reread.data) {
          justifResult.append(createPanel([
            el('p', { className: 'status status-error', text: 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
          ]));
          return;
        }
        justifResult.append(createPanel([
          el('p', { className: 'status status-ok', id: 'parent-justification-banner', text: `Justificatif relu en base : ${reread.data.reason} · ${reread.data.status} · id ${reread.data.id}` }),
        ]));
        await reloadJustifications();
      });
      body.append(createPanel([justifForm]));
    }
  },
});
