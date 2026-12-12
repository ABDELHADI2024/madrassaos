# SF003-L03 — Rapport de lot (anomalies fonctionnelles résiduelles)

Branche : `fix/sf003-l03-anomalies` · PR : #13 (ouverte, non fusionnée) · Commit code : `1e18539`

## Ce qui existait avant
- Page Rôles & Permissions : tableau vide (« Aucun rôle défini ») alors que 11 rôles existent en base.
- Menus : 6 rôles école sans clé de filtrage voyaient le menu directeur complet.
- Landing groupe : les comptes `group_*` tombaient sur « Aucune affectation active ».
- Memberships : liste déroulante des rôles vide (filtre sur une colonne inexistante).

## Corrections (commit 1e18539)
1. **Page Rôles** : la requête sélectionnait `is_system, is_active, revision` — colonnes **absentes** de `school_roles` en DEV (vérifié au catalogue : `id, school_id, code, origin, route, label, is_sensitive, created_at, updated_at`). Sélection corrigée sur `is_sensitive` ; colonnes Actif/Rév retirées ; case « Rôle sensible » (l'action mappait déjà `is_system`→`is_sensitive`). Retrait d'un `onClick` illégal en Server Component sur le bouton Supprimer (aurait fait planter la page dès que les rôles se chargeraient — même classe que le bug memberships corrigé en 001). Le catch affiche désormais le message réel au lieu d'une fausse redirection.
2. **Memberships** : retrait du filtre `.eq('is_active', true)` sur `school_roles` (colonne inexistante → liste des rôles vide).
3. **Landing groupe** : `session-view` reconnaît les `group_memberships` actifs (code + lib safely) et expose `landingRoute=/group` ; `/auth/continue` redirige les `group_*` vers `/group`.
4. **Menus** : sections explicites ajoutées pour `owner` (toutes), `pedagogic_director`, `school_admin`, `secretary`, `admissions`, `staff`, alignées sur les permissions du seed LOT03. Fin du menu complet par défaut pour ces rôles.
5. Non traité dans ce lot : erreurs génériques `error=1` restantes (diagnostic par surface, lot suivant), compte parent à l'inscription (décision L12), flux e-mail d'invitation de bout en bout (page corrigée en 001 ; réception e-mail non rejouable sans boîte de recette).

## Tests exécutés (preuves)
- `pnpm --filter @sms-pro/web typecheck` : **vert**.
- `pnpm --filter @sms-pro/web test` : **88/88 verts** (19 fichiers).
- Recette navigateur sur la Preview Vercel de la PR : **BLOCKED** — déploiement protégé par SSO Vercel (page de connexion Vercel), contournement refusé (protection à ne pas affaiblir).
- **Recette navigateur locale (alternative autorisée Mission 02E)** : serveur `next dev` local (port 3100) sur cette branche, contre Supabase DEV :
  - Directeur → `/school/governance/roles` : **11 rôles affichés** (owner/director/teacher/parent présents), aucun crash, `Aucun rôle` absent. Capture mise à jour.
  - Group-auditor → connexion → `/group` directement (libellé « Auditeur Groupe »), plus d'écran « Aucune affectation ».
  - Secrétaire → atterrissage `/school/admissions`, menu limité à Général/Vie Scolaire/Communication/Massar & Documents/Paramètres.

## Verdict du lot
Code livré, testé unitairement **et** en navigateur local contre DEV. Reste à confirmer après fusion sur le domaine public (même recette, 5 minutes). Aucune fusion effectuée sans autorisation explicite.
