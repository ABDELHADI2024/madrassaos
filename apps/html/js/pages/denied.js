import { readBrowserConfig } from '../config-guard.js';
import { createDataClient, probeLocalAuth } from '../data-client.js';
import { describeError } from '../errors.js';
import { renderStatus } from '../layout.js';
import { loadSessionView, signOut } from '../session.js';

const status = document.getElementById('status');
const details = document.getElementById('details');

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
    if (view.affiliated) {
      window.location.replace('./index.html');
      return;
    }
    renderStatus(status, 'warn', 'Accès refusé : session valide, aucune appartenance lisible.');
    details.hidden = false;
    details.textContent = `Utilisateur ${view.user.email || view.user.id}. Aucun membership actif, aucun rôle groupe, aucune administration plateforme.`;
    document.getElementById('logout').hidden = false;
    document.getElementById('logout').addEventListener('click', async () => {
      try {
        await signOut(client);
        window.location.replace('./login.html');
      } catch (error) {
        renderStatus(status, 'error', describeError(error));
      }
    });
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
  }
}

main();
