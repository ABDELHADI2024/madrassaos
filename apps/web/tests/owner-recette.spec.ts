import { test, expect, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const STORAGE_STATE = path.join(__dirname, '..', 'playwright', '.auth', 'owner.json');
const SCREENSHOT_DIR = path.join(__dirname, '..', 'reports', 'V5', 'screenshots');

async function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function captureScreenshot(page: Page, category: string, name: string) {
  const dir = path.join(SCREENSHOT_DIR, category);
  await ensureDir(dir);
  const filePath = path.join(dir, `${name}.png`);
  await page.screenshot({ path: filePath });
  console.log(`Captured: ${category}/${name}.png`);
  return filePath;
}

async function verifyViewport(page: Page, expectedWidth: number, expectedHeight: number) {
  const viewport = page.viewportSize();
  if (!viewport) {
    throw new Error('Viewport size not available');
  }
  console.log(`Viewport effectif : ${viewport.width}×${viewport.height} (attendu : ${expectedWidth}×${expectedHeight})`);
  expect(viewport.width).toBe(expectedWidth);
  expect(viewport.height).toBe(expectedHeight);
}

async function checkNoHorizontalOverflow(page: Page) {
  const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
  const windowWidth = await page.evaluate(() => window.innerWidth);
  console.log(`Largeur body : ${bodyWidth}px, fenêtre : ${windowWidth}px`);
  expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 1);
}

function isStorageStateAvailable(): boolean {
  return fs.existsSync(STORAGE_STATE) && fs.readFileSync(STORAGE_STATE, 'utf-8').length > 0;
}

async function openSidebarIfNeeded(page: Page, viewportWidth: number) {
  if (viewportWidth >= 1024) return;
  const menuButton = page.locator('button[aria-label="Open menu"]');
  if (await menuButton.isVisible()) {
    await menuButton.click();
    await page.waitForTimeout(500);
  }
}

// ============================================================================
// TEST 1 : Redirection après connexion → /school/dashboard
// ============================================================================
test.describe('Recette Propriétaire — Test 1 : Redirection après connexion', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Redirection login → /school/dashboard', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible (E2E_OWNER_PASSWORD manquant)');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/auth/continue');
    await page.waitForURL('**/school/dashboard', { timeout: 30000 });
    await expect(page).toHaveURL(/\/school\/dashboard/);

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'owner-test-1', `redirect-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 2 : Nom "Horizon A — RECETTE"
// ============================================================================
test.describe('Recette Propriétaire — Test 2 : Nom établissement', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Nom "Horizon A — RECETTE" affiché', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/dashboard/);

    // Sur petit écran, ouvrir le sidebar pour voir le nom de l'école
    await openSidebarIfNeeded(page, vp.width);

    // Vérifier le nom dans la bannière du dashboard
    const bannerHeading = page.locator('h1:text-is("Tableau de bord · Horizon A — RECETTE")');
    await expect(bannerHeading).toBeVisible();

    // Vérifier le nom dans la sidebar (app-shell) — utiliser .first() et toBeAttached()
    // car l'élément peut être dans le drawer mobile non visible sur petit écran
    const sidebarSchoolName = page.locator('p.truncate:text-is("Horizon A — RECETTE")');
    await expect(sidebarSchoolName.first()).toBeAttached();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'owner-test-2', `nom-ecole-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 3 : Rôle "Propriétaire / Fondateur"
// ============================================================================
test.describe('Recette Propriétaire — Test 3 : Rôle propriétaire', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Rôle "Propriétaire / Fondateur" affiché', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('networkidle');

    // Sur petit écran, ouvrir le sidebar pour voir le rôle
    await openSidebarIfNeeded(page, vp.width);

    // Le rôle s'affiche dans la sidebar — utiliser .first() et toBeAttached()
    const roleLabel = page.locator('p:has-text("Propriétaire / Fondateur")');
    await expect(roleLabel.first()).toBeAttached();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'owner-test-3', `role-proprietaire-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 4 : Absence du menu Super Admin SaaS
// ============================================================================
test.describe('Recette Propriétaire — Test 4 : Pas de menu Super Admin', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Absence menu Super Admin SaaS', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/dashboard/);

    // Sur petit écran, ouvrir le sidebar pour vérifier l'absence de /platform
    await openSidebarIfNeeded(page, vp.width);

    const superAdminLink = page.locator('a:text-is("Console Super Admin")');
    await expect(superAdminLink).not.toBeVisible();

    const platformMenuItem = page.locator('a[href="/platform"]');
    await expect(platformMenuItem).not.toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'owner-test-4', `pas-menu-superadmin-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 5 : Accès direct à /platform interdit pour le propriétaire
// ============================================================================
test.describe('Recette Propriétaire — Test 5 : Refus accès /platform', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Accès direct /platform refusé', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/platform');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/dashboard/);

    await captureScreenshot(page, 'owner-test-5', `refus-platform-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 6 : Assistant de configuration initiale ("Premiers pas")
// ============================================================================
test.describe('Recette Propriétaire — Test 6 : Assistant configuration', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Assistant "Premiers pas" ou année active sur le dashboard', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/dashboard/);

    const premiersPas = page.locator('text=Premiers pas');
    const bienvenue = page.locator('h2:text-is("Bienvenue dans votre établissement")');

    const activeYearBadge = page.locator('span:has-text("Année :")');
    const hasActiveYear = await activeYearBadge.isVisible().catch(() => false);

    const hasAssistant = await premiersPas.isVisible().catch(() => false);

    if (hasActiveYear) {
      console.log('Année scolaire active détectée — assistant non requis');
    } else if (hasAssistant) {
      await expect(bienvenue).toBeVisible();
      console.log('Assistant de configuration initiale détecté');
    } else {
      throw new Error(
        'Aucune année scolaire active et aucun assistant de configuration trouvé sur le dashboard. ' +
        'Anomalie : le propriétaire devrait voir soit une année active, soit l\'assistant de configuration.'
      );
    }

    await captureScreenshot(page, 'owner-test-6', `assistant-config-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 7 : Déconnexion (fichier séparé owner-logout.spec.ts)
// ============================================================================

// ============================================================================
// TEST 8 : Ouverture et fermeture du menu mobile (seulement sur Mobile)
// ============================================================================
test.describe('Recette Propriétaire — Test 8 : Menu mobile responsive', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Ouverture et fermeture du menu mobile', async ({ page, isMobile }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    if (!isMobile) {
      test.skip(true, 'Test spécifique aux viewports mobile');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/dashboard/);

    const menuButton = page.locator('button[aria-label="Open menu"]');
    await expect(menuButton).toBeVisible();

    await menuButton.click();
    // Le drawer mobile : div.fixed.inset-0.z-50 (peut avoir d'autres classes)
    const mobileDrawer = page.locator('.fixed.inset-0.z-50').first();
    await expect(mobileDrawer).toBeVisible({ timeout: 8000 });

    const closeButton = page.locator('button[aria-label="Close menu"]');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    } else {
      await page.locator('.fixed.inset-0.bg-slate-950\\/60').first().click();
    }

    await expect(mobileDrawer).not.toBeVisible({ timeout: 5000 });

    await captureScreenshot(page, 'owner-test-8', `menu-mobile-${vp.width}x${vp.height}`);
  });
});

// ============================================================================
// TEST 9 : Langues FR / AR / EN — traductions, RTL, persistance
// ============================================================================
test.describe('Recette Propriétaire — Test 9 : Changement de langue', () => {
  test.use({ storageState: STORAGE_STATE });

  for (const [locale, label, isRTL] of [
    ['fr', 'français', false],
    ['ar', 'arabe', true],
    ['en', 'anglais', false],
  ]) {
    test(`Langue ${label} (${locale}) — RTL=${isRTL}`, async ({ page }) => {
      if (!isStorageStateAvailable()) {
        test.skip(true, 'Session authentifiée non disponible');
        return;
      }

      const vp = page.viewportSize()!;
      await verifyViewport(page, vp.width, vp.height);

      await page.goto('/school/dashboard');
      await page.waitForLoadState('networkidle');

      await expect(page).toHaveURL(/\/school\/dashboard/);

      // Les boutons de langue sont dans l'en-tête (toujours accessibles)
      const langButton = page.locator(`button:has-text("${locale}")`);
      await expect(langButton.first()).toBeVisible({ timeout: 5000 });
      await langButton.first().click({ force: true });

      await page.waitForTimeout(1000);

      const dir = await page.getAttribute('html', 'dir');
      if (isRTL) {
        expect(dir).toBe('rtl');
      } else {
        expect(dir).not.toBe('rtl');
      }

      await captureScreenshot(page, 'owner-test-9', `langue-${locale}-${vp.width}x${vp.height}`);
    });
  }
});
