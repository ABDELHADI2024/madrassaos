# Fiche page 72/92 — `/school/homework`

## 1. Identification
- Route : `/school/homework` · Espace : Établissement · Sous-modules catalogue rattachés : PED-HOM-01, PED-HOM-02, PED-HOM-03, PED-HOM-04, PED-LMS-02, PED-LMS-03, PED-LMS-04, PED-LMS-05
## 2. Objectif métier
- PED-HOM-01 Leçons du jour : Validation métier E2E non prouvée
- PED-HOM-02 Devoirs et échéances : Validation métier E2E non prouvée
- PED-HOM-03 Pièces jointes : Fonctionnalité partielle ou interface sans couverture complète
- PED-HOM-04 Suivi des rendus : Validation métier E2E non prouvée
- PED-LMS-02 Quiz et exercices : Fonctionnalité partielle ou interface sans couverture complète
- PED-LMS-03 Dépôt de travaux : Validation métier E2E non prouvée
- PED-LMS-04 Correction et feedback : Validation métier E2E non prouvée
- PED-LMS-05 Suivi d'apprentissage : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-HOM-01 : Leçons du jour (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-HOM-02 : Devoirs et échéances (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-HOM-03 : Pièces jointes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-HOM-04 : Suivi des rendus (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-LMS-02 : Quiz et exercices (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-LMS-03 : Dépôt de travaux (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-LMS-04 : Correction et feedback (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-LMS-05 : Suivi d'apprentissage (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/homework) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
