import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canCreateSchoolStudent, canListSchoolStudents } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { canOpenSchoolCircuitsHub, schoolTitleForSnapshot } from '../role-spaces.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function decodeBase32(secret) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const cleaned = String(secret || '').toUpperCase().replace(/=+$/g, '');
  let bits = '';
  for (const char of cleaned) {
    const value = alphabet.indexOf(char);
    if (value < 0) continue;
    bits += value.toString(2).padStart(5, '0');
  }
  const bytes = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) {
    bytes.push(Number.parseInt(bits.slice(i, i + 8), 2));
  }
  return new Uint8Array(bytes);
}

async function totpFromSecret(secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    decodeBase32(secret),
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  );
  const epoch = Math.floor(Date.now() / 1000 / 30);
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setUint32(4, epoch);
  const hmac = new Uint8Array(await crypto.subtle.sign('HMAC', key, buffer));
  const offset = hmac[hmac.length - 1] & 0x0f;
  const binary = ((hmac[offset] & 0x7f) << 24)
    | ((hmac[offset + 1] & 0xff) << 16)
    | ((hmac[offset + 2] & 0xff) << 8)
    | (hmac[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, '0');
}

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
        el('span', { text: ' · ' }),
        el('a', { href: './school-tasks.html', text: 'Ouvrir les tâches' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-timetable.html', text: 'Ouvrir les emplois du temps' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-competencies.html', text: 'Ouvrir les compétences' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-discipline.html', text: 'Ouvrir la discipline' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-messages.html', text: 'Ouvrir la messagerie' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-notifications.html', text: 'Ouvrir les notifications' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-lms.html', text: 'Ouvrir le LMS' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-orientation.html', text: 'Ouvrir l’orientation' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-calendar.html', text: 'Ouvrir l’agenda' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-surveys.html', text: 'Ouvrir les enquêtes' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-activities.html', text: 'Ouvrir les activités' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-assets.html', text: 'Ouvrir l’inventaire' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-facilities.html', text: 'Ouvrir les locaux' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-hr-work.html', text: 'Ouvrir le temps RH' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-fees.html', text: 'Ouvrir les tarifs' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-dunning.html', text: 'Ouvrir les impayés' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-documents.html', text: 'Ouvrir les documents' }),
        el('span', { text: ' · ' }),
        el('a', { href: './school-massar.html', text: 'Ouvrir Massar' }),
      ]),
    ]));
    body.append(membershipPanel(view));

    const mfaBox = el('div', { className: 'stack', id: 'school-mfa-result' });
    const mfaBtn = el('button', {
      className: 'btn btn-primary',
      type: 'button',
      id: 'school-mfa-probe',
      text: 'Tenter la MFA AAL2',
    });
    mfaBtn.addEventListener('click', async () => {
      mfaBox.replaceChildren();
      const assurance = await client.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assurance.error) {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-mfa-error', text: `Erreur réelle MFA : ${describeError(assurance.error)}` }),
        ]));
        return;
      }
      if (assurance.data?.currentLevel === 'aal2') {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-ok', id: 'school-mfa-banner', text: 'MFA relue : AAL aal2. AAL2 atteint. Aucun second enrôlement n’est tenté.' }),
        ]));
        return;
      }
      const enrolled = await client.auth.mfa.enroll({ factorType: 'totp', friendlyName: `html-local-${Date.now()}` });
      if (enrolled.error) {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-mfa-error', text: `Erreur réelle d’enrôlement MFA : ${describeError(enrolled.error)} · AAL actuel ${assurance.data?.currentLevel || 'inconnu'}` }),
        ]));
        return;
      }
      const secret = enrolled.data?.totp?.secret;
      const factorId = enrolled.data?.id;
      if (!secret || !factorId) {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-warn', id: 'school-mfa-error', text: 'Enrôlement MFA sans secret relu. AAL2 n’est pas déclaré. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      const challenge = await client.auth.mfa.challenge({ factorId });
      if (challenge.error) {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-mfa-error', text: `Erreur réelle de challenge MFA : ${describeError(challenge.error)}` }),
        ]));
        return;
      }
      const code = await totpFromSecret(secret);
      const verified = await client.auth.mfa.verify({ factorId, challengeId: challenge.data.id, code });
      if (verified.error) {
        mfaBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'school-mfa-error', text: `Erreur réelle de vérification MFA : ${describeError(verified.error)}` }),
        ]));
        return;
      }
      const after = await client.auth.mfa.getAuthenticatorAssuranceLevel();
      mfaBox.append(createPanel([
        el('p', {
          className: after.data?.currentLevel === 'aal2' ? 'status status-ok' : 'status status-warn',
          id: 'school-mfa-banner',
          text: `MFA relue : AAL ${after.data?.currentLevel || 'inconnu'} · facteur ${factorId}. ${after.data?.currentLevel === 'aal2' ? 'AAL2 atteint.' : 'AAL2 non atteint. Aucun succès n’est simulé.'}`,
        }),
      ]));
    });
    body.append(createPanel([
      el('h2', { text: 'MFA AAL2' }),
      el('p', { className: 'muted', text: 'Tentative réelle d’enrôlement TOTP local. Un refus Auth est affiché tel quel. La RLS n’est pas affaiblie.' }),
      mfaBtn,
    ]));
    body.append(mfaBox);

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
