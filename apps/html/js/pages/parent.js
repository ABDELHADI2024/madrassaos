import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { describeAttendanceRow, loadAttendanceRecords } from '../attendance.js';
import { canOpenParentSpace } from '../permissions.js';
import { loadParentChildren, pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { denyFamilyRole, studentsTable } from './family-guard.js';
import { renderFamilyFinance } from './school-space.js';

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
  },
});
