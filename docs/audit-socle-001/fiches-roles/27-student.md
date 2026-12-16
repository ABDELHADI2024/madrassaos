# Fiche rôle 27/27 — student (Élève)

## A. Identité
- Identifiant technique : `student` · Nom métier : Élève · Espace : Portail élève · Pôle(x) principal(aux) : PED
- Niveau hiérarchique : Élève · Supérieur fonctionnel : — · Périmètre : Données personnelles uniquement

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.student@recette.local` · État : connecté · Atterrissage : `/portal/student`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Yasmine Alami » · Liens visibles à l'atterrissage : 3 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/portal/student` — Élève
- `/portal/student/timetable?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e` — Mon emploi du temps →
- `/portal/student/library?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e` — Bibliothèque

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 5 · Groupes de contenus : 2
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
