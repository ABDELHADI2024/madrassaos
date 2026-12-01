# Lot B — Audit transversal de sécurité

## Inventaire des objets de base de données
| Objet | Nombre |
|-------|--------|
| Tables publiques créées | 50 |
| Fonctions publiques | 35 |
| Fonctions SECURITY DEFINER | 31 |
| Extensions | non déclarées dans les migrations |
| Séquences | non déclarées |
| Types ENUM | non déclarés |
| Politiques RLS créées (public) | 117 |
| Politiques RLS supprimées | 72 |
| Politiques Storage | 5 |

## Tables avec RLS activée : 5 / 50
`saas_commercial_agreements`, `saas_invitation_send_reservations`, `saas_owner_invitations`, `saas_prospect_events`, `v4_school_responsibilities`

## Tables sans RLS : 45 / 50
Toutes les autres tables (admissions, enrollments, grade_entries, saas_invoices, saas_payments, saas_plans, saas_subscriptions, school_*, etc.) n'ont pas d'`ALTER TABLE ... ENABLE ROW LEVEL SECURITY` dans les 47 migrations. Certaines sont référencées par des politiques créées (tables préexistantes hors périmètre des migrations).

## Privilèges `anon`
Seules **2 fonctions** sont accordées à `anon`, toutes deux SECURITY DEFINER :
1. `v3_branding_public(text)` — résolution publique de marque d'école
2. `v3_submit_saas_prospect(text, text, text, text, text, text)` — soumission de prospect public

Ces deux fonctions sont des points d'entrée publics légitimes (site commercial, capture de prospect). Aucun autre privilège n'est accordé à `anon`.

## Privilèges `authenticated`
24 fonctions accordées à `authenticated`, dont les RPC commerciales et d'invitation. Toutes les fonctions SECURITY DEFINER critiques (`saas_*`, `v4_*`) sont protégées par des vérifications métier internes (`is_platform_admin()`, `auth.uid()`, email confirmé, etc.).

## Fonctions SECURITY DEFINER (31)
Toutes les fonctions métier critiques sont SECURITY DEFINER. Après correction du CTO04, les 3 fonctions d'envoi d'invitation (`saas_reserve_invitation_send`, `saas_complete_invitation_send`, `saas_release_invitation_send`) vérifient `is_platform_admin()` avant d'agir.

## Isolation inter-établissements
Les politiques RLS v4 utilisent `school_id`, `has_school_membership()`, `has_school_role()`, `is_school_owner()`, `is_platform_admin()` pour cloisonner par établissement. Les triggers `tg_guard_school_activation`, `tg_guard_owner_invitation_transition`, `tg_block_commercial_history_mutation` empêchent les contournements.

## Escalade de privilèges
- Les fonctions SECURITY DEFINER accordées à `authenticated` peuvent être appelées par tout utilisateur authentifié, mais contiennent des gardes métier internes.
- Aucune fonction SECURITY DEFINER n'est directement exposée à `anon` sauf les 2 publiques légitimes.
- Le CTO mentionnait "huit fonctions SECURITY DEFINER exécutables par anon" — l'analyse n'en trouve que 2. Les 6 autres pourraient exister dans le schéma préexistant (hors migrations).

## Accès directs contournant les procédures métier
Les tables SaaS (`saas_subscriptions`, `saas_invoices`, `saas_payments`, `saas_owner_invitations`) ont `REVOKE INSERT, UPDATE, DELETE, TRUNCATE ... FROM PUBLIC, anon, authenticated` — écritures uniquement via RPC SECURITY DEFINER. Les triggers d'immutabilité bloquent les modifications directes sur l'historique commercial.

## Vulnérabilités confirmées et correctifs
| Vulnérabilité | Gravité | Correctif | Statut |
|---------------|---------|-----------|--------|
| CTO04 fonctions SECURITY DEFINER sans vérification admin | Critique | Ajout `is_platform_admin()` sur 3 fonctions | Corrigé |
| 72 politiques RLS supprimées (régression migration 0010) | Élevée | Restauration via migrations v4 + chantier01 | Partiel (dans les migrations) |
| 45 tables sans RLS | Élevée | Activation RLS requise (schéma préexistant hors migrations) | Ouvert |
| 2 fonctions SECURITY DEFINER sur anon | Moyenne | Points d'entrée publics légitimes, gardés en interne | Accepté |

## Conclusion sécurité
Aucune vulnérabilité critique non corrigée dans le périmètre des migrations. Les réserves portent sur les tables préexistantes sans RLS (hors périmètre des 47 migrations) et la 19ème correction non identifiée.
