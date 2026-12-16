# Fiche page 48/92 — `/school/dashboard`

## 1. Identification
- Route : `/school/dashboard` · Espace : Établissement · Sous-modules catalogue rattachés : PIL-DAS-01, PIL-DAS-02, PIL-DAS-03, PIL-DAS-04, PIL-DAS-05
## 2. Objectif métier
- PIL-DAS-01 Effectifs et admissions : Validation métier E2E non prouvée
- PIL-DAS-02 Réussite et résultats : Validation métier E2E non prouvée
- PIL-DAS-03 Absentéisme : Validation métier E2E non prouvée
- PIL-DAS-04 Indicateurs financiers : Validation métier E2E non prouvée
- PIL-DAS-05 Indicateurs RH : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Navigation][KPI xN][Graphiques/cartes][Tâches][Alertes]`
## 4. Contenu attendu (catalogue)
- PIL-DAS-01 : Effectifs et admissions (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-DAS-02 : Réussite et résultats (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-DAS-03 : Absentéisme (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-DAS-04 : Indicateurs financiers (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-DAS-05 : Indicateurs RH (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/dashboard) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
