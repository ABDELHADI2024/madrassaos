# Fiche page 57/92 — `/school/finance/invoices`

## 1. Identification
- Route : `/school/finance/invoices` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-INV-01, FIN-INV-02, FIN-INV-03, FIN-INV-04
## 2. Objectif métier
- FIN-INV-01 Factures par élève : Validation métier E2E non prouvée
- FIN-INV-02 Avoirs et corrections : Fonctionnalité partielle ou interface sans couverture complète
- FIN-INV-03 Échéanciers : Fonctionnalité partielle ou interface sans couverture complète
- FIN-INV-04 Documents et reçus : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-INV-01 : Factures par élève (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-INV-02 : Avoirs et corrections (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-INV-03 : Échéanciers (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-INV-04 : Documents et reçus (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/invoices) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
