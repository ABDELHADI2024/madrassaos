# Fiche page 32/92 — `/school/academics/classes`

## 1. Identification
- Route : `/school/academics/classes` · Espace : Établissement · Sous-modules catalogue rattachés : PED-CLS-01, PED-CLS-02, PED-CLS-03, PED-CLS-05
## 2. Objectif métier
- PED-CLS-01 Niveaux et filières : Aucune session authentifiée de recette disponible
- PED-CLS-02 Classes et groupes : Aucune session authentifiée de recette disponible
- PED-CLS-03 Affectation des élèves : Aucune session authentifiée de recette disponible
- PED-CLS-05 Changement de classe : Aucune session authentifiée de recette disponible
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-CLS-01 : Niveaux et filières (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-CLS-02 : Classes et groupes (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-CLS-03 : Affectation des élèves (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-CLS-05 : Changement de classe (statut catalogue V4 : IMPLEMENTE NON TESTE)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/academics/classes) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
