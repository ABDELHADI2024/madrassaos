# M01-02 — Conformité INT1 `/platform` (Console Opérateur Plateforme)

Attendu (référentiel) → Trouvé (code + Chromium) → Manquant → Développé (M01) → Testé → Verdict

## INT1-01 Tableau de bord
- Attendu : KPIs réels (établissements actifs/préparation/suspendus, groupes, prospects, abonnements actifs/essai, échéances, alertes facturation, ouvertures en attente, activité récente) + clics vers listes filtrées.
- Trouvé : KPIs réels calculés (`computePlatformKpis`) : établissements actifs/total, abonnements en essai, encaissements SaaS (formatMoneyCents) — vérifiés en code et à l'écran (25 boutons). Ouverture en attente : non mis en évidence en KPI dédié.
- Manquant : KPI « ouvertures en attente » cliquable ; alertes d'échéance.
- Verdict : **PARTIEL**.

## INT1-02 Prospects
- Trouvé : formulaire + liste + Filtrer + actions (`createSaasProspect`, `updateSaasProspectDetails`, `updateProspectStage`, `convertProspectToSchool`) réelles ; création prouvée en recette antérieure (autopsie). Doublons : contrainte/contrôle serveur à confirmer par test dédié.
- Verdict : **PARTIEL** (moteur présent ; doublons/historique interactions NON TESTÉS en M01).

## INT1-03 Clients
- Trouvé : pas d'entité « client » distincte — l'équivalent est école/groupe + accord + abonnement (relations par `school_id`). Pas de page clients dédiée.
- Verdict : **PARTIEL** (concept couvert par école/groupe ; fiche client unifiée ABSENTE — proposition : section INT1 « Clients » = vue agrégée par groupe/propriétaire, sans nouvelle table).

## INT1-04 Catalogue commercial
- Trouvé : `PLATFORM_SWITCHES` M01–M14 (libellés + dépendances) utilisés dans les formulaires modules INT1/INT2 ; plans `saas_plans` (3 lignes DEV : TRIAL-30D, ESSENTIEL-AN, PRO-COMPLET-AN). Description commerciale détaillée par module : absente (libellés seuls).
- Verdict : **PARTIEL**.

## INT1-05 Abonnements / INT1-06 Accords / INT1-07 Facturation SaaS
- Trouvé : actions réelles `createSaasSubscription`, `recordSaasPayment`, `createCommercialAgreement` (+ calcul/versionnement via RPC), `validateCommercialAgreement`. Données DEV : saas_subscriptions (ex. active école Recette A), saas_invoices=4, saas_payments=1.
- Verdict : **PARTIEL** (moteurs présents ; transitions résiliation/historique et calculs partiels NON TESTÉS en M01).

## INT1-08 Groupes scolaires
- Trouvé : `createSchoolGroup`, `assignSchoolToGroup` ; liste groupes sur INT1 ; groupe démo avec écoles liées (contrainte vérifiée). Isolation par `group_memberships` (RLS).
- Verdict : **PARTIEL**.

## INT1-09 Support
- Trouvé : `saas_support_tickets` + `updateSupportTicketStatus` ; 0 ticket en DEV. Aucun mandat d'assistance côté INT1 (voir 04-).
- Verdict : **PARTIEL** (table/moteur présents, aucune donnée à tester).

## INT1-10 Audit & sécurité
- Trouvé : `audit_logs` (49 lignes) alimenté par les actions ; pas d'écran de recherche/export dédié sur INT1 dans l'inventaire (journal consultable via fiche établissement onglet Support en M01).
- Verdict : **PARTIEL**.

## INT1-11 Paramètres plateforme
- Trouvé : aucun écran dédié inventorié ; paramètres = constantes code + variables d'environnement (aucun secret affiché).
- Verdict : **ABSENT** (section à créer selon référentiel — ne pas inventer de paramètres non documentés ; seuls : administrateurs plateforme, notifications, langues, sécurité — à cadrer avec le fondateur).

## Navigation M01-A (développé en M01)
- Avant : aucun lien INT1↔INT2 (0 ancre détectée). Après : `PlatformNav` « Interface 1 — Console plateforme » / « Interface 2 — Établissements » avec état actif (`aria-current`), insérée sur INT1, INT2 et la fiche. **Testé Chromium local : navigation visible et fonctionnelle ✅.**
