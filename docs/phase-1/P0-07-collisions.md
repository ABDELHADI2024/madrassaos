# P0-07 — Collisions historiques
Six fichiers lus intégralement; SHA-256 calculé sur UTF-8, tailles vérifiées contre GitHub, vecteur abc vérifié.
| Fichier | SHA-256 |
|---|---|
|20261203000000_p1_cash_reconciliation.sql|dcd9ebad1a4d30ae223dda307f2a739cee29c16d0cac392ec29a468ab2349ed8|
|20261203000000_sms_finance_reversal_cancel.sql|eedae44b3361df1f589ce869fc06c5985e3d0ead21808dcb42d6c4712547bfef|
|20261203013000_notif_boundary_owner_fix.sql|210d9212058d823c1a01c175f99e6de8b17b11d3747896d97622edb271e57e75|
|20261203013000_notif_owner_policy_fix.sql|4392ccd450535b16e8a91851551e416e5761a1ff12659ef8fb9bed6811ba05f8|
|20261207000013_lot12_hr_logistics_rls_and_rpc.sql|b2446c8257be8850951cfa23e756d4da8c1038551ca78ad298d039baa97e8458|
|20261207000013_lot13_documents_massar_ged.sql|a4171aa2e1d1802ab58097f0963a02f176da83c2e5c697d2ad16c2fc78fd9ae7|
Les trois paires sont distinctes. Aucun renommage ni rejeu.
Risques: surcharge paiement 7/8 paramètres; trigger caisse fermée peut bloquer inversion; notification boundary fichier commentaires seuls; wrapper RBAC à auditer; LOT12 dépend de RH/bibliothèque/M09; LOT13 dépend de profiles/documents/Massar et lecture potentielle du secret webhook. Comparaison exhaustive catalogue DEV encore ouverte.
CI runs 18,19,20,21 success; run 21 (48027016250) cinq étapes confirmées. Aucun test PostgreSQL exécuté par cette CI.
Quatre migrations SEC-ELEVE relues. Risques: RLS des sous-requêtes, affectations historiques, rattachements student_requests modifiables par staff, DELETE parent non arbitré. Aucun déploiement autorisé.
