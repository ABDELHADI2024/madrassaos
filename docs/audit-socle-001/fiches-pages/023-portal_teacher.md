# Fiche page 23/92 — `/portal/teacher`

## 1. Identification
- Route : `/portal/teacher` · Espace : Portails (enseignant) · Sous-modules catalogue rattachés : COM-TPO-01, COM-TPO-02, COM-TPO-03, COM-TPO-04
## 2. Objectif métier
- COM-TPO-01 Classes attribuées : Validation métier E2E non prouvée
- COM-TPO-02 Appel et notes : Validation métier E2E non prouvée
- COM-TPO-03 Devoirs et contenus : Validation métier E2E non prouvée
- COM-TPO-04 Communication autorisée : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- COM-TPO-01 : Classes attribuées (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-TPO-02 : Appel et notes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-TPO-03 : Devoirs et contenus (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-TPO-04 : Communication autorisée (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/portal/teacher) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
