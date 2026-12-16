# Fiche page 71/92 — `/school/grades`

## 1. Identification
- Route : `/school/grades` · Espace : Établissement · Sous-modules catalogue rattachés : PED-GRD-01, PED-GRD-02, PED-GRD-03
## 2. Objectif métier
- PED-GRD-01 Évaluations chiffrées : Aucune session authentifiée de recette disponible
- PED-GRD-02 Coefficients et moyennes : Aucune session authentifiée de recette disponible
- PED-GRD-03 Appréciations : Aucune session authentifiée de recette disponible
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-GRD-01 : Évaluations chiffrées (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-GRD-02 : Coefficients et moyennes (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-GRD-03 : Appréciations (statut catalogue V4 : IMPLEMENTE NON TESTE)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/grades) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
