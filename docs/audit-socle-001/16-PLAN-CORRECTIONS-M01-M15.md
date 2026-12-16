# 16 — Plan des corrections M01 → M15 (LOT 13, documentaire — aucune exécution pendant l'audit)

| Mission | Écarts couverts (IDs) | Micro-tâches clés | Fichiers / migrations | Critères d'acceptation |
|---------|----------------------|-------------------|----------------------|------------------------|
| M01 Super Admin | AUD-004, AUD-005, AUD-012 | Navigation INT1/INT2 (faite PR #30) ; fiche école (faite PR #30) ; ensemencement école neuve ; KPI ouvertures ; écran Clients ; INT1-11 recette visuelle | `platform/*` ; migrations si seed rôles | Parcours autonome complet rejoué ; modules/suspension testés bout-en-bout sur école de recette |
| M02 Groupe | AUD-011 | Menus différenciés 7 rôles ; indicateurs par établissement ; isolation inter-groupes testée | `group/*`, `role_feature_groups` | Chaque rôle groupe : fiche complète + accès interdits testés |
| M03 Propriétaire/gouvernance | AUD-007, AUD-012 | Seed 325 features/école ; responsabilités supplémentaires effectives (menus+serveur) ; délégations UI complète | `school/governance/*`, migrations seed | Attribution/retrait prouvés runtime avec effet menu+API |
| M04 Direction/pédagogie | AUD-002 (PED), AUD-003 | Examens avancés, LMS, orientation, remplacements ; chaîne notes→bulletins retestée | `school/academics/*`, `portal/teacher/*` | Circuits pédagogiques bout-en-bout Chromium |
| M05 Finance | AUD-008 (FIN) | Permissions fines finance ; calculs facture/paiement partiel/annulation testés | `school/finance/*` | Tests de calcul + persistence vérifiée |
| M06 Administration/admissions | AUD-003 | Parcours admission complet jusqu'à l'élève en classe | `school/admissions/*` | Admission→inscription→classe→parent prouvés |
| M07 RH/communication | AUD-002 (HR/COM), AUD-008 | Congés, justificatifs, diffusion contrôlée | `school/hr/*`, `school/communication/*` | Confidentialité RH testée (interdictions) |
| M08 Surveillance/personnel | AUD-008 | Appel→validation→justificatif ; séparation enregistrement/validation | `school/attendance/*`, `discipline/*` | Circuit présence bout-en-bout |
| M09 Enseignant | AUD-003 (portail) | Cahier de texte/devoirs/évaluations/notes clôturés ; restriction classes affectées testée | `portal/teacher/*` | Notes→validation→publication prouvées |
| M10 Logistique | AUD-002 (LOG), AUD-008 | Transport, cantine, bibliothèque (cycle emprunt), infirmerie (confidentialité) | `school/logistics/*` | Cycles complets par service |
| M11 Parent | AUD-003 | Sélecteur multi-enfants, justificatifs, autorisations, paiements en lecture | `portal/parent/*` | Isolation fratrie testée (2 enfants) |
| M12 Élève | AUD-003 | Notes publiées uniquement, demandes, messagerie | `portal/student/*` | Aucune donnée d'autrui visible (tests négatifs) |
| M13 Circuits | AUD-010 | Exercer les 20 workflows bout-en-bout (déclencheur→audit) | `workflow_*`, moteurs SF003 | 20/20 instances réelles + preuves SQL |
| M14 Mobile | AUD-013 | Écrans métier par rôle sur services existants ; runtime appareil/émulateur | `apps/mobile` | Parcours mobiles prouvés sur émulateur/appareil |
| M15 Validation finale | AUD-001, AUD-006, AUD-009, AUD-014 | Merge PR #29 (MFA) + recette enrôlé ; réconciliation migrations ; buckets ; recette générale + clôture | — | Critères §19 du prompt fondateur revérifiés un à un |

Dépendances : M01 (socle Super Admin + MFA) précède M02–M15 ; M03 conditionne les responsabilités des missions école ; M13 dépend des missions métier correspondantes.
Aucune de ces missions n'est démarrée par l'audit présent (documentaire uniquement).
