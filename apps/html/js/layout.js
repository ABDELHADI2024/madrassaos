import { SPACE_HREFS, SPACE_LABELS } from './roles.js';
import { signOut } from './session.js';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value !== undefined && value !== null) node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child == null) continue;
    node.append(child);
  }
  return node;
}

export function renderStatus(target, kind, message) {
  target.replaceChildren();
  target.append(el('p', { className: `status status-${kind}`, text: message }));
}

export function renderAppShell({ root, view, currentSpace, client, title, body }) {
  const header = el('header', { className: 'app-header' }, [
    el('div', { className: 'brand' }, [
      el('strong', { text: 'SMS PRO' }),
      el('span', { className: 'muted', text: 'Socle HTML local' }),
    ]),
    el('nav', { className: 'space-nav', 'aria-label': 'Espaces' }, view.spaces.map((space) =>
      el('a', {
        href: SPACE_HREFS[space],
        className: space === currentSpace ? 'active' : '',
        text: SPACE_LABELS[space],
      }),
    )),
    el('div', { className: 'session-meta' }, [
      el('span', { text: view.snapshot.profile?.full_name || view.user.email || view.user.id }),
      el('button', {
        type: 'button',
        className: 'btn btn-ghost',
        text: 'Déconnexion',
        onClick: async () => {
          try {
            await signOut(client);
            window.location.href = './login.html';
          } catch (error) {
            window.alert(error.message);
          }
        },
      }),
    ]),
  ]);

  const roles = el('p', { className: 'roles-line' }, [
    el('span', { className: 'muted', text: 'Rôles cumulés : ' }),
    el('span', { text: view.roles.length ? view.roles.join(', ') : 'aucun code lu' }),
  ]);

  const main = el('main', { className: 'app-main' }, [
    el('h1', { text: title }),
    roles,
    body,
  ]);

  root.replaceChildren(header, main);
}

export function createPanel(children) {
  return el('section', { className: 'panel' }, children);
}

export { el };
