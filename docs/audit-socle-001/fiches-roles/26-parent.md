# Fiche rôle 26/27 — parent (Parent / tuteur)

## A. Identité
- Identifiant technique : `parent` · Nom métier : Parent / tuteur · Espace : Portail parent · Pôle(x) principal(aux) : COM
- Niveau hiérarchique : Famille · Supérieur fonctionnel : — · Périmètre : Enfant(s) lié(s) uniquement

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.parent@recette.local` · État : connecté · Atterrissage : `/portal/parent`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Suivi de Yasmine Alami » · Liens visibles à l'atterrissage : 5 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/portal/parent` — Parent
- `/portal/parent/bulletins?student=f1f25ab3-f93e-4dc8-99c5-0575f543dd68` — Bulletins
- `/portal/parent/transport?student=f1f25ab3-f93e-4dc8-99c5-0575f543dd68` — Transport scolaire
- `/portal/parent/cantine?student=f1f25ab3-f93e-4dc8-99c5-0575f543dd68` — Cantine
- `/portal/parent?student=f1f25ab3-f93e-4dc8-99c5-0575f543dd68` — Alami YasmineActifÉcole Démonstration

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 6 · Groupes de contenus : 2
- Verdict par responsabilité : voir matrice 06- (statuts catalogue V4). Aucune écriture effectuée pendant cet audit.

## F. Responsabilités supplémentaires
- Mécanisme : 'role_feature_groups' (groupes par rôle) + 'memberships.individual_permissions/denied_permissions' + UI gouvernance ('/school/governance/*').
- État : infrastructure présente ; activation par fonctionnalité ('school_feature_settings') quasi vide (1 ligne) — l'attribution fine par le propriétaire n'est pas semée.
- Verdict : PARTIAL.

## G. Permissions
Consultation/création/modification/suppression/validation : définies par 'role_permissions' (voir 08-) et RLS ; tests d'interdiction runtime : voir 11- (owner/director vers /platform refusés sur sessions précédentes ; audit lecture seule n'exerce aucune écriture).

## H. Interactions
Circuits impliquant ce rôle : voir 10-MATRICE-20-CIRCUITS.md (définitions présentes ; instances réelles limitées).

## I. Verdict du rôle
- Connexion + atterrissage : PASS
- Fonctionnalités métier détaillées : **NOT TESTED** (audit lecture seule) — ne pas assimiler l'atterrissage à un rôle opérationnel complet.
