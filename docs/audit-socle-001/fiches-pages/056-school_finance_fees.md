# Fiche page 56/92 — `/school/finance/fees`

## 1. Identification
- Route : `/school/finance/fees` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-FEE-01, FIN-FEE-02, FIN-FEE-03, FIN-FEE-04
## 2. Objectif métier
- FIN-FEE-01 Grilles tarifaires : Validation métier E2E non prouvée
- FIN-FEE-02 Frais d'inscription : Validation métier E2E non prouvée
- FIN-FEE-03 Mensualités et échéanciers : Validation métier E2E non prouvée
- FIN-FEE-04 Bourses et remises : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-FEE-01 : Grilles tarifaires (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-FEE-02 : Frais d'inscription (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-FEE-03 : Mensualités et échéanciers (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-FEE-04 : Bourses et remises (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/fees) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
