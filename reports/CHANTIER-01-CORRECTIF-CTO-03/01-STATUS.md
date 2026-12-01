# CTO 03 — État initial

Migration non appliquée. Branche issue de CTO 02 validé à 39 tests unitaires.

Corrections candidates : rôle owner créé par trigger AFTER INSERT pour nouvelles écoles ; remplacement du propriétaire interdit par UPDATE conditionnel ; M01/M02 inclus dans les deux contrôles d'accord.

Restent ouverts : autres rôles système, écoles historiques sans rôle, acceptation web et profil Auth, livraison invitation, RLS et écritures financières, statut abonnement, tests PostgreSQL isolés et E2E. Aucun test CTO 03 exécuté. Verdict NO GO. Aucun changement main ni Supabase.

Chaque fichier doit être publié par commit sur la branche CTO et relu depuis GitHub. Tests locaux uniquement, rapports sur branche de validation dédiée.
