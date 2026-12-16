# 06 — Responsabilités de base et supplémentaires (LOT 03/12)

Mécanisme réel en base (École Démonstration, vérifié 2026-12-15) :
- `role_feature_groups` : groupes de contenus (base + supplémentaires) activés par rôle — **83 lignes**, présents pour les 19 rôles établissement (2 à 11 groupes/rôle).
- `role_permissions` : permissions fines par rôle (`role_id` → `school_roles`) — **493 lignes** au total (toutes écoles).
- `memberships.individual_permissions` / `denied_permissions` : ajustements individuels par utilisateur (actuellement vides sur les comptes démo).
- UI de configuration côté propriétaire : routes `/school/governance/*` présentes (org, memberships, roles, permissions, delegations, approvals, workflows, features, audit, security, privacy) + `/school/settings/branding`.

## Synthèse par rôle (École Démonstration)

| Rôle | Groupes de fonctionnalités | Permissions fines | Base / Supplémentaires |
|------|---------------------------|-------------------|------------------------|
| owner | 11 | 1 (`*`) | Plein accès école (hors élévation Super Admin — RLS + gardes) |
| director | 11 | 34 | Base étendue |
| pedagogic_director | 5 | 16 | Pédagogie |
| school_admin | 9 | 18 | Administration |
| secretary | 5 | 10 | Secrétariat/admissions |
| admissions | 5 | 7 | Admissions |
| teacher | 2 | 11 | Portail + classes affectées |
| surveillant_general | 4 | 7 | Vie scolaire |
| parent | 2 | 6 | Portail (enfant lié uniquement) |
| finance | 3 | 5 | ⚠ Couverture fine faible vs périmètre FIN (31 sous-modules) — voir 10-ANOM |
| staff | 5 | 5 | Workspace |
| student | 2 | 5 | Portail |
| hr | 4 | 2 | ⚠ Fin (périmètre HR = 16 sous-modules) |
| communication | 3 | 2 | ⚠ Fin |
| transport_manager | 3 | 2 | ⚠ Fin |
| canteen_manager | 2 | 2 | ⚠ Fin |
| librarian | 2 | 2 | ⚠ Fin |
| nurse | 3 | 2 | ⚠ Fin |
| surveillant | 2 | 2 | Appel/signalement |

## Verdict LOT 12 (initial)
- Mécanisme de responsabilités configurables : **PARTIEL** — infrastructure réelle (groupes + permissions + UI gouvernance), mais granularité fine inégale (rôles émergents à 2 permissions) et `school_feature_settings` quasi vide (1 ligne activée sur 325 fonctionnalités du catalogue).
- Le propriétaire peut organiser via `/school/governance/*` sans élévation Super Admin (gardes RPC `is_platform_admin` + RLS par membership).
- À compléter : seed des 325 entrées `school_feature_settings` par école, alignement des permissions fines des rôles émergents (finance/hr/com/transport/cantine/biblio/infirmerie) sur le catalogue V4.
