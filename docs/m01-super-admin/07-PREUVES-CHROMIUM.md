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
