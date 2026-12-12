# Matrice des pages — crawl réel Vercel (session owner/director, 2026-12-12)

79 `page.tsx` recensées dans le code. Crawl navigateur réel sur les routes école/portails/groupe
accessibles avec les sessions démo. Convention : ✅ charge (H1 réel), ⚠️ charge avec réserve,
❌ erreur serveur affichée (« Une erreur est survenue »), ∅ état vide cohérent (aucune donnée).

## Plateforme / Auth / Groupe
| Route | H1 réel | État | Note |
|---|---|---|---|
| `/` | « Votre école. Une vision plus claire. » | ✅ | Formulaire prospect public |
| `/platform` | « Console Opérateur Plateforme » | ⚠️ non crawlée | Session SA absente de ce profil navigateur |
| `/platform/schools` | « Interface 2 » | ⚠️ non crawlée | Idem (création comptes démo Lot 1) |
| `/auth/login` | « Votre établissement, à portée de main. » | ✅ | Email + mot de passe, sélecteur fr/ar/en, mention MFA |
| `/auth/continue` | « Aucune affectation active » (si aucun membership) | ✅ | Diagnostics memberships/schools/roles |
| `/auth/set-password`, `/auth/accept-invitation`, `/auth/owner-invitation` | — | code-only | Non exercées (comptes déjà actifs) |
| `/group` | « Gouvernance de Groupe Scolaire » | ⚠️ | Aucun compte groupe démo (GRP-001) |
| `/group/policies` | « Politiques communes & Autonomie locale » | ⚠️ | Idem |

## École — Général / Gouvernance
| Route | H1 réel | État |
|---|---|---|
| `/school/catalog` | Catalogue historique | ✅ statique |
| `/school/workspace` | Espace de gestion | ✅ formulaires owner (année/classe/élève) |
| `/school/dashboard` | Tableau de bord · École Démonstration | ✅ KPI à « — » avant semence |
| `/school/governance` | Gouvernance, Fonctions Stables & Validations | ⚠️ état local (C01 renommage) |
| `/school/governance/roles` | Rôles & Permissions | ❌→✅ après FONC-006 ; affiche « Aucun rôle défini » (requête scopée école sans lignes seedées pour cette école ?) |
| `/school/governance/permissions` | Catalogue des permissions | ✅ matrice 41 permissions / 11 rôles |
| `/school/governance/memberships` | — | ❌ redirection client vers dashboard (session director/owner) — à investiguer |
| `/school/governance/delegations` | Délégations temporaires | ✅ |
| `/school/governance/approvals` | Circuits de validation | ✅ |
| `/school/governance/org` | Organigramme — Postes et Services | ✅ |
| `/school/governance/audit` | Historique organisationnel & Validations | ⚠️ MOCK client (8 logs fictifs) |
| `/school/governance/security` | Sécurité — Alertes… | ⚠️ MOCK client (7 alertes fictives) |
| `/school/governance/privacy` | Confidentialité — Classification… | ⚠️ MOCK client |

## École — Pédagogie & Vie scolaire
| Route | H1 réel | État |
|---|---|---|
| `/school/academics` | Pédagogie, Notes C05 & Bulletins Versionnés | ✅ hub + calculateur C05 |
| `/school/academics/years` | Années Scolaires | ❌→✅ FONC-006 ; création année ✅ après FONC-007+008 |
| `/school/academics/classes` | Classes & Groupes | ✅ message « Créez ou activez une année… » avant semence |
| `/school/academics/subjects` | Matières & Coefficients | ✅ (crash intermittent avant FONC-005) |
| `/school/academics/timetable` | Emplois du temps | ✅ « Aucun créneau planifié » avant semence |
| `/school/academics/evaluations` | Évaluations C05 | ✅ |
| `/school/academics/competencies` | Évaluation par compétences | ✅ |
| `/school/academics/programs` | Programmes, Progressions… | ❌ erreur serveur au crawl (cause logs : même famille RSC probable) |
| `/school/academics/exams` | Examens — Calendrier et convocations | ✅ |
| `/school/admissions` | Admissions | ✅ filtres par stage |
| `/school/admissions/enrollments` | Inscriptions annuelles — SMS PRO | ✅ |
| `/school/students` | Élèves & familles | ✅ 0 élève avant semence, CSV (0) |
| `/school/attendance` | Présences & retards | ✅ |
| `/school/grades` | Notes C05 & Bulletins Versionnés | ✅ |
| `/school/homework` | Devoirs & Cahier de texte | ✅ |
| `/school/discipline` | Discipline & Vie scolaire | ✅ |

## École — Finance / Logistique / Communication / RH / Divers
| Route | H1 réel | État |
|---|---|---|
| `/school/finance` | Pilotage financier | ⚠️ director : refus `finance.read` au 1er crawl ; owner OK |
| `/school/finance/fees` | Tarifs, Frais & Bourses | ✅ |
| `/school/finance/invoices` | Factures, Échéanciers & Avoirs | ✅ |
| `/school/finance/payments` | Paiements & Contrepassations | ✅ |
| `/school/finance/cash` | Caisse & Rapprochement | ✅ |
| `/school/finance/expenses` | Petites Dépenses & Décaissements | ✅ |
| `/school/finance/budgets` | Suivi des Dépenses par Catégorie | ✅ |
| `/school/finance/accounting` | Rapprochement & Journal interne | ✅ export CSV |
| `/school/logistics` + transport/canteen/library/activities/infirmary/facilities | Services & Logistique… | ✅ |
| `/school/communication` | Annonces ciblées & Tâches | ✅ |
| `/school/communication/messages` | Messages privés & Modération | ✅ |
| `/school/communication/notifications` | Journal d'envoi & Préférences | ✅ |
| `/school/communication/tasks`, `/school/tasks` | Tâches & workflows | ✅ (doublon fonctionnel) |
| `/school/hr`, `/hr/employees`, `/hr/leaves` | Personnel & Congés | ✅ (même page) |
| `/school/hr/career` | Contrats & Parcours | ✅ |
| `/school/hr/payroll` | Éléments & Bulletins internes | ✅ |
| `/school/hr/qualifications` | Qualifications & Habilitations | ✅ (non crawlée, code) |
| `/school/hr/recruitment` | Recrutement | ✅ (non crawlée, code) |
| `/school/year-transition` | Clôture & Transition… (C06) | ✅ code |
| `/school/documents` | Documents & GED | ✅ code |
| `/school/massar` | Import / Export Massar | ✅ code |
| `/school/settings/branding` | Personnalisation & Identité Établissement | ✅ formulaire couleurs (inchangées par la mission) |

## Portails (après semence Lot 3 — voir 07)
| Route | État réel |
|---|---|
| `/portal/student` | ✅ dossier lié, devoirs, assiduité, demandes ; notes publiées invisibles (PORT-002) |
| `/portal/student/timetable` | code ✅ (emploi du temps de la classe) |
| `/portal/parent` | ✅ enfant lié, KPI finance, devoirs, EDT, justificatif, factures/paiements ; notes invisibles (PORT-002) |
| `/portal/teacher` | ❌ « Accès refusé : rôle Enseignant ou Direction requis » malgré membership teacher + affectations (PORT-003) |
| `/portal/teacher/attendance|homework|grades|messages` | code complet, inaccessible tant que PORT-003 ouvert |

Détail formulaires/boutons/tables par page : inventaire code du Lot 2 (79 pages) structuré dans
l'annexe d'inventaire ; les fiches individuelles détaillées (16 rubriques) restent à produire
page par page pour les pages école (travail Lot 4+), les portails étant documentés en 07.
