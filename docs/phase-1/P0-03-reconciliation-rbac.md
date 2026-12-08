# P0-03 — Réconciliation et arbitrages (rapport partiel)
Référence fb6fd01; CI 14: 146/146. DEV lecture seule. Aucun déploiement autorisé.
## Inventaire P0-02
113 fichiers, 110 versions distinctes, 100 entrées DEV; 84 correspondances numériques, 14 candidates par nom, 15 fichiers sans correspondance exacte de nom/version; 16 versions DEV seules. Ces chiffres ne prouvent pas l'identité des contenus.
Collisions: 20261203000000 (cash reconciliation / finance reversal), 20261203013000 (notif boundary / notif owner policy), 20261207000013 (HR RLS / documents Massar).
## Comparaisons P0-03
| Git | DEV | Constat | Confiance |
|---|---|---|---|
| 20261203000000_sms_finance_reversal_cancel.sql | 20261202212034 | Deux corps RPC concordants à la lecture; grants historiques absents du fichier | élevée sur divergence, pas identité |
| 20261203013000_notif_boundary_owner_fix.sql | 20261202212128 | Git commentaires seuls; DEV DROP/CREATE policy restrictive notifications_log | élevée |
| 20261206120000_lot02_security_hardening.sql | 20261206200433 + 20261206200459 | REVOKE séparés vs combinés; corps teacher_can concordant; signature invoice six paramètres historique vs sept constatés actuellement | élevée sur rapprochement, pas rejouabilité |
| 20261207000010_lot10_teacher_student_portals.sql | aucune version exacte | student_requests, trois policies et trigger de correction observés en DEV | partielle |
| 20261207000001_lot03_rbac_roles_delegations.sql | même version | statements NULL, objets à comparer | faible |
SHA-256 non calculés; comparaison exhaustive et dépendances non terminées. Ne pas réparer l'historique ni rejouer les collisions.
## Arbitrages
Le rapport TOUR-2026-12-02-T12-PERMISSIONS-CONSOLIDATION confirme les codes director, finance, teacher, parent, student, et la coexistence des memberships. Il ne tranche pas les droits métier DELETE ni la modification après correction.
- DELETE directeur, enseignant, élève: décision ouverte.
- Modification élève avant/après correction: décision ouverte.
- Traitement des demandes par finance: actuellement permis via office_staff; intention métier non confirmée.
- Correction enseignant: exigence de la mission = affectations; vérifier école/classe/matière et cumul de rôles.
- Année NULL historique: décision ouverte; ne pas inventer de rattachement.
- Parent: risque DELETE via policy ALL; cible de protection à valider.
Le chemin docs/06-ESPACES-ROLES-PERMISSIONS.md sur la branche documentaire a retourné 404; référentiel détaillé non retrouvé à cet emplacement.
## Gate
NO GO pour migrations définitives tant que les prérequis obligatoires restent ouverts. Aucun SQL créé ou exécuté. Aucun test SQL exécuté. Phase 2 verrouillée.
