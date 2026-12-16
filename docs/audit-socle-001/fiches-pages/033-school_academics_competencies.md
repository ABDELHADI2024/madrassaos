# Fiche page 33/92 — `/school/academics/competencies`

## 1. Identification
- Route : `/school/academics/competencies` · Espace : Établissement · Sous-modules catalogue rattachés : PED-CMP-01, PED-CMP-02, PED-CMP-03, PED-CMP-04
## 2. Objectif métier
- PED-CMP-01 Référentiel de compétences : Fonctionnalité partielle ou interface sans couverture complète
- PED-CMP-02 Grilles d'évaluation : Fonctionnalité partielle ou interface sans couverture complète
- PED-CMP-03 Progression individuelle : Fonctionnalité partielle ou interface sans couverture complète
- PED-CMP-04 Bilans sans notes : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-CMP-01 : Référentiel de compétences (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-CMP-02 : Grilles d'évaluation (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-CMP-03 : Progression individuelle (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-CMP-04 : Bilans sans notes (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/academics/competencies) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
