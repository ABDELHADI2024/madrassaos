# DEV-04 — Plan de restauration sur DEV

## Prérequis (à fournir par le CTO / intervenant local sécurisé)
1. Une instance PostgreSQL locale isolée (ou le projet Supabase DEV `sms-pro-dev` vierge) sur laquelle restaurer.
2. Aucun credential du projet source `schools` n'est requis ni demandé.
3. Aucune installation de Docker.

## Procédure de restauration (non exécutée à ce stade)
1. Créer la base DEV vierge (`sms-pro-dev`).
2. Appliquer `supabase/baseline/schema.sql` (schéma uniquement, dans l'ordre des migrations).
3. Appliquer `supabase/baseline/storage.sql` (buckets + politiques Storage).
4. Vérifier que les 47 migrations du manifest sont représentées dans le schéma restauré.
5. Ne **pas** rejouer les migrations déjà intégrées au schéma source (la baseline les encapsule déjà).
6. Ne **pas** appliquer de migration supplémentaire à ce stade.

## Ce qui n'est PAS dans le périmètre de cette restauration
- Aucune donnée réelle.
- Aucun utilisateur Auth.
- Aucun seed de données de production (les plans SaaS sont déjà dans les migrations, c'est du schéma de référence).

## Rollback
En cas d'échec, recréer une base DEV vierge et recommencer depuis `schema.sql` + `storage.sql`.

## Blocage actuel
La procédure ne peut pas être exécutée et validée faute d'instance PostgreSQL / Supabase DEV accessible et d'outils CLI (`pg_dump`, `psql`, Supabase CLI) sur cette machine.
