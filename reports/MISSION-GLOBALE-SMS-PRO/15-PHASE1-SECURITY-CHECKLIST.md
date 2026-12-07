# Phase 1 — Checklist Sécurité & Auth (SMS PRO)

**Date** : 2026-12-02  
**Branche** : `dev/supabase-live-baseline-integration`  
**Commit de référence au moment de rédaction** : à actualiser après push  
**Environnement cible** : DEV `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)  
**SOURCE** : ne jamais modifier

## 1. État inventaire DEV (dernier connu)

| Indicateur | Valeur |
|---|---|
| Tables | 92 |
| Tables sans RLS | 0 |
| Fonctions SECURITY DEFINER exécutables par `anon` | 8 |
| Utilisateurs Auth | 0 |
| Corrections SQL déjà appliquées | 19 (15 fichiers) |
| Assertions SQL historiques | 21 |

## 2. Actions CTO requises (externe)

1. Exécuter `scripts/sql-cto/03-audit-anon-security-definer.sql`
2. Pour chacune des 8 fonctions :
   - Lire le corps (`pg_get_functiondef`)
   - Décider : légitime publique (ex. `v3_submit_saas_prospect`, branding public) **ou** à révoquer de `anon`
3. Appliquer les `REVOKE` / `GRANT` nécessaires uniquement après validation
4. Exécuter `scripts/sql-cto/04-validation-rls-and-isolation.sql`
5. Créer les comptes Auth de test (Super Admin, Owner A/B, Teacher, Parent, Student) + configuration email
6. Ne jamais rejouer les 15 fichiers de corrections déjà appliqués

## 3. État applicatif Auth (code)

- Login / callback / set-password / accept-invitation : présents
- `requirePlatformAdmin` + audit critique : présents dans `platform/actions.ts`
- MFA AAL2 : flag prévu (`SMS_ENFORCE_MFA_SENSITIVE_ROLES`), activation côté Supabase à confirmer
- Isolation multi-tenant : reposée sur RLS + `school_id` + helpers `is_platform_admin` / memberships

## 4. Blocages externes (non contournables par le code seul)

- 0 utilisateur Auth DEV → E2E et recette réelle impossibles
- Secrets / URL / anon key restent locaux (jamais commités)
- Décision métier sur les 8 fonctions anon

## 5. Prochaines actions agent (après ce lot)

- Continuer Super Admin (parcours commercial 72 contrôles)
- Compléter sous-modules PARTIAL prioritaires (Gouvernance, Admissions, Attendance, Grades)
- Maintenir la matrice 244 à jour
- Aucun PASS inventé

## 6. Règles respectées

- Aucune modification SOURCE
- Aucune donnée réelle copiée vers DEV
- Aucun secret publié
- Aucun push forcé
- Aucun merge `main`
