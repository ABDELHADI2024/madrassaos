# Fiche page 52/92 — `/school/finance/accounting`

## 1. Identification
- Route : `/school/finance/accounting` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-ACC-02, FIN-ACC-03, FIN-ACC-05
## 2. Objectif métier
- FIN-ACC-02 Journaux comptables : Fonctionnalité partielle ou interface sans couverture complète
- FIN-ACC-03 Écritures et clôtures : Fonctionnalité partielle ou interface sans couverture complète
- FIN-ACC-05 Exports expert-comptable : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-ACC-02 : Journaux comptables (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-ACC-03 : Écritures et clôtures (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-ACC-05 : Exports expert-comptable (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/accounting) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
