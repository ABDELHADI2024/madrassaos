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
      title: 'Cahier de texte et devoirs',
      body,
      currentPage: 'homework',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucun devoir n’est inventé.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. homework_assignments n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Module PED-HOM : lecture et écriture homework_assignments pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Les 56 modules ne sont pas déclarés livrés.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack', id: 'school-homework-result' });
    body.append(listBox, resultBox);

    async function reloadHomework() {
      listBox.replaceChildren();
      const listed = await loadSchoolRows(client, 'homework_assignments', 'id, title, class_id, subject_id, due_at, is_published', schoolId, 'created_at');
      if (listed.missing) {
        listBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('homework_assignments') }),
        ]));
        return;
      }
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture homework_assignments : ${describeError(listed.error)}` }),
        ]));
        return;
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('h2', { text: 'homework_assignments' }),
        el('p', { text: `${rows.length} ligne(s) lue(s) depuis homework_assignments.` }),
        rows.length
          ? el('ul', { className: 'plain' }, rows.map((row) =>
              el('li', { text: `${row.title} · publié ${row.is_published ? 'oui' : 'non'} · id ${row.id}` }),
            ))
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucun devoir visible.' }),
      ]));
    }

    await reloadHomework();

    const [classes, subjects] = await Promise.all([
      client.from('classes').select('id, name, academic_year_id').eq('school_id', schoolId).order('name'),
      client.from('subjects').select('id, name, code').eq('school_id', schoolId).order('name'),
    ]);
    if (classes.error || subjects.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes/subjects : ${describeError(classes.error || subjects.error)}` }),
      ]));
      return;
    }
    if (!(classes.data ?? []).length || !(subjects.data ?? []).length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Classe ou matière absente. L’écriture homework_assignments n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'school-homework-form' }, [
      el('h2', { text: 'Publier un devoir' }),
      el('select', { name: 'class_id', required: 'required' }, (classes.data ?? []).map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('select', { name: 'subject_id', required: 'required' }, (subjects.data ?? []).map((row) =>
        el('option', { value: row.id, text: `${row.name} · ${row.code || ''}` }),
      )),
      el('input', { name: 'title', type: 'text', required: 'required', placeholder: 'Titre' }),
      el('input', { name: 'instructions', type: 'text', required: 'required', placeholder: 'Consigne' }),
      el('input', { name: 'due_at', type: 'datetime-local', required: 'required' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer le devoir' }),
    ]);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const due = String(data.get('due_at') || '');
      const selectedClass = (classes.data ?? []).find((row) => row.id === String(data.get('class_id') || ''));
      const inserted = await insertSchoolRow(client, 'homework_assignments', {
        school_id: schoolId,
        class_id: String(data.get('class_id') || ''),
        subject_id: String(data.get('subject_id') || ''),
        academic_year_id: selectedClass?.academic_year_id || null,
        teacher_user_id: view.user.id,
        title: String(data.get('title') || '').trim(),
        instructions: String(data.get('instructions') || '').trim(),
        due_at: due ? new Date(due).toISOString() : null,
        is_published: true,
      }, 'id, title, is_published');
      if (inserted.missing) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: missingTableLabel('homework_assignments') }),
        ]));
        return;
      }
      if (inserted.error || !inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-homework-error', text: `Erreur réelle d’écriture homework_assignments : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      const reread = await rereadSchoolRow(client, 'homework_assignments', 'id, title, is_published', inserted.data.id);
      if (reread.error || !reread.data) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture homework_assignments refusée : ${describeError(reread.error)}` : 'La relecture n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      resultBox.append(createPanel([
        el('p', { className: 'status status-ok', id: 'school-homework-banner', text: `Devoir relu en base : ${reread.data.title} · id ${reread.data.id}` }),
      ]));
      await reloadHomework();
    });
    body.append(createPanel([form]));
  },
});
