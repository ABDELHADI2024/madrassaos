# Fiche page 13/92 — `/group/policies`

## 1. Identification
- Route : `/group/policies` · Espace : Groupe · Sous-modules catalogue rattachés : GOV-GRP-02, GOV-GRP-03
## 2. Objectif métier
- GOV-GRP-02 Politiques communes : Fonctionnalité partielle ou interface sans couverture complète
- GOV-GRP-03 Autonomie locale : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-GRP-02 : Politiques communes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- GOV-GRP-03 : Autonomie locale (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/group/policies) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
