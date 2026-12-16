# Fiche page 66/92 — `/school/governance/permissions`

## 1. Identification
- Route : `/school/governance/permissions` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-APR-01, SEC-IAM-03, SEC-PRV-05
## 2. Objectif métier
- GOV-APR-01 Catalogue des permissions : Validation métier E2E non prouvée
- SEC-IAM-03 Permissions granulaires : Validation métier E2E non prouvée
- SEC-PRV-05 Accès aux données sensibles : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-APR-01 : Catalogue des permissions (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-IAM-03 : Permissions granulaires (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-PRV-05 : Accès aux données sensibles (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/governance/permissions) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
