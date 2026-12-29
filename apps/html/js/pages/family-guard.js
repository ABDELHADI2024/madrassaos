export function denyFamilyRole(root, renderAppShell, createPanel, el, view, client, title, currentPage, message) {
  const body = el('div', { className: 'stack' }, [
    createPanel([
      el('p', { className: 'status status-warn', text: message }),
    ]),
  ]);
  renderAppShell({ root, view, currentSpace: 'family', client, title, body, currentPage });
}

export function studentsTable(el, rows) {
  return el('table', {}, [
    el('thead', {}, [
      el('tr', {}, [
        el('th', { text: 'Nom' }),
        el('th', { text: 'Prénom' }),
        el('th', { text: 'Matricule' }),
        el('th', { text: 'Statut' }),
      ]),
    ]),
    el('tbody', {}, rows.map((row) =>
      el('tr', {}, [
        el('td', { text: row.last_name ?? '' }),
        el('td', { text: row.first_name ?? '' }),
        el('td', { text: row.matricule ?? row.student_number ?? '' }),
        el('td', { text: row.status ?? '' }),
      ]),
    )),
  ]);
}
