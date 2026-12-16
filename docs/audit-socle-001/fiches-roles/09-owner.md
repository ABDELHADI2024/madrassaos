# Fiche rôle 9/27 — owner (Propriétaire d’école)

## A. Identité
- Identifiant technique : `owner` · Nom métier : Propriétaire d’école · Espace : Établissement · Pôle(x) principal(aux) : GOV
- Niveau hiérarchique : École · Supérieur fonctionnel : group_owner/super_admin · Périmètre : École démo affectée

## B. Connexion (audit Chromium production, lecture seule)
- Compte : `demo.owner@recette.local` · État : connecté · Atterrissage : `/school/dashboard`
- MFA : rôle sensible — garde AAL2 absente sur main (PR #29 non mergée) ; sur main, atterrissage direct sans challenge constaté en M01
- Session : contexte isolé navigateur ; déconnexion par bouton présent sur les pages (non exercée en audit lecture seule au-delà de la navigation).

## C. Tableau de bord
- H1 observé : « Tableau de bord · École Démonstration » · Liens visibles à l'atterrissage : 64 · Erreurs console : 0
- Contenu détail : voir inventaire des liens ci-dessous (navigation réelle observée en production).

## D. Navigation observée (production)
- `/school/catalog` — Catalogue 9/56/244
- `/school/workspace` — Espace de gestion
- `/school/dashboard` — Tableau de bord
- `/school/governance/features` — Catalogue & fonctionnalités
- `/school/governance/workflows` — Circuits métier
- `/school/governance/approvals` — Circuits validation
- `/school/governance/delegations` — Délégations
- `/school/governance` — Gouvernance & Droits
- `/school/governance/memberships` — Membres & Affectations
- `/school/governance/roles` — Rôles & Permissions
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
- `/school/finance/cash` — Caisse
- `/school/finance/expenses` — Dépenses & Achats
- `/school/finance/payments` — Encaissements
- `/school/finance/invoices` — Facturation
- `/school/finance` — Paiement scolaire
- `/school/finance/fees` — Tarifs & Frais
- `/school/logistics/activities` — Activités
- `/school/logistics/library` — Bibliothèque
- `/school/logistics/canteen` — Cantine
- `/school/logistics/infirmary` — Infirmerie
- `/school/logistics` — Services & Logistique
- `/school/logistics/transport` — Transport
- `/school/communication` — Communication
- `/school/communication/messages` — Messagerie
- `/school/communication/notifications` — Notifications
- `/school/communication/tasks` — Tâches
- `/school/hr/leaves` — Congés & Absences
- `/school/hr/employees` — Personnel
- `/school/hr` — Ressources humaines
- `/school/year-transition` — Clôture & Transition N+1
- `/school/documents` — Documents
- `/school/massar` — Import / Export Massar
- `/school/settings/branding` — Identité & Paramètres
- `/school/students?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Élèves inscrits2
- `/school/academics/classes?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Classes1
- `/school/attendance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Justificatifs en attente0
- `/school/finance/payments?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Recouvrement4.600,00 MAD
- `/school/admissions?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Admissions →
- `/school/students?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Élèves et familles →
- `/school/academics/classes?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Classes et matières →
- `/school/attendance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Vie scolaire →
- `/school/finance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Finance scolaire →
- `/school/governance?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Gouvernance →
- `/school/workspace?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Administration →
- `/school/hr?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Ressources humaines →
- `/school/documents?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Secrétariat et documents →
- `/school/communication?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Communication →
- `/school/logistics?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Services et logistique →
- `/school/massar?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Massar →
- `/school/academics/evaluations?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Évaluations →
- `/school/grades?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Bulletins →
- `/school/governance/approvals?school=75659aed-4d03-4c3f-80ae-e3f21bf7038e&year=43ed1dd3-1ea2-4d8d-b849-72801c1cf2b2` — Validations →

## E. Responsabilités de base
- Sous-modules du catalogue citant ce rôle : 0 ()
- Permissions fines en base (école démo) : 1 · Groupes de contenus : 11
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
