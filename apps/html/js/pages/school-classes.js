import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canCreateSchoolClass, canListSchoolClasses } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';

bootProtectedPage({
  space: 'school',
  async onReady({ client, view, root }) {
    const body = el('div', { className: 'stack' });
    renderAppShell({
      root,
      view,
      currentSpace: 'school',
      client,
      title: 'Classes de l’établissement',
      body,
      currentPage: 'classes',
    });

    if (!canListSchoolClasses(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune liste n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. classes n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', { className: 'muted', text: `Lecture classes pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel.` }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    async function reloadList() {
      listBox.replaceChildren();
      const { data, error } = await client
        .from('classes')
        .select('id, school_id, name, level, level_name, academic_year, academic_year_id, capacity')
        .eq('school_id', schoolId)
        .order('name');
      if (error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture classes : ${describeError(error)}` }),
        ]));
        return [];
      }
      const rows = data ?? [];
      if (!rows.length) {
        listBox.append(createPanel([
          el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune classe visible pour cette session.' }),
        ]));
        return rows;
      }
      const table = el('table', {}, [
        el('thead', {}, [
          el('tr', {}, [
            el('th', { text: 'Nom' }),
            el('th', { text: 'Niveau' }),
            el('th', { text: 'Année' }),
            el('th', { text: 'Capacité' }),
          ]),
        ]),
        el('tbody', {}, rows.map((row) =>
          el('tr', {}, [
            el('td', { text: row.name ?? '' }),
            el('td', { text: row.level_name || row.level || '' }),
            el('td', { text: row.academic_year ?? '' }),
            el('td', { text: row.capacity == null ? '' : String(row.capacity) }),
          ]),
        )),
      ]);
      listBox.append(createPanel([
        el('p', { text: `${rows.length} classe(s) lue(s) depuis classes.` }),
        table,
      ]));
      return rows;
    }

    await reloadList();

    if (!canCreateSchoolClass(view.snapshot)) {
      const denyBox = el('div', { className: 'stack' });
      const probe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'class-write-probe',
        text: 'Tenter une écriture classes',
      });
      probe.addEventListener('click', async () => {
        denyBox.replaceChildren();
        const year = await client
          .from('academic_years')
          .select('id, name')
          .eq('school_id', schoolId)
          .limit(1)
          .maybeSingle();
        const inserted = await client.from('classes').insert({
          school_id: schoolId,
          name: `REFUS-${Date.now()}`,
          level: 'college',
          academic_year: year.data?.name || '2026-2027',
          academic_year_id: year.data?.id || null,
          capacity: 30,
        });
        if (inserted.error) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture classes : ${describeError(inserted.error)}` }),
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
          text: 'Cette session peut éventuellement lire les classes, sans rôle d’écriture. Un refus RLS doit s’afficher tel quel.',
        }),
        probe,
      ]));
      body.append(denyBox);
      return;
    }

    const years = await client
      .from('academic_years')
      .select('id, name, status, school_id')
      .eq('school_id', schoolId)
      .order('name');
    if (years.error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture academic_years : ${describeError(years.error)}` }),
      ]));
      return;
    }
    const yearRows = years.data ?? [];
    if (!yearRows.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucune année scolaire lue. La création de classe n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'class-create-form' }, [
      el('h2', { text: 'Créer une classe' }),
      el('p', { className: 'muted', text: `Écriture classes pour l’établissement ${schoolId}. En cas de refus RLS, l’erreur réelle est affichée.` }),
      el('label', { for: 'name', text: 'Nom' }),
      el('input', { id: 'name', name: 'name', type: 'text', required: 'required' }),
      el('label', { for: 'level_name', text: 'Niveau' }),
      el('input', { id: 'level_name', name: 'level_name', type: 'text', required: 'required' }),
      el('label', { for: 'academic_year_id', text: 'Année scolaire' }),
      el('select', { id: 'academic_year_id', name: 'academic_year_id', required: 'required' }, yearRows.map((year) =>
        el('option', { value: year.id, text: `${year.name} (${year.status})` }),
      )),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la classe' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const yearId = String(data.get('academic_year_id') || '');
      const year = yearRows.find((row) => row.id === yearId);
      const payload = {
        school_id: schoolId,
        name: String(data.get('name') || '').trim(),
        level: 'college',
        level_name: String(data.get('level_name') || '').trim(),
        academic_year: year?.name || '2026-2027',
        academic_year_id: yearId || null,
        capacity: 30,
      };
      if (!payload.name || !payload.level_name || !payload.academic_year_id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Nom, niveau et année scolaire sont requis.' }),
        ]));
        return;
      }

      const inserted = await client
        .from('classes')
        .insert(payload)
        .select('id, school_id, name, academic_year_id')
        .maybeSingle();

      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture classes : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      if (!inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }

      const reread = await client
        .from('classes')
        .select('id, school_id, name, level_name, academic_year, academic_year_id')
        .eq('id', inserted.data.id)
        .maybeSingle();
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture classes refusée : ${describeError(reread.error)}` }),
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
          text: `Ligne relue en base : ${reread.data.name} · ${reread.data.level_name || ''} · école ${reread.data.school_id} · id ${reread.data.id}`,
        }),
      ]));
      await reloadList();
    });

    body.append(createPanel([form]));
  },
});
