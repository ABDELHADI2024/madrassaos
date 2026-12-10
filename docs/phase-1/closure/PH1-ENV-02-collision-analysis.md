# PH1-ENV-02 D.3-D — Analyse des collisions de versions

Méthode : lecture intégrale des fichiers, extraction des effets SQL (CREATE/ALTER/DROP/GRANT/REVOKE),
aucune déduction depuis les seuls noms. Statuts MACV statiques ; toute classification dynamique
(IN_SNAPSHOT) reste NOT_VERIFIED tant que les catalogues n'ont pas été comparés après restauration.

## Inventaire vérifié

- 120 fichiers `.sql` dans `supabase/migrations/` (branche fix/phase-1-functional-stabilization, état 4ff1c86).
- 3 collisions de préfixe 14 chiffres, identiques à celles annoncées. Aucune autre collision.

## Collision 1 — `20261203000000`

| Fichier | Effets (extraits vérifiés) |
| --- | --- |
| `20261203000000_p1_cash_reconciliation.sql` (8 185 o) | `school_payments`/`school_cash_registers` ALTER ; `sms_prevent_payment_on_closed_register()` + trigger ; `sms_record_school_payment()` (ACL révoquées à public/anon, accordées à authenticated, service_role) ; `sms_close_school_cash_register()` |
| `20261203000000_sms_finance_reversal_cancel.sql` (3 716 o) | `sms_reverse_school_payment()` ; `sms_cancel_school_invoice()` ; écritures `audit_logs` |

**Analyse** : ensembles d'effets **disjoints** (réconciliation/caisse vs inversion/annulation). Aucun conflit de définition, aucune dépendance croisée. Les deux migrations sont nécessaires au périmètre LOT-08 (paiements atomiques, avoirs, annulations, caisse).

**Résolution** : les deux entrent dans le plan de rejeu. L'ordre alphabétique (`p1_…` avant `sms_…`) est sûr : effets disjoints, aucun prérequis entre eux. Aucun renommage nécessaire pour le rejeu via plan.

**Risque CLI résiduel** : un futur `supabase db reset` échouera toujours sur la version dupliquée tant que les deux fichiers partagent le préfixe. Stratégie à trancher hors D.3 (déplacer l'une des deux derrière un préfixe non appliqué en DEV) — statut DEV de chaque fichier NOT_VERIFIED (aucun accès DEV historique depuis cet environnement).

## Collision 2 — `20261203013000`

| Fichier | Effets |
| --- | --- |
| `20261203013000_notif_boundary_owner_fix.sql` (126 o) | **AUCUN** — deux lignes de commentaire, zéro instruction SQL |
| `20261203013000_notif_owner_policy_fix.sql` (836 o) | `v4_roles_for_policy()` wrapper SECURITY DEFINER ; `DROP POLICY` + `CREATE POLICY v4_notif_read` acceptant tous les rôles v4 directs (owner inclus) |

**Analyse** : le premier fichier est un **no-op documentaire** ; son intention (« garde RESTRICTIVE notifications_log : accepte tout rôle v4 direct, owner inclus ») est **intégralement réalisée** par le second fichier (en-tête : « Appliquée en DEV le 2026-12-02 (names: v4_roles_policy_wrapper, notif_read_v4) »).

**Résolution** : `notif_boundary_owner_fix.sql` → `DUPLICATE_EQUIVALENT` (équivalence d'intention démontrée, aucun effet SQL propre). Il est **exclu du plan de rejeu** (aucun effet à reproduire). `notif_owner_policy_fix.sql` → à rejouer si absent du snapshot.

**Risque CLI résiduel** : collision de version pure entre un fichier sans effet et un fichier porteur. À résoudre plus tard par suppression tracée du no-op ou renumérotation — hors périmètre immédiat.

## Collision 3 — `20261207000013`

| Fichier | Effets (extraits vérifiés) |
| --- | --- |
| `20261207000013_lot12_hr_logistics_rls_and_rpc.sql` (4 236 o) | Politiques restrictives `hr_contracts`, `hr_payroll`, `logistics_infirmary` ; RPC `sms_borrow_library_book` / `sms_return_library_book` (ACL révoquées/accordées) |
| `20261207000013_lot13_documents_massar_ged.sql` (13 822 o) | `ALTER TABLE students`, `school_documents` ; `ged_categories`, `ged_document_versions`, `ged_document_links` + index ; domaine documents/Massar/GED/`integration_webhooks` |

**Analyse** : domaines **disjoints** (RH/logistique vs documents/GED). Aucune définition partagée, aucun ordre forcé entre eux. Les deux sont nécessaires (LOT-12 et LOT-13).

**Résolution** : les deux entrent dans le plan ; l'ordre alphabétique (`lot12…` avant `lot13…`) est sûr. `lot13` référençant `profiles`/`students` — présents dans le snapshot — la dépendance est portée par la restauration, pas par lot12.

**Risque CLI résiduel** : identique à la collision 1 (version dupliquée pour futurs resets Supabase CLI).

## Synthèse pour le plan de rejeu

| Fichier | Statut statique | Dans le plan ? |
| --- | --- | --- |
| `20261203000000_p1_cash_reconciliation.sql` | REPLAY_REQUIRED (si absent du snapshot — NOT_VERIFIED dynamique) | Oui |
| `20261203000000_sms_finance_reversal_cancel.sql` | REPLAY_REQUIRED (idem) | Oui |
| `20261203013000_notif_boundary_owner_fix.sql` | DUPLICATE_EQUIVALENT (no-op documentaire) | **Non** |
| `20261203013000_notif_owner_policy_fix.sql` | REPLAY_REQUIRED (si absent du snapshot) | Oui |
| `20261207000013_lot12_hr_logistics_rls_and_rpc.sql` | REPLAY_REQUIRED (si absent du snapshot) | Oui |
| `20261207000013_lot13_documents_massar_ged.sql` | REPLAY_REQUIRED (si absent du snapshot) | Oui |

## Limites déclarées (MACV)

- Classifications `REPLAY_REQUIRED` vs `IN_SNAPSHOT` : **NOT_VERIFIED dynamiquement** — la comparaison catalogue ↔ snapshot (D.3-B) exige un environnement PostgreSQL réel, indisponible dans l'environnement d'exécution actuel (API GitHub uniquement, sans Docker/psql/Supabase CLI).
- Statut DEV historique de chaque fichier : non vérifiable ici (aucun accès DEV autorisé pendant la mission).
- L'ordre alphabétique imposé par le parseur du workflow est démontré sûr **pour les 3 collisions**, faute de dépendances croisées.
