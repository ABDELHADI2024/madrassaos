# Fiche page 89/92 — `/school/students`

## 1. Identification
- Route : `/school/students` · Espace : Établissement · Sous-modules catalogue rattachés : PED-STU-01, PED-STU-02, PED-STU-03, PED-STU-04, PED-STU-06, SEC-PRV-02
## 2. Objectif métier
- PED-STU-01 Dossier élève : Validation métier E2E non prouvée
- PED-STU-02 Responsables légaux : Validation métier E2E non prouvée
- PED-STU-03 Contacts et autorisations de sortie : Validation métier E2E non prouvée
- PED-STU-04 Relations fratrie : Validation métier E2E non prouvée
- PED-STU-06 Consentements : Validation métier E2E non prouvée
- SEC-PRV-02 Consentements et finalités : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-STU-01 : Dossier élève (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-STU-02 : Responsables légaux (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-STU-03 : Contacts et autorisations de sortie (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-STU-04 : Relations fratrie (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-STU-06 : Consentements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-PRV-02 : Consentements et finalités (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/students) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
