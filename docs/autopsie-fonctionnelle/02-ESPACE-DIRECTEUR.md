# Autopsie — Espace Direction (rôle director)

## 1. Nom et URL d'atterrissage
Tableau de bord directeur — `/school/dashboard` (connexion réelle `demo.director@recette.local` ✅)

## 2. Objectif
Pilotage de l'établissement : gouvernance, académique, admissions, présences,
notes, finance, logistique, communication, RH, documents, Massar, paramètres.

## 3. Arborescence complète des menus (observée navigateur, 42 liens)
```
Général
  Catalogue 9/56/244            /school/catalog
  Espace de gestion             /school/workspace
  Tableau de bord               /school/dashboard
Gouvernance & Droits            /school/governance
  Circuits validation           /school/governance/approvals
  Délégations                   /school/governance/delegations
  Membres & Affectations        /school/governance/memberships
  Rôles & Permissions           /school/governance/roles
Pédagogie & Classes             /school/academics
  Années scolaires              /school/academics/years
  Classes & Groupes             /school/academics/classes
  Compétences                   /school/academics/competencies
  Emplois du temps              /school/academics/timetable
  Évaluations                   /school/academics/evaluations
  Matières & Coefficients       /school/academics/subjects
Admissions                      /school/admissions
Cahier de texte                 /school/homework
Discipline                      /school/discipline
Notes & Bulletins               /school/grades
Présences & Vie scolaire        /school/attendance
Paiement scolaire               /school/finance
  Tarifs & Frais                /school/finance/fees
  Facturation                   /school/finance/invoices
  Encaissements                 /school/finance/payments
  Caisse                        /school/finance/cash
  Dépenses & Achats             /school/finance/expenses
Services & Logistique           /school/logistics
  Transport                     /school/logistics/transport
  Cantine                       /school/logistics/canteen
  Bibliothèque                  /school/logistics/library
  Activités                     /school/logistics/activities
Communication                   /school/communication
  Messagerie                    /school/communication/messages
  Notifications                 /school/communication/notifications
  Tâches                        /school/communication/tasks
Ressources humaines             /school/hr
  Personnel                     /school/hr/employees
  Congés & Absences             /school/hr/leaves
Clôture & Transition N+1        /school/year-transition
Documents                       /school/documents
Import / Export Massar          /school/massar
Identité & Paramètres           /school/settings/branding
Raccourcis bas de menu : identité école (?school=…), Classes & Matières,
Admissions & Inscriptions, Présences & Justificatifs, Notes & Bulletins,
Facturation Scolaire, Export Massar.
```

## 4. Tableau de bord (réel)
Titres observés : « Tableau de bord · École Démonstration », « Accès rapides »,
« Journal d'audit récent ». Capture : `screenshots/FONCTIONNEL-director-dashboard.png`.
État initial démo : aucune donnée scolaire (année/classe/élève) → pages académiques
en état vide attendu ; contenus détaillés page par page dans les lots suivants.

## 5. Relations avec les autres espaces
Même app-shell école pour director/finance (16 liens finance) ; portails séparés
teacher/parent/student. Données école visibles : École Démonstration uniquement
via membership director (isolation par rôle testée à l'atterrissage).

## 6. Manquants / anomalies à confirmer page par page
- Finance atterrit sur `/school/dashboard` (route rôle = `/school/finance`).
- Portails teacher/parent/student : 2 liens seulement à l'atterrissage (lot suivant).
- Remplissage des pages académiques/finance : à tester après création année/classe/élève.

## 7. Verdict (provisoire, lot 1)
**Atterrissage et navigation FONCTIONNELS.** Contenu fonctionnel des 42 pages : en cours d'autopsie.
