# Directives Agents — SMS-PRO-V1 (MadrassaOS)

**Point d’entrée obligatoire pour toute reprise : [SMS-PRO-MASTER/00-LIRE-EN-PREMIER.md](SMS-PRO-MASTER/00-LIRE-EN-PREMIER.md).** Lire les sources et PR référencées, vérifier les HEAD et distinguer les preuves historiques de la recette cible.

1. **Ne jamais confondre proposition et fonction vérifiée** : toute affirmation de test ou de fonctionnalité doit s'appuyer sur une exécution réelle (`pnpm test`, `pnpm typecheck`, `pnpm build`).
2. **Préserver les règles métier canoniques** :
   - Catalogue **9 pôles / 56 modules / 244 sous-modules** et **14 interrupteurs M01–M14** dans `@sms-pro/types`.
   - Séparation stricte **Finance SaaS (`saas_*`)** vs **Finance scolaire (`school_*` / Paiement)**.
   - Identité stable des fonctions (`id`, `origin`, `route`) lors du renommage (`C01`).
   - Calculs `C05` (quart de point, 0 vs absent/dispensé, formatifs exclus, classement 1224, cliché versionné avec visa).
   - Rentrée `C06` (préparation `N+1` isolée, élève permanent distinct de l'inscription annuelle).
   - Massar (`X1–X8`, neutralisation `=+-@`, export minimisé 7 colonnes, aucune API Massar supposée).
3. **Sécurité & environnements** :
   - DEV / STAGING / PROD strictement séparés.
   - Aucune donnée fictive en PROD ; aucun secret commité.
   - RLS obligatoire sur toute nouvelle table exposée dans `supabase/migrations/`.
   - MFA (AAL2) requis pour les rôles sensibles (Super Admin, Propriétaire, Direction Finance).
4. **Ne pas modifier le prototype original** (`SMS-Antigravity-V3.2.0-WORK`).

---

## Kilo Integration Status (historique du 2026-11-29 — non applicable au verdict actuel)

**Verdict historique**: GO WITH RESERVATIONS (DEV ONLY). Verdict actuel : NO GO production ; voir PROJECT-STATUS.md.

### Validated by Execution
- `pnpm install` ✅ 882 packages
- `pnpm typecheck` ✅ 6/6 projects (strict, 0 errors)
- `pnpm lint` ✅ 0 errors
- `pnpm test` ✅ 15/15 (domain 11, types 2, i18n 2)
- `pnpm build:web` ✅ 18 routes, Next.js 15.5.29
- `node --test scripts/check-v2.mjs` ✅ 3/3

### Critical Blockers for Next Agent
1. **RLS Migration 0010 Regressions** — 25+ policies dropped; must restore with membership-based checks
2. **Supabase DEV Credentials** — Founder must provide URL + anon key
3. **Server Actions Gap** — Only workspace CRUD implemented; 100+ submodules need backend
4. **Prototype Gate** — `SMS_ENABLE_PROTOTYPES` blocks 90% routes

### Reports Reference
All findings in `reports/KILO-V2/`:
- 03-DATABASE-AUDIT.md — Schema, constraints, RLS analysis
- 04-SECURITY-AUDIT.md — 12 critical RLS gaps identified
- 05-FUNCTIONAL-COVERAGE.csv — 244 submodules status
- 09-BUGS-AND-FIXES.md — Fixed vs open issues
- 12-REMAINING-WORK.md — 376h estimated, 90% blocked

## Règle permanente — GitHub First et stockage minimal

- GitHub est le référentiel officiel unique. Vérifier origin, branche, état local et HEAD distant avant chaque mission ; réconcilier sans écraser les travaux concurrents.
- Commit et push automatiques par lots cohérents, y compris rapports et preuves expurgés de secrets. Vérifier que le commit est présent sur la branche distante et que les livrables attendus y figurent.
- Après sauvegarde vérifiée et fin d'utilisation, nettoyer automatiquement les seuls artefacts générés explicitement autorisés dans le workspace (node_modules, .next, .turbo, coverage, dist généré, résultats de tests sauvegardés). Ne pas suivre les jonctions ou liens symboliques. Ne pas supprimer de fichiers suivis dans un dépôt conservé.
- En fin de mission, une copie temporaire dédiée peut être supprimée uniquement depuis un processus extérieur, après arrêt des processus concernés, vérification des fichiers suivis et non suivis, absence de commits locaux non publiés et préservation des configurations privées. En cas de doute, échec du push ou fichier non sauvegardé : aucune suppression concernée.
- Ne jamais supprimer les secrets, configurations privées, sessions actives ou dossiers extérieurs au workspace ; aucun git clean -fdx ni push forcé. Ne jamais commiter les suppressions résultant du nettoyage local.
- Rapporter le commit distant, les preuves publiées, les dossiers nettoyés et l'espace disque mesuré avant/après. Automatisation à implémenter et tester localement ; une simple consigne ne constitue pas une preuve d'exécution.
- GitHub Actions **autorisé** pour les contrôles techniques : installation reproductible, typecheck, ESLint, tests unitaires/intégration, tests SQL sur environnement local isolé, build web, contrôles mobile, tests de sécurité et de non-régression. Interdit sans autorisation spécifique : déploiement de production, migration SQL distante, réinitialisation de base distante, publication de secrets, modification automatique des données métier. Aucune modification de Supabase SOURCE sans autorisation explicite.
