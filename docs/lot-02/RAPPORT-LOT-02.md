# LOT-02 — Bilan de synchronisation partielle
Date 2026-12-06. Branche fix/lot-02-supabase-security-p0. DEV jnqxiggbzpbrbuydvlwf. SQL DEV PASS annoncé par utilisateur, non contre-vérifié ici. Aucune mutation distante Supabase effectuée.
| Chantier | Commit | État |
|---|---|---|
| SEC-REF-06/15 migration | 5257662 | Publiée, relue; définition live et historique migration à vérifier |
| SEC-REF-04 school-context | 55aad66 | Mode mutation par défaut, ID explicite requis, ID école/année invalide rejeté; appels lecture sans ID à adapter explicitement au mode read |
| Gouvernance actions | 6fbcc99 | Colonnes assigned_class_ids, assigned_subject_ids, granted_permissions, label; getAll pour multiselect |
| Membres UI | 9e567f5 | Colonnes affectations et label |
| Rôles UI | 575bd64 | label |
| Années actions | 0e25239 | name alimenté depuis libellé |
## Restant
Inventaire exhaustif de la branche et des consommateurs Web/Mobile/types partagés, convergence des appels school_memberships et RPC historiques, vérification des autres colonnes et statuts (notamment rôles et années), adaptation des appels lecture du contexte, contrôle des chemins de mutation indépendants, tests négatifs. Le connecteur ne fournit pas de listing récursif de branche; recherche code limitée à la branche par défaut. REF-003/REF-005-B1 non récupérés intégralement. Aucun PASS runtime. Vérifier typecheck/build, HTTP JWT, migration locale et état DEV. Ne pas réparer l'historique distant sans preuve et autorisation.
Verdict : NO GO clôture définitive; synchronisation partielle. Ne pas lancer LOT-03.
