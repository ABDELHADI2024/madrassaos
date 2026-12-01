# Lot F — Recette E2E (Playwright)

## Statut : BLOCKED (environnement)

La recette E2E ne peut pas être exécutée à ce stade car :
- Aucun identifiant `E2E_OWNER_EMAIL` / `E2E_OWNER_PASSWORD` fourni
- Aucun serveur dev local (`next dev`) en cours
- Aucune base DEV accessible

## Scénarios E2E préparés (à exécuter quand l'environnement sera disponible)

### Authentification et invitations
1. Lien invitation email → callback → cookie de session présent
2. Callback avec `next` externe refusé → fallback interne
3. `school_id` invalide dans le callback → `INVALID_SCHOOL_ID`, non propagé
4. Acceptation invitation avec `status='accepted'` réussie → dashboard propriétaire
5. Acceptation invitation `pending`/`expired`/`revoked` refusée
6. Ancien lien `/auth/owner-invitation` redirige vers `/auth/accept-invitation`
7. Déconnexion propriétaire

### Workflow commercial
8. Création école draft (inactive)
9. Création convention commerciale validée
10. Création abonnement + facture SaaS
11. Paiement partiel puis complet → activation école
12. Suspension abonnement expiré → école inactivée
13. Changement de modules limité à ceux de la convention
14. Double envoi d'invitation simultané refusé (réservation idempotente)

### Contrôles d'accès
15. Propriétaire n'a pas accès à `/platform`
16. Redirection login → `/school/dashboard` après connexion
17. Affichage rôle propriétaire, absence menu Super Admin
18. Changement de langue FR/AR/EN et RTL

## 72 contrôles E2E du chantier commercial
Registre préparé dans `reports/CHANTIER-01-CTO-04/preuves/registre-controles-e2e.json` (38 exécutables localement, 34 bloqués par l'environnement).

## Preuves
Aucune capture d'écran ni journal d'exécution n'a pu être produite (environnement indisponible).

## Actions externes indispensables
1. Fournir `E2E_OWNER_EMAIL`, `E2E_OWNER_PASSWORD`, `E2E_BASE_URL`
2. Lancer `next dev` sur `http://localhost:3000`
3. Disposer d'une instance PostgreSQL isolée pour les tests SQL/RLS
4. Exécuter `pnpm exec playwright test` puis publier `playwright-report/`
