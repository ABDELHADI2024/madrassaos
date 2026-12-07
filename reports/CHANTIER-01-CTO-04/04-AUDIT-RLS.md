# CHANTIER 01 — CORRECTIF CTO 04 — Audit RLS Migration 0010

## Constat sur l’affirmation “25 tables sans politiques”

- Aucune migration nommée `0010` n’est présente dans la branche actuelle.
- Les migrations présentes utilisent des noms datés (`v1_*`, `v3_*`, `v4_*`, `chantier01_commercial_workflow.sql`).
- L’affirmation “25 tables sans politiques” n’est donc **pas reproductible telle quelle** à partir du schéma actuel.
- L’audit montre une couverture RLS inégale : certaines tables ont des politiques mais pas `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` (politiques créées mais inopérantes), d’autres ont RLS sans politique (refus par défaut), et quelques tables n’ont ni RLS ni politique.

## Inventaire détecté
Preuve brute : `preuves/04-inventaire-rls.tsv` (généré à partir des fichiers de migration, lecture seule).

Exemples de situations à risque :

| Table | Origine migration | RLS détecté | Politiques créées | Politiques supprimées | Risque réel | Correction proposée |
|---|---|---|---|---|---|---|
| `saas_plans` | `20261129171010_v3_01...` | Non | 3 | 0 | Lecture/écriture non isolée par école | Activer RLS + politiques abonnement/plan |
| `saas_subscriptions` | `20261129171010_v3_01...` | Non | 4 | 3 | Accès abonnements non cloisonné | Activer RLS + politique école/membre |
| `saas_invoices` | `20261129171010_v3_01...` | Non | 4 | 3 | Factures SaaS exposées | Activer RLS + lecture école/propriétaire |
| `saas_payments` | `20261129171010_v3_01...` | Non | 3 | 2 | Paiements exposés | Activer RLS + écriture RPC uniquement |
| `saas_support_tickets` | `20261129171010_v3_01...` | Non | 1 | 0 | Tickets non isolés | Activer RLS + politique école |
| `school_roles` | `20261129171034_v3_02...` | Non | 2 | 0 | Rôles non cloisonnés | Activer RLS + lecture école |
| `memberships` | `20261129171034_v3_02...` | Non | 2 | 0 | Adhérents non cloisonnés | Activer RLS + membership scolaire |
| `audit_logs` | `20261129171034_v3_02...` | Non | 2 | 0 | Journaux non cloisonnés | Activer RLS + lecture administrateur/auditeur |
| `grade_entries` | `20261129171034_v3_02...` | Non | 6 | 4 | Notes non cloisonnées | Activer RLS + école/membre |
| `attendance_records` | `20261129171117_v3_03...` | Non | 7 | 5 | Présences non cloisonnées | Activer RLS + école/membre |
| `school_documents` | `20261129171117_v3_03...` | Non | 1 | 2 | Documents non cloisonnés | Activer RLS + école/membre |
| `canteen_menus` | `20261129171117_v3_03...` | Non | 0 | 0 | Aucune protection | Activer RLS + politique lecture école |
| `library_books` | `20261129171117_v3_03...` | Non | 0 | 0 | Aucune protection | Activer RLS + politique lecture école |
| `hr_employees` | `20261129171117_v3_03...` | Non | 0 | 0 | Aucune protection | Activer RLS + accès RH restreint |
| `massar_import_batches` | `20261129171117_v3_03...` | Non | 0 | 0 | Données Massar non protégées | Activer RLS + politique administrateur |
| `saas_commercial_agreements` | `20261201074050...` | Oui | 3 | 4 | Faible | Conserver politiques admin seulement |
| `saas_owner_invitations` | `20261201074050...` | Oui | 3 | 6 | Faible | Conserver politiques admin seulement |
| `saas_invitation_send_reservations` | `20261201180000_cto04...` | Oui | 0 | 3 | Faible | Politiques admin seulement, déjà créées |

## Schéma historique vs schéma final attendu

- Historique : politiques créées sans activation RLS sur plusieurs tables SaaS et scolaires ; suppressions/recréations de politiques identiques dans `v4_01_security_core.sql` sans changement de modèle de sécurité.
- Final attendu : RLS activé sur **toute table exposée** ; politiques minimales basées sur `school_id` / membership / rôle ; écritures financières et d’invitations verrouillées aux RPC ; aucune politique permissive restaurée aveuglément.

## Correction proposée (non appliquée à distance)

1. Nouvelle migration additive : `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` sur toutes les tables manquantes.
2. Créer uniquement les politiques nécessaires (propriétaire, membre école, administrateur plateforme).
3. Ne pas recréer les anciennes politiques supprimées sans revue de leur définition.
4. Valider sur PostgreSQL isolé avec `psql`/Supabase CLI avant toute demande de déploiement distant.
5. Aucun secret ni clé `service_role` n’a été demandé ni utilisé.

Verdict RLS : ouvert, non bloquant pour le build local, bloquant pour la validation distante tant qu’une instance isolée n’est pas fournie.