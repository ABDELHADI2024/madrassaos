# CTO 03 — Protocole de validation locale

Verdict actuel : NO GO. Aucun test CTO 03 exécuté. Aucune migration distante autorisée.

## Contrôles
1. Vérifier le diff CTO 02 → CTO 03 et les signatures RPC.
2. Exécuter pnpm typecheck, pnpm lint, pnpm test, pnpm build:web séquentiellement.
3. Sur PostgreSQL isolé uniquement : vérifier compatibilité des migrations historiques et appliquer la migration candidate.
4. Vérifier création école draft, rôle owner, acceptation par identité confirmée, refus email différent, pending, expiration persistante, propriétaire existant, concurrence.
5. Vérifier refus DML direct sur abonnements, factures, paiements, invitations et champs commerciaux école ; lecture autorisée et isolation inter-écoles.
6. Vérifier modification modules via RPC, audit atomique, M01/M02, refus modules hors accord.
7. Vérifier abonnement payant suspendu avant paiement, paiement partiel/complet, rejeu, concurrence, activation et essai.
8. Vérifier flux Auth email, callback, acceptation, droits legacy, FR/AR/EN et mobile.
9. Publier résultats et preuves anonymisées sur branche validation dédiée, jamais secrets ni sessions.

## Blocages connus
Le flux email/callback, concurrence d'envoi, rôles historiques et synchronisation legacy, traductions et droits prospects restent à compléter. Ne pas présenter ces points comme corrigés. Les tests PostgreSQL nécessitent une instance locale isolée disponible ; ne pas substituer la base distante schools.
