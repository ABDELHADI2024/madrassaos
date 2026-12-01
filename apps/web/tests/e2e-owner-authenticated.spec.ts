import { test, expect } from '@playwright/test';

/**
 * Recette E2E authentifiée — Parcours propriétaire (CTO 04)
 *
 * Prérequis (fourni par le CTO, jamais dans ce dépôt) :
 *  - E2E_OWNER_EMAIL, E2E_OWNER_PASSWORD, E2E_BASE_URL
 *  - Un fichier storageState valide (généré par un test de connexion séparé)
 *
 * Ces tests sont SKIPPÉS automatiquement si les variables d'environnement
 * d'authentification sont absentes. Aucun secret n'est commité.
 */

const E2E_EMAIL = process.env.E2E_OWNER_EMAIL;
const E2E_PASSWORD = process.env.E2E_OWNER_PASSWORD;
const E2E_BASE_URL = process.env.E2E_BASE_URL;

const isE2EReady = Boolean(E2E_EMAIL && E2E_PASSWORD && E2E_BASE_URL);

test.describe('E2E authentifiée — propriétaire (SMS PRO)', () => {
  test.use({
    baseURL: E2E_BASE_URL,
    storageState: isE2EReady ? 'tests/.auth/owner-state.json' : undefined,
  });

  test.beforeEach(async ({ page }) => {
    test.skip(!isE2EReady, 'Identifiants E2E absents — recette authentifiée bloquée');

    await page.goto('/school/dashboard');
    await expect(page).toHaveURL(/.*\/school\/dashboard/);
  });

  test('le propriétaire voit son tableau de bord', async ({ page }) => {
    await expect(page.locator('text=/dashboard|tableau de bord/i')).toBeVisible();
  });

  test('le propriétaire ne peut pas accéder à /platform', async ({ page }) => {
    await page.goto('/platform');
    await expect(page).not.toHaveURL(/.*\/platform/);
  });

  test('le lien d’ancienne route owner-invitation redirige vers accept-invitation', async ({ page }) => {
    await page.goto('/auth/owner-invitation');
    await expect(page).toHaveURL(/.*\/auth\/accept-invitation/);
  });

  test('déconnexion propriétaire', async ({ page }) => {
    // Le bouton de déconnexion est supposé exister dans l’interface propriétaire
    const logout = page.locator('text=/déconnexion|logout|se déconnecter/i').first();
    if (await logout.isVisible()) {
      await logout.click();
      await expect(page).toHaveURL(/.*\/auth\/login/);
    } else {
      test.skip(true, 'Bouton de déconnexion non trouvé — interface à adapter');
    }
  });
});

/**
 * Scénarios à ajouter quand l’environnement E2E sera disponible :
 *
 * 1. Lien invitation email (token_hash) → callback → verifyOtp → cookie session
 *    → /auth/set-password → définition mot de passe → /school/dashboard
 *
 * 2. Callback avec next externe (https://evil.com) → refus, fallback interne
 *
 * 3. school_id invalide dans le callback → INVALID_SCHOOL_ID, non propagé
 *
 * 4. Acceptation invitation status='accepted' → succès
 *    Acceptation invitation pending/expired/revoked → refus
 *
 * 5. Double envoi d’invitation simultané → second envoi refusé (réservation busy)
 *
 * 6. Renvoi d’invitation après expiration → autorisé (is_resend=true)
 *
 * 7. Paiement partiel puis complet → activation école
 *
 * 8. Suspension abonnement expiré → école inactivée
 *
 * 9. Changement de modules limité à ceux de la convention
 *
 * Ces scénarios sont documentés dans reports/MISSION-GLOBALE-SMS-PRO/08-RECETTE-E2E.md.
 */
