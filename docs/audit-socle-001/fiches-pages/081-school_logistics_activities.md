# Fiche page 81/92 — `/school/logistics/activities`

## 1. Identification
- Route : `/school/logistics/activities` · Espace : Établissement · Sous-modules catalogue rattachés : COM-CAL-03, COM-CAL-04, LOG-ACT-01, LOG-ACT-02, LOG-ACT-03, LOG-ACT-04
## 2. Objectif métier
- COM-CAL-03 Sorties et événements : Fonctionnalité partielle ou interface sans couverture complète
- COM-CAL-04 Inscriptions aux événements : Fonctionnalité partielle ou interface sans couverture complète
- LOG-ACT-01 Clubs et ateliers : Validation métier E2E non prouvée
- LOG-ACT-02 Garderie et étude surveillée : Validation métier E2E non prouvée
- LOG-ACT-03 Inscriptions et présences : Validation métier E2E non prouvée
- LOG-ACT-04 Tarifs des activités : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- COM-CAL-03 : Sorties et événements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-CAL-04 : Inscriptions aux événements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-ACT-01 : Clubs et ateliers (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-ACT-02 : Garderie et étude surveillée (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-ACT-03 : Inscriptions et présences (statut catalogue V4 : INTERFACE UNIQUEMENT)
- LOG-ACT-04 : Tarifs des activités (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/logistics/activities) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
