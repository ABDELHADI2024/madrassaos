# Fiche page 53/92 — `/school/finance/budgets`

## 1. Identification
- Route : `/school/finance/budgets` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-BUD-01, FIN-BUD-02, FIN-BUD-03, FIN-BUD-04
## 2. Objectif métier
- FIN-BUD-01 Budgets et enveloppes : Fonctionnalité partielle ou interface sans couverture complète
- FIN-BUD-02 Demandes d'achat : Fonctionnalité partielle ou interface sans couverture complète
- FIN-BUD-03 Fournisseurs et commandes : Fonctionnalité partielle ou interface sans couverture complète
- FIN-BUD-04 Validation des dépenses : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-BUD-01 : Budgets et enveloppes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-BUD-02 : Demandes d'achat (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-BUD-03 : Fournisseurs et commandes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-BUD-04 : Validation des dépenses (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/budgets) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
