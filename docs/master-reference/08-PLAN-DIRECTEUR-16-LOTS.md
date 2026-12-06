# SMS PRO — Plan directeur des 16 LOTS
Date : 2026-12-06. Références : REF-002 à REF-005. Baseline documentaire provisoire : 9 pôles, 56 modules, 244 sous-modules, 297 écarts et 50 chantiers déclarés ; certification individuelle restante. Ce plan ne constitue pas une preuve d'implémentation.

## Ordre et dépendances
LOT-01 est un contrôle documentaire léger, non un nouveau cycle d'audit. LOT-02 est le premier chantier exécutable. Les dépendances ci-dessous sont des portes de validation, non des interdictions de préparer les travaux en parallèle.

| LOT | Périmètre | Dépendances | Critères essentiels |
|---|---|---|---|
| 01 | Référentiel et traçabilité | REF-002–005 | Identifiants stables, anomalies rattachées, preuves et écarts ouverts |
| 02 | Supabase et sécurité P0 | 01 (baseline provisoire) | Migrations réconciliées, adhésion canonique, colonnes alignées, grants/RLS vérifiés, isolation négative testée |
| 03 | Identités, rôles, permissions | 02 | Auth, invitations, révocation, délégations, refus inter-écoles |
| 04 | Plateforme SaaS | 02–03 | Administration plateforme, activation modules, séparation des privilèges |
| 05 | Espace groupe | 02–04 | Consolidation réelle, périmètre groupe contrôlé, absence de fuite |
| 06 | Administration scolaire | 02–03 | Admissions, inscriptions, élèves et organisation persistés, transitions validées |
| 07 | Pédagogie | 06 | Présences, devoirs, notes et examens ; règles et calculs testés |
| 08 | Finance scolaire | 02–03,06 | Facturation/paiement atomiques, idempotence, rapprochement, caisse arbitrée |
| 09 | Portail parent | 03,06–08 | Liens parent-enfant, accès multi-écoles autorisés, parcours et fichiers sécurisés |
| 10 | Portails enseignant et élève | 03,06–07 | Accès par affectation, parcours pédagogiques et refus négatifs |
| 11 | Communication | 03,06 | Destinataires autorisés, messages et notifications fiables, consentement applicable |
| 12 | RH et logistique | 03,06 | Personnel, transport, restauration ; workflows persistés et accès limités |
| 13 | Documents et intégrations | 02–03 | Stockage privé, contrôle des fichiers, import/export et API testés |
| 14 | Design et UI/UX | Transverse dès 03 ; clôture après 04–13 | Responsive, accessibilité, états d'erreur, cartes alphabétiques |
| 15 | Applications mobiles | 02–03,09–11,13–14 | Android/iOS, branding école, auth et parcours réels, builds validés |
| 16 | Recette et production | 01–15 | E2E, sécurité, restauration, monitoring, déploiement approuvé, aucun P0 ouvert |

## Vagues
1. Baseline légère LOT-01 puis exécution LOT-02, puis LOT-03.
2. LOT-04, LOT-06, LOT-13 en parallèle après leurs portes ; LOT-05 après LOT-04.
3. LOT-07, LOT-08, LOT-11, LOT-12 après leurs prérequis.
4. LOT-09, LOT-10, clôture LOT-14 puis LOT-15.
5. LOT-16. Aucun passage en production sans approbation explicite.

## Règles communes
- Branche documentaire docs/madrassaos-master-reference ; développement sur branche dédiée issue de la baseline applicative vérifiée, sans fusion automatique.
- Supabase DEV uniquement ; vérifier l'identité du projet avant toute opération ; jamais de secrets dans Git, jamais de données réelles dans les tests.
- Audit ciblé avant correction, migrations additives et reproductibles, sauvegarde et plan de retour avant mutation distante ; aucune suppression destructive sans accord.
- Chaque LOT livre diff, tests exécutés avec résultats, preuves expurgées, anomalies résiduelles et verdict GO/NO GO. Un test non exécuté n'est pas PASS.
- RLS et grants contrôlés avec vrais JWT de test, au moins deux écoles, rôles autorisés et interdits ; ne pas confondre service_role et utilisateur.
- Préserver les parcours existants, traiter les pièces jointes transversalement, application mobile mutualisée avec branding école.
- Les 16 intitulés et dépendances sont la synthèse opérationnelle validée dans la conversation ; la correspondance exacte avec les identifiants REF-005 reste à confirmer à partir des fichiers sources, sans bloquer les corrections P0 indépendantes.

## Premier ordre de mission
LOT-02 : réconciliation migrations, double système d'adhésion, grants/permissions, alignement colonnes, tests de sécurité. Priorité P0. Ne pas lancer LOT-03 avant validation des portes de sécurité.
