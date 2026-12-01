# CTO 02 — Validation en attente

Deux commits SQL : 8c328ca et 6d27147. Les huit constats CTO-09 à CTO-16 ont reçu des modifications candidates. Aucun test PostgreSQL ni déploiement effectué. NO GO migration et fusion.

## Contrôles obligatoires
- Invitation : email authentifié confirmé, statut sent, expiration persistée, absence de rôle owner, membership suspendu, propriétaire existant, acceptation concurrente, envoi réel et traitement du retour expired côté serveur.
- Conversion : accord d'un autre prospect ou établissement refusé.
- Activation : insertion active/trial refusée, abonnement futur/expiré refusé, accord payant obligatoire, plan et dates cohérents, modules hors contrat refusés, essai valide autorisé.
- Vérifier RLS et privilèges des écritures directes sur écoles, factures, paiements, invitations et abonnements; contrôler les droits EXECUTE explicites anon/authenticated et les fonctions SECURITY DEFINER.
- Vérifier compatibilité avec données historiques, renouvellement, état des abonnements et factures, rôles et profils; éviter toute régression sur les établissements existants.
- Exécuter 35 tests unitaires, puis tests PostgreSQL transactionnels et recette authentifiée sur environnement isolé.

Les modifications sont des candidats non validés. Ne pas appliquer la migration distante avant résolution des contrôles et revue CTO.
