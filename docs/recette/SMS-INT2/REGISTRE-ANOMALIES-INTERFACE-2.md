# REGISTRE D'ANOMALIES — INT2-001 à INT2-010 (hypothèses code, à confirmer en navigateur après déblocage A02)
> Règle mission n°12 : aucun correctif appliqué pendant cette campagne.

| Réf | Titre | Priorité | Fichiers | Cause racine (code) | Reproduction attendue | Correction recommandée + non-régression |
|---|---|---|---|---|---|---|
| INT2-001 | Redirection Interface 1 après toute action Interface 2 | P1 | `platform/actions.ts` (toutes), `revalidatePath('/platform')` | URLs codées en dur `/platform?...` au lieu de `/platform/schools?...` | Créer/moduler/activer depuis INT2 → atterrissage INT1 | Constante `INT2_URL` ; NR : chaque action INT2 doit retomber sur INT2 avec message |
| INT2-002 | Pas de création directe avec mot de passe | P1 | `platform/schools/page.tsx`, `actions.ts` | Seul flux invitation-only (`inviteUserByEmail`) | Chercher « créer utilisateur + mot de passe » : absent | Action admin `createUserDirect` (service-role server-only, rôle+statut) + politique « mot de passe jamais en clair côté client » ; NR : création, login immédiat, changement forcé |
| INT2-003 | Pas de gestion individuelle des utilisateurs (liste/activation) | P1 | idem | Aucune query users/memberships dans INT2 | Aucun écran comptes par école | Écran comptes école (rôle, statut, activer/désactiver, révoquer) branché memberships ; NR cross-école |
| INT2-004 | Pas de permissions individuelles | P1 | idem | Aucun modèle rôle→permission→exception exposé en INT2 | Aucune exception par utilisateur | Matrice rôle×permission + exceptions ; NR : module ON ≠ droits pour tous |
| INT2-005 | Création en brouillon | P2 (requalifiée) | `actions.ts:95-97` | Choix explicite draft+M01-M04, non expliqué | Créer → draft inactif, invitation impossible (page:94) | Assumer draft mais l'expliquer + CTA guidé « Activer maintenant » ; NR : draft ne doit pas fuiter en login école |
| INT2-006 | Activation/invitation en opérations séparées | P2 | `page.tsx:94,122-200` | Invitation conditionnée active/trial | Draft → aucun formulaire invitation | Parcours guidé post-création (modules→activation→invitation) ; NR : ordre imposé métier tracé audit |
| INT2-007 | Pas de parcours guidé | P2 | `page.tsx` entier | Page plate unique | Nouvel utilisateur seul face à ~6 zones | Wizard/stepper avec checklist école prête ; NR : reprise sur F5 |
| INT2-008 | Pagination calculée mais non rendue | P1 | `page.tsx:46` vs JSX | `filterAndPaginateSchools(pageSize:10)` sans liens | >10 écoles : pages 2+ inaccessibles sauf recherche | Rendre prev/next + total pages (conserver query/status) ; NR : 25 écoles fictives DEV |
| INT2-009 | Erreurs de validation génériques / DB brutes | P2 | `actions.ts:80,103` | `safeParse` → message unique ; `error.message` DB exposé | Code invalide → « Données invalides » sans champ ; doublon → message Postgres | Erreurs Zod par champ + mapping doublon (« code déjà utilisé ») ; NR : aucun message SQL brut |
| INT2-010 | Pas de confirmation destructif, statuts EN bruts, pas d'état vide | P2 | `page.tsx:82,100,130-195` | Forms directs ; labels = enum DB | Suspendre/Révoquer au 1 clic ; « draft » affiché en FR | Confirm dialog, i18n statuts FR/AR/EN, empty-state + skeleton ; NR : annulation = aucun changement |

Cause racine commune probable INT2-001/006/007 : Interface 2 a été extraite d'Interface 1 (commit 371707efront) sans réécrire les redirects ni ajouter le parcours post-création.

| INT2-011 | Creation d'ecole impossible : permission denied for table schools | P1 bloquant (P0 fonctionnel) | actions.ts:84-100 insert direct | Role PostgREST authentifie sans INSERT sur schools malgre is_platform_admin=true; lecture OK | INT2 creation valide -> error brut + redirect INT1, liste inchangee (3) | RPC SECURITY DEFINER verifiant is_platform_admin ou GRANT INSERT conditionnel RLS; NR: creation demo reelle depuis INT2, doublon propre, aucune erreur SQL brute|

