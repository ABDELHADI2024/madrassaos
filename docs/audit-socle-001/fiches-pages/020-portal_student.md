# Fiche page 20/92 — `/portal/student`

## 1. Identification
- Route : `/portal/student` · Espace : Portails (élève) · Sous-modules catalogue rattachés : COM-SPO-01, COM-SPO-02, COM-SPO-03, COM-SPO-04
## 2. Objectif métier
- COM-SPO-01 Emploi du temps : Validation métier E2E non prouvée
- COM-SPO-02 Devoirs et ressources : Validation métier E2E non prouvée
- COM-SPO-03 Résultats publiés : Validation métier E2E non prouvée
- COM-SPO-04 Demandes autorisées : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- COM-SPO-01 : Emploi du temps (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-SPO-02 : Devoirs et ressources (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-SPO-03 : Résultats publiés (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-SPO-04 : Demandes autorisées (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/portal/student) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
