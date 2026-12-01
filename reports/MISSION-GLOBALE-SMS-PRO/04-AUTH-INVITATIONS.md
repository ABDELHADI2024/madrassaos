# Lot C — Authentification et invitations

## Parcours d'invitation propriétaire (unifié)

### Parcours canonique
`/auth/accept-invitation` (page + action serveur `acceptOwnerInvitationAction`)

### Route de compatibilité
`/auth/owner-invitation` → redirection vers `/auth/accept-invitation` (conserve `school_id` UUID valide, mappe `error=expired` → `INVITATION_EXPIRED`, autres → `RPC_ERROR`)

## Callback Auth — Route Handler (corrigé)

`apps/web/src/app/auth/callback/route.ts` (remplace `page.tsx` supprimé)

### Corrections apportées
1. **Échange de code dans un contexte compatible cookies** : Route Handler avec `@supabase/ssr` (`getAll`/`setAll`), pas de Server Component.
2. **Session confirmée avant redirection** : `exchangeCodeForSession(code)` puis `getUser()` ; absence d'utilisateur → refus.
3. **Allowlist `next`** : seules 5 destinations internes exactes acceptées (`/auth/login`, `/auth/continue`, `/auth/accept-invitation`, `/auth/set-password`, `/school/dashboard`). Fallback `/auth/continue`.
4. **Refus des URL externes** : `https://`, `//`, chemins inconnus → destination interne.
5. **Validation `school_id`** : UUID obligatoire, sinon `INVALID_SCHOOL_ID` non propagé.
6. **Aucun code dans l'URL** : les redirections ne contiennent jamais le paramètre `code`.
7. **Erreurs codées** : `AUTH_CODE_MISSING`, `AUTH_EXCHANGE`, `AUTH_SESSION`, `AUTH_PROVIDER`, `AUTH_CONFIG`, `INVALID_SCHOOL_ID` — aucun message technique brut.
8. **Cache** : `Cache-Control: no-store` sur toutes les redirections.

## Librairie d'acceptation (corrigée)

`apps/web/src/lib/owner-invitation.ts`

- Succès **uniquement** si `payload.status === 'accepted'`
- Réponse `null`, objet vide, tableau vide, statut inconnu, `pending`, `revoked`, `expired` → rejet
- `school_id` vide → `MISSING_SCHOOL_ID` (aucun appel RPC)
- `school_id` invalide → `INVALID_SCHOOL_ID` (aucun appel RPC)
- `email` manquant → `MISSING_EMAIL` (aucun appel RPC)
- Erreur RPC → `RPC_ERROR` avec message générique

## Tests ajoutés

| Fichier | Tests | Résultat |
|---------|-------|----------|
| `apps/web/src/lib/owner-invitation.test.ts` | 12 (incluant null, vide, inconnu, pending, revoked, expired, erreur RPC, UUID invalide, UUID vide, email absent, accepté) | 12 PASS |
| `apps/web/src/app/auth/callback/route.test.ts` | 8 (code valide, absence code, erreur échange, session absente, redirection externe, UUID invalide, UUID valide, client SSR) | 8 PASS |

## Mécanisme Supabase invitation (documenté, non appliqué à distance)
- `inviteUserByEmail` n'est **pas** un flux PKCE (pas d'échange `code`)
- Mécanisme : modèle **Invite user** avec `token_hash`, `verifyOtp({ token_hash, type: 'invite' })`, client `@supabase/ssr` en Route Handler, puis `updateUser({ password })`
- `redirectTo` doit correspondre exactement aux Redirect URLs configurées
- Comptes existants confirmés → `inviteUserByEmail` retourne erreur (`email_exists`)
- Renvoi : rappeler `inviteUserByEmail` (pas `auth.resend(type:'invite')`)

## Conflits routes supprimés
`auth/callback/page.tsx` supprimé (conflit Route Handler / Page sur même segment). Une seule implémentation d'acceptation (`/auth/accept-invitation`).

## Résultats tests
20 tests web passés au total (12 owner-invitation + 8 callback).
