# CHANTIER 01 — CORRECTIF CTO 04 — Corrections d’authentification et d’invitations

## 1. Callback Auth

`apps/web/src/app/auth/callback/page.tsx` a été remplacé par `apps/web/src/app/auth/callback/route.ts`.

### Problèmes corrigés
- L’échange du code Auth n’est plus fait dans un composant serveur, donc les cookies de session Supabase peuvent être écrits.
- Le mécanisme est une Route Handler Next.js utilisant `@supabase/ssr` avec `cookies.getAll()` et `cookies.setAll()`.
- `page.tsx` a été supprimée pour éviter le conflit Route Handler / Page sur le même segment.
- Le paramètre `next` est limité à une allowlist exacte : `/auth/login`, `/auth/continue`, `/auth/accept-invitation`, `/auth/set-password`, `/school/dashboard`. Sinon, fallback vers `/auth/continue`.
- Les URL absolues externes, les URL protocole-relative et les chemins internes non autorisés ne produisent aucune redirection externe.
- `school_id` est validé comme UUID ; sinon, l’erreur stable `INVALID_SCHOOL_ID` est retournée sans propager l’identifiant invalide.
- Aucune redirection sans `code` ni sans session utilisateur confirmée via `db.auth.getUser()`.
- Les erreurs techniques ne sont jamais placées en clair dans l’URL ; seuls les codes stables sont utilisés (`AUTH_CODE_MISSING`, `AUTH_EXCHANGE`, `AUTH_SESSION`, `AUTH_PROVIDER`, `AUTH_CONFIG`, `INVALID_SCHOOL_ID`).
- `Cache-Control: no-store` est ajouté aux redirections.

## 2. Librairie d’acceptation

`apps/web/src/lib/owner-invitation.ts` corrigée :

- `school_id` vide → `MISSING_SCHOOL_ID`, aucun appel RPC.
- `school_id` invalide → `INVALID_SCHOOL_ID`, aucun appel RPC.
- `email` manquant → `MISSING_EMAIL`, aucun appel RPC.
- Réponse RPC `null`, objet vide, tableau vide, statut inconnu, `pending`, `revoked` ou `expired` → refus.
- Succès uniquement si `payload.status === 'accepted'`.
- Erreur RPC → `RPC_ERROR` avec message générique, sans message SQL brut.

Tests ajoutés dans `apps/web/src/lib/owner-invitation.test.ts` pour les 9 cas demandés. Résultat local : 12 tests web passés.

## 3. Unification des routes d’invitation

Parcours canonique : `/auth/accept-invitation` (page + action serveur).

`apps/web/src/app/auth/owner-invitation/page.tsx` devient une redirection de compatibilité vers `/auth/accept-invitation`, en conservant uniquement un `school_id` UUID valide. Les erreurs héritées `expired` deviennent `INVITATION_EXPIRED`, les autres deviennent `RPC_ERROR`.

L’action `acceptOwnerInvitationAction` n’envoie plus de message brut dans l’URL ; seule le code stable `result.code` est transmis.

## 4. Mécanisme Supabase d’invitation administrateur (documentation, aucune modification distante)

Selon la documentation officielle Supabase consultée, `inviteUserByEmail` n’est **pas** un flux PKCE avec échange `code`.

- Utiliser `inviteUserByEmail` avec un client administrateur côté serveur de confiance, `persistSession: false`.
- Personnaliser le modèle d’email **Invite user** avec `{{ .TokenHash }}` et `type=invite`.
- Lien applicatif : `/auth/confirm?token_hash={{ .TokenHash }}&type=invite&next=...`
- Le endpoint de confirmation doit être une Route Handler ou Server Action, jamais un Server Component, afin d’écrire les cookies.
- Appeler `supabase.auth.verifyOtp({ token_hash, type: 'invite' })` avec le client `@supabase/ssr` et les cookies `getAll`/`setAll`.
- Après succès, rediriger vers `/auth/set-password` et définir le mot de passe avec `updateUser({ password })`.
- `redirectTo` doit correspondre exactement à une URL autorisée dans la configuration Supabase Redirect URLs.
- Comptes existants : email non confirmé → nouvel utilisateur non confirmé ; email déjà confirmé → `inviteUserByEmail` retourne une erreur.
- Renvoi d’invitation : rappeler `inviteUserByEmail` ; `auth.resend()` ne prend pas en charge `type: 'invite'`.

Aucune clé `service_role` n’a été demandée ni utilisée. Aucun projet Supabase distant n’a été modifié.

URLs officielles consultées : documentation Supabase Users/Inviting users, Email templates, Passwords, Passwordless email sign-in, Redirect URLs, Next.js SSR, sessions PKCE.