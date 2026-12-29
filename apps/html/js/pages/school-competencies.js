import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { asLiveUuid, insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Compétences',
      body,
      currentPage: 'competencies',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune compétence n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. competency_assessments n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-CMP : lecture et écriture competency_assessments pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-competency-result' });
    body.append(listBox, resultBox);

    async function reloadCompetencies() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'competency_assessments', 'id, student_id, subject_id, term, competency_label, level', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('competency_assessments') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture competency_assessments : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'competency_assessments' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis competency_assessments.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.competency_label} · ${row.level} · ${row.term} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune compétence visible.' }),
      ]));
    }

    await reloadCompetencies();

    const [students, subjects] = await Promise.all([
      client.from('students').select('id, first_name, last_name').eq('school_id', schoolId).order('last_name'),
      client.from('subjects').select('id, name, code').eq('school_id', schoolId).order('name'),
    ]);
    if (students.error || subjects.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students/subjects : ${describeError(students.error || subjects.error)}` }),
      ]));
      return;
    }
    if (!(students.data ?? []).length || !(subjects.data ?? []).length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Élève ou matière absente. L’écriture competency_assessments n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-competency-form' }, [
      el('h2', { text: 'Évaluer une compétence' }),
      el('select', { name: 'student_id', required: 'required' }, (students.data ?? []).map((row) =>
        el('option', { value: row.id, text: `${row.last_name} ${row.first_name}` }),
      )),
      el('select', { name: 'subject_id', required: 'required' }, (subjects.data ?? []).map((row) =>
        el('option', { value: row.id, text: `${row.name} · ${row.code || ''}` }),
      )),
      el('input', { name: 'term', type: 'text', required: 'required', value: 'T1' }),
      el('input', { name: 'competency_label', type: 'text', required: 'required', placeholder: 'Libellé' }),
      el('select', { name: 'level', required: 'required' }, ['not_acquired', 'in_progress', 'acquired', 'mastered'].map((value) =>
        el('option', { value, text: value }),
      )),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la compétence' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const studentId = asLiveUuid(data.get('student_id'));
      const subjectId = asLiveUuid(data.get('subject_id'));
      if (!studentId || !subjectId) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'Élève ou matière sans uuid. L’écriture competency_assessments n’est pas tentée.' }),
        ]));
        return;
      }
      const inserted = await insertSchoolRow(client, 'competency_assessments', {
        school_id: schoolId,
        student_id: studentId,
        subject_id: subjectId,
        term: String(data.get('term') || '').trim(),
        competency_label: String(data.get('competency_label') || '').trim(),
        level: String(data.get('level') || '').trim(),
        assessed_by: view.user.id,
      }, 'id, competency_label, level, term');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('competency_assessments') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-competency-error', text: `Erreur réelle d’écriture competency_assessments : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'competency_assessments', 'id, competency_label, level, term', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture competency_assessments refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-competency-banner', text: `Compétence relue en base : ${reread.data.competency_label} · ${reread.data.level} · id ${reread.data.id}` }),
      ]));
      await reloadCompetencies();
    });
    body.append(createPanel([form]));
  },
});
