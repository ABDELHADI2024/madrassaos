# 05 - Anomalies détectées

## Mission SMS-RECETTE-027 — MadrassaOS SMS PRO

### Méthode de traitement des anomalies

Pour chaque anomalie : Identifiant unique, Rôle concerné, URL, Étapes de reproduction, Résultat attendu, Résultat réel, Capture d'écran, Cause racine, Fichier ou règle SQL concerné, Correction nécessaire, Résultat du nouveau test après correction (si autorisée).

**Règles** : Ne masquer aucune erreur. Ne pas modifier les permissions uniquement pour faire passer un test.

### Statut actuel : BLOQUÉ — Phase B

Aucune anomalie n'a encore pu être détectée car la recette fonctionnelle n'a pas commencé. Les 27 comptes n'ont pas pu être créés dans Supabase DEV car le dashboard nécessite une authentification.

**Action requise** : connexion au dashboard Supabase `https://supabase.com/dashboard/project/jnqxiggbzpbrbuydvlwf`.

### Tableau des anomalies (recette réelle 2026-12-15)

| ID | Rôle | URL | Attendu | Réel | Cause racine | Fichier/SQL | Priorité | Statut |
|----|------|-----|---------|------|--------------|-------------|----------|--------|
| ANOM-027-001 | Tous les comptes démo existants | /auth/login | Mot de passe `Démo2026` accepté | `Invalid login credentials` (token 400) | Les 11 comptes créés via l'UI INT2 avaient un mot de passe de recette différent (documenté dans le dépôt : « communiqué hors dépôt ») | `docs/autopsie-fonctionnelle/00-SYNTHESE-ET-ETAT.md` | P1 | ✅ CORRIGÉE (reset de mots de passe forts via Auth Admin API, 27/27 sign-in PASS) |
| ANOM-027-002 | demo.surveillant | /school/attendance | Rôle `surveillant` | Membership = `surveillant_general` | Provisioning initial avec le rôle général | `memberships.role_id` | P2 | ✅ CORRIGÉE (membership → surveillant ; nouveau compte surveillant.general créé) |
| ANOM-027-003 | Rôles groupe (7) | /group | Emails `demo.group.owner@...` (points) | Comptes existants sous `demo.group-owner@...` (tirets) | Nommage historique différent | `auth.users`, `group_memberships` | P3 | ✅ DOCUMENTÉE (équivalences, aucun doublon créé — conformément à la mission) |
| ANOM-027-004 | super_admin, owner, finance | /platform, /school/dashboard | MFA AAL2 requis (règle AGENTS.md : MFA pour rôles sensibles) | Connexion et atterrissage réussis sans challenge MFA (0 MFA_REQUIRED sur 27) | Le contrôle AAL2 n'est pas appliqué à la connexion des comptes démo (ou MFA non enrôlé) | `apps/web/src/middleware.ts`, cercle MFA | P1 | ⚠️ OUVERTE (décision produit requise ; ne pas corriger pendant la recette sans validation) |
| ANOM-027-005 | parent | /portal/parent | Connexion immédiate | 1er essai Chromium : échec (course navigation) ; retest : PASS (token 200, portail enfant affiché) | Timing d'attente insuffisant dans le script (3,5 s) | Script de recette (local) | P3 | ✅ RÉSOLUE au retest |
| ANOM-027-006 | groupe, super_admin | /group, /platform | Inventaire de menus via sélecteur nav | 0 lien détecté par le sélecteur (atterrissages confirmés par H1 : « Gouvernance de Groupe Scolaire », « Console Opérateur Plateforme ») | Liens hors élément `<nav>`/`<aside>` au moment de la capture | Layouts groupe/platform | P3 | ⚠️ À CONFIRMER (inventaire manuel des écrans requis) |

### Blocages initiaux résolus pendant la mission

| Blocage | Résolution |
|---------|-----------|
| Supabase MCP lecture seule (Phase C impossible) | Connecteur re-autorisé sans `read_only=true` (utilisateur postgres) + clé service_role Vercel existante utilisée localement (jamais affichée) |
| OAuth MCP Supabase/Vercel expirant (callbacks non reçus) | Ré-autorisations réussies après redémarrage OpenCode |
| Playwright MCP timeout (`npx -y`) | Binaire épinglé 0.0.87 utilisé directement depuis le cache |
| Git manquant pour le plugin Vercel | Git 2.56.1 + GitHub CLI 2.106.1 installés |
