import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { evaluationPayload, insertEvaluation, loadEvaluations, rereadEvaluation } from '../evaluations.js';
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
  },
});
