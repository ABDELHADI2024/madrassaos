# 07 — Matrice des responsabilités (LOT 03-F / 06 de la mission)

Mécanismes réels vérifiés en base : 'role_feature_groups' (83 lignes : groupes base+supplémentaires par rôle école), 'memberships.individual_permissions/denied_permissions' (ajustements individuels, vides sur les comptes démo), 'delegations' (mandats/délégations temporaires, cycle prouvé en M01-BIS sur branche), UI '/school/governance/*' (12 routes).
Limite constatée : 'school_feature_settings' = 1 ligne activée (catalogue de 325 fonctionnalités non semé par école) → l'activation fine par fonctionnalité n'est pas opérationnelle à ce jour sur main.
Détail par rôle : fiches 'fiches-roles/' section F. L'attribution par le propriétaire existe (gouvernance) mais son effet fin par fonctionnalité reste PARTIAL (voir 14-ANOMALIES).
