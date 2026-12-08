# PH1-ENV-01 — PASS

2026-12-08, SHA audité `222fe8abd16fda428b717f54f1b113024aabbfcf`.

CI indépendante : https://github.com/ABDELHADI2024/madrassaos/actions/runs/48164970901 ; job 147827250703 SUCCESS. Logs 21:27:36 UTC : PostgreSQL 17.4, vector 0.8.0, PASS auth.uid(), auth.jwt(), auth.role(), auth.users, storage.objects, anon, authenticated, service_role, pgvector available, vector(2048), Auth claims behavior ; ROLLBACK ; FACTORY_PREFLIGHT_PASS. Les douze assertions ont réussi. Artefact publié, nettoyage réussi. SQL strict ON_ERROR_STOP=1, pipefail et grep du marqueur ; aucun masquage de validation. Les tolérances concernent les diagnostics et la recherche de fichiers uniquement.

Écart avec DEV précédemment inspecté : PostgreSQL 17.12 / vector 0.8.2. Compatibilité de reconstruction encore à démontrer. Ce PASS ne certifie ni RLS métier ni migrations.

Workflow principal distinct : https://github.com/ABDELHADI2024/madrassaos/actions/runs/48164970962 FAILURE. PH1-ENV-02 ouvert : établir provenance et frontière du snapshot restore-dev-v2.sql (source dad3a6f9), ne pas rejouer aveuglément les migrations déjà incorporées. Tester restauration stricte dans stack authentique isolée avant de choisir un checkpoint. Aucun changement DEV ni historique dans cette validation.
