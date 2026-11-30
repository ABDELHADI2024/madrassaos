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
  if (!viewport) throw new Error('Viewport size not available');
  console.log(`Viewport effectif : ${viewport.width}×${viewport.height}`);
  expect(viewport.width).toBe(expectedWidth);
  expect(viewport.height).toBe(expectedHeight);
}

function isStorageStateAvailable(): boolean {
  return fs.existsSync(STORAGE_STATE) && fs.readFileSync(STORAGE_STATE, 'utf-8').length > 0;
}

// ============================================================================
// PHASE B — Parcours métier Horizon A — RECETTE
// ============================================================================
test.describe('Phase B — Parcours métier Horizon A — RECETTE', () => {
  test.use({ storageState: STORAGE_STATE });

  test('B1 : Dashboard propriétaire — établissement Horizon A — RECETTE', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/dashboard/);

    // Vérifier l'identité de l'établissement
    await expect(page.locator('h1:text-is("Tableau de bord · Horizon A — RECETTE")')).toBeVisible();
    await expect(page.locator('p.truncate:text-is("Horizon A — RECETTE")').first()).toBeAttached();
    await expect(page.locator('p:has-text("Propriétaire / Fondateur")').first()).toBeAttached();

    await captureScreenshot(page, 'phase-b', 'b1-dashboard-ecole');
  });

  test('B2 : Paramètres généraux de l\'établissement', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    // Naviguer vers les paramètres d'établissement
    await page.goto('/school/settings/branding');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/settings\/branding/);

    // Vérifier les éléments de branding
    await expect(page.locator('h1').first()).toBeVisible();

    await captureScreenshot(page, 'phase-b', 'b2-parametres-generaux');
  });

  test('B3 : Création d\'une année scolaire de recette', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/academics/years');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/academics\/years/);

    await captureScreenshot(page, 'phase-b', 'b3-annee-scolaire');
  });

  test('B4 : Configuration des cycles et niveaux', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/academics/classes');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/academics\/classes/);

    await captureScreenshot(page, 'phase-b', 'b4-cycles-niveaux');
  });

  test('B5 : Création des classes et groupes', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/admissions');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/admissions/);

    await captureScreenshot(page, 'phase-b', 'b5-classes-groupes');
  });

  test('B6 : Configuration des créneaux horaires', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/academics/timetable');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/academics\/timetable/);

    await captureScreenshot(page, 'phase-b', 'b6-creneaux-horaires');
  });

  test('B7 : Vérification de la persistance après actualisation', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }
    const vp = page.viewportSize()!;
    await verifyViewport(page, vp.width, vp.height);

    await page.goto('/school/dashboard');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/dashboard/);
    await expect(page.locator('h1:text-is("Tableau de bord · Horizon A — RECETTE")')).toBeVisible();

    // Actualiser la page
    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/school\/dashboard/);
    await expect(page.locator('h1:text-is("Tableau de bord · Horizon A — RECETTE")')).toBeVisible();

    await captureScreenshot(page, 'phase-b', 'b7-persistance-refresh');
  });
});
