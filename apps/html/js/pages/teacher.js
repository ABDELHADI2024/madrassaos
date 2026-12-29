import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canOpenTeacherSpace } from '../permissions.js';
import { loadClassesByIds, loadStudentsForClasses, loadTeacherAssignments, pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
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
  },
});
