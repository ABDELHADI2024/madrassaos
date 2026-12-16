# Fiche page 58/92 — `/school/finance/payments`

## 1. Identification
- Route : `/school/finance/payments` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-PAY-01, FIN-PAY-02, FIN-PAY-04, FIN-PAY-05
## 2. Objectif métier
- FIN-PAY-01 Espèces et chèques : Validation métier E2E non prouvée
- FIN-PAY-02 Virements : Fonctionnalité partielle ou interface sans couverture complète
- FIN-PAY-04 Affectation des règlements : Validation métier E2E non prouvée
- FIN-PAY-05 Annulations et remboursements : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-PAY-01 : Espèces et chèques (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-PAY-02 : Virements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-PAY-04 : Affectation des règlements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-PAY-05 : Annulations et remboursements (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/payments) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
