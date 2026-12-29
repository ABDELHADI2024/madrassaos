import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { evaluationPayload, insertEvaluation, loadEvaluations, rereadEvaluation } from '../evaluations.js';
import { canListSchoolLife, canWriteSchoolEvaluation } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function evaluationsTable(rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Titre' }),
        el('th', { text: 'Classe' }),
        el('th', { text: 'Date' }),
        el('th', { text: 'Statut' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: row.title || '' }),
        el('td', { text: row.class_id || '' }),
        el('td', { text: row.evaluation_date || '' }),
        el('td', { text: row.status || '' }),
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
      title: 'Vie scolaire — évaluations',
      body,
      currentPage: 'life',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune évaluation n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. evaluations n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Lecture evaluations pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Table métier existante, aucune table parallèle.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    async function reloadList() {
      listBox.replaceChildren();
      const listed = await loadEvaluations(client, schoolId);
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture evaluations : ${describeError(listed.error)}` }),
        ]));
        return [];
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('p', { text: `${rows.length} évaluation(s) lue(s) depuis evaluations.` }),
        rows.length
          ? evaluationsTable(rows)
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune évaluation visible.' }),
      ]));
      return rows;
    }

    await reloadList();

    const classes = await client
      .from('classes')
      .select('id, name, academic_year_id')
      .eq('school_id', schoolId)
      .order('name');
    if (classes.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes : ${describeError(classes.error)}` }),
      ]));
      return;
    }
    const classRows = classes.data ?? [];

    async function showReread(evaluationId) {
      const reread = await rereadEvaluation(client, evaluationId);
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture evaluations refusée : ${describeError(reread.error)}` }),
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
          text: `Ligne relue en base : ${reread.data.title} · classe ${reread.data.class_id} · école ${reread.data.school_id} · id ${reread.data.id}`,
        }),
      ]));
    }

    if (!canWriteSchoolEvaluation(view.snapshot)) {
      const denyBox = el('div', { className: 'stack' });
      const probe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'evaluation-write-probe',
        text: 'Tenter une écriture evaluations',
      });
      probe.addEventListener('click', async () => {
        denyBox.replaceChildren();
        if (!classRows.length) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-warn', text: 'Aucune classe lue. L’écriture n’est pas tentée.' }),
          ]));
          return;
        }
        const inserted = await insertEvaluation(client, evaluationPayload({
          schoolId,
          classId: classRows[0].id,
          academicYearId: classRows[0].academic_year_id,
          title: `REFUS-EVAL-${Date.now()}`,
          teacherUserId: view.user.id,
        }));
        if (inserted.error) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture evaluations : ${describeError(inserted.error)}` }),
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
          text: 'Cette session peut éventuellement lire les évaluations, sans rôle d’écriture. Un refus RLS doit s’afficher tel quel.',
        }),
        probe,
      ]));
      body.append(denyBox);
      return;
    }

    if (!classRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune classe lue. La création d’évaluation n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'evaluation-create-form' }, [
      el('h2', { text: 'Créer une évaluation' }),
      el('p', { className: 'muted', text: `Écriture evaluations pour l’établissement ${schoolId}. En cas de refus RLS, l’erreur réelle est affichée.` }),
      el('label', { for: 'title', text: 'Titre' }),
      el('input', { id: 'title', name: 'title', type: 'text', required: 'required' }),
      el('label', { for: 'class_id', text: 'Classe' }),
      el('select', { id: 'class_id', name: 'class_id', required: 'required' }, classRows.map((row) =>
        el('option', { value: row.id, text: row.name }),
      )),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’évaluation' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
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
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Titre et classe sont requis.' }),
        ]));
        return;
      }
      const inserted = await insertEvaluation(client, payload);
      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture evaluations : ${describeError(inserted.error)}` }),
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
  },
});
