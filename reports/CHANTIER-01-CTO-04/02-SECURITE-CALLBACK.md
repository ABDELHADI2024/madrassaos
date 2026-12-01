# CHANTIER 01 — CORRECTIF CTO 04 — Sécurité du callback Auth

## Fichier corrigé
`apps/web/src/app/auth/callback/route.ts`  
`apps/web/src/app/auth/callback/page.tsx` supprimé.

## Contrôles de sécurité appliqués

| Contrôle | Mise en œuvre |
|---|---|
| Serveur compatible cookies | Route Handler avec `@supabase/ssr`, `getAll`/`setAll` |
| Échange de code avant redirection | `exchangeCodeForSession(code)` appelé avant toute navigation |
| Session confirmée | `getUser()` appelé ; absence d’utilisateur → refus |
| Allowlist `next` | Cinq destinations internes exactes seulement |
| Refus absolus externes | `https://...`, `//...` et chemins inconnus redirigent vers `/auth/continue` |
| `school_id` | UUID obligatoire, sinon `INVALID_SCHOOL_ID` |
| Aucun code dans l’URL | Les redirections ne contiennent jamais le paramètre `code` |
| Erreurs non exposées | Codes stables uniquement dans `?error=` |
| Cache | `Cache-Control: no-store` sur les redirections |

## Tests de sécurité ajoutés
`apps/web/src/app/auth/callback/route.test.ts`

Cas couverts :
- code valide + session confirmée → redirection 307 vers `/auth/accept-invitation`
- absence de code → `AUTH_CODE_MISSING`
- erreur d’échange → `AUTH_EXCHANGE`, `getUser` non appelé
- session utilisateur absente → `AUTH_SESSION`
- redirection externe refusée → fallback interne
- `school_id` invalide refusé, non propagé
- `school_id` UUID valide conservé
- client SSR Supabase utilisé pour l’échange et la session

Résultat local : 20 tests web passés, dont 8 tests du callback.