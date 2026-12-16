# 04 — Fiches de conformité des pages

Générées LOT 00 depuis l'inventaire réel des routes et le catalogue V4. Chaque fiche sera enrichie aux lots 01–10 avec wireframe, comportements clic-par-clic et preuves (voir 11-). Les verdicts initiaux reflètent le statut catalogue, jamais une recette détaillée.

## Fiche 1 — `/`
- **Espace** : Public
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 2 — `/auth/accept-invitation`
- **Espace** : Auth
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 3 — `/auth/continue`
- **Espace** : Auth
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 4 — `/auth/login`
- **Espace** : Auth
- **Sous-modules catalogue rattachés** : SEC-IAM-01
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 5 — `/auth/owner-invitation`
- **Espace** : Auth
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 6 — `/auth/set-password`
- **Espace** : Auth
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 7 — `/group`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : GOV-GRP-01
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 8 — `/group/admissions`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 9 — `/group/communication`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 10 — `/group/finance`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 11 — `/group/hr`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 12 — `/group/pedagogy`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 13 — `/group/policies`
- **Espace** : Groupe
- **Sous-modules catalogue rattachés** : GOV-GRP-02, GOV-GRP-03
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 14 — `/platform`
- **Espace** : Super Admin
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 15 — `/platform/schools`
- **Espace** : Super Admin
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 16 — `/portal/parent`
- **Espace** : Portail parent
- **Sous-modules catalogue rattachés** : COM-PRT-01, COM-PRT-02, COM-PRT-03, COM-PRT-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 17 — `/portal/parent/bulletins`
- **Espace** : Portail parent
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 18 — `/portal/parent/cantine`
- **Espace** : Portail parent
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 19 — `/portal/parent/transport`
- **Espace** : Portail parent
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 20 — `/portal/student`
- **Espace** : Portail élève
- **Sous-modules catalogue rattachés** : COM-SPO-01, COM-SPO-02, COM-SPO-03, COM-SPO-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 21 — `/portal/student/library`
- **Espace** : Portail élève
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 22 — `/portal/student/timetable`
- **Espace** : Portail élève
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 23 — `/portal/teacher`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : COM-TPO-01, COM-TPO-02, COM-TPO-03, COM-TPO-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 24 — `/portal/teacher/agenda`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 25 — `/portal/teacher/attendance`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 26 — `/portal/teacher/grades`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 27 — `/portal/teacher/homework`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 28 — `/portal/teacher/messages`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 29 — `/portal/teacher/resources`
- **Espace** : Portail enseignant
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 30 — `/school`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 31 — `/school/academics`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 32 — `/school/academics/classes`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-CLS-01, PED-CLS-02, PED-CLS-03, PED-CLS-05
- **Statuts catalogue** : IMPLEMENTE NON TESTE
- **Verdict initial** : PARTIEL (implémenté, non testé)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 33 — `/school/academics/competencies`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-CMP-01, PED-CMP-02, PED-CMP-03, PED-CMP-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 34 — `/school/academics/evaluations`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 35 — `/school/academics/exams`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-EXM-01
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 36 — `/school/academics/programs`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-CUR-03, PED-CUR-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 37 — `/school/academics/subjects`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-CUR-02
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 38 — `/school/academics/timetable`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-TIM-01, PED-TIM-02, PED-TIM-03, PED-TIM-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 39 — `/school/academics/years`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-EST-03, GOV-EST-04
- **Statuts catalogue** : IMPLEMENTE NON TESTE
- **Verdict initial** : PARTIEL (implémenté, non testé)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 40 — `/school/admissions`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-ADM-01, PED-ADM-02, PED-ADM-03, PED-ADM-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 41 — `/school/admissions/enrollments`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 42 — `/school/attendance`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-ATT-01, PED-ATT-02, PED-ATT-03, PED-ATT-04, PED-DIS-01
- **Statuts catalogue** : IMPLEMENTE NON TESTE, INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (implémenté, non testé) ; PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 43 — `/school/catalog`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 44 — `/school/communication`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-TSK-04, COM-MSG-01, COM-MSG-02, COM-NTF-03, COM-NTF-04, COM-NTF-05, COM-CAL-01, COM-CAL-02, COM-SRV-01, COM-SRV-03, PIL-OBJ-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 45 — `/school/communication/messages`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 46 — `/school/communication/notifications`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 47 — `/school/communication/tasks`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 48 — `/school/dashboard`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PIL-DAS-01, PIL-DAS-02, PIL-DAS-03, PIL-DAS-04, PIL-DAS-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 49 — `/school/discipline`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 50 — `/school/documents`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : DOC-DMS-01, DOC-DMS-02, DOC-DMS-03
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 51 — `/school/finance`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-DUN-01, FIN-DUN-02
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 52 — `/school/finance/accounting`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-ACC-02, FIN-ACC-03, FIN-ACC-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 53 — `/school/finance/budgets`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-BUD-01, FIN-BUD-02, FIN-BUD-03, FIN-BUD-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 54 — `/school/finance/cash`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-CSH-01, FIN-CSH-02
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 55 — `/school/finance/expenses`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 56 — `/school/finance/fees`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-FEE-01, FIN-FEE-02, FIN-FEE-03, FIN-FEE-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 57 — `/school/finance/invoices`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-INV-01, FIN-INV-02, FIN-INV-03, FIN-INV-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 58 — `/school/finance/payments`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : FIN-PAY-01, FIN-PAY-02, FIN-PAY-04, FIN-PAY-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 59 — `/school/governance`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 60 — `/school/governance/approvals`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-APR-02, GOV-APR-03, GOV-APR-04, GOV-APR-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 61 — `/school/governance/audit`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-ORG-04, SEC-IAM-05, SEC-AUD-01, SEC-AUD-02, SEC-AUD-03
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 62 — `/school/governance/delegations`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-NOM-01, GOV-NOM-02, GOV-NOM-03, GOV-NOM-04
- **Statuts catalogue** : IMPLEMENTE NON TESTE, INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (implémenté, non testé) ; PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 63 — `/school/governance/features`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 64 — `/school/governance/memberships`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 65 — `/school/governance/org`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-ORG-01, GOV-ORG-02, GOV-ORG-03, SEC-IAM-02
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 66 — `/school/governance/permissions`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-APR-01, SEC-IAM-03, SEC-PRV-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 67 — `/school/governance/privacy`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 68 — `/school/governance/roles`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 69 — `/school/governance/security`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 70 — `/school/governance/workflows`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 71 — `/school/grades`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-GRD-01, PED-GRD-02, PED-GRD-03
- **Statuts catalogue** : IMPLEMENTE NON TESTE
- **Verdict initial** : PARTIEL (implémenté, non testé)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 72 — `/school/homework`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-HOM-01, PED-HOM-02, PED-HOM-03, PED-HOM-04, PED-LMS-02, PED-LMS-03, PED-LMS-04, PED-LMS-05
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 73 — `/school/hr`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : HR-EMP-01, HR-EMP-02, HR-WRK-01, HR-WRK-02, HR-WRK-04, HR-PAYR-01, HR-HRD-01, HR-HRD-03
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 74 — `/school/hr/career`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 75 — `/school/hr/employees`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 76 — `/school/hr/leaves`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 77 — `/school/hr/payroll`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 78 — `/school/hr/qualifications`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 79 — `/school/hr/recruitment`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 80 — `/school/logistics`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 81 — `/school/logistics/activities`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : COM-CAL-03, COM-CAL-04, LOG-ACT-01, LOG-ACT-02, LOG-ACT-03, LOG-ACT-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 82 — `/school/logistics/canteen`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : LOG-CAN-01, LOG-CAN-02, LOG-CAN-03, LOG-CAN-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 83 — `/school/logistics/facilities`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-EST-02, LOG-AST-01, LOG-AST-02, LOG-AST-03, LOG-FAC-01, LOG-FAC-02, LOG-FAC-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 84 — `/school/logistics/infirmary`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 85 — `/school/logistics/library`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : LOG-LIB-01, LOG-LIB-02, LOG-LIB-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 86 — `/school/logistics/transport`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : LOG-TRN-01, LOG-TRN-02, LOG-TRN-03, LOG-TRN-04
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 87 — `/school/massar`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PIL-REP-02, DOC-MSS-01, DOC-MSS-02, DOC-MSS-03, DOC-MSS-04, DOC-MIG-01, DOC-MIG-02, DOC-MIG-03, DOC-MIG-04
- **Statuts catalogue** : IMPLEMENTE NON TESTE
- **Verdict initial** : PARTIEL (implémenté, non testé)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 88 — `/school/settings/branding`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-EST-01
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 89 — `/school/students`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : PED-STU-01, PED-STU-02, PED-STU-03, PED-STU-04, PED-STU-06, SEC-PRV-02
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 90 — `/school/tasks`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : GOV-TSK-01, GOV-TSK-02, PIL-OBJ-02, PIL-RSK-03
- **Statuts catalogue** : INTERFACE UNIQUEMENT
- **Verdict initial** : PARTIEL (interface seule)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue (À préciser par sous-module)
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 91 — `/school/workspace`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

## Fiche 92 — `/school/year-transition`
- **Espace** : Établissement
- **Sous-modules catalogue rattachés** : aucun (route technique/navigation)
- **Statuts catalogue** : non cataloguée
- **Verdict initial** : PARTIEL (à qualifier)
- **Conformité technique** : route présente dans le code (vérifié) ; RLS via memberships (middleware + RPC) ; persistance : tables du catalogue à déterminer
- **États à vérifier aux tests** : chargement / vide / erreur / permission / module désactivé (voir 10- pour les anomalies ouvertes)
- **Preuve Chromium** : voir 11-PREUVES-CHROMIUM.md

