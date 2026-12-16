# Fiche rôle 6/27 — group_administration (Responsable administratif groupe)

## A. Identité
- Identifiant technique : `group_administration` · Nom métier : Responsable administratif groupe · Espace : Groupe · Pôle(x) principal(aux) : GOV
- Niveau hiérarchique : Groupe · Supérieur fonctionnel : group_director · Périmètre : Groupe uniquement

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `group-administration@recette.local` · État : connecté · Atterrissage : `/group`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Gouvernance de Groupe Scolaire » · Liens visibles à l'atterrissage : 7 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/group/admissions` — Admissions
- `/group/finance` — Finance
- `/group/pedagogy` — Pédagogie
- `/group/hr` — Ressources humaines
- `/group/communication` — Communication
- `/group/policies?group=bd59e0cf-45f1-4c9a-a9f4-ad0cf2958e01` — Politiques communes & Dérogations
- `/school/dashboard?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e` — Ouvrir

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
