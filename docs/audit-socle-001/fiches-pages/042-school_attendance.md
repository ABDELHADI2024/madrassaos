# Fiche page 42/92 — `/school/attendance`

## 1. Identification
- Route : `/school/attendance` · Espace : Établissement · Sous-modules catalogue rattachés : PED-ATT-01, PED-ATT-02, PED-ATT-03, PED-ATT-04, PED-DIS-01
## 2. Objectif métier
- PED-ATT-01 Appel enseignant : Aucune session authentifiée de recette disponible
- PED-ATT-02 Absences et retards : Aucune session authentifiée de recette disponible
- PED-ATT-03 Justificatifs parents : Aucune session authentifiée de recette disponible
- PED-ATT-04 Alertes et suivi : Fonctionnalité partielle ou interface sans couverture complète
- PED-DIS-01 Incidents et avertissements : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-ATT-01 : Appel enseignant (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-ATT-02 : Absences et retards (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-ATT-03 : Justificatifs parents (statut catalogue V4 : IMPLEMENTE NON TESTE)
- PED-ATT-04 : Alertes et suivi (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-DIS-01 : Incidents et avertissements (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/attendance) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
