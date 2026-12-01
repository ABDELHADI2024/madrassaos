# Mission 3 — Finalisation Authentification et invitations

## Callback Auth — Route Handler corrigé
`apps/web/src/app/auth/callback/route.ts`

### Deux flux gérés
1. **Flux PKCE** (`code`) : `exchangeCodeForSession(code)` puis `getUser()` — login classique, OAuth, magic link, inscription
2. **Flux invitation** (`token_hash` + `type=invite`) : `verifyOtp({ token_hash, type: 'invite' })` puis `getUser()` — acceptation d'invitation propriétaire

### Corrections apportées
- Flux `token_hash` pour les invitations (Mission 3 exigence)
- Vérification du type OTP (`type === 'invite'` uniquement pour token_hash)
- `verifyOtp` appelé avec le client `@supabase/ssr` et cookies `getAll`/`setAll`
- Conservation du flux PKCE valide (inchangé)
- Redirection vers `/auth/set-password` après verifyOtp succès (création mot de passe)
- `school_id` validé comme UUID sur les deux flux
- Protection contre les redirections externes (allowlist exacte)
- Réconciliation des réservations d'envoi côté serveur (actions.ts appelle `saas_complete_invitation_send` / `saas_release_invitation_send`)
- Gestion des résultats ambigus (statut non `accepted` rejeté) et invitations expirées (statut `expired` rejeté)
- Erreurs codées (`AUTH_VERIFY_FAILED`, `AUTH_CODE_MISSING`, `AUTH_EXCHANGE`, `AUTH_SESSION`, `INVALID_SCHOOL_ID`), aucun message technique brut

## Librairie d'acceptation
`apps/web/src/lib/owner-invitation.ts` — succès uniquement si `status === 'accepted'`

## Routes unifiées
- `/auth/owner-invitation` → redirection vers `/auth/accept-invitation`
- `/auth/accept-invitation` — parcours canonique (page + action serveur)

## Tests (26 tests web, tous PASS)
- 12 tests `owner-invitation.test.ts` (null, vide, tableau, inconnu, pending, revoked, expired, erreur RPC, UUID invalide, UUID vide, email absent, accepté)
- 14 tests `callback/route.test.ts` (PKCE succès, absence code, erreur échange, session absente, redirection externe, UUID invalide/valide, token_hash succès, token_hash type invalide, erreur verifyOtp, session absente après verifyOtp, UUID invalide sur invitation, pas de code dans l'URL, client SSR)

## Mécanisme Supabase invitation (documenté)
- `inviteUserByEmail` n'est PAS un flux PKCE
- Mécanisme : modèle Invite user avec `token_hash`, `verifyOtp(type:'invite')`, puis `updateUser({ password })`
- `redirectTo` doit correspondre aux Redirect URLs configurées
- Comptes existants confirmés → erreur `email_exists`
- Renvoi : rappeler `inviteUserByEmail`
