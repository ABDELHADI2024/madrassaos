# Fiche page 83/92 — `/school/logistics/facilities`

## 1. Identification
- Route : `/school/logistics/facilities` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-EST-02, LOG-AST-01, LOG-AST-02, LOG-AST-03, LOG-FAC-01, LOG-FAC-02, LOG-FAC-04
## 2. Objectif métier
- GOV-EST-02 Sites et bâtiments : Fonctionnalité partielle ou interface sans couverture complète
- LOG-AST-01 Matériel et mobilier : Fonctionnalité partielle ou interface sans couverture complète
- LOG-AST-02 Affectation des actifs : Fonctionnalité partielle ou interface sans couverture complète
- LOG-AST-03 Maintenance et réparations : Fonctionnalité partielle ou interface sans couverture complète
- LOG-FAC-01 Salles et réservations : Validation métier E2E non prouvée
- LOG-FAC-02 Maintenance bâtiments : Fonctionnalité partielle ou interface sans couverture complète
- LOG-FAC-04 Visiteurs et accès physiques : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-EST-02 : Sites et bâtiments (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-AST-01 : Matériel et mobilier (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-AST-02 : Affectation des actifs (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-AST-03 : Maintenance et réparations (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-FAC-01 : Salles et réservations (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-FAC-02 : Maintenance bâtiments (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-FAC-04 : Visiteurs et accès physiques (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/logistics/facilities) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
