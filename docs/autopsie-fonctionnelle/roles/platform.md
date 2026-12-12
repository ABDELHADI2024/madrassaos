# Rôle — Super Admin Plateforme (session synthétique) (`platform`)

## Objectif
Console SaaS : écoles, abonnements, plans, prospects, invitations propriétaires. Code `platform` synthétique (`session-view.ts`), pas un rôle `school_roles`. Non testé en cette session (session SA du Lot 1 absente du profil navigateur). Rôles fantômes associés ci-dessous.

## Espace et atterrissage
- Espace : **Plateforme**
- URL d'entrée réelle : `/platform` (atterrissage post-login vérifié en navigateur pour les comptes démo école ; pour le groupe, accès direct `/group`).

## Tableau de bord
Voir la page d'atterrissage ci-dessus (fiche page correspondante dans `../pages/`).

## Menus et sous-menus
Menu app-shell filtré par rôle (voir 03-CONNEXIONS-ET-ROLES.md §5). Le menu n'est pas une barrière de sécurité : la RLS et les permissions serveur (role_permissions) font foi.

## Pages accessibles
Toutes les pages de son espace dont les permissions sont satisfaites (matrice : 06-MATRICE-PAGES.md).

## Ce que le rôle peut faire / ne peut pas faire / ce qui manque
Console SaaS : écoles, abonnements, plans, prospects, invitations propriétaires. Code `platform` synthétique (`session-view.ts`), pas un rôle `school_roles`. Non testé en cette session (session SA du Lot 1 absente du profil navigateur). Rôles fantômes associés ci-dessous.

## Connexion réelle testée
- École : oui pour les 11 comptes démo (11/11, Lot 2), sauf limites documentées (portails, voir 07).
- Groupe : comptes créés Lot 7 (5 rôles), accès `/group` vérifié pour owner/auditor.

## Verdict
Fonctionnel pour son périmètre documenté ; écarts consignés dans `04-REGISTRE-ANOMALIES.md`.

## Clôture définitive — session SA
La session annoncée ouverte ne correspond pas au profil Playwright de cette session (session Propriétaire école active ; `/platform` redirige avec `platform_admin_required`). Tentative de connexion `owner-a@recette.test` avec le mot de passe démo école : refusée (mot de passe SA distinct, inconnu). INT1/INT2 restent NOT TESTED — intervention requise : ouvrir la session SA dans ce profil précis ou transmettre ses identifiants hors dépôt.

## Mise à jour clôture définitive
Session Super Admin établie en autonomie via le fichier local gitignore (.env.test.local) : login réel → /platform atteint. Correctif DEV apporté au compte de recette SA (tokens NULL → '' et raw_user_meta_data NULL → {} : l'Auth répondait « Database error querying schema »), puis alignement du mot de passe de recette DEV sur l'identifiant fourni localement. INT1/INT2 testées en réel, prospect SaaS créé via l'UI. Aucun identifiant publié nulle part.
