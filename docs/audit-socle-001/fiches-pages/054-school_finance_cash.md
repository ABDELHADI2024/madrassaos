# Fiche page 54/92 — `/school/finance/cash`

## 1. Identification
- Route : `/school/finance/cash` · Espace : Établissement · Sous-modules catalogue rattachés : FIN-CSH-01, FIN-CSH-02
## 2. Objectif métier
- FIN-CSH-01 Ouverture et clôture de caisse : Fonctionnalité partielle ou interface sans couverture complète
- FIN-CSH-02 Petites dépenses : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- FIN-CSH-01 : Ouverture et clôture de caisse (statut catalogue V4 : INTERFACE UNIQUEMENT)
- FIN-CSH-02 : Petites dépenses (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/finance/cash) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
