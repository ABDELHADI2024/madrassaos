# 12 — Validation Supabase DEV (jnqxiggbzpbrbuydvlwf)

Preuves réelles (requêtes MCP, 2026-12-15) :
- Connexion : `db=postgres`, PostgreSQL 17.12 ; project URL `https://jnqxiggbzpbrbuydvlwf.supabase.co`.
- RLS activée sur toutes les tables `public`/`auth` inventoriées (hors OAuth/SSO vides).
- Comptes : `auth.users` 30 → 38 après création des 8 démos ; `profiles` alignés ; 27 rôles exacts vérifiés par requête consolidée (profils + memberships + group_memberships + platform_admins).
- École Démonstration active (M01–M14) ; Groupe Démonstration GRP-DEMO présent.
- Données métier présentes (échantillon) : academic_years=3, classes=3, subjects=3, students=3, enrollments=3, guardians=3, timetable_slots=2, evaluations=3, grade_entries=2, school_invoices=4, school_payments=2, audit_logs=49.
- Workflows : 20 définitions actives ; instances : absences=2, discipline=1, facturation=1.
- Permissions : 493 lignes ; groupes de fonctionnalités : 83 lignes (19 rôles école).
- Aucune modification hors : création des 8 comptes Auth démo (Admin API officielle), profils/memberships/platform_admins correspondants, correction membership surveillant, resets de mots de passe démo. Aucun compte réel modifié. Aucune migration appliquée pendant SMS-ARCH-027.
