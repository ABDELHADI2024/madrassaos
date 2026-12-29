import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canListSchoolStudents } from '../permissions.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function pickSchoolId(view) {
  const fromMembership = view.snapshot.schoolMemberships.find((row) => !row.status || row.status === 'active');
  if (fromMembership?.schoolId) return fromMembership.schoolId;
  const owned = view.snapshot.schools?.[0];
  return owned?.id ?? null;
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
      title: 'Élèves de l’établissement',
      body,
    });

    if (!canListSchoolStudents(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune liste n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', {
          className: 'status status-warn',
          text: 'Aucun identifiant d’établissement n’a pu être lu pour cette session. La liste students n’est pas interrogée.',
        }),
      ]));
      return;
    }

    body.append(el('p', { className: 'muted', text: `Lecture students pour l’établissement ${schoolId}.` }));

    const { data, error } = await client
      .from('students')
      .select('id, first_name, last_name, student_number, matricule, status, is_active, birth_date')
      .eq('school_id', schoolId)
      .order('last_name');

    if (error) {
      body.append(createPanel([
        el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(error)}` }),
      ]));
      return;
    }

    const rows = data ?? [];
    if (rows.length === 0) {
      body.append(createPanel([
        el('p', {
          className: 'status status-info',
          text: 'La requête a réussi et n’a retourné aucun élève visible pour cette session (table vide ou RLS).',
        }),
      ]));
      return;
    }

    const table = el('table', {}, [
      el('thead', {}, [
        el('tr', {}, [
          el('th', { text: 'Nom' }),
          el('th', { text: 'Prénom' }),
          el('th', { text: 'N° élève' }),
          el('th', { text: 'Matricule' }),
          el('th', { text: 'Statut' }),
        ]),
      ]),
      el('tbody', {}, rows.map((row) =>
        el('tr', {}, [
          el('td', { text: row.last_name ?? '' }),
          el('td', { text: row.first_name ?? '' }),
          el('td', { text: row.student_number ?? '' }),
          el('td', { text: row.matricule ?? '' }),
          el('td', { text: row.status ?? (row.is_active ? 'active' : 'inactif') }),
        ]),
      )),
    ]);

    body.append(createPanel([
      el('p', { text: `${rows.length} élève(s) lu(s) depuis students.` }),
      table,
    ]));
  },
});
