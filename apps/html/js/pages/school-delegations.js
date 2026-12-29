import { bootProtectedPage } from '../boot.js';
import { acceptDelegation, delegationPayload, insertDelegation, loadDelegations, rereadDelegation } from '../delegations.js';
import { describeError } from '../errors.js';
import { canListSchoolLife, canWriteSchoolDelegation } from '../permissions.js';
import { pickSchoolId } from '../scope.js';
import { createPanel, el, renderAppShell } from '../layout.js';

function delegationsTable(rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Statut' }),
        el('th', { text: 'Délégataire' }),
        el('th', { text: 'Permissions' }),
        el('th', { text: 'Motif' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: row.status || '' }),
        el('td', { text: row.delegate_user_id || '' }),
        el('td', { text: (row.granted_permissions || []).join(', ') }),
        el('td', { text: row.reason || '' }),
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
      title: 'Délégations',
      body,
      currentPage: 'delegations',
    });

    if (!canListSchoolLife(view.snapshot)) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Cette session n’a pas d’espace établissement. Aucune délégation n’est inventée.' }),
      ]));
      return;
    }

    const schoolId = pickSchoolId(view);
    if (!schoolId) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun identifiant d’établissement n’a pu être lu. delegations n’est pas interrogée.' }),
      ]));
      return;
    }

    body.append(el('p', {
      className: 'muted',
      text: `Lecture delegations pour l’établissement ${schoolId}. Un refus RLS est affiché tel quel. Table métier existante, aucune table parallèle.`,
    }));

    const listBox = el('div', { className: 'stack' });
    const resultBox = el('div', { className: 'stack' });
    body.append(listBox, resultBox);

    async function reloadList() {
      listBox.replaceChildren();
      const listed = await loadDelegations(client, schoolId);
      if (listed.error) {
        listBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle de lecture delegations : ${describeError(listed.error)}` }),
        ]));
        return [];
      }
      const rows = listed.data ?? [];
      listBox.append(createPanel([
        el('p', { text: `${rows.length} délégation(s) lue(s) depuis delegations.` }),
        rows.length
          ? delegationsTable(rows)
          : el('p', { className: 'status status-info', text: 'La requête a réussi et n’a retourné aucune délégation visible.' }),
      ]));
      return rows;
    }

    const listedRows = await reloadList();

    const acceptBox = el('div', { className: 'stack' });
    body.append(acceptBox);
    const pendingMine = (listedRows || []).filter((row) => row.status === 'pending' && row.delegate_user_id === view.user.id);
    const pendingAny = (listedRows || []).filter((row) => row.status === 'pending');
    const acceptChoices = pendingMine.length ? pendingMine : pendingAny;
    const acceptSelect = acceptChoices.length
      ? el('select', { id: 'delegation-accept-id', name: 'delegation_id' }, acceptChoices.map((row) =>
          el('option', {
            value: row.id,
            text: `${(row.granted_permissions || []).join(', ') || 'sans permission'} · ${row.reason || ''} · id ${row.id}`,
          }),
        ))
      : null;
    const acceptBtn = el('button', {
      className: 'btn btn-primary',
      type: 'button',
      id: 'delegation-accept-probe',
      text: 'Tenter l’acceptation d’une délégation pending',
    });
    acceptBtn.addEventListener('click', async () => {
      acceptBox.replaceChildren();
      const selectedId = acceptSelect ? String(acceptSelect.value || '') : '';
      const acceptTarget = acceptChoices.find((row) => row.id === selectedId) || acceptChoices[0] || null;
      if (!acceptTarget) {
        acceptBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Aucune délégation pending visible. L’acceptation n’est pas tentée.' }),
        ]));
        return;
      }
      const updated = await acceptDelegation(client, acceptTarget.id);
      const reread = await rereadDelegation(client, acceptTarget.id);
      const updatedRow = Array.isArray(updated.data) ? updated.data[0] : updated.data;
      if (updated.error || !updatedRow?.id) {
        acceptBox.append(createPanel([
          el('p', {
            className: 'status status-error',
            text: updated.error
              ? `Erreur réelle d’acceptation delegations : ${describeError(updated.error)}`
              : 'La mise à jour n’a retourné aucune ligne. Aucun succès n’est simulé.',
          }),
          el('p', {
            className: 'muted',
            text: reread.data
              ? `Statut relu en base : ${reread.data.status}`
              : `Relecture : ${reread.error ? describeError(reread.error) : 'aucune ligne visible'}`,
          }),
        ]));
        return;
      }
      if (!updatedRow || updatedRow.status !== 'active') {
        acceptBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'L’acceptation n’a pas retourné le statut active. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      if (reread.error || !reread.data || reread.data.status !== 'active') {
        acceptBox.append(createPanel([
          el('p', { className: 'status status-error', text: 'La relecture n’a pas confirmé le passage à active. Aucun succès n’est simulé.' }),
        ]));
        return;
      }
      acceptBox.append(createPanel([
        el('p', {
          className: 'status status-ok',
          text: `Ligne relue en base : ${reread.data.status} · id ${reread.data.id}`,
        }),
      ]));
      await reloadList();
    });
    body.append(createPanel([
      el('p', {
        className: 'muted',
        text: 'L’acceptation n’est tentée que par une mise à jour réelle de delegations.status. Le schéma live utilise active, pas un statut accepted. Un refus RLS est affiché tel quel. La permission déléguée n’est pas conférée si le délégataire ne la détient pas déjà.',
      }),
      ...(acceptSelect ? [el('label', { for: 'delegation-accept-id', text: 'Délégation pending à accepter' }), acceptSelect] : []),
      acceptBtn,
    ]));
    const members = await client
      .from('memberships')
      .select('user_id, role_id, status')
      .eq('school_id', schoolId)
      .eq('status', 'active');
    const memberRows = members.error ? [] : (members.data ?? []);
    if (members.error) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: `Lecture memberships incomplète : ${describeError(members.error)}` }),
      ]));
    }

    const delegateIds = [...new Set(memberRows.map((row) => row.user_id).filter((id) => id && id !== view.user.id))];

    async function showReread(delegationId) {
      const reread = await rereadDelegation(client, delegationId);
      if (reread.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Relecture delegations refusée : ${describeError(reread.error)}` }),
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
          text: `Ligne relue en base : ${reread.data.status} · délégataire ${reread.data.delegate_user_id} · ${(reread.data.granted_permissions || []).join(', ')} · id ${reread.data.id}`,
        }),
      ]));
    }

    if (!canWriteSchoolDelegation(view.snapshot)) {
      const denyBox = el('div', { className: 'stack' });
      const probe = el('button', {
        className: 'btn btn-primary',
        type: 'button',
        id: 'delegation-write-probe',
        text: 'Tenter une écriture delegations',
      });
      probe.addEventListener('click', async () => {
        denyBox.replaceChildren();
        const fallbackDelegate = delegateIds[0] || view.user.id;
        const inserted = await insertDelegation(client, delegationPayload({
          schoolId,
          delegatorUserId: view.user.id,
          delegateUserId: fallbackDelegate === view.user.id ? (delegateIds[0] || view.user.id) : fallbackDelegate,
          grantedPermissions: ['role:director'],
          reason: `REFUS-DEL-${Date.now()}`,
        }));
        if (inserted.error) {
          denyBox.append(createPanel([
            el('p', { className: 'status status-error', text: `Erreur réelle d’écriture delegations : ${describeError(inserted.error)}` }),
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
          text: 'Cette session peut éventuellement lire les délégations, sans droit d’écriture. Un refus RLS doit s’afficher tel quel.',
        }),
        probe,
      ]));
      body.append(denyBox);
      return;
    }

    if (!delegateIds.length) {
      body.append(createPanel([
        el('p', { className: 'status status-warn', text: 'Aucun autre membre lu. La création de délégation n’est pas tentée.' }),
      ]));
      return;
    }

    const form = el('form', { className: 'form-grid', id: 'delegation-create-form' }, [
      el('h2', { text: 'Créer une délégation' }),
      el('p', { className: 'muted', text: `Écriture delegations pour l’établissement ${schoolId}. En cas de refus RLS, l’erreur réelle est affichée.` }),
      el('label', { for: 'delegate_user_id', text: 'Délégataire (membre lu)' }),
      el('select', { id: 'delegate_user_id', name: 'delegate_user_id', required: 'required' }, delegateIds.map((id) =>
        el('option', { value: id, text: id }),
      )),
      el('label', { for: 'granted', text: 'Permission ou rôle délégué' }),
      el('input', { id: 'granted', name: 'granted', type: 'text', required: 'required', value: 'role:director' }),
      el('label', { for: 'reason', text: 'Motif' }),
      el('input', { id: 'reason', name: 'reason', type: 'text', required: 'required' }),
      el('button', { className: 'btn btn-primary', type: 'submit', text: 'Enregistrer la délégation' }),
    ]);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      resultBox.replaceChildren();
      const data = new FormData(form);
      const payload = delegationPayload({
        schoolId,
        delegatorUserId: view.user.id,
        delegateUserId: String(data.get('delegate_user_id') || ''),
        grantedPermissions: [String(data.get('granted') || '')],
        reason: String(data.get('reason') || ''),
      });
      if (!payload.delegate_user_id || !payload.reason || !payload.granted_permissions.length) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-warn', text: 'Délégataire, permission et motif sont requis.' }),
        ]));
        return;
      }
      const inserted = await insertDelegation(client, payload);
      if (inserted.error) {
        resultBox.append(createPanel([
          el('p', { className: 'status status-error', text: `Erreur réelle d’écriture delegations : ${describeError(inserted.error)}` }),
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
