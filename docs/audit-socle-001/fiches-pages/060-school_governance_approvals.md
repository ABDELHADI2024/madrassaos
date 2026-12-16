# Fiche page 60/92 — `/school/governance/approvals`

## 1. Identification
- Route : `/school/governance/approvals` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-APR-02, GOV-APR-03, GOV-APR-04, GOV-APR-05
## 2. Objectif métier
- GOV-APR-02 Politiques d'approbation : Validation métier E2E non prouvée
- GOV-APR-03 Séparation des tâches : Validation métier E2E non prouvée
- GOV-APR-04 Seuils et exceptions : Fonctionnalité partielle ou interface sans couverture complète
- GOV-APR-05 Demandes en attente : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-APR-02 : Politiques d'approbation (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-APR-03 : Séparation des tâches (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-APR-04 : Seuils et exceptions (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-APR-05 : Demandes en attente (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/governance/approvals) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
