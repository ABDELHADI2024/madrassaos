# Fiche rôle 1/27 — super_admin (Super Administrateur SaaS)

## A. Identité
- Identifiant technique : `super_admin` · Nom métier : Super Administrateur SaaS · Espace : Super Admin · Pôle(x) principal(aux) : SEC/GOV
- Niveau hiérarchique : Plateforme · Supérieur fonctionnel : — · Périmètre : Tous groupes et écoles

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.superadmin@recette.local` · État : connecté · Atterrissage : `/platform`
- MFA : rôle sensible — garde AAL2 absente sur main (PR #29 non mergée) ; sur main, atterrissage direct sans challenge constaté en M01
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Console Opérateur Plateforme » · Liens visibles à l'atterrissage : 0 · Erreurs console : 1
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- (aucun lien ancre détecté)

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : n/a (groupe/plateforme) · Groupes de contenus : n/a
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
