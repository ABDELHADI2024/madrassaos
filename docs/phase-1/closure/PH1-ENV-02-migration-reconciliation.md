# PH1-ENV-02 — Matrice de réconciliation snapshot ↔ migrations (Livrable 1)

Statut MACV : **PARTIEL — classification statique publiée, validation dynamique en attente**.

- Base : inventaire CTO `PH1-ENV-02-migration-inventory.md` (commit `4ff1c86`) : 120 fichiers,
  84 EXACT_HISTORY, 14 NAME_MATCH_DIFFERENT_VERSION, 22 NO_NAME_MATCH.
- Règle de classement statique : une migration absente de l'historique Supabase DEV (NO_NAME_MATCH)
  ne peut pas être intégrée au snapshot `restore-dev-v2.sql` (issu de DEV) → REPLAY_REQUIRED.
  Une correspondance de nom ne prouve PAS l'équivalence SQL → NOT_VERIFIED jusqu'à autopsie
  dynamique des catalogues (D.3-B/D.3-I).
- Plan de rejeu publié : `supabase/baseline/verified-post-checkpoint.txt` (22 lignes, ordre
  lexicographique, conforme au parseur du workflow : regex + tri strict).

## 1. Les 22 NO_NAME_MATCH → REPLAY_REQUIRED (dans le plan)

| Migration | Taille (o) | Statut | Justification |
|---|---|---|---|
| 20261203000000_p1_cash_reconciliation.sql | 8185 | REPLAY_REQUIRED | Absente de l'historique DEV ; effets caisse P1 non dans le snapshot. Collision 20261203000000 avec sms_finance_reversal_cancel : effets disjoints (analyse collisions), les deux rejouées, ordre alphabétique sûr. |
| 20261203013000_notif_owner_policy_fix.sql | 836 | REPLAY_REQUIRED | Absente de l'historique DEV. **Porteur SQL unique** de l'effet notif boundary (header : appliquée en DEV le 2026-12-02, names: v4_roles_policy_wrapper, notif_read_v4). |
| 20261203040000_harden_remaining_secdef_functions.sql | 3661 | REPLAY_REQUIRED | Absente de l'historique DEV. |
| 20261206000001_membership_convergence_security_p0.sql | 8069 | REPLAY_REQUIRED | Absente de l'historique DEV. |
| 20261206120000_lot02_security_hardening.sql | 1669 | REPLAY_REQUIRED | Absente de l'historique DEV ; candidat équivalence avec les entrées divergentes `20261206200433_sec_ref_06_lock_rpc_invoice` et `20261206200459_sec_ref_15_fix_v4_teacher_can` — comparaison de corps SQL à faire (D.3-C, en attente). |
| 20261207000002_lot05_school_group_governance.sql | 11990 | REPLAY_REQUIRED | Absente de l'historique DEV (LOT-05). |
| 20261207000003_lot07_pedagogy_exams_programmes_conflicts.sql | 20588 | REPLAY_REQUIRED | Absente (LOT-07). |
| 20261207000008_lot08_finance_cash_reconciliation.sql | 36185 | REPLAY_REQUIRED | Absente (LOT-08). |
| 20261207000009_lot09_parent_portal.sql | 2385 | REPLAY_REQUIRED | Absente (LOT-09). |
| 20261207000010_lot10_teacher_student_portals.sql | 5879 | REPLAY_REQUIRED | Absente (LOT-10). |
| 20261207000011_lot11_communication_notifications.sql | 7624 | REPLAY_REQUIRED | Absente (LOT-11). |
| 20261207000012_lot12_hr_logistics_full.sql | 24043 | REPLAY_REQUIRED | Absente (LOT-12). |
| 20261207000013_lot12_hr_logistics_rls_and_rpc.sql | 4246 | REPLAY_REQUIRED | Absente ; collision 20261207000013 avec lot13 : domaines disjoints (RH/RPC vs documents/GED), les deux rejouées. |
| 20261207000013_lot13_documents_massar_ged.sql | 13837 | REPLAY_REQUIRED | Absente (LOT-13, incl. integration_webhooks). |
| 20261207000015_lot15_mobile_push_devices.sql | 5220 | REPLAY_REQUIRED | Absente (LOT-15). |
| 20261208090604_sec_eleve_04_student_requests_grants.sql | 922 | REPLAY_REQUIRED | Post-checkpoint (8 déc.). |
| 20261208090803_sec_eleve_03_request_guards.sql | 1716 | REPLAY_REQUIRED | Post-checkpoint. |
| 20261208091001_sec_eleve_01_submission_guards.sql | 3061 | REPLAY_REQUIRED | Post-checkpoint. |
| 20261208091002_sec_eleve_02_submission_fields.sql | 1787 | REPLAY_REQUIRED | Post-checkpoint. |
| 20261208120000_p0_webhook_secret_column_acl.sql | 1709 | REPLAY_REQUIRED | Post-checkpoint (LOT D). |
| 20261208123000_p0_student_request_identity_immutable.sql | 1417 | REPLAY_REQUIRED | Post-checkpoint (LOT B). |
| 20261209064500_p0_webhook_effective_select_acl.sql | 1157 | REPLAY_REQUIRED | Post-checkpoint ; doit neutraliser les SELECT hérités au niveau table. |
| 20261209120000_p0_report_card_latest_unique_index.sql | 300 | REPLAY_REQUIRED | Post-checkpoint (correctif bulletins) ; index unique partiel anti-concurrence sur is_latest. IF NOT EXISTS, replay-safe. |

Contrôles du plan : 22 fichiers, tous existants dans `supabase/migrations/`, aucun vide
(tailles vérifiées via l'API GitHub sur la branche), aucun doublon, tri lexicographique strict
vérifié programmatiquement (`plan == sorted(set(plan))`).

## 2. Les 14 NAME_MATCH_DIFFERENT_VERSION → examen individuel (statut NOT_VERIFIED par défaut)

| Migration | Taille (o) | Statut | Constat |
|---|---|---|---|
| 20261203013000_notif_boundary_owner_fix.sql | 126 | DUPLICATE_EQUIVALENT (no-op) | **Commentaire pur, 0 SQL** (autopsie fichier, API GitHub). Aucun effet à rejouer. |
| 20261203014000_v4_roles_policy_wrapper.sql | — | DUPLICATE_EQUIVALENT (no-op) | **Commentaire pur, 0 SQL.** L'effet DEV enregistré sous ce nom n'a pas de porteur SQL GitHub ; l'effet réel est porté par `notif_owner_policy_fix.sql` (REPLAY_REQUIRED). |
| 20261203015000_notif_read_v4.sql | — | DUPLICATE_EQUIVALENT (no-op) | **Commentaire pur, 0 SQL.** Même conclusion que ci-dessus. |
| 11 autres fichiers NAME_MATCH | — | NOT_VERIFIED | Équivalence SQL non démontrée : comparaison de corps/ACL/effets à réaliser (D.3-C) ; ne sont pas dans le plan car l'hypothèse statique est « effets présents dans le snapshot via une version DEV différente », à confirmer par autopsie dynamique des catalogues. |
| 20261206120000_lot02_security_hardening.sql est compté côté NO_NAME_MATCH | — | voir §1 | Comparaison avec `20261206200433`/`20261206200459` pendante. |

> Les tailles exactes des fichiers NAME_MATCH restants figurent dans l'inventaire CTO
> (commit `4ff1c86`) ; elles ne sont pas recopiées ici faute de relecture exhaustive de chaque
> fichier à ce stade — statut NOT_VERIFIED assumé.

## 3. Les 84 EXACT_HISTORY → IN_SNAPSHOT (hypothèse) / NOT_VERIFIED (preuve)

Hypothèse statique : correspondance exacte nom+version avec l'historique DEV ⇒ appliquées en DEV
avant le snapshot ⇒ effets inclus dans `restore-dev-v2.sql`. **Preuve dynamique exigée** :
après restauration, comparer les catalogues (pg_class, pg_proc, pg_policy, information_schema)
aux effets déclarés de chaque migration. Non réalisée à ce stade → NOT_VERIFIED (dynamique).

## 4. Collisions de préfixe (D.3-D)

Détail complet : `docs/phase-1/closure/PH1-ENV-02-collision-analysis.md` (commit `c4ec1ac`).
Synthèse :
1. `20261203000000` : effets disjoints → les deux dans le plan, ordre alphabétique.
2. `20261203013000` : `notif_boundary_owner_fix` no-op (exclu) ; `notif_owner_policy_fix` dans le plan.
3. `20261207000013` : effets disjoints → les deux dans le plan, ordre alphabétique.

Résiduel : l'ordre par nom complet résout le rejeu du plan, mais les collisions de préfixe
resteront un risque pour les futures commandes Supabase CLI (deux fichiers = même version) ;
à traiter par une stratégie dédiée (renommage de fichiers non appliqués en DEV, ou registre
interne), hors périmètre immédiat — documenté comme anomalie restante.

## 5. Preuves et limites

- Preuves actuelles : autopsies de fichiers via API GitHub (contenus et tailles), inventaire CTO,
  analyse des collisions. Aucune sortie de test dynamique n'est disponible depuis cet
  environnement (pas de Docker/psql/Supabase CLI, pas d'accès aux logs Actions).
- La validation dynamique (restauration snapshot + rejeu du plan + comparaison de catalogues +
  deux reconstructions vierges indépendantes) doit être exécutée en CI (job postgres-factory)
  ou par l'agent local. Tant que cette preuve manque, le verdict reste PARTIEL.
