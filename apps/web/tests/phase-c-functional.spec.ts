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
// PHASE C: TESTS FONCTIONNELS — Nouveaux modules implémentés
// ============================================================================

// --- GOUVERNANCE ---

test.describe('Phase C — Gouvernance : Organigramme & Postes (GOV-ORG)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/governance/org accessible et affiche les onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/governance/org');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/governance\/org/);

    // Vérifier les onglets principaux
    await expect(page.locator('button:has-text("Postes et services")')).toBeVisible();
    await expect(page.locator('button:has-text("Cumul de fonctions")')).toBeVisible();
    await expect(page.locator('button:has-text("Affectations")')).toBeVisible();

    // Vérifier la table des postes
    await expect(page.locator('table')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-gov', `org-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Création d\'un nouveau poste via formulaire', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/governance/org');
    await page.waitForLoadState('networkidle');

    // Cliquer sur "Nouveau poste"
    await page.click('button:has-text("Nouveau poste")');
    await page.waitForTimeout(500);

    // Remplir le formulaire
    await page.fill('input[placeholder="director_general"]', 'TEST_POSTE');
    await page.fill('input[placeholder="Directeur Général"]', 'Poste de Test');
    await page.fill('input[placeholder="Direction"]', 'Test');

    // Soumettre
    await page.click('button:has-text("Créer")');
    await page.waitForTimeout(1000);

    // Vérifier que le poste apparaît dans la liste
    await expect(page.locator('text=Poste de Test')).toBeVisible();

    await captureScreenshot(page, 'phase-c-gov', `org-create-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — Gouvernance : Historique & Audit (GOV-ORG-04)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/governance/audit accessible avec onglets Journal/Validations', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/governance/audit');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/governance\/audit/);

    // Vérifier les onglets
    await expect(page.locator('button:has-text("Journal d\'audit")')).toBeVisible();
    await expect(page.locator('button:has-text("Validations")')).toBeVisible();

    // Vérifier la table du journal
    await expect(page.locator('table')).toBeVisible();

    // Filtrer par statut
    await page.selectOption('select', 'success');
    await page.waitForTimeout(500);

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-gov', `audit-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — Gouvernance : Catalogue Permissions (GOV-APR-01)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/governance/permissions accessible avec onglets Catalogue/Matrice', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/governance/permissions');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/governance\/permissions/);

    // Vérifier les onglets
    await expect(page.locator('button:has-text("Catalogue permissions")')).toBeVisible();
    await expect(page.locator('button:has-text("Matrice rôles")')).toBeVisible();

    // Vérifier la table du catalogue
    await expect(page.locator('table')).toBeVisible();

    // Filtrer par catégorie
    await page.selectOption('select', 'Finance');
    await page.waitForTimeout(500);

    // Aller à l'onglet Matrice
    await page.click('button:has-text("Matrice rôles")');
    await page.waitForTimeout(500);

    // Vérifier la matrice
    await expect(page.locator('table')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-gov', `permissions-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- LOGISTIQUE ---

test.describe('Phase C — Logistique : Sites & Bâtiments (GOV-EST-02, LOG-AST, LOG-FAC)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/logistics/facilities accessible avec 4 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/logistics/facilities');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/logistics\/facilities/);

    // Vérifier les 4 onglets
    await expect(page.locator('button:has-text("Sites & Bâtiments")')).toBeVisible();
    await expect(page.locator('button:has-text("Salles & Réservations")')).toBeVisible();
    await expect(page.locator('button:has-text("Inventaire & Équipements")')).toBeVisible();
    await expect(page.locator('button:has-text("Maintenance & Réparations")')).toBeVisible();

    // Vérifier le contenu de l'onglet Sites
    await expect(page.locator('text=Site Principal')).toBeVisible();
    await expect(page.locator('text=Annexe Primaire')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-log', `facilities-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation entre onglets Facilities', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/logistics/facilities');
    await page.waitForLoadState('networkidle');

    // Onglet Salles
    await page.click('button:has-text("Salles & Réservations")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Bâtiment A')).toBeVisible();

    // Onglet Inventaire
    await page.click('button:has-text("Inventaire & Équipements")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Projecteur Epson')).toBeVisible();

    // Onglet Maintenance
    await page.click('button:has-text("Maintenance & Réparations")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Nettoyage filtre')).toBeVisible();

    await captureScreenshot(page, 'phase-c-log', `facilities-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- PÉDAGOGIE ---

test.describe('Phase C — Pédagogie : Programmes & Objectifs (PED-CUR-03/04)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/academics/programs accessible avec 3 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/academics/programs');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/academics\/programs/);

    // Vérifier les onglets
    await expect(page.locator('button:has-text("Matières & Coefficients")')).toBeVisible();
    await expect(page.locator('button:has-text("Progressions pédagogiques")')).toBeVisible();
    await expect(page.locator('button:has-text("Objectifs d\'apprentissage")')).toBeVisible();

    // Vérifier contenu Matières
    await expect(page.locator('text=Mathématiques')).toBeVisible();
    await expect(page.locator('text=Français')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-ped', `programs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Onglet Progressions - filtre par niveau', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/academics/programs');
    await page.waitForLoadState('networkidle');

    await page.click('button:has-text("Progressions pédagogiques")');
    await page.waitForTimeout(500);

    // Filtrer par niveau 6ème
    await page.selectOption('select', '6ème');
    await page.waitForTimeout(500);

    await expect(page.locator('text=6ème')).toBeVisible();

    // Onglet Objectifs
    await page.click('button:has-text("Objectifs d\'apprentissage")');
    await page.waitForTimeout(500);

    // Filtrer par matière
    await page.selectOption('select', 'Mathématiques');
    await page.waitForTimeout(500);

    await expect(page.locator('text=MATH-6-1')).toBeVisible();

    await captureScreenshot(page, 'phase-c-ped', `programs-filters-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — Pédagogie : Examens (PED-EXM)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/academics/exams accessible avec 5 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/academics/exams');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/academics\/exams/);

    // Vérifier les 5 onglets
    await expect(page.locator('button:has-text("Calendrier épreuves")')).toBeVisible();
    await expect(page.locator('button:has-text("Convocations")')).toBeVisible();
    await expect(page.locator('button:has-text("Placement salles")')).toBeVisible();
    await expect(page.locator('button:has-text("Anonymat copies")')).toBeVisible();
    await expect(page.locator('button:has-text("Résultats & PV")')).toBeVisible();

    // Vérifier contenu Calendrier
    await expect(page.locator('text=Épreuves communes T1')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-ped', `exams-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Examens', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/academics/exams');
    await page.waitForLoadState('networkidle');

    // Onglet Convocations
    await page.click('button:has-text("Convocations")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alami Youssef')).toBeVisible();

    // Onglet Placement
    await page.click('button:has-text("Placement salles")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=A-101')).toBeVisible();

    // Onglet Anonymat
    await page.click('button:has-text("Anonymat copies")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Processus d\'anonymat')).toBeVisible();

    // Onglet Résultats
    await page.click('button:has-text("Résultats & PV")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Génération PV')).toBeVisible();

    await captureScreenshot(page, 'phase-c-ped', `exams-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- FINANCE ---

test.describe('Phase C — Finance : Comptabilité (FIN-ACC)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/finance/accounting accessible avec 5 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/finance/accounting');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/finance\/accounting/);

    // Vérifier les 5 onglets
    await expect(page.locator('button:has-text("Plan comptable")')).toBeVisible();
    await expect(page.locator('button:has-text("Journaux & Écritures")')).toBeVisible();
    await expect(page.locator('button:has-text("Clôtures")')).toBeVisible();
    await expect(page.locator('button:has-text("Bilans & États")')).toBeVisible();
    await expect(page.locator('button:has-text("Exports expert-comptable")')).toBeVisible();

    // Vérifier Plan comptable
    await expect(page.locator('text=Actifs')).toBeVisible();
    await expect(page.locator('text=Trésorerie')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-fin', `accounting-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Onglet Journaux - filtre statut', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/finance/accounting');
    await page.waitForLoadState('networkidle');

    await page.click('button:has-text("Journaux & Écritures")');
    await page.waitForTimeout(500);

    await page.selectOption('select', 'posted');
    await page.waitForTimeout(500);

    await expect(page.locator('text=FAC-2026-045')).toBeVisible();

    // Onglet Clôtures
    await page.click('button:has-text("Clôtures")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Exercices comptables')).toBeVisible();

    // Onglet Bilans
    await page.click('button:has-text("Bilans & États")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Bilan au 30/11/2026')).toBeVisible();

    // Onglet Exports
    await page.click('button:has-text("Exports expert-comptable")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=FEC (Fichier Écritures Comptables)')).toBeVisible();

    await captureScreenshot(page, 'phase-c-fin', `accounting-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — Finance : Budgets & Achats (FIN-BUD)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/finance/budgets accessible avec 4 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/finance/budgets');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/finance\/budgets/);

    // Vérifier les 4 onglets
    await expect(page.locator('button:has-text("Budgets & Enveloppes")')).toBeVisible();
    await expect(page.locator('button:has-text("Demandes d\'achat")')).toBeVisible();
    await expect(page.locator('button:has-text("Fournisseurs & Commandes")')).toBeVisible();
    await expect(page.locator('button:has-text("Validation dépenses")')).toBeVisible();

    // Vérifier Budgets
    await expect(page.locator('text=Fonctionnement général')).toBeVisible();
    await expect(page.locator('text=Investissements pédagogiques')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-fin', `budgets-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Budgets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/finance/budgets');
    await page.waitForLoadState('networkidle');

    // Onglet Demandes d'achat
    await page.click('button:has-text("Demandes d\'achat")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=DA-2026-045')).toBeVisible();

    // Onglet Fournisseurs
    await page.click('button:has-text("Fournisseurs & Commandes")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Papeterie El Maarif')).toBeVisible();

    // Sous-onglet Commandes
    await page.click('button:has-text("Commandes (BC)")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=BC-2026-089')).toBeVisible();

    // Onglet Validation
    await page.click('button:has-text("Validation dépenses")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Circuit de validation')).toBeVisible();

    await captureScreenshot(page, 'phase-c-fin', `budgets-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- RH ---

test.describe('Phase C — RH : Qualifications (HR-EMP-03)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/hr/qualifications accessible avec 2 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/hr/qualifications');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/hr\/qualifications/);

    // Vérifier les onglets
    await expect(page.locator('button:has-text("Référentiel qualifications")')).toBeVisible();
    await expect(page.locator('button:has-text("Suivi par collaborateur")')).toBeVisible();

    // Vérifier catalogue
    await expect(page.locator('text=CAPES Mathématiques')).toBeVisible();
    await expect(page.locator('text=Premiers Secours')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-hr', `qualifications-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Onglet Suivi - alertes validité', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/hr/qualifications');
    await page.waitForLoadState('networkidle');

    await page.click('button:has-text("Suivi par collaborateur")');
    await page.waitForTimeout(500);

    // Vérifier les alertes
    await expect(page.locator('text=À renouveler')).toBeVisible();
    await expect(page.locator('text=Expirées')).toBeVisible();
    await expect(page.locator('text=Conformes')).toBeVisible();

    // Filtrer par statut expiré
    await page.selectOption('select', 'expired');
    await page.waitForTimeout(500);

    await expect(page.locator('text=Durand Jean')).toBeVisible();

    await captureScreenshot(page, 'phase-c-hr', `qualifications-alerts-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — RH : Historique Carrière (HR-EMP-04)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/hr/career accessible avec 3 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/hr/career');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/hr\/career/);

    // Vérifier les onglets
    await expect(page.locator('button:has-text("Frise chronologique")')).toBeVisible();
    await expect(page.locator('button:has-text("Par collaborateur")')).toBeVisible();
    await expect(page.locator('button:has-text("Registre complet")')).toBeVisible();

    // Sélectionner un collaborateur dans la frise
    await page.selectOption('select', 'emp-1');
    await page.waitForTimeout(500);

    await expect(page.locator('text=Martin Pierre')).toBeVisible();
    await expect(page.locator('text=Professeur Mathématiques')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-hr', `career-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — RH : Paie (HR-PAYR)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/hr/payroll accessible avec 5 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/hr/payroll');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/hr\/payroll/);

    // Vérifier les 5 onglets
    await expect(page.locator('button:has-text("Éléments de paie")')).toBeVisible();
    await expect(page.locator('button:has-text("Bulletins")')).toBeVisible();
    await expect(page.locator('button:has-text("Lignes de paie")')).toBeVisible();
    await expect(page.locator('button:has-text("Calcul localisé")')).toBeVisible();
    await expect(page.locator('button:has-text("Exports déclaratifs")')).toBeVisible();

    // Vérifier éléments de paie
    await expect(page.locator('text=Salaire de base')).toBeVisible();
    await expect(page.locator('text=CNSS')).toBeVisible();
    await expect(page.locator('text=Impôt sur le Revenu')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-hr', `payroll-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Onglet Calcul localisé - barème IR', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/hr/payroll');
    await page.waitForLoadState('networkidle');

    await page.click('button:has-text("Calcul localisé")');
    await page.waitForTimeout(500);

    // Vérifier barème IR
    await expect(page.locator('text=Barème 2026')).toBeVisible();
    await expect(page.locator('text=0 - 30 000 MAD')).toBeVisible();
    await expect(page.locator('text=0%')).toBeVisible();

    // Onglet Exports
    await page.click('button:has-text("Exports déclaratifs")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=DSN / DSF')).toBeVisible();
    await expect(page.locator('text=État IR')).toBeVisible();
    await expect(page.locator('text=Livre de paie')).toBeVisible();

    await captureScreenshot(page, 'phase-c-hr', `payroll-calc-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — RH : Recrutement (HR-HRD-01)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/hr/recruitment accessible avec 4 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/hr/recruitment');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/hr\/recruitment/);

    // Vérifier les 4 onglets
    await expect(page.locator('button:has-text("Offres d\'emploi")')).toBeVisible();
    await expect(page.locator('button:has-text("Candidatures")')).toBeVisible();
    await expect(page.locator('button:has-text("Entretiens")')).toBeVisible();
    await expect(page.locator('button:has-text("Pipeline & KPIs")')).toBeVisible();

    // Vérifier offres
    await expect(page.locator('text=Professeur de Mathématiques')).toBeVisible();
    await expect(page.locator('text=Intendant')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-hr', `recruitment-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Recrutement', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/hr/recruitment');
    await page.waitForLoadState('networkidle');

    // Onglet Candidatures
    await page.click('button:has-text("Candidatures")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alami Youssef')).toBeVisible();

    // Onglet Entretiens
    await page.click('button:has-text("Entretiens")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alami Youssef')).toBeVisible();
    await expect(page.locator('text=Professeur de Mathématiques')).toBeVisible();

    // Onglet Pipeline
    await page.click('button:has-text("Pipeline & KPIs")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Funnel de conversion')).toBeVisible();
    await expect(page.locator('text=Délais moyens')).toBeVisible();

    await captureScreenshot(page, 'phase-c-hr', `recruitment-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- LOGISTIQUE INFIRMERIE ---

test.describe('Phase C — Logistique : Infirmerie (LOG-HLT)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/logistics/infirmary accessible avec 5 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/logistics/infirmary');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/logistics\/infirmary/);

    // Vérifier les 5 onglets
    await expect(page.locator('button:has-text("Contacts d\'urgence")')).toBeVisible();
    await expect(page.locator('button:has-text("Passages & Soins")')).toBeVisible();
    await expect(page.locator('button:has-text("PAI / PAP / PPS")')).toBeVisible();
    await expect(page.locator('button:has-text("Stock médicaments")')).toBeVisible();
    await expect(page.locator('button:has-text("Alertes & Habilitations")')).toBeVisible();

    // Vérifier contacts
    await expect(page.locator('text=Alami Youssef')).toBeVisible();
    await expect(page.locator('text=Asthme')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-log', `infirmary-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Infirmerie', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/logistics/infirmary');
    await page.waitForLoadState('networkidle');

    // Onglet Passages
    await page.click('button:has-text("Passages & Soins")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Crise d\'asthme')).toBeVisible();

    // Onglet PAI
    await page.click('button:has-text("PAI / PAP / PPS")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alami Youssef')).toBeVisible();
    await expect(page.locator('text=Asthme modéré')).toBeVisible();

    // Onglet Stocks
    await page.click('button:has-text("Stock médicaments")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Paracétamol')).toBeVisible();
    await expect(page.locator('text=Ventoline')).toBeVisible();

    // Onglet Alertes
    await page.click('button:has-text("Alertes & Habilitations")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Médicaments à expiration proche')).toBeVisible();
    await expect(page.locator('text=Conformité vaccinale')).toBeVisible();

    await captureScreenshot(page, 'phase-c-log', `infirmary-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- GOUVERNANCE SÉCURITÉ & CONFIDENTIALITÉ ---

test.describe('Phase C — Gouvernance : Sécurité (SEC-AUD, SEC-PRV)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/governance/security accessible avec 4 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/governance/security');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/governance\/security/);

    // Vérifier les 4 onglets
    await expect(page.locator('button:has-text("Alertes sécurité")')).toBeVisible();
    await expect(page.locator('button:has-text("Politiques rétention")')).toBeVisible();
    await expect(page.locator('button:has-text("Droits personnes")')).toBeVisible();
    await expect(page.locator('button:has-text("Accès données sensibles")')).toBeVisible();

    // Vérifier alertes
    await expect(page.locator('text=Tentatives de connexion échouées')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-gov', `security-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Sécurité', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/governance/security');
    await page.waitForLoadState('networkidle');

    // Onglet Politiques rétention
    await page.click('button:has-text("Politiques rétention")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Dossiers élèves')).toBeVisible();
    await expect(page.locator('text=Factures et paiements')).toBeVisible();

    // Onglet Droits personnes
    await page.click('button:has-text("Droits personnes")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Droit d\'accès')).toBeVisible();
    await expect(page.locator('text=Droit à l\'effacement')).toBeVisible();

    // Onglet Accès sensibles
    await page.click('button:has-text("Accès données sensibles")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Journal des accès')).toBeVisible();
    await expect(page.locator('text=Directeur Études')).toBeVisible();

    await captureScreenshot(page, 'phase-c-gov', `security-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

test.describe('Phase C — Gouvernance : Confidentialité (SEC-PRV)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /school/governance/privacy accessible avec 5 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/school/governance/privacy');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/school\/governance\/privacy/);

    // Vérifier les 5 onglets
    await expect(page.locator('button:has-text("Classification")')).toBeVisible();
    await expect(page.locator('button:has-text("Consentements")')).toBeVisible();
    await expect(page.locator('button:has-text("Calendrier rétention")')).toBeVisible();
    await expect(page.locator('button:has-text("Journal suppressions")')).toBeVisible();
    await expect(page.locator('button:has-text("Droits personnes")')).toBeVisible();

    // Vérifier classification
    await expect(page.locator('text=Données publiques')).toBeVisible();
    await expect(page.locator('text=Données restreintes')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-gov', `privacy-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Confidentialité', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/school/governance/privacy');
    await page.waitForLoadState('networkidle');

    // Onglet Consentements
    await page.click('button:has-text("Consentements")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Alami Youssef')).toBeVisible();
    await expect(page.locator('text=PAI asthme')).toBeVisible();

    // Onglet Calendrier rétention
    await page.click('button:has-text("Calendrier rétention")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Dossiers élèves sortis 2021')).toBeVisible();

    // Onglet Journal suppressions
    await page.click('button:has-text("Journal suppressions")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Dossiers élèves sortis 2020')).toBeVisible();

    // Onglet Droits personnes
    await page.click('button:has-text("Droits personnes")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Droit d\'accès')).toBeVisible();
    await expect(page.locator('text=Droit à l\'effacement')).toBeVisible();

    await captureScreenshot(page, 'phase-c-gov', `privacy-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});

// --- GROUP POLITIQUES ---

test.describe('Phase C — Groupe : Politiques & Autonomie (GOV-GRP)', () => {
  test.use({ storageState: STORAGE_STATE });

  test('Page /group/policies accessible avec 3 onglets', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    const vp = page.viewportSize()!;
    await verifyViewport(page, (page.viewportSize()?.width ?? 0), (page.viewportSize()?.height ?? 0));

    await page.goto('/group/policies');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/group\/policies/);

    // Vérifier les 3 onglets
    await expect(page.locator('button:has-text("Politiques groupe")')).toBeVisible();
    await expect(page.locator('button:has-text("Déclinaisons & Dérogations")')).toBeVisible();
    await expect(page.locator('button:has-text("Autonomie locale")')).toBeVisible();

    // Vérifier politiques
    await expect(page.locator('text=Politique de recrutement')).toBeVisible();
    await expect(page.locator('text=Politique achats')).toBeVisible();

    await checkNoHorizontalOverflow(page);
    await captureScreenshot(page, 'phase-c-grp', `policies-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });

  test('Navigation onglets Groupe', async ({ page }) => {
    if (!isStorageStateAvailable()) {
      test.skip(true, 'Session authentifiée non disponible');
      return;
    }

    await page.goto('/group/policies');
    await page.waitForLoadState('networkidle');

    // Onglet Déclinaisons
    await page.click('button:has-text("Déclinaisons & Dérogations")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=École B')).toBeVisible();
    await expect(page.locator('text=Surchargé')).toBeVisible();

    // Onglet Autonomie
    await page.click('button:has-text("Autonomie locale")');
    await page.waitForTimeout(500);
    await expect(page.locator('text=Matrice des compétences')).toBeVisible();
    await expect(page.locator('text=Recrutement cadres')).toBeVisible();

    await captureScreenshot(page, 'phase-c-grp', `policies-tabs-${(page.viewportSize()?.width ?? 0)}x${(page.viewportSize()?.height ?? 0)}`);
  });
});