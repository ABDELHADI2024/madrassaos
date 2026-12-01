import { chromium, type FullConfig } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

async function globalSetup(config: FullConfig) {
  const { baseURL } = config.projects[0]?.use ?? {};
  const email = process.env.E2E_OWNER_EMAIL;
  const password = process.env.E2E_OWNER_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'E2E_OWNER_EMAIL et E2E_OWNER_PASSWORD doivent être définis dans .env.test.local'
    );
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // Aller sur la page de login
    await page.goto(`${baseURL}/auth/login`);
    await page.waitForLoadState('domcontentloaded');

    // Remplir le formulaire de connexion
    await page.fill('input[id="login-email"]', email);
    await page.fill('input[id="login-password"]', password);

    // Soumettre et attendre la navigation
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 45000 }),
      page.click('button[type="submit"]'),
    ]);

    // Vérifier l'URL actuelle
    let currentUrl = page.url();
    console.log(`URL après soumission : ${currentUrl}`);

    // Gérer le cas où on arrive sur /auth/continue (redirection serveur)
    if (currentUrl.includes('/auth/continue')) {
      await page.waitForNavigation({ waitUntil: 'networkidle', timeout: 30000 });
      currentUrl = page.url();
      console.log(`URL après /auth/continue : ${currentUrl}`);
    }

    // Vérifier d'abord si nous sommes déjà sur /school/dashboard (succès)
    if (currentUrl.includes('/school/dashboard')) {
      console.log('Authentification réussie — redirection vers /school/dashboard');
    } else {
      // Gérer le cas MFA : si une page de vérification MFA apparaît
      if (currentUrl.includes('/auth/mfa') || (await page.locator('text=code de vérification, text=Vérification, text=MFA').first().isVisible().catch(() => false))) {
        console.log('Page MFA détectée — enrôlement/verification requise');
        // Prendre une capture pour diagnostic
        const diagDir = path.join(__dirname, '..', 'reports', 'V5', 'screenshots', 'diagnostic');
        await fs.mkdirSync(diagDir, { recursive: true });
        await page.screenshot({ path: path.join(diagDir, 'mfa-page.png'), fullPage: true });
        throw new Error('MFA requis — intervention humaine nécessaire pour saisir le code TOTP');
      }

      // Prendre une capture pour diagnostic
      const diagDir = path.join(__dirname, '..', 'reports', 'V5', 'screenshots', 'diagnostic');
      await fs.mkdirSync(diagDir, { recursive: true });
      await page.screenshot({ path: path.join(diagDir, 'login-failure.png'), fullPage: true });
      throw new Error(`Échec de l'authentification : URL=${currentUrl} au lieu de /school/dashboard`);
    }

    // Sauvegarder l'état de session (cookies, localStorage) pour réutilisation
    const context = page.context();
    const storageState = await context.storageState();
    const storagePath = path.join(__dirname, '..', 'playwright', '.auth', 'owner.json');
    await fs.mkdirSync(path.dirname(storagePath), { recursive: true });
    await fs.writeFileSync(storagePath, JSON.stringify(storageState, null, 2));

    console.log(`Session authentifiée sauvegardée : ${storagePath}`);
  } finally {
    await browser.close();
  }
}

export default globalSetup;
