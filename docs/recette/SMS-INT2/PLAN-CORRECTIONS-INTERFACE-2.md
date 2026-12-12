# PLAN DE CORRECTIONS — par priorité (à exécuter après déblocage recette, hors campagne n°12)
| Ordre | Micro-mission | Dépendances | Fichiers | SQL ? | Critères d'acceptation |
|---|---|---|---|---|---|
| 1 | INT2-001 redirects INT2 | — | `platform/actions.ts` | Non | Chaque action INT2 retombe sur `/platform/schools` avec message ; test navigateur 8 actions |
| 2 | INT2-009 erreurs par champ | 1 | `actions.ts`, `schools/page.tsx` | Non | Code invalide/doublon → message champ FR sans fuite SQL |
| 3 | INT2-008 pagination rendue | 1 | `schools/page.tsx`, `platform-utils.ts` | Non | 25 écoles DEV : pages 1-3 navigables, filtres conservés |
| 4 | INT2-002 création directe user+password (MFA imposée rôles sensibles) | Décision sécurité propriétaire | `actions.ts` (service-role server-only), nouvel écran comptes | RPC/memberships existantes à vérifier | Création→login immédiat→changement password ; aucun secret loggé |
| 5 | INT2-003/004 gestion comptes + permissions individuelles | 4 | Écran comptes INT2, RPC permissions | Éventuel : exceptions individuelles (migration + RLS obligatoire) | Rôle modifié/premission retirée refusée serveur, historique audit visible |
| 6 | INT2-006/007 wizard création→modules→activation→invitation | 1,4 | `schools/page.tsx` | Non | École démo active créée en un parcours sans quitter INT2 (sauf MFA) |
| 7 | INT2-010 confirmations + i18n statuts + empty/loading states | 1 | `schools/page.tsx`, locales | Non | Suspendre/Révoquer annulables ; statuts FR/AR/EN |
| 8 | INT2-005 assumer/expliquer le brouillon (ou activation immédiate optionnelle) | 6 | `actions.ts:95` | Non | Choix métier documenté (PROJECT-STATUS) |
Tests de non-régression : rejouer intégralement phases C→J de SMS-INT2-001 en navigateur avec comptes démo jetables, `pnpm typecheck/lint/test/build:web` verts.
