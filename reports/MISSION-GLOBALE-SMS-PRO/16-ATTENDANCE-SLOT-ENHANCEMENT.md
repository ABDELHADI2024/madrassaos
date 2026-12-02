# PED-ATT — Présences par créneau horaire

**Date** : 2026-12-02  
**Commit** : (après push)  
**Statut** : CODE_VERIFIED (migration + actions) — tests E2E toujours BLOCKED (0 Auth DEV)

## Objectif métier

- Appel enseignant par créneau horaire (plusieurs créneaux possibles dans une journée)
- Justification liée au créneau / enregistrement concerné
- Notification des retards (préparée côté données ; envoi multicanal reste dépendant de COM-NTF)

## Modifications

1. **Migration additive** `20261202090000_attendance_slot_support.sql`
   - Colonne `timetable_slot_id` (nullable, FK vers `timetable_slots`)
   - Index + contrainte d’unicité élargie
   - Helper `v4_attendance_for_slot` (SECURITY INVOKER)

2. **Actions** `apps/web/src/app/school/attendance/actions.ts`
   - Support de `timetable_slot_id` en bulk et single
   - Upsert sur `(student_id, attendance_date, timetable_slot_id)`
   - Justification et revue inchangées (liées via `attendance_id`)

## Rétrocompatibilité

- Les enregistrements sans créneau (`timetable_slot_id IS NULL`) restent valides
- L’UI existante continue de fonctionner en mode journalier

## Prochaines étapes

- Appliquer la migration sur DEV (CTO)
- Mettre à jour `page.tsx` pour proposer le sélecteur de créneau lorsque des `timetable_slots` existent
- Brancher la notification de retard (COM-NTF) une fois le canal opérationnel
- Tests E2E dès que des comptes Auth DEV existent

## Statuts sous-modules concernés

| ID | Libellé | Nouveau statut |
|---|---|---|
| PED-ATT-01 | Appel enseignant | CODE_VERIFIED (slot support) |
| PED-ATT-02 | Absences et retards | CODE_VERIFIED (slot support) |
| PED-ATT-03 | Justificatifs parents | CODE_VERIFIED |
| PED-ATT-04 | Alertes et suivi | PARTIAL (notification canal encore manquante) |
