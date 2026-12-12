# Lot 4 (continuation) — Parcours métier rejoués depuis les interfaces

Distinction mission : présence en base ≠ parcours validé. Ci-dessous uniquement des actions UI réelles.

| Parcours | Rejeu UI | Résultat prouvé |
|---|---|---|
| Enseignant → devoir → élève | Portail enseignant → « Publier un devoir » (classe 6ème A + Maths sélectionnées, titre, échéance) | ✅ `?saved=1`, ligne `homework_assignments` publiée « Devoir UI navigation » en base |
| Élève → rendu | Portail élève → textarea du devoir semé → « Rendre le devoir » | ✅ `homework_submissions` créée (contenu relu en base) |
| Enseignant → note → publication → élève/parent | Note semée publiée (SQL) puis relecture portails après correctif PORT-002 | ✅ 16,5/20 visible élève ET parent (relecture UI réelle) ; saisie via portail enseignant non rejouée bouton par bouton |
| Absence → justificatif | Formulaire parent visible avec l'absence du 14/12 pré-sélectionnable | ⚠️ Formulaire atteignable et peuplé ; soumission non rejouée (pas de fichier test) |
| Facture → encaissement → parent | Facture/paiement semés ; KPI parent relus | ✅ 4 000 MAD facturé = réglé visible parent ; création facture par UI finance non rejouée |
| Admission → inscription → élève → parent | Chaîne semée via RPC/SQL + année créée par UI | ⚠️ Conversion admission RPC non rejouée via UI |
| Communication → notification → destinataire | Message semé enseignant→parent | ⚠️ Non relu côté parent dans cette passe |
| Documents → téléchargement | GED code présent | ❌ Non exercé |
| Groupe : consolidation | `/group` group_owner + group_auditor après GRP-002 | ✅ 1 école, 1 élève, recouvrement 4 000 MAD (100 %) affichés en navigateur réel |

## Comptes exacts (2026-12-12, fin de passe)
- Pages recensées dans le code : **79** `page.tsx`.
- Fiches individuelles générées : **79/79** (dossier `pages/`, extraction code + état de crawl).
- Pages visitées en navigateur réel (au moins un crawl) : **66 routes école/portails/groupe** + login/continue + **5 landings rôles groupe** (owner/auditor vérifiés en page /group).
- Pages fonctionnelles vérifiées en réel (chargement + contenu/données) : portails élève/parent/enseignant, dashboard, years, roles, memberships, programs, audit (réel, vide), finance, admissions, students, classes, subjects, timetable, evaluations, competencies, exams, attendance, grades, homework, discipline, governance* (hors mocks étiquetés), logistics*, communication*, hr*, documents/massar (code), group + group/policies.
- **Non validées entièrement** : INT2 sans session SA ; boutons un à un sur la majorité des pages école ; parcours admission/facture/documents via UI (voir tableau).

## Corrections de cette passe (voir 04/05)
PORT-002 ✅ · PORT-003 ✅ · LAND-001 ✅ · SCHEMA-001 ✅ (code + name_fr) · GRP-001 ✅ (5 comptes + groupe + lien) · GRP-002 ✅ (RPC KPI) · memberships ✅ · programs ✅ · MOCK-001 partiel (audit raccordé ; security/privacy étiquetées démo).
