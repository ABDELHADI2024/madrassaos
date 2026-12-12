# 04 — Rapport de restauration (SF003-L02)

## Tentative effectuée
La restauration du schéma sauvegardé (355 KB : 259 fonctions + 451 politiques RLS) et des données (138 tables JSON) exige un moteur PostgreSQL isolé. Vérifications faites sur la machine d'audit :
- `docker` : absent. `podman` : absent. `pg_dump`/`psql` : absents.
- La CLI Supabase `db dump --linked` échoue pour la même raison (« DockerRunError: docker: command not found ») — tenté réellement, sortie consignée.
- Création d'un projet Supabase jetable : **non autorisée sans validation** (ressource potentiellement payante, droits de création non vérifiés) — aucune création tentée.

## Verdict
**BLOCKED — restauration non testée.** La sauvegarde existe et est intègre (manifeste SHA-256 par table, ré-export des 19 tables manquantes au premier passage puis export complet 138/138), mais sa rejouabilité sur un moteur vierge n'est **pas prouvée**. Conformément aux règles, aucun PASS n'est déclaré.

## Pour débloquer (par ordre de préférence)
1. Installer Docker Desktop (ou Podman) sur la machine d'audit → `supabase db dump --linked` natif + restauration locale `postgres:15` puis rejeu des exports JSON. Coût : nul.
2. Ou autoriser la création d'un projet Supabase jetable (plan gratuit de l'organisation, à confirmer dans le tableau de bord) → restauration du schéma catalogue + données, smoke tests (connexion d'un compte de recette recréé, lecture école démo), puis suppression du projet jetable.
3. Ou vérifier le PITR/pack de sauvegarde du plan Supabase actuel (statut inconnu dans la documentation) — si le PITR est actif, il devient la voie de restauration principale et le présent export reste un filet manuel.

Tant que ce test n'a pas passé, **tout lot modifiant la base (L04+) reste conditionné à une sauvegarde fraîche du même type + plan de retour explicite** (voir 08).
