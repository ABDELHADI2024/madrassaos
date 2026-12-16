# 13 — Validation CI / Vercel

## Vercel (projet madrassaos)
- Projet `prj_GMGv7gIzb2fUA57I7tG5NZm4aCRz`, Next.js, Node 26.x ; domaines `madrassaos.vercel.app` (+ alias preview).
- Dernier déploiement production (main) : `dpl_3iS7diMYa5kTX5UE55sp44eHxLq1`, commit `f082c02` (merge PR #27), READY.
- Liaison GitHub confirmée (`githubOrg=ABDELHADI2024`) ; SSO activée (`all_except_custom_domains`).
- Environnement recette = Supabase DEV confirmé (`NEXT_PUBLIC_SUPABASE_URL` → `jnqxiggbzpbrbuydvlwf`, vérifié sans afficher de secret).

## GitHub Actions (main, PR #27)
- Check run `verdict` : **success** (run 49124266486) ; Vercel Preview Comments : success.

## Validation locale SMS-ARCH-027 (branche feat/arch-027-conformite)
- `pnpm install` ✅ (882 packages, cache pnpm)
- `pnpm typecheck` (apps/web) ✅ 0 erreur (après correction `getAuthenticatorAssuranceLevel`)
- `pnpm test` ✅ (web : 25 fichiers, 102 tests)
- `pnpm build:web` ✅ (après retrait d'un commentaire eslint invalide ; route `/auth/mfa` compilée, vérifiée dans `.next/server/app/auth/mfa`)
- Déploiement preview de la branche `feat/arch-027-conformite` (commit `fe44ec2`) : **READY** — `madrassaos-j4igjhsql-legrandeal-5422.vercel.app`. Recette Chromium de la preview : **BLOCKED par SSO** (302 vers l'authentification Vercel sur les URLs vercel.app de preview ; le domaine production reste accessible). Le retest du flux MFA avec un utilisateur enrôlé reste donc à faire après merge ou via le domaine production.
- Nettoyage post-validation : `node_modules`/`.next` supprimés localement (règle AGENTS.md), rapports poussés avant nettoyage.
