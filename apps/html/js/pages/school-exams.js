import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolLife } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { insertSchoolRow, loadSchoolRows, missingTableLabel, rereadSchoolRow } from '../live-table.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Examens',
      body,
      currentPage: 'exams',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun examen n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. exam_sessions n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-EXM : lecture et écriture exam_sessions pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-exam-result' });
    body.append(listBox, resultBox);

    async function reloadSessions() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'exam_sessions', 'id, name, type, level, status, starts_on, ends_on', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('exam_sessions') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture exam_sessions : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'exam_sessions' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis exam_sessions.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.name} · ${row.type} · ${row.status} · ${row.starts_on} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune session visible.' }),
      ]));
    }

    await reloadSessions();

    const years = await client.from('academic_years').select('id, name').eq('school_id', schoolId).order('name');
    if (years.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture academic_years : ${describeError(years.error)}` }),
      ]));
      return;
    }
    const yearRows = years.data ?? [];
    if (!yearRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune année scolaire lue. L’écriture exam_sessions n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-exam-session-form' }, [
      el('h2', { text: 'Créer une session d’examen' }),
      el('select', { name: 'academic_year_id', required: 'required' }, yearRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('input', { name: 'name', type: 'text', required: 'required', placeholder: 'Nom' }),
      el('select', { name: 'type', required: 'required' }, ['midterm', 'final', 'mock', 'standardized'].map((value) =>
        el('option', { value, text: value }),
      )),
      el('input', { name: 'level', type: 'text', required: 'required', value: '6A' }),
      el('input', { name: 'starts_on', type: 'date', required: 'required' }),
      el('input', { name: 'ends_on', type: 'date', required: 'required' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la session' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const inserted = await insertSchoolRow(client, 'exam_sessions', {
        school_id: schoolId,
        academic_year_id: String(data.get('academic_year_id') || ''),
        name: String(data.get('name') || '').trim(),
        type: String(data.get('type') || ''),
        level: String(data.get('level') || '').trim(),
        status: 'planned',
        starts_on: String(data.get('starts_on') || ''),
        ends_on: String(data.get('ends_on') || ''),
        created_by: view.user.id,
      }, 'id, name, type, status');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('exam_sessions') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-exam-error', text: `Erreur réelle d’écriture exam_sessions : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'exam_sessions', 'id, name, type, status', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture exam_sessions refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-exam-banner', text: `Session relue en base : ${reread.data.name} · ${reread.data.status} · id ${reread.data.id}` }),
      ]));
      await reloadSessions();
    });
    body.append(createPanel([form]));
  },
});
