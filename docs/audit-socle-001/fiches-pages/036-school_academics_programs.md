# Fiche page 36/92 — `/school/academics/programs`

## 1. Identification
- Route : `/school/academics/programs` · Espace : Établissement · Sous-modules catalogue rattachés : PED-CUR-03, PED-CUR-04
## 2. Objectif métier
- PED-CUR-03 Progressions pédagogiques : Fonctionnalité partielle ou interface sans couverture complète
- PED-CUR-04 Objectifs d'apprentissage : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- PED-CUR-03 : Progressions pédagogiques (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PED-CUR-04 : Objectifs d'apprentissage (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/academics/programs) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
