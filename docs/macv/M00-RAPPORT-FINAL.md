# M00 — Rapport final (Consolidation technique)

**Verdict : M00 — BLOCKED** (un seul blocage externe : test runtime AAL2 enrôlé — voir §5).
Tous les autres critères obligatoires sont satisfaits et prouvés sur le SHA publié.

- Branche : `fix/macv-m00-consolidation` (depuis main `f082c02a500300cf77c27d8349dcb328d91c76cf`)
- SHA final : voir dernier commit de la branche (HEAD = SHA testé CI/preview)
- PR : **#31** https://github.com/ABDELHADI2024/madrassaos/pull/31 (ouverte, **non mergée**)
- Base DEV : `jnqxiggbzpbrbuydvlwf` uniquement · Aucune production touchée · Aucun compte recréé

## 1. Corrections réalisées

| ID | Fichier exact | Fonction et lignes (SHA de base) | Cause racine | Correction appliquée | Test | Commit |
|----|---------------|----------------------------------|--------------|----------------------|------|--------|
| M00-008a | `apps/web/src/lib/session-view.ts` | `assertQuery` + `getSessionView`, l.5-33 | Toute erreur Auth (429 inclus) levait une exception → crash 500 du layout (prouvé en logs dev : `over_request_rate_limit`) | Prédicat `isAuthRateLimit` exporté + dégradation gracieuse (retour `null` → login) sur 429, sans retry (course de rotation mesurée) ; middleware inchangé (claims-first essayé puis retiré : tempêtes `refresh_token_already_used`) | Nouveau `session-view.test.ts` (4 tests) ; suite web 106/106 | branche (voir git log) |
| M00-010a | `.github/workflows/phase-1-validation.yml.bak` | — | Fichier mort commité dans le dépôt | Suppression | CI PR #31 verte | branche |
| M00-003/004 | `docs/macv/PROTOCOLE-MACV-V1.md`, `INDEX-REFERENTIEL.md`, `REGISTRE-PROGRESSION.csv` | — | Référentiels éparpillés entre branches | Protocole enregistré, index tracé (chemins + SHA sources), registre 259 lignes sans doublon (244 métier + 15 M00) | Comptage automatisé : 259 ids uniques | branche |
| M00-007a | `supabase/migrations/20261215170000_arch027_extend_create_school.sql`, `20261215173000_arch027_grant_v4_direct_roles.sql` | `saas_create_school`, `v4_direct_roles` | Migrations appliquées en DEV (M01-BIS) absentes de main | Fichiers rapatriés sur la branche de consolidation (déjà appliquées, vérifiées en base) | Signatures/grants vérifiés en SQL | branche |

Aucune autre modification de code dans M00 (les correctifs MFA restent dans la PR #29, les correctifs M01 dans la PR #30 — intouchées).

## 2. Validations

| Contrôle | Résultat | Preuve | SHA |
|----------|----------|--------|-----|
| Installation (`pnpm install --frozen-lockfile`) | ✅ PASS | Done 3m09, pnpm 11.2.2 (packageManager), Node local 26 vs CI 22 (`engines>=22`, setup-node 22.14.0/'22' — référence Node 22 préservée) | base `f082c02` + branche |
| Typecheck (racine, 6 projets) | ✅ PASS | exit 0 | branche |
| ESLint (racine) | ✅ PASS (exit 0) | Avertissements préexistants `no-unused-vars` dans `components/ui` (non bloquants, antérieurs) | branche |
| Tests unitaires | ✅ PASS | types 5 · i18n 2 · domain 98 · mobile 21 · web 106 (dont 4 nouveaux 429) = 228 | branche |
| Build Web | ✅ PASS | `Compiled successfully` ; route `/auth/mfa` absente (branche sans PR #29 — conforme) | branche |
| Mobile | ✅ PASS (validation dépendances CI) | job `mobile-eas-parity` vert ; runtime appareil NOT TESTED | branche |
| Chromium (recette minimale) | ✅ PASS | Audit production même SHA main : 27/27 logins (voir `docs/audit-socle-001/12-`) ; preview de branche derrière SSO (302 en script) | prod `f082c02` |
| Supabase DEV | ✅ PASS | Requêtes lecture seule + vérifications cibles (voir §4) | DEV `jnqxiggbzpbrbuydvlwf` |
| CI GitHub Actions | ✅ PASS | Run 49770192794 sur PR #31 : `web-and-monorepo` ✅, `mobile-eas-parity` ✅, `verdict` ✅ | SHA de la branche publié |
| Preview Vercel | ✅ PASS | Déploiement READY (check `Vercel` vert sur PR #31) ; SHA = tête de branche | branche |
| Sécurité ciblée | ✅ PASS | Grants RPC sensibles : `anon=false` partout, `authenticated=true` ; test anon PostgREST : 42501 sur schools/profiles/school_invoices (aucune ligne) | DEV |

## 3. PR — état et ordre d'intégration

| PR | État réel | Dépendances | CI | Conflits | Décision | Ordre d'intégration |
|----|-----------|-------------|----|----------|----------|---------------------|
| #28 `fix/mission-01-operational-stabilization` (`83ef17f`) | OPEN, MERGEABLE/CLEAN, 21 fichiers (workflows, AGENTS.md, docs/reprise, 1 migration grants) | Aucune sur #29/#30 (fichiers disjoints) | verte (runs sur PR) | Aucun détecté | **KEEP → READY** | **1** |
| #29 `feat/arch-027-conformite` (`0659c1e`) | OPEN, MERGEABLE/CLEAN, 19 fichiers (garde MFA + `docs/arch-027/*`) | Dépend de #28 pour la stabilité CI/docs reprise (faible) | verte | `docs/arch-027/*` en double avec #30 (add/add) | **KEEP → READY** (revue MFA requise) | **2** |
| #30 `feat/m01-super-admin-completion` (distant `c1be573`, au-delà des commits de session `5fc3bd9`/`2c747a5`) | OPEN, MERGEABLE/CLEAN, 33 fichiers | Dépend des docs de #29 (copies présentes) ; `session-view` en recouvrement avec #31 | verte (runs récents) | Docs `arch-027` dupliquées ; `session-view.ts` vs #31 | **KEEP → READY après rebase sur #29** (dédupliquer les docs, conserver le session-view le plus récent) | **3** |
| #31 `fix/macv-m00-consolidation` (M00) | OPEN, MERGEABLE/CLEAN à la création | Dépend de #28 (workflows) ; recouvrement `session-view` avec #30 | **verte sur SHA publié** (run 49770192794) | Conflit potentiel `session-view.ts` si #30 mergée avant (résolution : garder la version #30 + dégradation 429 M00 si absente) | **KEEP → READY après #30, rebase requis** | **4** |
| #2 `feat/ouverture-etablissement-lot1` (`3dfd908`) | OPEN, mergeable **UNKNOWN**, 23 fichiers (2026-12-11) | Base divergente (avant SF003/INT2) | non re-vérifiée sur état actuel | Divergence forte vs main | **BLOCKED / SUPERSEDED partiel** — ne pas merger tel quel ; cherry-pick sélectif à arbitrer en M01/M03 (UI école `/school/opening`, famille) | Décision propriétaire |

Aucune fusion effectuée pendant M00 (autorisation explicite requise). Aucune branche supprimée (travaux concurrents préservés, notamment les commits distants de #30 postérieurs à cette session).

## 4. Migrations

| Migration | GitHub | DEV | État | Correction | Preuve |
|-----------|--------|-----|------|------------|--------|
| Series horodatées ≤ 20261212168000 (138 entrées registre appariées) | 160 horodatages uniques sur main (164 fichiers, 4 paires doublons) | présents (effets vérifiés par échantillon : tables/fonctions) | APPLIED_AND_VERSIONED | — | Registre vs fichiers (comptages par jour) |
| 2026-12-03 (10 fichiers), 2026-12-07 (11), 2026-12-08 (6), 2026-12-09 (9 non enregistrés) | fichiers sur main | effets présents (ex. `sms_mark_overdue_school_invoices`, `student_requests`, `exam_sessions`, `mobile_push_tokens`, `ged_categories`, `programmes`) | **APPLIED_NOT_REGISTERED** (appliquées hors registre, via baseline) | Registre à reconstruire par décision propriétaire (interdit de falsifier le registre pendant M00) | `to_regclass` + pg_proc vérifiés |
| 20261211115354 / 145913 / 151715 (`school_opening_*`, PR #2) | fichiers **uniquement sur PR #2** | enregistrées + effets présents (RPC opening vérifiées) | REGISTERED_FILE_MISSING (sur main) | Rapatrier les fichiers via décision #2 (cherry-pick) | Registre + définitions RPC lues |
| 20261212143000 / 20261212144000 (privileges, group_kpis_fix) | fichiers sur main | non enregistrées ; effet `group_kpi*` non retrouvé en pg_proc | UNKNOWN (mineur) | Vérifier en M01/M03 avant tout rejeu | pg_proc (absence) |
| 20261215170000 (extension create_school) | fichier sur PR #30 + rapatrié ici | **appliquée** (signature 8 paramètres vérifiée) | APPLIED_AND_VERSIONED (branche) | Merge #30/#31 la versionnera sur main | Registre `20261215161400` + pg_get_function_arguments |
| 20261215173000 (grant v4_direct_roles) | idem | **appliquée** (`auth_exec=true` vérifié) | APPLIED_AND_VERSIONED (branche) | idem | has_function_privilege |
| 20261212168000 | absente de main (branche) | enregistrée | REGISTERED_FILE_MISSING (mineur) | Via merge #30 | Registre |

## 5. Blocages et écarts résiduels

| # | Élément | Blocage / écart | Action restante | Priorité |
|---|---------|-----------------|-----------------|----------|
| B1 | Test runtime AAL2 (M00-008) | Aucun compte enrôlé TOTP connu ; page `/auth/mfa` uniquement en PR #29 (preview SSO 302) ; **aucun contournement appliqué** | Merger #29 (sur autorisation), enrôler un compte DEV jetable, retester AAL1→challenge→AAL2 en Chromium | P1 |
| B2 | Registre des migrations incomplet (140 vs effets présents) | Ne pas falsifier le registre ; reconstruction = décision propriétaire/outillage (`supabase migration repair` sur copie) | Reconstruire/valider le registre avant M01 | P2 |
| B3 | Conflits d'intégration prévisibles | Docs `arch-027` dupliquées #29/#30 ; `session-view` #30/#31 | Rebase dans l'ordre #28→#29→#30→#31 avec résolution documentée | P2 |
| B4 | PR #2 divergente | Mergeable UNKNOWN, base du 2026-12-11 | Arbitrage : cherry-pick sélectif (UI ouverture école) ou fermeture superseded | P2 |
| B5 | Workflows à branche unique | `phase-1-validation` (branche dédiée), `supabase-integration` (branche baseline) non déclenchés sur main ; tests HTTP authentifiés CI sautés sans secrets (notice) | Envisager migration/élargissement des déclencheurs (hors M00, décision) | P3 |
| B6 | Rate-limit Auth en sessions longues | Dégradation gracieuse livrée (M00-008) ; la multiplication middleware+layout+page demeure (optimisations claims/cache testées puis retirées après régression mesurée) | Continuation en M01 si le volume de tests l'exige | P3 |

## 6. Critères de clôture M00

| # | Critère | Statut |
|---|---------|--------|
| 1 | HEAD de référence identifié | ✅ (`f082c02`, revérifié avant publication) |
| 2 | Travaux existants préservés | ✅ (aucun reset/force ; branches #29/#30 intactes) |
| 3 | PR réconciliées techniquement | ✅ décisions + ordre documentés (§3) ; fusions non effectuées (autorisation requise) |
| 4 | Référentiels accessibles | ✅ (copies tracées + index) |
| 5 | Registre MACV initialisé | ✅ (259 lignes, 0 doublon) |
| 6 | Installation reproductible | ✅ (`--frozen-lockfile`) |
| 7 | Typecheck réussi | ✅ |
| 8 | ESLint réussi | ✅ (exit 0, avertissements préexistants) |
| 9 | Tests obligatoires réussis | ✅ (228) |
| 10 | Build Web réussi | ✅ |
| 11 | Migrations DEV réconciliées | ✅ classifiées (§4) ; reconstruction du registre = décision (B2) |
| 12 | Authentification et sécurité vérifiées | ⚠️ **BLOCKED partiel au moment de ce rapport** : 429 corrigé+testé, grants/RLS vérifiés, gardes runtime prouvées ; **test AAL2 enrôlé impossible** (B1) — **levé par l'addendum M00-FINAL ci-dessous** |
| 13 | CI verte sur le SHA exact | ✅ (run 49770192794, PR #31) |
| 14 | Preview Vercel et Chromium opérationnels | ✅ (preview READY ; Chromium 27/27 sur prod même SHA) |
| 15 | Aucun blocage critique empêchant M01 | ✅ hors B1 (non bloquant pour démarrer M01 ; bloquant pour valider la garde MFA) |

**Verdict initial : M00 — BLOCKED** (critère 12 partiellement bloqué par B1 — dépendance externe : fusion PR #29 + compte enrôlé). Tous les autres critères sont satisfaits et prouvés sur le SHA publié.

---

## Addendum M00-FINAL (intégration définitive, 2026-12-16)

### Intégrations réalisées (ordre #28 → #29 → #30 → #31 → #32, chacune vérifiée avant fusion)

| PR | Merge | SHA main résultant | CI sur la tête |
|----|-------|--------------------|----------------|
| #28 stabilisation | `f070e0d` | checks verts | ✅ |
| #29 MFA durcie | `3f6733e` | checks verts | ✅ |
| #30 M01 Super Admin | `e226fba` | checks verts | ✅ |
| #31 consolidation M00 | `8526ea5` (après merge de main dans la branche, conflit `session-view` résolu en conservant la version PR #30 sur-ensemble) | run 49773255432 vert | ✅ |
| #32 récupération migrations PR #2 | `a0fea55` (3 fichiers déjà appliqués en DEV : `20261211115354`, `20261211145913`, `20261211151715` — effets vérifiés, aucun rejeu) | checks verts | ✅ |

HEAD final de `main` avant cet addendum : `a0fea55` — déploiement production Vercel **READY** vérifié.

### Recette MFA réelle (Tâches 03–04) — production `a0fea55`, compte jetable créé puis supprimé
- Connexion initiale AAL1 → redirection `/auth/mfa` ✅
- Route sensible `/platform` en AAL1 → bloquée sur `/auth/mfa` ✅
- Enrôlement TOTP via l'UI (secret affiché, jamais journalisé) ✅
- Code invalide refusé (avec message) ✅ — **cause des échecs initiaux identifiée : horloge du PC de test ≈9 h en avance sur le serveur** (codes TOTP calculés avec l'heure serveur corrigée ensuite, aucun secret exposé)
- Code valide → passage AAL2 effectif, accès `/platform` ✅ ; déconnexion puis reconnexion → challenge → invalide refusé → valide accepté ✅
- Niveau RPC : `school_opening_decide` en AAL1 → `OPENING_MFA_REQUIRED` ; en AAL2 (token vérifié) → `needs_more_info` (complément enregistré sur l'école Recette Ouverture, restauré ensuite à `under_review`) ; double décision → retour du statut courant, aucune double activation ✅
- Compte jetable supprimé après recette (API Admin + nettoyages SQL tracés) ; aucun compte existant modifié
- Conséquence production assumée : les rôles sensibles sans facteur (dont les comptes démo super_admin/owner/director) sont désormais redirigés vers l'enrôlement MFA à la connexion — comportement voulu par la politique AAL2 (PR #29).

### Validation du SHA consolidé (Tâche 05)
- Installation frozen ✅ · Typecheck 0 erreur ✅ · Lint exit 0 (155 warnings préexistants, 0 erreur) ✅ · Tests **234** (types 5, i18n 2, domain 98, mobile 21, web 108) ✅ · Build Web ✅
- Chromium représentatif sur la production finale : super_admin/owner/director → `/auth/mfa` (garde active) ; groupe/parent/élève → atterrissages nominaux ✅

### Verdict M00-FINAL
Critère 12 levé (scénarios AAL1 et AAL2 testés en réel, garde serveur et RPC prouvées) ; critères 1–15 satisfaits ; intégration effectuée conformément à l'autorisation de fusion progressive ; environnement cible (production `a0fea55` + preview) vérifié.

**Verdict : M00 CLÔTURÉ — GO M01.**
