# Tour 12 — Axe 06 : inventaire et consolidation des systèmes de permissions

Date : 2026-12-02
Environnement : Supabase **sms-pro-dev** (jnqxiggbzpbrbuydvlwf). SOURCE non touchée. Aucune donnée réelle.

## Verdict : PASS (consolidation phase 1)

## 1. Inventaire des systèmes coexistants (mesuré en DEV, 2026-12-02)

359 policies RLS publiques au total. Références mesurées :

| Système | Type | Références dans les policies | État |
|---|---|---|---|
| `v4_is_member` | nouveau | 32 | actif |
| `has_school_role` (wrapper de `v4_has_role`) | nouveau | 35 | actif |
| `v4_has_role` direct | nouveau | 27 | actif |
| `has_school_membership` | hérité | 22 | à déprécier |
| `school_memberships` direct | hérité | 14 | à déprécier |
| `v4_roles_for_policy` | intermédiaire | 2 | à déprécier |
| `is_staff_member` | hérité | 0 | mort |

Rôles référencés dans les policies (occurrences de littéraux) : `director` 109, `school_admin` 109, `owner` 96, `pedagogic_director` 61, **`staff` 46**, `finance` 29, `teacher` 21, **`secretary` 18**, `super_admin` 16.

Rôles réellement semés avant ce tour (8) : owner, director, pedagogic_director, school_admin, finance, teacher, parent, student.
**Écart : `staff` et `secretary` référencés mais jamais semés** — ces permissions ne résolvaient que via la table héritée `school_memberships` (texte libre), qui doit être dépréciée.

Chaîne de résolution des rôles (`v4_direct_roles`) : 1) `schools.owner_user_id` → owner ; 2) `memberships` + `school_roles` (nouveau système) ; 3) `school_memberships` (hérité, texte). Les délégations actives s'ajoutent sans transitivité.

17 fonctions lisent encore `school_memberships` directement (v1_*, is_school_owner, v3_branding_can_manage, v4_direct_roles).

## 2. Correction appliquée

Migration `20261202215601 sms_permissions_roles_seed_tour12` :
- Semis des codes `staff` (Personnel administratif) et `secretary` (Secrétariat) pour toutes les écoles existantes (ON CONFLICT DO NOTHING)
- `tg_seed_default_school_roles` mise à jour : les nouvelles écoles reçoivent 10 rôles au lieu de 8

## 3. Preuves d'exécution (2026-12-02, DEV, transaction rollback — aucun résidu)

4/4 PASS :

| Test | Résultat | Détail |
|---|---|---|
| T1 écoles existantes | PASS | 10 codes semés minimum par école |
| T2 nouvelle école | PASS | 10 rôles semés via le trigger mis à jour |
| T3 adhésion staff (nouveau système) | PASS | v4_has_role = true |
| T3b wrapper hérité | PASS | has_school_role = true |

## 4. Plan de dépréciation (prochains tours, par ordre de risque décroissant)

1. Migrer les 14 policies héritées qui lisent `school_memberships` directement (academic_years, fee_class_prices, fee_types, invoices, payments, guardian_relationships, platform_subscriptions, profiles, schools, v1_grade_revisions) vers `has_school_role`/`v4_is_member`.
2. Migrer les 22 usages de `has_school_membership` (lecture seule, inclut les parents) vers une fonction v4 explicite (`v4_is_member` ou check parent).
3. Réécrire les 17 fonctions v1_* qui consultent `school_memberships` pour n'utiliser que `memberships`/`school_roles`, puis geler `school_memberships` (trigger refusant les écritures, colonnes conservées).
4. Ne jamais supprimer `school_memberships` avant que `v4_direct_roles` n'abandonne sa 3e branche.

## 5. Blocages (inchangés)
- Frontend/pnpm, BUG-011/012/014/015 : Vibe desktop app requis.

## Propreté de l'environnement
- Recette en transaction rollback : aucune donnée persistée.
- 1 migration ajoutée à DEV : `20261202215601`.

## Commit du rapport
Publié avec la migration ci-dessus sur main (commit tour 12).
