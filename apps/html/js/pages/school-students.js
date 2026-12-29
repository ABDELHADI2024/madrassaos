import { bootProtectedPage } from '../boot.js';
import { describeError } from '../errors.js';
import { canCreateSchoolStudent, canListSchoolStudents } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';
import { insertSchoolRow, rereadSchoolRow, updateSchoolRow } from '../live-table.js';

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
      currentPage: 'students',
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

    const listBox = el('div', { className: 'stack' });
    const linkBox = el('div', { className: 'stack', id: 'student-family-link-result' });
    body.append(listBox, linkBox);

    async function reloadStudents() {
      listBox.replaceChildren();
      const { data, error } = await client
        .from('students')
        .select('id, first_name, last_name, student_number, matricule, status, is_active, birth_date, user_id, parent_user_id')
        .eq('school_id', schoolId)
        .order('last_name');

      if (error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture students : ${describeError(error)}` }),
        ]));
        return [];
      }

      const rows = data ?? [];
      if (rows.length === 0) {
        listBox.append(createPanel([
          el('p', {
            className: 'status status-info',
            text: 'La requête a réussi et n’a retourné aucun élève visible pour cette session (table vide ou RLS).',
          }),
        ]));
        return [];
      }

      const table = el('table', {}, [
        el('thead', {}, [
          el('tr', {}, [
            el('th', { text: 'Nom' }),
            el('th', { text: 'Prénom' }),
            el('th', { text: 'N° élève' }),
            el('th', { text: 'Matricule' }),
            el('th', { text: 'Statut' }),
            el('th', { text: 'Parent' }),
            el('th', { text: 'Fiche Auth' }),
            el('th', { text: 'Id' }),
          ]),
        ]),
        el('tbody', {}, rows.map((row) =>
          el('tr', {}, [
            el('td', { text: row.last_name ?? '' }),
            el('td', { text: row.first_name ?? '' }),
            el('td', { text: row.student_number ?? '' }),
            el('td', { text: row.matricule ?? '' }),
            el('td', { text: row.status ?? (row.is_active ? 'active' : 'inactif') }),
            el('td', { text: row.parent_user_id ?? '' }),
            el('td', { text: row.user_id ?? '' }),
            el('td', { text: row.id }),
          ]),
        )),
      ]);

      listBox.append(createPanel([
        el('p', { text: `${rows.length} élève(s) lu(s) depuis students.` }),
        table,
      ]));
      return rows;
    }

    const rows = await reloadStudents();

    if (!canCreateSchoolStudent(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session ne peut pas lier une famille. Aucune écriture students n’est tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'student-family-link-form' }, [
      el('h2', { text: 'Lier une famille à un élève' }),
      el('p', { className: 'muted', text: 'Écriture students.parent_user_id / students.user_id et memberships parent/élève sous RLS. Les comptes Auth doivent déjà exister. Aucun lien n’est inventé.' }),
      el('label', { for: 'family_student_id', text: 'Élève' }),
      el('select', { id: 'family_student_id', name: 'student_id', required: 'required' }, rows.map((row) =>
        el('option', { value: row.id, text: `${row.last_name ?? ''} ${row.first_name ?? ''} · ${row.matricule ?? row.id}` }),
      )),
      el('label', { for: 'family_parent_user_id', text: 'Compte Auth parent' }),
      el('input', { id: 'family_parent_user_id', name: 'parent_user_id', type: 'text', required: 'required' }),
      el('label', { for: 'family_student_user_id', text: 'Compte Auth élève' }),
      el('input', { id: 'family_student_user_id', name: 'student_user_id', type: 'text', required: 'required' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Lier la famille sous RLS' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      linkBox.replaceChildren();
      const data = new FormData(form);
      const studentId = String(data.get('student_id') || '').trim();
      const parentUserId = String(data.get('parent_user_id') || '').trim();
      const studentUserId = String(data.get('student_user_id') || '').trim();
      if (!studentId || !parentUserId || !studentUserId) {
        linkBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Élève et comptes Auth parent/élève requis. Aucun identifiant n’est inventé.' }),
        ]));
        return;
      }

      const roles = await client.from('school_roles').select('id, code').eq('school_id', schoolId).in('code', ['parent', 'student']);
      if (roles.error) {
        linkBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture school_roles : ${describeError(roles.error)}` }),
        ]));
        return;
      }
      const parentRole = (roles.data ?? []).find((row) => row.code === 'parent');
      const studentRole = (roles.data ?? []).find((row) => row.code === 'student');
      if (!parentRole?.id || !studentRole?.id) {
        linkBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Les rôles parent et student n’ont pas été lus. Le membership n’est pas inventé.' }),
        ]));
        return;
      }

      const parentMembership = await insertSchoolRow(client, 'memberships', {
        school_id: schoolId,
        user_id: parentUserId,
        role_id: parentRole.id,
        status: 'active',
      }, 'id, user_id, role_id, status');
      if (parentMembership.error) {
        const existing = await client.from('memberships').select('id, user_id, role_id, status').eq('school_id', schoolId).eq('user_id', parentUserId).eq('role_id', parentRole.id).maybeSingle();
        if (existing.error || !existing.data?.id) {
          linkBox.append(createPanel([
            el('p', { className: 'status status-error', id: 'student-family-parent-membership-error', text: `Erreur réelle d’écriture memberships parent : ${describeError(parentMembership.error)}` }),
          ]));
          return;
        }
      }

      const studentMembership = await insertSchoolRow(client, 'memberships', {
        school_id: schoolId,
        user_id: studentUserId,
        role_id: studentRole.id,
        status: 'active',
      }, 'id, user_id, role_id, status');
      if (studentMembership.error) {
        const existing = await client.from('memberships').select('id, user_id, role_id, status').eq('school_id', schoolId).eq('user_id', studentUserId).eq('role_id', studentRole.id).maybeSingle();
        if (existing.error || !existing.data?.id) {
          linkBox.append(createPanel([
            el('p', { className: 'status status-error', id: 'student-family-student-membership-error', text: `Erreur réelle d’écriture memberships élève : ${describeError(studentMembership.error)}` }),
          ]));
          return;
        }
      }

      const updated = await updateSchoolRow(client, 'students', studentId, {
        parent_user_id: parentUserId,
        user_id: studentUserId,
      }, 'id, parent_user_id, user_id, first_name, last_name, matricule');
      if (updated.error || !updated.data) {
        linkBox.append(createPanel([
          el('p', { className: 'status status-error', id: 'student-family-link-error', text: `Erreur réelle de liaison students : ${describeError(updated.error)}` }),
        ]));
        return;
      }

      const reread = await rereadSchoolRow(client, 'students', 'id, parent_user_id, user_id, first_name, last_name, matricule', studentId);
      if (reread.error || !reread.data) {
        linkBox.append(createPanel([
          el('p', { className: 'status status-error', text: reread.error ? `Relecture students refusée : ${describeError(reread.error)}` : 'La relecture students n’a retourné aucune ligne. Aucun succès n’est simulé.' }),
        ]));
        return;
      }

      const guardian = await insertSchoolRow(client, 'guardian_relationships', {
        school_id: schoolId,
        student_id: studentId,
        guardian_user_id: parentUserId,
        relationship: 'legal_guardian',
        is_primary: true,
        is_active: true,
      }, 'id, student_id, guardian_user_id, relationship, is_active');

      const guardianRpc = await client.rpc('v1_link_guardian', {
        p_school_id: schoolId,
        p_student_id: studentId,
        p_guardian_user_id: parentUserId,
        p_relationship: 'legal_guardian',
        p_is_primary: true,
      });

      linkBox.append(createPanel([
        el('p', {
          className: 'status status-ok',
          id: 'student-family-link-banner',
          text: `Lien relu en base : élève ${reread.data.id} · parent ${reread.data.parent_user_id} · fiche ${reread.data.user_id} · ${reread.data.last_name} ${reread.data.first_name}`,
        }),
        el('p', {
          className: guardian.error ? 'status status-error' : 'status status-ok',
          id: 'student-family-guardian-insert',
          text: guardian.error
            ? `Insert guardian_relationships refusé : ${describeError(guardian.error)}`
            : `guardian_relationships relu : ${guardian.data?.id || 'aucune ligne'}`,
        }),
        el('p', {
          className: guardianRpc.error ? 'status status-error' : 'status status-ok',
          id: 'student-family-guardian-rpc',
          text: guardianRpc.error
            ? `RPC v1_link_guardian refusée : ${describeError(guardianRpc.error)}`
            : 'RPC v1_link_guardian a renvoyé une ligne. La lecture famille reste soumise à la RLS.',
        }),
      ]));
      await reloadStudents();
    });

    body.append(createPanel([form]));
  },
});
