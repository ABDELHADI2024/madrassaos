import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canCreateSchoolStudent, canListSchoolStudents } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { canOpenSchoolCircuitsHub, schoolTitleForSnapshot } from '../role-spaces.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function membershipPanel(view) {
  const memberships = view.snapshot.schoolMemberships || [];
  const body = [];
  if (memberships.length === 0) {
    body.push(el('p', { className: 'muted', text: 'Aucun membership école lu pour cette session.' }));
  } else {
    body.push(el('ul', { className: 'plain' }, memberships.map((row) =>
      el('li', {
        text: `${row.roleCode || 'rôle illisible'} · école ${row.schoolId} · statut ${row.status || 'inconnu'}`,
      }),
    )));
  }
  return createPanel([el('h2', { text: 'Appartenances lues' }), ...body]);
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
      title: schoolTitleForSnapshot(view.snapshot),
      body,
      currentPage: 'school',
    });

    body.append(createPanel([
      el('p', { text: 'Opérations scolaires. Les listes et créations lisent et écrivent students et classes sous RLS, sans jeu inventé.' }),
      el('p', {}, [
        el('a', { href: './school-students.html', text: 'Ouvrir la liste des élèves' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-classes.html', text: 'Ouvrir la liste des classes' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-life.html', text: 'Ouvrir la vie scolaire' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-grades.html', text: 'Ouvrir les notes' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-attendance.html', text: 'Ouvrir les absences' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-delegations.html', text: 'Ouvrir les délégations' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-finance.html', text: 'Ouvrir la finance scolaire' }),
        ...(canOpenSchoolCircuitsHub(view.snapshot)
          ? [el('span', { text: ' · ' }), el('a', { href: './school-circuits.html', text: 'Ouvrir les circuits métier' })]
          : []),
      ]),
    ]));
    body.append(membershipPanel(view));

    if (!canListSchoolStudents(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune écriture n’est tentée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', {
          className: 'status status-warn',
          text: 'Aucun identifiant d’établissement n’a pu être lu pour cette session. students n’est pas interrogée.',
        }),
      ]));
      return;
    }

    const resultBox = el('div', { className: 'stack' });
    body.append(resultBox);

    async function reloadCreated(studentId) {
      const reread = await client
        .from('students')
        .select('id, school_id, first_name, last_name, matricule, student_number, status')
        .eq('id', studentId)
        .maybeSingle();
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture students refusée : ${describeError(reread.error)}` }),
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
          text: `Ligne relue en base : ${reread.data.last_name} ${reread.data.first_name} · ${reread.data.matricule} · école ${reread.data.school_id} · id ${reread.data.id}`,
        }),
      ]));
    }

    if (!canCreateSchoolStudent(view.snapshot)) {
      body.append(createPanel([
        el('p', {
          className: 'status status-info',
          text: 'Cette session peut ouvrir l’établissement, sans rôle d’écriture students. Le formulaire de création n’est pas affiché.',
        }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'student-create-form' }, [
      el('h2', { text: 'Créer un élève' }),
      el('p', { className: 'muted', text: `Écriture students pour l’établissement ${schoolId}. En cas de refus RLS, l’erreur réelle est affichée.` }),
      el('label', { for: 'last_name', text: 'Nom' }),
      el('input', { id: 'last_name', name: 'last_name', type: 'text', required: 'required' }),
      el('label', { for: 'first_name', text: 'Prénom' }),
      el('input', { id: 'first_name', name: 'first_name', type: 'text', required: 'required' }),
      el('label', { for: 'matricule', text: 'Matricule' }),
      el('input', { id: 'matricule', name: 'matricule', type: 'text', required: 'required' }),
      el('label', { for: 'birth_date', text: 'Date de naissance' }),
      el('input', { id: 'birth_date', name: 'birth_date', type: 'date', min: '1990-01-01', max: '2100-12-31' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer l’élève' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const payload = {
        school_id: schoolId,
        last_name: String(data.get('last_name') || '').trim(),
        first_name: String(data.get('first_name') || '').trim(),
        matricule: String(data.get('matricule') || '').trim(),
        student_number: String(data.get('matricule') || '').trim(),
        birth_date: String(data.get('birth_date') || '').trim() || null,
        status: 'active',
        is_active: true,
      };
      if (!payload.last_name || !payload.first_name || !payload.matricule) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Nom, prénom et matricule sont requis.' }),
        ]));
        return;
      }

      const inserted = await client
        .from('students')
        .insert(payload)
        .select('id, school_id, first_name, last_name, matricule')
        .maybeSingle();

      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture students : ${describeError(inserted.error)}` }),
        ]));
        return;
      }
      if (!inserted.data?.id) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’insert n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      await reloadCreated(inserted.data.id);
    });

    body.append(createPanel([form]));
  },
});
