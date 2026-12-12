# RAPPORT RECETTE INTERFACE 2 — SMS-INT2-001 (2026-12-12)

## Résumé exécutif — VERDICT GLOBAL : NO GO (recette fonctionnelle non exécutable)
Cause première, vérifiée par exécution : **aucun identifiant Super Admin / MFA ni navigateur intégré interactif n'a été mis à disposition de l'agent dans cette session**, et la page de connexion exige « Vérification MFA requise pour ce rôle sensible ». Tous les tests fonctionnels authentifiés (A02→K) sont donc **BLOCKED**, pas PASS. Aucune école n'a été créée, aucune mutation Supabase DEV/PROD effectuée, aucun SQL de contournement. L'audit code statique (HEAD exact) confirme néanmoins 5 des 7 anomalies suspectées et en ajoute 3.

## Environnement vérifié (preuves par exécution)
| Contrôle | Résultat obtenu | Preuve |
|---|---|---|
| HEAD `main` distant (API GitHub) | `371707e94525570f89d2be7b9135eacd14a03221` « refactor(platform): restrict Interface 2 queries to school management » — identique au commit de référence | `GET /repos/.../commits/main` |
| Clone local | même SHA après `git clone --depth 1` | `git rev-parse HEAD` |
| Workflow 48947760647 | `status=completed, conclusion=success`, head_sha = 371707e, 2026-12-12T07:35:39Z | API GitHub Actions |
| Déploiement | `GET /platform/schools` anonyme → **307 → /auth/login**, Server: Vercel | curl -I 2026-12-12 08:21 GMT |
| Page login publique | formulaire email/mot de passe, mention MFA AAL2 pour rôle sensible | fetch /auth/login (HTML archivé screenshots/) |
| Cible Supabase DEV | **NON VÉRIFIABLE** sans session (env Vercel non exposée) → BLOCKED A01/J03 | — |

## Parcours réellement exécuté
A01 (GitHub/Vercel/HEAD) PASS partiel · A02 connexion **BLOCKED** (pas d'identifiants/MFA, pas de navigateur interactif) · A03 menu : code-only (app-shell.tsx:106-107 deux entrées présentes) → fonctionnel BLOCKED · B autopsie code de `platform/schools/page.tsx` (208 l.) → inventaire dans AUDIT-UX · C→K **BLOCKED/NOT IMPLEMENTED** selon matrice.

## Anomalies confirmées en code (à retester en navigateur après déblocage)
- INT2-001 **CONFIRMÉE (P1)** : toutes les actions de `platform/actions.ts` redirigent vers `/platform` (Interface 1), jamais `/platform/schools` — création l.80,103,120 ; modules l.176,192 ; activation l.155,169 ; invitation l.573,589. L'utilisateur perd le contexte Interface 2 et le message `?saved/?error` atterrit sur l'autre interface.
- INT2-002 **CONFIRMÉE (P1)** : aucun formulaire de création directe d'utilisateur avec mot de passe dans Interface 2 ; seul `prepareOwnerInvitation` (prénom/nom/email) + `sendOwnerInvitation` (inviteUserByEmail) existent.
- INT2-003/004 **CONFIRMÉES (P1)** : aucune UI de gestion d'utilisateurs ni de permissions individuelles dans `platform/schools/page.tsx`.
- INT2-005 **REQUALIFIÉE (P2, comportement métier)** : création en `status:'draft', is_active:false, enabled_modules:['M01'..'M04']` explicite (actions.ts:95-97) et titre « Nouvel Établissement (brouillon) » — cohérent si draft voulu, mais **non expliqué** à l'utilisateur (pas de parcours guidé).
- INT2-006 **CONFIRMÉE (P2)** : activation puis préparation invitation sont des formulaires séparés, invitation visible seulement si `status IN (active,trial)` (page.tsx:94) — l'école draft ne peut pas inviter avant activation.
- INT2-007 **CONFIRMÉE (P2)** : pas de wizard ; création → activation → invitation = 3 écrans non reliés.
- INT2-008 **NOUVELLE (P1)** : aucun contrôle de pagination rendu (pageSize=10 calculé l.46 mais aucun lien prev/next dans le JSX) → écoles au-delà de la page 1 inaccessibles par l'UI, sauf recherche.
- INT2-009 **NOUVELLE (P2)** : erreur de validation générique « Données établissement invalides » (actions.ts:80), aucun retour champ par champ ; code doublon = message DB brut exposé (`error.message` l.103).
- INT2-010 **NOUVELLE (P2)** : pas de confirmation sur Suspendre/Révoquer (forms directs page.tsx:130-138,187-195) ; pas d'état vide/loading explicite ; statuts affichés bruts en anglais (`draft/trial/...` l.82,100) malgré obligations FR/AR/EN.

## Points conformes en code (NON testés en réel — ne pas lire comme PASS fonctionnel)
- Garde serveur : `getUser()` puis RPC `is_platform_admin` sinon redirect login/dashboard (page.tsx:36-39), répétée dans chaque action (`requirePlatformAdmin`).
- Validation Zod création : code `^[a-z0-9-]+$` 2-40, nom 2-120, email optionnel valide (actions.ts:31-37).
- `normalizePlatformModules` force M01/M02 obligatoires (platform-utils.ts:9-12).
- Audit critique sur création/modules/groupe/invitation (recordCriticalAudit).
- Groupe : select + « Indépendant » + Lier (page.tsx:103-121), retrait = group_id null.

## État final de l'école
**École Démonstration NON CRÉÉE** (voir ETAT-FINAL). Aucune donnée modifiée.

## Blocages pour débloquer la campagne
1. Fournir un compte Super Admin DEV + facteur MFA (ou session navigateur pré-authentifiée) et un navigateur interactif avec captures.
2. Fournir les emails de test contrôlés (owner + 8 rôles démo) — règle 10/18.
3. Accès lecture seule Supabase DEV `jnqxiggbzpbrbuydvlwf` pour J03.
4. Confirmer qu'un groupe de test existe pour D04.

## Synthèse chiffrée
Total 38 tests : PASS 4 (A01-1/2/3 + A02-1 formulaire public), FAIL 5 (défauts confirmés en code : INT2-001 redirection, INT2-008 pagination absente, INT2-009 erreurs, INT2-010 absence confirmation, L01 synthèse), BLOCKED 26, NOT IMPLEMENTED 3 (édition école, création directe user, permissions individuelles), NOT TESTED 0 (inclus dans BLOCKED), N/A 0. Vérifié par comptage des statuts dans la matrice.
Taux de réussite = 4/(4+5)=44,4% **des seuls tests exécutables** — à ne pas publier comme qualité produit.
Couverture = 9/(38-0)=23,7%.
**Verdicts indépendants : Interface 2 BLOCKED · Création école BLOCKED · Modules BLOCKED · Activation BLOCKED · Comptes NOT IMPLEMENTED (création directe) · Permissions NOT IMPLEMENTED · Multi-rôles BLOCKED · Parcours métier BLOCKED · Sécurité : garde code présente, test réel BLOCKED · UX : défauts confirmés en code, test réel BLOCKED.**
Anomalies : P0 0 · P1 5 (001,002,003,004,008) · P2 5 (005,006,007,009,010) · P3 0.
**GO refusé** : école non créée/non active, comptes absents, P1 subsistants, preuves navigateur absentes.

## ADDENDUM SESSION NAVIGATEUR REELLE (2026-12-12, Playwright Chromium, session Super Admin manuelle + MFA)
- A02/A03 PASS : arrive sur /platform, identite Super Admin MadrassaOS affichee, menu Interface 1 + Interface 2 presents, acces direct /platform/schools OK, 0 erreur console sur INT2. B01 capture SMS-INT2-B01-INT2.png.
- Existant : 3 ecoles (Recette Ouverture Lot 1 draft, Recette A active, Recette B draft), 0 groupe (D04 BLOCKED: aucun groupe de test). Non modifiees.
- C02 FAIL confirme navigateur : code 'code invalide !' -> /platform?error=Donnees etablissement invalides (INT1, generique). Capture SMS-INT2-C02-FAIL-negative-code.png.
- C03 FAIL P0/P1 NOUVEAU INT2-011 : creation valide Ecole Demonstration/ecole-demonstration/Casablanca -> /platform?error=permission denied for table schools (erreur Postgres brute, INT1). Ecole NON creee (recherche ecole-demonstration = 0). Cause racine probable : le role authentifie Super Admin n a pas INSERT sur schools (creation en insert direct table, pas de RPC security-definer). Dependances E,F,G,H,I BLOQUEES.
- D01/D02 PASS partiel : recherche Demonstration=0 (sans etat vide), status=active=1, 'RECETTE A' majuscules=1 trouve. Pagination toujours absente.
- Logout/F5-persistance post-deconnexion NON TESTES volontairement pour preserver la session manuelle ouverte.
Verdict inchange : NO GO. Prochaine correction prioritaire = INT2-011 (grant INSERT restreint au role platform_admin via RLS/RPC) puis INT2-001.

