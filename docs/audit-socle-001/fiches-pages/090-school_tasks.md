# Fiche page 90/92 — `/school/tasks`

## 1. Identification
- Route : `/school/tasks` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-TSK-01, GOV-TSK-02, PIL-OBJ-02, PIL-RSK-03
## 2. Objectif métier
- GOV-TSK-01 Tâches manuelles et automatiques : Validation métier E2E non prouvée
- GOV-TSK-02 Échéances et escalades : Fonctionnalité partielle ou interface sans couverture complète
- PIL-OBJ-02 Plans d'action : Fonctionnalité partielle ou interface sans couverture complète
- PIL-RSK-03 Actions correctives : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-TSK-01 : Tâches manuelles et automatiques (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-TSK-02 : Échéances et escalades (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-OBJ-02 : Plans d'action (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-RSK-03 : Actions correctives (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/tasks) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
