# 02 — Matrice des 27 rôles (SMS-ARCH-027)

Vérifiée en base DEV le 2026-12-15 (requête consolidée) + connexions Chromium réelles.
Les 27 comptes existent (8 créés via Auth Admin API, 19 pré-existants réinitialisés), profils actifs, rôles exacts.

| # | Rôle (code) | Identifiant réel | Espace | Atterrissage Chromium observé | Connexion |
|---|-------------|------------------|--------|-------------------------------|-----------|
| 01 | super_admin | demo.superadmin@recette.local | Super Admin | /platform — Console Opérateur Plateforme | ✅ PASS |
| 02 | group_owner | demo.group-owner@recette.local* | Groupe | /group — Gouvernance de Groupe Scolaire | ✅ PASS |
| 03 | group_director | demo.group-director@recette.local* | Groupe | /group | ✅ PASS |
| 04 | group_pedagogy | demo.group-pedagogy@recette.local* | Groupe | /group | ✅ PASS |
| 05 | group_finance | demo.group-finance@recette.local* | Groupe | /group | ✅ PASS |
| 06 | group_administration | demo.group-admin@recette.local* | Groupe | /group | ✅ PASS |
| 07 | group_auditor | demo.group-auditor@recette.local* | Groupe | /group | ✅ PASS |
| 08 | group_secretary | demo.group-secretary@recette.local* | Groupe | /group | ✅ PASS |
| 09 | owner | demo.owner@recette.local | Établissement | /school/dashboard (46 menus) | ✅ PASS |
| 10 | director | demo.director@recette.local | Établissement | /school/dashboard (42 menus) | ✅ PASS |
| 11 | pedagogic_director | demo.pedagogic@recette.local | Établissement | /school/academics (18) | ✅ PASS |
| 12 | finance | demo.finance@recette.local | Établissement | /school/finance (9) | ✅ PASS |
| 13 | school_admin | demo.admin@recette.local | Établissement | /school/workspace (27) | ✅ PASS |
| 14 | secretary | demo.secretary@recette.local | Établissement | /school/admissions (10) | ✅ PASS |
| 15 | admissions | demo.admissions@recette.local | Établissement | /school/admissions (9) | ✅ PASS |
| 16 | hr | demo.hr@recette.local | Établissement | /school/hr (4) | ✅ PASS |
| 17 | communication | demo.communication@recette.local | Établissement | /school/communication (6) | ✅ PASS |
| 18 | surveillant_general | demo.surveillant.general@recette.local | Établissement | /school/attendance (8) | ✅ PASS |
| 19 | surveillant | demo.surveillant@recette.local | Établissement | /school/attendance (3) | ✅ PASS |
| 20 | teacher | demo.teacher@recette.local | Portail enseignant | /portal/teacher (2) | ✅ PASS |
| 21 | staff | demo.staff@recette.local | Établissement | /school/workspace (10) | ✅ PASS |
| 22 | transport_manager | demo.transport@recette.local | Établissement | /school/logistics/transport (2) | ✅ PASS |
| 23 | canteen_manager | demo.canteen@recette.local | Établissement | /school/logistics/canteen (2) | ✅ PASS |
| 24 | librarian | demo.librarian@recette.local | Établissement | /school/logistics/library (2) | ✅ PASS |
| 25 | nurse | demo.nurse@recette.local | Établissement | /school/logistics/infirmary (2) | ✅ PASS |
| 26 | parent | demo.parent@recette.local | Portail parent | /portal/parent (données enfant affichées) | ✅ PASS (retest) |
| 27 | student | demo.student@recette.local | Portail élève | /portal/student (1) | ✅ PASS |

* Équivalences documentées (tirets vs points demandés) — aucun doublon créé, conformément à la mission.
Affectations : groupe GRP-DEMO (7) ; École Démonstration (19 établissement + portails) ; plateforme (super_admin).
Sign-in API : 27/27 PASS. Mots de passe forts distincts, locaux uniquement (jamais publiés).
