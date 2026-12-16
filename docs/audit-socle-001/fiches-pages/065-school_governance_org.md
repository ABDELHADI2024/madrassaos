# Fiche page 65/92 — `/school/governance/org`

## 1. Identification
- Route : `/school/governance/org` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-ORG-01, GOV-ORG-02, GOV-ORG-03, SEC-IAM-02
## 2. Objectif métier
- GOV-ORG-01 Postes et services : Validation métier E2E non prouvée
- GOV-ORG-02 Cumul de fonctions : Validation métier E2E non prouvée
- GOV-ORG-03 Affectations et rattachements : Validation métier E2E non prouvée
- SEC-IAM-02 Rôles par établissement : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-ORG-01 : Postes et services (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-ORG-02 : Cumul de fonctions (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-ORG-03 : Affectations et rattachements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-IAM-02 : Rôles par établissement (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/governance/org) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
