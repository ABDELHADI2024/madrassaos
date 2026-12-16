# Fiche page 62/92 — `/school/governance/delegations`

## 1. Identification
- Route : `/school/governance/delegations` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-NOM-01, GOV-NOM-02, GOV-NOM-03, GOV-NOM-04
## 2. Objectif métier
- GOV-NOM-01 Nomination des responsables : Aucune session authentifiée de recette disponible
- GOV-NOM-02 Délégations temporaires : Aucune session authentifiée de recette disponible
- GOV-NOM-03 Révocation et expiration : Aucune session authentifiée de recette disponible
- GOV-NOM-04 Suppléances : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-NOM-01 : Nomination des responsables (statut catalogue V4 : IMPLEMENTE NON TESTE)
- GOV-NOM-02 : Délégations temporaires (statut catalogue V4 : IMPLEMENTE NON TESTE)
- GOV-NOM-03 : Révocation et expiration (statut catalogue V4 : IMPLEMENTE NON TESTE)
- GOV-NOM-04 : Suppléances (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/governance/delegations) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
