# Fiche page 61/92 — `/school/governance/audit`

## 1. Identification
- Route : `/school/governance/audit` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-ORG-04, SEC-IAM-05, SEC-AUD-01, SEC-AUD-02, SEC-AUD-03
## 2. Objectif métier
- GOV-ORG-04 Historique organisationnel : Validation métier E2E non prouvée
- SEC-IAM-05 Sessions et révocation : Validation métier E2E non prouvée
- SEC-AUD-01 Journal des actions : Validation métier E2E non prouvée
- SEC-AUD-02 Historique des validations : Validation métier E2E non prouvée
- SEC-AUD-03 Exports d'audit : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-ORG-04 : Historique organisationnel (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-IAM-05 : Sessions et révocation (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-AUD-01 : Journal des actions (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-AUD-02 : Historique des validations (statut catalogue V4 : INTERFACE UNIQUEMENT)
- SEC-AUD-03 : Exports d'audit (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/governance/audit) · UI : non observée dans les menus des landings · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
