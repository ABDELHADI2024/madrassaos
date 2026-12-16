# 08 — Matrice des permissions (LOT 03-G / 08)

Base (DEV, 2026-12-16) : `role_permissions` 493 lignes ; par rôle école (École Démonstration) : owner=1 · director=34 · pedagogic_director=16 · school_admin=18 · secretary=10 · admissions=7 · teacher=11 · surveillant_general=7 · parent=6 · finance=5 · staff=5 · student=5 · hr=2 · communication=2 · transport_manager=2 · canteen_manager=2 · librarian=2 · nurse=2 · surveillant=2.
Groupes de contenus par rôle : owner=11 · director=11 · pedagogic_director=5 · school_admin=9 · secretary=5 · admissions=5 · teacher=2 · surveillant_general=4 · parent=2 · finance=3 · staff=5 · student=2 · hr=4 · communication=3 · transport_manager=3 · canteen_manager=2 · librarian=2 · nurse=3 · surveillant=2.
Contrôles serveur : middleware (auth + platform_admin + module guard), RPC SECURITY DEFINER avec gardes, RLS 475 policies.
Tests d'interdiction runtime (sessions précédentes, main/prod) : owner→/platform refusé, director→/platform/schools refusé (M01-BIS retest), id falsifié 404 (fiche, branche PR30 — absent de main).
Sur main : MFA non appliquée (ANOM-004, PR #29 ouverte) ; groupes : menus identiques pour les 7 rôles groupe à l'atterrissage (différenciation par permissions serveur uniquement, menus non différenciés observés).
