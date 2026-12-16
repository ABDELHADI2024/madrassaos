# Fiche page 82/92 — `/school/logistics/canteen`

## 1. Identification
- Route : `/school/logistics/canteen` · Espace : Établissement · Sous-modules catalogue rattachés : LOG-CAN-01, LOG-CAN-02, LOG-CAN-03, LOG-CAN-04
## 2. Objectif métier
- LOG-CAN-01 Menus et régimes : Validation métier E2E non prouvée
- LOG-CAN-02 Réservations de repas : Validation métier E2E non prouvée
- LOG-CAN-03 Pointage de consommation : Validation métier E2E non prouvée
- LOG-CAN-04 Facturation cantine : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- LOG-CAN-01 : Menus et régimes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-CAN-02 : Réservations de repas (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-CAN-03 : Pointage de consommation (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-CAN-04 : Facturation cantine (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/logistics/canteen) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
