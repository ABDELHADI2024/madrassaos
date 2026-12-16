# Fiche page 38/92 — `/school/academics/timetable`

## 1. Identification
- Route : `/school/academics/timetable` · Espace : Établissement · Sous-modules catalogue rattachés : PED-TIM-01, PED-TIM-02, PED-TIM-03, PED-TIM-04
## 2. Objectif métier
- PED-TIM-01 Créneaux et calendriers : Validation métier E2E non prouvée
- PED-TIM-02 Salles et ressources : Validation métier E2E non prouvée
- PED-TIM-03 Disponibilités enseignants : Fonctionnalité partielle ou interface sans couverture complète
- PED-TIM-04 Génération sans conflits : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-TIM-01 : Créneaux et calendriers (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-TIM-02 : Salles et ressources (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-TIM-03 : Disponibilités enseignants (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-TIM-04 : Génération sans conflits (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/academics/timetable) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
