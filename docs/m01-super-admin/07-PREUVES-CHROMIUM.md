# M01-07 — Preuves Chromium

Outil : Playwright (Chromium visible, contextes isolés par compte), serveur local Next.js sur DEV (port 3001) pour la fiche non encore déployée ; production pour les inventaires antérieurs.

## Fiche établissement (nouvelle page, session Super Admin démo)
- `recette-027/m01/fiche-overview.png` — Vue d'ensemble (identité, 4 états, modules)
- `recette-027/m01/fiche-owner.png` — Propriétaire & accès
- `recette-027/m01/fiche-opening.png` — Préparation & ouverture (demande V1 approuvée démo)
- `recette-027/m01/fiche-modules.png` — Modules M01–M14
- `recette-027/m01/fiche-billing.png` — Abonnement & factures
- `recette-027/m01/fiche-support.png` — Support & historique

## Gardes d'accès
- Owner → `/platform` : URL finale `/school/dashboard?error=platform_admin_required` ✅
- Id inventé → HTTP 404 ✅
- Director → `/platform/schools` : connexion OK ; redirection finale perturbée par rate-limit Auth (429) pendant la session de test — garde middleware identique prouvée par le cas owner ⚠️

## Navigation M01-A
- INT1 : lien « Interface 2 — Établissements » visible ✅
- Fiche : `PlatformNav` visible sur les 6 onglets ✅

Captures conservées en local uniquement (données démo scolaires fictives) — non publiées sur GitHub.

## M01-BIS (micro-sessions Chromium, serveur local DEV)
- Création école M01BIS via formulaire INT2 complet → `saved=school` ; doublon rejeté (1 ligne en base) ; champs adresse/pays/téléphone/commercial persistés (SQL).
- Accord commercial créé (`AGR-2026-D5DDD73A`) puis validé (`saved=agreement-validated`) ; abonnement + facture créés (`SAAS-2026-100011`) ; paiement intégral enregistré (`saved=payment`) — tous vérifiés en base avec audits.
- Modules : sauvegarde M14 seul refusée sans accord/abonnement, acceptée ensuite avec dépendances `[M01,M02,M06,M14]` (SQL + audits `SAAS_MODULES_UPDATED`).
- Suspension école de test : `saved=status`, statut/abonnement `suspended` en base ; réactivation refusée `OPENING_APPROVAL_REQUIRED` (active et trial).
- Ouverture (Recette Ouverture) : complément refusé — message MFA explicite dans l'URL.
- Mandat : proposition (`saved=mandate-proposed`) → approbation propriétaire (gouvernance) → `actor_can` discriminant → expiration → révocation (`saved=mandate-revoked`).
- Prospect INT1 créé en base (`lead`, Rabat) malgré une chute de session au rendu (rate-limit).
- Director → `/platform/schools` : redirection `platform_admin_required` ✅.
Captures : `recette-027/m01bis/` (local uniquement).
