# 09 — Matrice des 14 modules activables (LOT 06)

| Code | Libellé | Dépendances | Garde route (module-guard) | État DEV (École Démonstration) |
|------|---------|-------------|----------------------------|--------------------------------|
| M01 | Élèves & familles | — | voir mapping code | activé (14/14) |
| M02 | Admissions & inscriptions | M01 | voir mapping code | activé (14/14) |
| M03 | Pédagogie & notes | M01, M02 | voir mapping code | activé (14/14) |
| M04 | Présences & vie scolaire | M01 | voir mapping code | activé (14/14) |
| M05 | Paiement | M01, M02 | voir mapping code | activé (14/14) |
| M06 | Communication | M01 | voir mapping code | activé (14/14) |
| M07 | Transport | M01 | voir mapping code | activé (14/14) |
| M08 | Cantine | M01 | voir mapping code | activé (14/14) |
| M09 | Bibliothèque | M01 | voir mapping code | activé (14/14) |
| M10 | Activités | M01 | voir mapping code | activé (14/14) |
| M11 | Import/Export Massar | M01, M02 | voir mapping code | activé (14/14) |
| M12 | Ressources humaines | — | voir mapping code | activé (14/14) |
| M13 | Documents & attestations | M01 | voir mapping code | activé (14/14) |
| M14 | Portails parents / élèves | M01, M06 | voir mapping code | activé (14/14) |

Chaîne vérifiée en code : INT2 cases M01–M14 → RPC 'saas_update_school_modules' (accord validé + abonnement requis, dépendances normalisées, audit) → 'schools.enabled_modules' → middleware 'resolveModuleForPath' + 'isModuleSubscribed' (redirection si non souscrit, sauf platform_admin).
Tests runtime historiques (branche PR #30, école de recette) : sauvegarde M14 seul → base '[M01,M02,M06,M14]' ; sans accord/abonnement → refus explicite. Sur main : **NOT TESTED** (aucune bascule effectuée pendant cet audit lecture seule, conformément à la mission).
Écoles DEV : Démonstration 14/14, Recette A 14/14, Recette B M01–M05 (inactive), Recette Ouverture M01–M04 (inactive).
