# CHANTIER 01 — CORRECTIF CTO 04 — Concurrence des envois d’invitations

## Anomalies corrigées
- Envoi SMTP avant réservation : double envoi possible en cas de double clic ou requêtes simultanées.
- Absence d’état `sending` / verrou : deux requêtes pouvaient lire une invitation `pending` et envoyer deux emails.
- Pas de réconciliation après échec SMTP ou échec SQL post-envoi.
- Messages bruts Supabase/PostgreSQL exposés dans les URLs de retour.

## Correction
Nouvelle migration préparée :
`supabase/migrations/20261201180000_cto04_invitation_send_concurrency.sql`

Elle ajoute :
- Table `saas_invitation_send_reservations` avec clé unique `(school_id, email)` et statut `reserved/sent/failed`.
- Fonction `saas_reserve_invitation_send` : verrou consultatif transactionnel par école/email, vérification école active et invitation non terminale, réservation atomique, refus `busy` si une réservation est active depuis moins de 10 minutes.
- Fonction `saas_complete_invitation_send` : passe la réservation en `sent`, met à jour l’invitation et incrémente `resend_count` pour les renvois.
- Fonction `saas_release_invitation_send` : passe la réservation en `failed` après échec SMTP.
- RLS et politiques réservées aux administrateurs de plateforme.
- Aucun droit EXECUTE supplémentaire au public.

Modification serveur :
`apps/web/src/app/platform/actions.ts`, fonction `sendOwnerInvitation`
- Valide `school_id` comme UUID avant tout appel.
- Réserve l’envoi avant d’appeler Supabase Auth Admin.
- En cas d’échec SMTP, libère la réservation et retourne `INVITATION_EMAIL_FAILED`.
- En cas d’échec SQL après envoi, retourne `INVITATION_SEND_RECONCILIATION_REQUIRED`.
- Les messages d’erreur bruts ne sont plus placés dans l’URL.

## Statut de la migration
Préparée localement uniquement. **Non appliquée** sur aucune base distante. Validation SQL bloquée faute d’instance PostgreSQL locale isolée.