# 12 — Preuves Chromium (LOT 09, production lue en lecture seule, 2026-12-16)

Méthode : Playwright Chromium visible, un contexte isolé par rôle, connexion uniquement (aucune écriture métier), inventaire des liens de la page d'atterrissage, erreurs console, capture par rôle (conservée en local sous 'recette-027/audit-socle/', non publiée).

Résultat : **27/27 LOGGED_IN** sur https://madrassaos.vercel.app/ (SHA production f082c02).

| Rôle | Atterrissage | Liens | Erreurs console |
|------|--------------|-------|-----------------|
| super_admin | /platform | 0 | 1|
| hr | /school/hr | 8 | 0|
| communication | /school/communication | 7 | 0|
| transport_manager | /school/logistics/transport | 3 | 0|
| canteen_manager | /school/logistics/canteen | 3 | 0|
| librarian | /school/logistics/library | 3 | 0|
| nurse | /school/logistics/infirmary | 3 | 0|
| surveillant_general | /school/attendance | 8 | 0|
| owner | /school/dashboard | 64 | 0|
| director | /school/dashboard | 60 | 0|
| pedagogic_director | /school/academics | 18 | 0|
| finance | /school/finance | 15 | 0|
| school_admin | /school/workspace | 26 | 0|
| admissions | /school/admissions | 9 | 0|
| secretary | /school/admissions | 10 | 0|
| staff | /school/workspace | 9 | 0|
| teacher | /portal/teacher | 10 | 0|
| parent | /portal/parent | 5 | 0|
| student | /portal/student | 3 | 0|
| surveillant | /school/attendance | 3 | 0|
| group_owner | /group | 7 | 0|
| group_director | /group | 7 | 0|
| group_pedagogy | /group | 7 | 0|
| group_finance | /group | 7 | 0|
| group_administration | /group | 7 | 0|
| group_auditor | /group | 7 | 0|
| group_secretary | /group | 7 | 0|

Observations :
- Super Admin : 0 lien ancre (navigation par boutons — ANOM-006 sur main).
- Groupe : les 7 rôles atterrissent sur des vues partageant le même jeu de 7 liens (menus non différenciés à l'atterrissage).
- Erreur console récurrente : favicon 404 (non bloquante) sur la page de connexion.
- Aucune déconnexion exercée au-delà de la fermeture des contextes navigateur (audit lecture seule).
- Tests d'interdiction runtime (sessions antérieures, mêmes gardes sur main) : owner/director → /platform refusés ; voir 14-.
