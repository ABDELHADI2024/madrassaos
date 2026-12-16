# 14 — Registre des anomalies (LOT 11)

Priorités : P0 sécurité/fuite/corruption · P1 parcours essentiel impossible · P2 important incomplet · P3 secondaire · P4 amélioration.
Aucun P0 constaté (aucune fuite ni corruption prouvée pendant l'audit). Une même cause racine = une entrée.

| ID | Prio | Espace/Rôle | Attendu → Constaté | Cause racine | Correction recommandée | État |
|----|------|-------------|--------------------|--------------|------------------------|------|
| AUD-001 | P1 | Super Admin / rôles sensibles | MFA AAL2 sur rôles sensibles → aucun challenge sur main (atterrissages directs prouvés) | Aucun contrôle d'assurance dans le flux login/continue/middleware ; page /auth/mfa absente de main | Merger PR #29 (garde durcie + page MFA) puis tester un compte enrôlé | OUVERTE (PR #29) |
| AUD-002 | P1 | Pôles PED/LOG/FIN/HR | Sous-modules prévus → 61 NON IMPLEMENTE (PED 15, LOG 9, FIN 8, HR 8, COM 6, DOC 6, SEC 5, GOV/PIL 2) | Développement jamais réalisé sur ces périmètres (examens avancés, LMS, orientation…) | Missions M04/M05/M07/M10/M13 par sous-module (voir 16-) | OUVERTE |
| AUD-003 | P1 | Tous pôles | Validation métier E2E → 159 « interface uniquement » au catalogue V4 | Pages livrées avant le câblage complet ; statuts V4 antérieurs aux merges SF003 | Recette détaillée par page (M01–M12), requalification des statuts | OUVERTE |
| AUD-004 | P2 | Super Admin | Navigation INT1↔INT2 → absente sur main (0 lien) | Les deux consoles ont été livrées comme pages autonomes sans navigation croisée | PR #30 (PlatformNav) — à relire/merger | OUVERTE (corrigée en branche) |
| AUD-005 | P2 | Super Admin INT2 | Fiche établissement → absente sur main (liste seule) | Page jamais créée sur main | PR #30 (fiche 6 onglets) | OUVERTE (corrigée en branche) |
| AUD-006 | P2 | Socle | Migrations rejouables depuis main → 140 enregistrées vs 164 fichiers ; 2 migrations DEV hors main | Applications historiques hors registre + M01-BIS appliquées via MCP non présentes sur main | Merger PR #30 (fichiers) ; réconcilier le registre ; procédure « migration = fichier + application tracée » | OUVERTE |
| AUD-007 | P2 | Établissement | Activation fine par fonctionnalité → `school_feature_settings` = 1 ligne / 325 | Seed par école jamais effectué | Mission M03 : semer le catalogue par école + UI propriétaire | OUVERTE |
| AUD-008 | P2 | Finance/RH/Com/LOG | Permissions fines alignées sur les pôles → 2 permissions pour finance/hr/com/transport/cantine/bibliothèque/infirmerie/surveillant | Rôles émergents provisionnés minimalement | M05/M07/M10 : aligner `role_permissions` sur le catalogue | OUVERTE |
| AUD-009 | P2 | Socle/Auth | Erreur Auth transitoire (429) → crash 500 du layout sur main | `session-view.assertQuery` lève sur toute erreur Auth, 429 inclus | Correctif T08 (PR #30) : dégradation gracieuse + retry borné retiré après régression mesurée | OUVERTE sur main (corrigée en branche) |
| AUD-010 | P2 | Circuits | 20 circuits exécutés → 17/20 sans instance ; 0 validé bout-en-bout | Définitions livrées (SF003) sans campagne d'exercice | M13 : exercer chaque circuit avec les comptes démo + preuves SQL | OUVERTE |
| AUD-011 | P3 | Groupe | Menus différenciés par rôle → 7 liens identiques pour les 7 rôles groupe | Navigation groupe commune ; différenciation uniquement serveur | M02 : menus adaptés par rôle + fiches dédiées | OUVERTE |
| AUD-012 | P3 | Ouverture école | École neuve autonome → aucun propriétaire/rôle semé à la création | `saas_create_school` ne seed ni rôles ni owner ; parcours négocié au cas par cas | M01/M03 : ensemencement à la création ou à l'acceptation d'invitation | OUVERTE |
| AUD-013 | P3 | Mobile | Écrans métier mobiles → app monolithique (App.tsx unique, 15 fichiers src) | Socle services livré, écrans non construits | M14 : écrans par rôle sur les services existants | OUVERTE |
| AUD-014 | P3 | Supabase | Buckets publics justifiés → `school-assets` public (contenu non audité) | Choix historique non documenté | M15 : inventorier le contenu, privatiser si données sensibles | OUVERTE |
| AUD-015 | P4 | Web | Favicon 404 sur login | Fichier manquant | Ajouter le favicon | OUVERTE |
