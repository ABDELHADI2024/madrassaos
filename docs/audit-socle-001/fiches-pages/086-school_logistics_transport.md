# Fiche page 86/92 — `/school/logistics/transport`

## 1. Identification
- Route : `/school/logistics/transport` · Espace : Établissement · Sous-modules catalogue rattachés : LOG-TRN-01, LOG-TRN-02, LOG-TRN-03, LOG-TRN-04
## 2. Objectif métier
- LOG-TRN-01 Lignes et arrêts : Validation métier E2E non prouvée
- LOG-TRN-02 Affectation élèves : Validation métier E2E non prouvée
- LOG-TRN-03 Chauffeurs et véhicules : Validation métier E2E non prouvée
- LOG-TRN-04 Pointage montée-descente : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- LOG-TRN-01 : Lignes et arrêts (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-TRN-02 : Affectation élèves (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-TRN-03 : Chauffeurs et véhicules (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-TRN-04 : Pointage montée-descente (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/logistics/transport) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
