import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canOpenParentSpace, canOpenStudentSpace, canOpenTeacherSpace } from '../permissions.js';
import {
  loadClassesByIds,
  loadOwnStudentRecords,
  loadParentChildren,
  loadStudentsForClasses,
  loadTeacherAssignments,
  pickSchoolId,
} from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { studentsTable } from './family-guard.js';

bootProtectedPage({
  space: 'family',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'family',
      client,
      title: 'Espace famille / élève',
      body,
      currentPage: 'family',
    });

    body.append(createPanel([
      el('p', { text: 'Les dossiers ci-dessous sont lus en base. Un cumul parent + enseignant ouvre les deux espaces sans second compte.' }),
    ]));

    const schoolId = pickSchoolId(view);

    if (canOpenTeacherSpace(view.snapshot)) {
      const panel = createPanel([
        el('h2', { text: 'Enseignant' }),
        el('p', {}, [el('a', { href: './teacher.html', text: 'Ouvrir l’espace enseignant' })]),
      ]);
      body.append(panel);
      if (!schoolId) {
        panel.append(el('p', { className: 'status status-warn', text: 'Aucun établissement lu pour les classes affectées.' }));
      } else {
        const assignments = await loadTeacherAssignments(client, view.user.id, schoolId);
        if (assignments.error) {
          panel.append(el('p', { className: 'status status-error', text: `Affectations : ${describeError(assignments.error)}` }));
        } else if (!assignments.classIds.length) {
          panel.append(el('p', { className: 'status status-info', text: 'Aucune classe affectée lue.' }));
        } else {
          const classes = await loadClassesByIds(client, schoolId, assignments.classIds);
          if (classes.error) {
            panel.append(el('p', { className: 'status status-error', text: `Classes : ${describeError(classes.error)}` }));
          } else {
            panel.append(el('p', { text: `${(classes.data ?? []).length} classe(s) affectée(s) lue(s).` }));
            const roster = await loadStudentsForClasses(client, schoolId, assignments.classIds);
            if (roster.error) {
              panel.append(el('p', { className: 'status status-error', text: `Élèves : ${describeError(roster.error)}` }));
            } else {
              panel.append(el('p', { text: `${(roster.data ?? []).length} élève(s) des classes affectées.` }));
            }
          }
        }
      }
    }

    if (canOpenParentSpace(view.snapshot)) {
      const panel = createPanel([
        el('h2', { text: 'Parent' }),
        el('p', {}, [el('a', { href: './parent.html', text: 'Ouvrir l’espace parent' })]),
      ]);
      body.append(panel);
      const children = await loadParentChildren(client, view.user.id);
      if (children.error) {
        panel.append(el('p', { className: 'status status-error', text: `Enfants : ${describeError(children.error)}` }));
      } else if (!(children.data ?? []).length) {
        panel.append(el('p', { className: 'status status-info', text: 'Aucun enfant lié lu pour cette session.' }));
      } else {
        panel.append(el('p', { text: `${children.data.length} enfant(s) lié(s) lu(s).` }));
        panel.append(studentsTable(el, children.data));
      }
    }

    if (canOpenStudentSpace(view.snapshot)) {
      const panel = createPanel([
        el('h2', { text: 'Élève' }),
        el('p', {}, [el('a', { href: './student.html', text: 'Ouvrir l’espace élève' })]),
      ]);
      body.append(panel);
      const records = await loadOwnStudentRecords(client, view.user.id);
      if (records.error) {
        panel.append(el('p', { className: 'status status-error', text: `Fiche : ${describeError(records.error)}` }));
      } else if (!(records.data ?? []).length) {
        panel.append(el('p', { className: 'status status-info', text: 'Aucune fiche élève liée à cette session.' }));
      } else {
        const row = records.data[0];
        panel.append(el('p', { text: `Fiche lue : ${row.last_name} ${row.first_name} · ${row.matricule}` }));
      }
    }
  },
});
