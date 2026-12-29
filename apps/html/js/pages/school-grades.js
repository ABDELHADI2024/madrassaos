import { bootProtectedPage } from '../boot.js';
import { computeSubjectAverage, formatGradeDisplay } from '../c05.js';
import { describeError } from '../errors.js';
import { loadEvaluations } from '../evaluations.js';
import { describeGradeRow, gradePayload, insertGradeEntry, loadGradeEntries, rereadGradeEntry } from '../grades.js';
import { canListSchoolLife, canWriteSchoolGrade } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function gradesTable(rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Note' }),
        el('th', { text: 'Statut' }),
        el('th', { text: 'Élève' }),
        el('th', { text: 'Évaluation' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: formatGradeDisplay(row) }),
        el('td', { text: row.special_status || '' }),
        el('td', { text: row.student_id || '' }),
        el('td', { text: row.evaluation_id || '' }),
      ]),
    )),
  ]);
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
      title: 'Notes',
      body,
      currentPage: 'grades',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune note n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. grade_entries n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Lecture grade_entries pour l’établissement ${schoolId}. 0 reste une note numérique, distincte d’absent ou dispensé. Aucun bulletin certifié n’est produit.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    let evaluationRows = [];
    let studentRows = [];

    async function reloadList() {
      listBox.replaceChildren();
      const listed = await loadGradeEntries(client, schoolId);
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture grade_entries : ${describeError(listed.error)}` }),
        ]));
        return [];
      }
      const rows = listed.data ?? [];
      const averages = [];
      const studentIds = [...new Set(rows.map((row) => row.student_id))];
      for (const studentId of studentIds) {
        const avg = computeSubjectAverage(rows, evaluationRows, studentId);
        if (avg !== null) averages.push(`élève ${studentId} : moyenne C05 ${avg}`);
      }
      listBox.append(createPanel([
        el('p', { text: `${rows.length} note(s) lue(s) depuis grade_entries.` }),
        rows.length
          ? gradesTable(rows)
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune note visible.' }),
        averages.length
          ? el('p', { className: 'muted', text: averages.join(' · ') })
          : el('p', { className: 'muted', text: 'Aucune moyenne C05 n’est calculable avec les lignes visibles.' }),
      ]));
      return rows;
    }

    const evaluations = await loadEvaluations(client, schoolId);
    if (evaluations.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture evaluations : ${describeError(evaluations.error)}` }),
      ]));
      return;
    }
    evaluationRows = evaluations.data ?? [];

    const students = await client
      .from('students')
      .select('id, first_name, last_name, matricule, class_id, school_id')
      .eq('school_id', schoolId)
      .order('last_name');
    if (students.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(students.error)}` }),
      ]));
      return;
    }
    studentRows = students.data ?? [];

    await reloadList();

    async function showReread(gradeId) {
      const reread = await rereadGradeEntry(client, gradeId);
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture grade_entries refusée : ${describeError(reread.error)}` }),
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
          text: `Ligne relue en base : ${describeGradeRow(reread.data)}`,
        }),
      ]));
    }

    if (!canWriteSchoolGrade(view.snapshot)) {
      const denyBox = el('div', { className: 'stack' });
      const probe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'grade-write-probe',
        text: 'Tenter une écriture grade_entries',
      });
      probe.addEventListener('click', async () => {
        denyBox.replaceChildren();
        if (!evaluationRows.length || !studentRows.length) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-warn', text: 'Aucune évaluation ou aucun élève lu. L’écriture n’est pas tentée.' }),
          ]));
          return;
        }
        const inserted = await insertGradeEntry(client, gradePayload({
          schoolId,
          evaluationId: evaluationRows[0].id,
          studentId: studentRows[0].id,
          specialStatus: 'numeric',
          score: 0,
          enteredBy: view.user.id,
        }));
        if (inserted.error) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture grade_entries : ${describeError(inserted.error)}` }),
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
          text: 'Cette session peut éventuellement lire les notes, sans rôle d’écriture. Un refus RLS doit s’afficher tel quel.',
        }),
        probe,
      ]));
      body.append(denyBox);
      return;
    }

    if (!evaluationRows.length || !studentRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune évaluation ou aucun élève lu. La saisie de note n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'grade-create-form' }, [
      el('h2', { text: 'Saisir une note' }),
      el('p', { className: 'muted', text: `Écriture grade_entries pour l’établissement ${schoolId}. En cas de refus RLS, l’erreur réelle est affichée.` }),
      el('label', { for: 'evaluation_id', text: 'Évaluation existante' }),
      el('select', { id: 'evaluation_id', name: 'evaluation_id', required: 'required' }, evaluationRows.map((row) =>
        el('option', { value: row.id, text: row.title }),
      )),
      el('label', { for: 'student_id', text: 'Élève' }),
      el('select', { id: 'student_id', name: 'student_id', required: 'required' }, studentRows.map((row) =>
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

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const payload = gradePayload({
        schoolId,
        evaluationId: String(data.get('evaluation_id') || ''),
        studentId: String(data.get('student_id') || ''),
        specialStatus: String(data.get('special_status') || 'numeric'),
        score: data.get('score'),
        enteredBy: view.user.id,
      });
      if (!payload.evaluation_id || !payload.student_id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Évaluation et élève sont requis.' }),
        ]));
        return;
      }
      if (payload.special_status === 'numeric' && (payload.score === null || !Number.isFinite(payload.score))) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Une note numérique, y compris 0, est requise. Absent et dispensé restent distincts.' }),
        ]));
        return;
      }
      const inserted = await insertGradeEntry(client, payload);
      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture grade_entries : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      if (!inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      await showReread(inserted.data.id);
      await reloadList();
    });

    body.append(createPanel([form]));

    const publishForm = el('form', { className: 'form-grid', id: 'grade-publish-form' }, [
      el('h2', { text: 'Publier une évaluation' }),
      el('p', { className: 'muted', text: 'Mise à jour réelle de evaluations.status vers published. La famille ne lit grade_entries que si l’évaluation est published ou locked. Un refus RLS est affiché tel quel.' }),
      el('label', { for: 'publish_evaluation_id', text: 'Évaluation à publier' }),
      el('select', { id: 'publish_evaluation_id', name: 'evaluation_id', required: 'required' }, evaluationRows.map((row) =>
        el('option', { value: row.id, text: `${row.title} · ${row.status || 'statut non lu'}` }),
      )),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Publier l’évaluation' }),
    ]);
    publishForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const evaluationId = String(new FormData(publishForm).get('evaluation_id') || '');
      if (!evaluationId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Une évaluation lue est requise. Aucun identifiant n’est inventé.' }),
        ]));
        return;
      }
      const updated = await client
        .from('evaluations')
        .update({ status: 'published' })
        .eq('id', evaluationId)
        .eq('school_id', schoolId)
        .select('id, title, status')
        .maybeSingle();
      if (updated.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'grade-publish-error', text: `Erreur réelle de publication evaluations : ${describeError(updated.error)}` }),
        ]));
        return;
      }
      const reread = await client
        .from('evaluations')
        .select('id, title, status')
        .eq('id', evaluationId)
        .maybeSingle();
      if (reread.error || !reread.data || reread.data.status !== 'published') {
        resultBox.append(createPanel([
          el('p', {
            className: 'status status-error',
            id: 'grade-publish-error',
            text: reread.error
              ? `Relecture evaluations refusée : ${describeError(reread.error)}`
              : `La relecture n’a pas confirmé published. Statut relu : ${reread.data?.status || 'aucune ligne'}. Aucun succès n’est simulé.`,
          }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'grade-publish-banner', text: `Évaluation relue en base : ${reread.data.title} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
    });
    body.append(createPanel([publishForm]));
  },
});
