# Baseline de schéma Supabase — SMS PRO

## Contenu
- `schema.sql` — Schéma applicatif complet (tables, contraintes, index, séquences, fonctions, triggers, types, extensions, permissions, politiques RLS), **sans aucune donnée**.
- `storage.sql` — Configuration Storage : buckets (`madrassaos-branding`, `school-documents`, `massar-imports`) et politiques `storage.objects`.
- `migration-manifest.json` — Inventaire des 47 migrations sources avec typologie (schema/security/storage).

## Provenance
- Dépôt : `ABDELHADI2024/madrassaos`
- Branche : `dev/supabase-schema-baseline`
- Commit de référence : `7ca67a63a43169d70ce6383606411d4e2d491991`
- Branche source : `dev/kilo/chantier-01-cto-04`
- Mode : **reconstitution par concaténation ordonnée des 47 migrations** du répertoire `supabase/migrations/`.

## Pourquoi ce mode et non pg_dump
Aucun outil CLI PostgreSQL (`pg_dump`, `psql`) ni Supabase CLI n'est disponible sur cette machine, et aucun identifiant de connexion au projet source n'a été fourni (aucune demande de credential n'a été effectuée, conformément aux restrictions). Un export `pg_dump` en direct du projet Supabase `schools` n'a donc pas été possible.

La baseline a été reconstruite à partir des fichiers de migration versionnés dans Git, qui constituent la source de vérité du schéma applicatif. Elle est donc **reproductible à partir du dépôt**, sans accès à la base vivante.

## Restrictions respectées
- Aucune donnée réelle exportée.
- Aucun utilisateur Auth exporté.
- Aucun secret ni credential dans les fichiers produits.
- Aucun projet source modifié.
- Aucune migration appliquée, même sur DEV.
- Aucune installation de Docker.

## Procédure de restauration sur DEV (à valider par le CTO)
Voir `reports/DEV-04/04-PLAN-RESTAURATION.md`.

## Rapport d'audit
Voir `reports/DEV-04/`.
