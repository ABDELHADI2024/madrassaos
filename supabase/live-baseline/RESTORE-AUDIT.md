# DEV-04B — Audit de restauration

Statut : NO GO temporaire, aucune restauration exécutée.

## Contrôles catalogue
- Source : 87 tables, 8 extensions, 27 entrées pg_default_acl, 9 politiques Storage.
- DEV : 0 table, 5 extensions, 24 entrées pg_default_acl, 0 politique Storage.
- Les quatre rôles postgres, anon, authenticated, service_role existent des deux côtés.
- Les tables, séquences et 45 fonctions applicatives source appartiennent à postgres.
- Deux colonnes IDENTITY, aucune colonne générée STORED, aucun DEFAULT dépendant directement d'une fonction publique.
- Les deux séquences sont des dépendances internes IDENTITY : school_membership_audit_id_seq et v1_grade_revisions_id_seq. Ne pas exécuter 03-sequences.sql séparément. Vérifier les paramètres après création des tables.
- Une tâche cron source existe : ne pas copier ni activer.
- Extensions absentes DEV : vector, pg_cron, pg_graphql. Vérifier disponibilité et nécessité avant activation. Vault DEV 0.3.2 contre source 0.3.1 : ne pas rétrograder.

## Plan provisoire
Restaurer en transaction sur DEV uniquement, extensions nécessaires, enums, tables, fonctions, contraintes, index, triggers, RLS, ACL et Storage. Exclure 03-sequences.sql. Vérifier auparavant les privilèges par défaut, les ACL de schéma, les dépendances et les appels externes. Ne copier aucune donnée métier, aucun utilisateur Auth, aucun secret Vault ni tâche cron. Les fichiers 01 à 11 sont des extractions de catalogue, pas un dump certifié.
