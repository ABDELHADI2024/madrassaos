# Fiche page 4/92 — `/auth/login`

## 1. Identification
- Route : `/auth/login` · Espace : Authentification · Sous-modules catalogue rattachés : SEC-IAM-01
## 2. Objectif métier
- SEC-IAM-01 Authentification : Validation métier E2E non prouvée
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[En-tête][Carte formulaire: email/mot de passe][Bouton][Messages]`
## 4. Contenu attendu (catalogue)
- SEC-IAM-01 : Authentification (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/auth/login) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
