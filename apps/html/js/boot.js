import { readBrowserConfig } from './config-guard.js';
import { createDataClient, probeLocalAuth } from './data-client.js';
import { describeError } from './errors.js';
import { renderStatus } from './layout.js';
import { hrefForSpace, loadSessionView, requireSession } from './session.js';

export async function bootProtectedPage({ space, onReady }) {
  const root = document.getElementById('app');
  const status = document.getElementById('status') || root;
  renderStatus(status, 'info', 'Chargement de la session…');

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

  let client;
  try {
    client = createDataClient({ url: config.url, anonKey: config.anonKey });
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
    return;
  }

  try {
    const gate = await requireSession(client, { space });
    if (gate.redirect) {
      window.location.replace(gate.redirect);
      return;
    }
    await onReady({ client, view: gate.view, root, config });
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
  }
}

export async function bootLoginPage({ onReady }) {
  const status = document.getElementById('status');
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
  let client;
  try {
    client = createDataClient({ url: config.url, anonKey: config.anonKey });
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
    return;
  }
  try {
    const view = await loadSessionView(client);
    if (view.user && view.affiliated && view.defaultSpace) {
      window.location.replace(hrefForSpace(view.defaultSpace));
      return;
    }
    if (view.user && !view.affiliated) {
      window.location.replace('./denied.html');
      return;
    }
    await onReady({ client, config, status });
  } catch (error) {
    renderStatus(status, 'error', describeError(error));
  }
}
