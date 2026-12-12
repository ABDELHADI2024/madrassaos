# AUDIT UX — Interface 2 (source : `apps/web/src/app/platform/schools/page.tsx` lue intégralement + page login publique fetchée)
> Aucune capture authentifiée : analyse code + login public uniquement. Chaque item « réel » devra être revérifié en navigateur.

## Écran 1 — /auth/login (public, exécuté)
1. But : authentification tous rôles. 2. ASCII :
```
[MadrassaOS HORIZON] [fr|ar|en]
  Espace sécurisé — Connexion sécurisée
  Adresse e-mail [________]
  Mot de passe   [________]
  « Vérification MFA requise pour ce rôle sensible »
  [Se connecter]
```
4. Actions : non exécutables sans identifiants (BLOCKED A02). 5. États : erreur identifiants non observés. 6. Manquant : facteur MFA non décrit à l'écran public.

## Écran 2 — /platform/schools (code)
1. But : créer/lister écoles, modules M01-M14, groupe, activation, invitation owner.
2. Wireframe ASCII :
```
Interface 2 — Gestion des écoles et activation des modules
[?saved/?error banner]
┌ Nouvel Établissement (brouillon) ─────────────┐
│ Nom* │ Code slug* │ Ville │ Email            │
│ [Créer l'établissement]                       │
└───────────────────────────────────────────────┘
Établissements & Activations M01-M14 (total)
[Rechercher école,code,ville][statut▼][Filtrer]
┌ Carte école ────────────────────────────────┐
│ Nom (code) · ville · Statut: <enum EN>      │
│ [Groupe▼ Indépendant/...][Lier] [Vérifier&activer|Suspendre] │
│ [x]M01..[x]M14 (5 col.) [Enregistrer modules]│
│ si active/trial: invitation owner + Envoyer/Renvoyer/Révoquer│
└───────────────────────────────────────────────┘
(sans pagination rendue, sans état vide dessiné)
```
3. Éléments : 4 champs création (nom/code requis HTML), recherche+filtre GET, par école : groupe, activer/suspendre, 14 checkboxes, invitation si active/trial. 4. Actions et résultat code : toutes redirigent INT1 (INT2-001). 5. États : aucun skeleton/empty-state/confirm dans le JSX ; messages uniquement via query params. 6. Manquants : édition école, pagination UI, création user+password, permissions, confirmation, i18n statuts, aide « brouillon », téléphone/logo/type/adresse (présents au schéma Zod `phone` mais **sans champ UI**), nom commercial distinct (forcé = name).
7. Recommandations : wizard post-création, erreurs par champ, confirmation destructifs, libellés FR/AR/EN, pagination, lien direct « Voir dans Interface 1 » explicite plutôt que redirection silencieuse, cible tactile mobile (boutons xs actuels), `title`/`aria-label` sur checkboxes modules tronqués (`truncate`).

## Menu (code, app-shell.tsx:106-107)
Entrées « Interface 1 — Super Admin SaaS » (/platform) et « Interface 2 » (/platform/schools) présentes ; indicateur actif, recherche menu, responsive : non testés (BLOCKED A03).
