# Fiche page 7/92 — `/group`

## 1. Identification
- Route : `/group` · Espace : Groupe · Sous-modules catalogue rattachés : GOV-GRP-01
## 2. Objectif métier
- GOV-GRP-01 Établissements du groupe : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Navigation][KPI xN][Graphiques/cartes][Tâches][Alertes]`
## 4. Contenu attendu (catalogue)
- GOV-GRP-01 : Établissements du groupe (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/group) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
