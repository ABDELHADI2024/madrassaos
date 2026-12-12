# Rôle — Directeur Pédagogique (`pedagogic_director`)

## Objectif
Supervise académique/classes/notes/assiduité (academics.manage, grades.validate). Menu complet non filtré (MENU-001). Ne peut pas : finance/RH. Manque : bulletins RPA.

## Espace et atterrissage
- Espace : **École**
- URL d'entrée réelle : `/school/academics` (atterrissage post-login vérifié en navigateur pour les comptes démo école ; pour le groupe, accès direct `/group`).

## Tableau de bord
Voir la page d'atterrissage ci-dessus (fiche page correspondante dans `../pages/`).

## Menus et sous-menus
Menu app-shell filtré par rôle (voir 03-CONNEXIONS-ET-ROLES.md §5). Le menu n'est pas une barrière de sécurité : la RLS et les permissions serveur (role_permissions) font foi.

## Pages accessibles
Toutes les pages de son espace dont les permissions sont satisfaites (matrice : 06-MATRICE-PAGES.md).

## Ce que le rôle peut faire / ne peut pas faire / ce qui manque
Supervise académique/classes/notes/assiduité (academics.manage, grades.validate). Menu complet non filtré (MENU-001). Ne peut pas : finance/RH. Manque : bulletins RPA.

## Connexion réelle testée
- École : oui pour les 11 comptes démo (11/11, Lot 2), sauf limites documentées (portails, voir 07).
- Groupe : comptes créés Lot 7 (5 rôles), accès `/group` vérifié pour owner/auditor.

## Verdict
Fonctionnel pour son périmètre documenté ; écarts consignés dans `04-REGISTRE-ANOMALIES.md`.
