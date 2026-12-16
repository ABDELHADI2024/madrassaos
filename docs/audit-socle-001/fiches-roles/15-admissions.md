# Fiche rôle 15/27 — admissions (Responsable admissions)

## A. Identité
- Identifiant technique : `admissions` · Nom métier : Responsable admissions · Espace : Établissement · Pôle(x) principal(aux) : PED
- Niveau hiérarchique : École · Supérieur fonctionnel : secretary/director · Périmètre : École affectée

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.admissions@recette.local` · État : connecté · Atterrissage : `/school/admissions`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Admissions » · Liens visibles à l'atterrissage : 9 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/school/workspace` — Espace de gestion
- `/school/dashboard` — Tableau de bord
- `/school/admissions` — Admissions
- `/school/communication` — Communication
- `/school/communication/messages` — Messagerie
- `/school/communication/notifications` — Notifications
- `/school/communication/tasks` — Tâches
- `/school/documents` — Documents
- `/school/admissions/enrollments?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Inscriptions annuelles

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 7 · Groupes de contenus : 5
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
