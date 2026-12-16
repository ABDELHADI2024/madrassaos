# Fiche rôle 11/27 — pedagogic_director (Directeur pédagogique)

## A. Identité
- Identifiant technique : `pedagogic_director` · Nom métier : Directeur pédagogique · Espace : Établissement · Pôle(x) principal(aux) : PED
- Niveau hiérarchique : École · Supérieur fonctionnel : director/owner · Périmètre : École affectée

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.pedagogic@recette.local` · État : connecté · Atterrissage : `/school/academics`
- MFA : non requise par la politique actuelle
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Pédagogie, Notes C05 & Bulletins Versionnés » · Liens visibles à l'atterrissage : 18 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/school/workspace` — Espace de gestion
- `/school/dashboard` — Tableau de bord
- `/school/academics/years` — Années scolaires
- `/school/academics/classes` — Classes & Groupes
- `/school/academics/competencies` — Compétences
- `/school/academics/timetable` — Emplois du temps
- `/school/academics/evaluations` — Évaluations
- `/school/academics/subjects` — Matières & Coefficients
- `/school/academics` — Pédagogie & Classes
- `/school/admissions` — Admissions
- `/school/homework` — Cahier de texte
- `/school/discipline` — Discipline
- `/school/grades` — Notes & Bulletins
- `/school/attendance` — Présences & Vie scolaire
- `/school/communication` — Communication
- `/school/communication/messages` — Messagerie
- `/school/communication/notifications` — Notifications
- `/school/communication/tasks` — Tâches

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 16 · Groupes de contenus : 5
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
