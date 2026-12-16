# Fiche page 73/92 — `/school/hr`

## 1. Identification
- Route : `/school/hr` · Espace : Établissement · Sous-modules catalogue rattachés : HR-EMP-01, HR-EMP-02, HR-WRK-01, HR-WRK-02, HR-WRK-04, HR-PAYR-01, HR-HRD-01, HR-HRD-03
## 2. Objectif métier
- HR-EMP-01 Identité et pièces RH : Validation métier E2E non prouvée
- HR-EMP-02 Contrats et avenants : Fonctionnalité partielle ou interface sans couverture complète
- HR-WRK-01 Plannings et heures : Fonctionnalité partielle ou interface sans couverture complète
- HR-WRK-02 Congés et absences : Fonctionnalité partielle ou interface sans couverture complète
- HR-WRK-04 Heures supplémentaires : Fonctionnalité partielle ou interface sans couverture complète
- HR-PAYR-01 Éléments variables : Fonctionnalité partielle ou interface sans couverture complète
- HR-HRD-01 Recrutement : Fonctionnalité partielle ou interface sans couverture complète
- HR-HRD-03 Formation continue : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- HR-EMP-01 : Identité et pièces RH (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-EMP-02 : Contrats et avenants (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-WRK-01 : Plannings et heures (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-WRK-02 : Congés et absences (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-WRK-04 : Heures supplémentaires (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-PAYR-01 : Éléments variables (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-HRD-01 : Recrutement (statut catalogue V4 : INTERFACE UNIQUEMENT)
- HR-HRD-03 : Formation continue (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/hr) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
