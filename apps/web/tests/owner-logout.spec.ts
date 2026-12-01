import { test, expect, type BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const STORAGE_STATE = path.join(__dirname, '..', 'playwright', '.auth', 'owner.json');
const SCREENSHOT_DIR = path.join(__dirname, '..', 'reports', 'V5', 'screenshots');

async function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function captureScreenshot(page: any, category: string, name: string) {
  const dir = path.join(SCREENSHOT_DIR, category);
  await ensureDir(dir);
  const filePath = path.join(dir, `${name}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  console.log(`Captured: ${category}/${name}.png`);
  return filePath;
}

async function verifyViewport(page: any, expectedWidth: number, expectedHeight: number) {
  const viewport = page.viewportSize();
  if (!viewport) {
    throw new Error('Viewport size not available');
  }
  console.log(`Viewport effectif : ${viewport.width}×${viewport.height} (attendu : ${expectedWidth}×${expectedHeight})`);
  expect(viewport.width).toBe(expectedWidth);
  expect(viewport.height).toBe(expectedHeight);
}

function isStorageStateAvailable(): boolean {
  return fs.existsSync(STORAGE_STATE) && fs.readFileSync(STORAGE_STATE, 'utf-8').length > 0;
}

// ============================================================================
// TEST 7 : Déconnexion (SESSION INDÉPENDANTE — fichier séparé pour ne pas
// invalider la session des autres tests)
// ============================================================================
test.describe('Recette Propriétaire — Test 7 : Déconnexion', () => {
  for (const [name, width, height] of [
    ['desktop', 1440, 900],
    ['laptop', 1366, 768],
    ['tablet', 768, 1024],
    ['mobile', 390, 844],
  ] as const) {
    test(`Déconnexion effective — ${name} (${width}×${height})`, async ({ browser }) => {
      if (!isStorageStateAvailable()) {
        test.skip(true, 'Session authentifiée non disponible (E2E_OWNER_PASSWORD manquant)');
        return;
      }

      // Créer un contexte indépendant avec la session propriétaire
      const context: BrowserContext = await browser.newContext({
        storageState: STORAGE_STATE,
        viewport: { width, height },
      });
      const page = await context.newPage();

      await verifyViewport(page, width, height);

      // Aller sur le dashboard propriétaire
      await page.goto('/school/dashboard');
      await page.waitForLoadState('networkidle');

      // Vérifier que nous sommes bien sur le dashboard
      await expect(page).toHaveURL(/\/school\/dashboard/);

      // Vérifier la présence du bouton de déconnexion dans la header
      const logoutButton = page.locator('button:has-text("Déconnexion")');
      await expect(logoutButton.first()).toBeVisible({ timeout: 10000 });

      // Cliquer sur Déconnexion
      await logoutButton.first().click();

      // Vérifier la redirection vers /auth/login
      await page.waitForURL('**/auth/login', { timeout: 15000 });
      await expect(page).toHaveURL(/\/auth\/login/);

      // Vérifier qu'une route protégée n'est plus accessible après déconnexion
      await page.goto('/school/dashboard');
      await page.waitForLoadState('networkidle', { timeout: 10000 });
      // Doit être redirigé vers /auth/login car plus authentifié
      await expect(page).toHaveURL(/\/auth\/login/);

      await captureScreenshot(page, 'owner-test-7', `deconnexion-${width}x${height}`);

      await context.close();
    });
  }
});
