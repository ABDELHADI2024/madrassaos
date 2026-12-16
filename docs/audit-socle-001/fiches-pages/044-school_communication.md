# Fiche page 44/92 — `/school/communication`

## 1. Identification
- Route : `/school/communication` · Espace : Établissement · Sous-modules catalogue rattachés : GOV-TSK-04, COM-MSG-01, COM-MSG-02, COM-NTF-03, COM-NTF-04, COM-NTF-05, COM-CAL-01, COM-CAL-02, COM-SRV-01, COM-SRV-03, PIL-OBJ-04
## 2. Objectif métier
- GOV-TSK-04 Notifications de responsabilité : Fonctionnalité partielle ou interface sans couverture complète
- COM-MSG-01 Conversations internes : Validation métier E2E non prouvée
- COM-MSG-02 Échanges parents-école : Validation métier E2E non prouvée
- COM-NTF-03 Notifications push : Fonctionnalité partielle ou interface sans couverture complète
- COM-NTF-04 Préférences et consentements : Fonctionnalité partielle ou interface sans couverture complète
- COM-NTF-05 Journal d'envoi : Fonctionnalité partielle ou interface sans couverture complète
- COM-CAL-01 Calendrier scolaire : Fonctionnalité partielle ou interface sans couverture complète
- COM-CAL-02 Réunions parents-enseignants : Fonctionnalité partielle ou interface sans couverture complète
- COM-SRV-01 Questionnaires : Fonctionnalité partielle ou interface sans couverture complète
- COM-SRV-03 Résultats agrégés : Fonctionnalité partielle ou interface sans couverture complète
- PIL-OBJ-04 Enquêtes de satisfaction : Fonctionnalité partielle ou interface sans couverture complète
## 3. Wireframe (reconstruit — aucun wireframe validé retrouvé pour cette route)
`[Header][Filtres/Recherche][Tableau/Liste][Pagination][Actions]`
## 4. Contenu attendu (catalogue)
- GOV-TSK-04 : Notifications de responsabilité (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-MSG-01 : Conversations internes (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-MSG-02 : Échanges parents-école (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-NTF-03 : Notifications push (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-NTF-04 : Préférences et consentements (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-NTF-05 : Journal d'envoi (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-CAL-01 : Calendrier scolaire (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-CAL-02 : Réunions parents-enseignants (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-SRV-01 : Questionnaires (statut catalogue V4 : INTERFACE UNIQUEMENT)
- COM-SRV-03 : Résultats agrégés (statut catalogue V4 : INTERFACE UNIQUEMENT)
- PIL-OBJ-04 : Enquêtes de satisfaction (statut catalogue V4 : INTERFACE UNIQUEMENT)
## 5. Actions attendues
Voir matrice des sous-modules (06-) : actions typées par sous-module rattaché ; aucune action exercée en audit lecture seule.
## 6. Formulaires
Validations serveur via Server Actions/RPC (patterns vérifiés sur platform) ; détail par page : NOT TESTED en audit.
## 7. États particuliers
Chargement/vide/erreur/permission/module : mécanismes transverses (middleware, états vides des listes) ; recette par page : NOT TESTED.
## 8. Connexion Supabase
Tables catalogue : À préciser par sous-module · RLS : activée (143/143 tables publiques).
## 9. Comparaison
- Code : route présente (/school/communication) · UI : visible dans un menu observé · Test réel : NOT TESTED (hors landings prouvées 12-)
- Verdict initial : PARTIAL
