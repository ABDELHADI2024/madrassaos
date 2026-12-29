import { readBrowserConfig } from '../config-guard.js';
import { createDataClient, probeLocalAuth } from '../data-client.js';
import { describeError } from '../errors.js';
import { renderStatus } from '../layout.js';
import { hrefForSpace, loadSessionView, signOut } from '../session.js';

const status = document.getElementById('status');
const details = document.getElementById('details');

function spaceDenied() {
  return new URLSearchParams(window.location.search).get('reason') === 'space';
}

async function main() {
  const config = readBrowserConfig();
  if (!config.ok) {
    renderStatus(status, 'error', config.error);
    return;
  }
  const probe = await probeLocalAuth(config.url);
  if (!probe.reachable) {
    renderStatus(status, 'error', probe.error);
    return;
  }
  try {
    const client = createDataClient({ url: config.url, anonKey: config.anonKey });
    const view = await loadSessionView(client);
    if (!view.user) {
      window.location.replace('./login.html');
      return;
    }
    if (view.affiliated && !spaceDenied()) {
      window.location.replace('./index.html');
      return;
    }
    if (view.affiliated && spaceDenied()) {
      renderStatus(status, 'warn', 'Accès refusé : cette session n’a pas l’espace demandé.');
      details.hidden = false;
      details.textContent = `Utilisateur ${view.user.email || view.user.id}. Espaces autorisés : ${view.spaces.join(', ') || 'aucun'}.`;
    } else {
      renderStatus(status, 'warn', 'Accès refusé : session valide, aucune appartenance lisible.');
      details.hidden = false;
      details.textContent = `Utilisateur ${view.user.email || view.user.id}. Aucun membership actif, aucun rôle groupe, aucune administration plateforme.`;
    }
    document.getElementById('logout').hidden = false;
    document.getElementById('logout').addEventListener('click', async () => {
      try {
        await signOut(client);
        window.location.replace('./login.html');
      } catch (error) {
        renderStatus(status, 'error', describeError(error));
      }
    });
    if (view.affiliated && view.defaultSpace) {
      const link = document.createElement('p');
      const anchor = document.createElement('a');
      anchor.href = hrefForSpace(view.defaultSpace);
      anchor.textContent = 'Retour à l’espace autorisé';
      link.append(anchor);
      details.after(link);
    }
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
  }
}

main();
