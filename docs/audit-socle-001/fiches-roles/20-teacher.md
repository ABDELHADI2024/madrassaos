# Fiche rôle 20/27 — teacher (Enseignant)

## A. Identité
- Identifiant technique : `teacher` · Nom métier : Enseignant · Espace : Portail enseignant · Pôle(x) principal(aux) : PED
- Niveau hiérarchique : Classe · Supérieur fonctionnel : pedagogic_director · Périmètre : Classes affectées uniquement

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.teacher@recette.local` · État : connecté · Atterrissage : `/portal/teacher`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Mes classes & activités (1) » · Liens visibles à l'atterrissage : 10 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/portal/teacher` — Enseignant
- `/portal/teacher/attendance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Appel & Présences
- `/portal/teacher/homework?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Cahier de texte & Devoirs
- `/portal/teacher/grades?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Notes & Évaluations
- `/portal/teacher/messages?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Messagerie
- `/portal/teacher/resources?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Cours & ressources
- `/portal/teacher/agenda?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Agenda
- `/portal/teacher/attendance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2&class=366ca0a4-850d-4a8d-82db-2cce75367fa5` — Faire l’appel →
- `/portal/teacher/homework?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2&class=366ca0a4-850d-4a8d-82db-2cce75367fa5` — Devoirs →
- `/portal/teacher/grades?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2&class=366ca0a4-850d-4a8d-82db-2cce75367fa5` — Saisir notes →

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 11 · Groupes de contenus : 2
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
