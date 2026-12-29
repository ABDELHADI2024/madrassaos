import { bootLoginPage } from '../boot.js';
import { describeError } from '../errors.js';
import { renderStatus } from '../layout.js';
import { hrefForSpace, loadSessionView, signInWithPassword } from '../session.js';

const form = document.getElementById('login-form');
const status = document.getElementById('status');

bootLoginPage({
  async onReady({ client }) {
    renderStatus(status, 'info', 'Saisir un compte de la stack Supabase locale.');
    form.hidden = false;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const email = String(new FormData(form).get('email') || '').trim();
      const password = String(new FormData(form).get('password') || '');
      if (!email || !password) {
        renderStatus(status, 'warn', 'E-mail et mot de passe requis.');
        return;
      }
      renderStatus(status, 'info', 'Connexion en cours…');
      try {
        await signInWithPassword(client, email, password);
        const view = await loadSessionView(client);
        if (!view.user) {
          renderStatus(status, 'error', 'Auth a répondu sans utilisateur. Aucun succès simulé.');
          return;
        }
        if (!view.affiliated) {
          window.location.replace('./denied.html');
          return;
        }
        window.location.replace(hrefForSpace(view.defaultSpace));
      } catch (error) {
        renderStatus(status, 'error', describeError(error));
      }
    });
  },
});
