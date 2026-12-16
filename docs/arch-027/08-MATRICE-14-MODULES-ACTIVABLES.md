# 08 — Matrice des 14 modules activables (M01–M14)

Source normative : `packages/types/src/catalog.ts` (`PLATFORM_SWITCHES`). Activation commerciale par établissement (`schools.enabled_modules`), garde serveur `module-guard.ts` + `isModuleSubscribed`.

| Code | Libellé (FR) | Dépendances | Garde route (module-guard) |
|------|--------------|-------------|----------------------------|
| M01 | Élèves & familles | — | voir ci-dessous |
| M02 | Admissions & inscriptions | M01 | voir ci-dessous |
| M03 | Pédagogie & notes | M01, M02 | voir ci-dessous |
| M04 | Présences & vie scolaire | M01 | voir ci-dessous |
| M05 | Paiement | M01, M02 | voir ci-dessous |
| M06 | Communication | M01 | voir ci-dessous |
| M07 | Transport | M01 | voir ci-dessous |
| M08 | Cantine | M01 | voir ci-dessous |
| M09 | Bibliothèque | M01 | voir ci-dessous |
| M10 | Activités | M01 | voir ci-dessous |
| M11 | Import/Export Massar | M01, M02 | voir ci-dessous |
| M12 | Ressources humaines | — | voir ci-dessous |
| M13 | Documents & attestations | M01 | voir ci-dessous |
| M14 | Portails parents / élèves | M01, M06 | voir ci-dessous |

## Mapping routes → module (`apps/web/src/lib/module-guard.ts`)

| Préfixe route | Module |
|---|---|
| /school/academics, /school/homework, /school/year-transition, /school/grades | M03 |
| /school/admissions | M02 |
| /school/attendance, /school/discipline | M04 |
| /school/finance | M05 |
| /school/communication | M06 |
| /school/logistics/transport | M07 |
| /school/logistics/canteen | M08 |
| /school/logistics/library | M09 |
| /school/logistics/activities | M10 |
| /school/logistics | M07 |
| /school/massar | M11 |
| /school/hr | M12 |
| /school/documents | M13 |

## Vérification DEV (2026-12-15)
- École Démonstration : `enabled_modules` = M01–M14 (14/14)
- École Recette A : 14/14 ; École Recette B : M01–M05 ; École Recette Ouverture Lot 1 : M01–M04
- Garde middleware : si le module requis n'est pas souscrit → redirection `/school/dashboard?error=module_not_subscribed` (sauf platform_admin)
- Test d'activation/désactivation par module : **NOT TESTED** (lot 12 — à exécuter sur école de recette dédiée, jamais sur l'École Démonstration partagée)
