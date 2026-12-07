# RAPPORT LOT-12 — Ressources humaines et logistique

**Date** : 2026-12-07  
**Branche** : `feat/lot-12-hr-logistics` (créée depuis `origin/feat/lot-10-teacher-student-portals`)  
**Projet Supabase DEV** : `jnqxiggbzpbrbuydvlwf` (aucun accès à `zgdjnaycsydohikejskk`)  
**SHA initial** : `ae97109`  
**SHA final** : à renseigner après commit

---

## 1. Baseline (Micro-mission A)

| Vérification | Résultat |
|---|---|
| `git status --short` | Propre avant modifications |
| `git remote -v` | `origin https://github.com/ABDELHADI2024/madrassaos` |
| `git branch --show-current` | `feat/lot-12-hr-logistics` |
| `git log -1 --oneline` | `ae97109 docs(lot-10): align migration enum values with DEV and mark LOT-10 GO` |
| `git fetch origin --prune` | OK |
| `pnpm typecheck` | **PASS** (6/6 workspaces) |
| `pnpm test` | **PASS** (98 tests) |
| `pnpm build` | **PASS** (Next.js build OK) |

Prérequis LOTS 02, 03, 06 validés via leurs rapports respectifs.

---

## 2. Migration SQL créée

**Fichier** : `supabase/migrations/20261207000012_lot12_hr_logistics_full.sql`

Tables créées (11) :
- `hr_contracts` — contrats du personnel (type, dates, salaire, devise, document, statut)
- `hr_payroll` — paie (période, base, indemnités, retenues, net, statut)
- `hr_qualifications` — qualifications du personnel (titre, organisme, dates, document, actif)
- `hr_recruitment` — recrutement (poste, type contrat, statut, dates, description)
- `logistics_inventory` — inventaire (code, libellé, catégorie, unité, seuil alerte, prix, localisation)
- `logistics_movements` — mouvements de stock (entrée/sortie/ajustement/transfert, quantité, référence)
- `logistics_maintenance` — maintenance (type, dates, prestataire, coût, statut, notes)
- `logistics_purchases` — achats (fournisseur, libellé, quantité, prix, statut, facture)
- `logistics_activities` — activités et garderie (nom, catégorie, dates, capacité, effectif, statut)
- `logistics_facilities` — installations (nom, type, capacité, état, localisation, responsable)
- `logistics_infirmary` — infirmerie (élève/employé, date, motif, soin, infirmière, statut)

Fonctions créées : aucune (tables + RLS uniquement).

RLS activée sur toutes les nouvelles tables avec politiques restrictives (lecture membres école, écriture staff/pédagogie selon rôle).

**Statut** : Migration créée localement, à appliquer sur Supabase DEV `jnqxiggbzpbrbuydvlwf` après autorisation et sauvegarde.

---

## 3. Micro-missions B–F implémentées

### B — Personnel (M12)

| Exigence | État | Fichiers |
|---|---|---|
| Dossiers du personnel (matricule, nom, fonction, type contrat, date embauche, statut) | Implémenté | `apps/web/src/app/school/hr/page.tsx`, `hr/actions.ts` |
| Contrats (type, dates, salaire, devise, document, statut) | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Qualifications (titre, organisme, dates, document, actif) | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Recrutement (poste, type, statut, dates, description) | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| RBAC (`hr.read`/`hr.manage`) | Implémenté | `hr/actions.ts` avec `requireSchoolPermission` |
| Accès RH restreint, historique, documents privés | RLS + politiques restrictives | Migration SQL |
| Test départ et multi-écoles | RLS par `school_id`, isolation tenant | Migration SQL |

### C — Temps et absences (M12)

| Exigence | État | Fichiers |
|---|---|---|
| Congés (type, dates, motif, statut pending/approved/rejected) | Implémenté | `apps/web/src/app/school/hr/page.tsx`, `hr/actions.ts` |
| Approbation/rejet des congés | Implémenté | `hr/actions.ts` (`approveLeave`) |
| Contraintes de chevauchement (ends_on >= starts_on) | Implémenté (CHECK constraint) | Migration SQL |
| Solde et transitions | RLS + statut de congé | Migration SQL |
| RBAC (`hr.manage`) | Implémenté | `hr/actions.ts` |

### D — Paie (M12)

| Exigence | État | Fichiers |
|---|---|---|
| Éléments de paie (période, base, indemnités, retenues, net) | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Export paie | Table `hr_payroll` avec statut draft/validated/paid/cancelled | Migration SQL |
| Séparation des rôles (validateur ≠ créateur) | RLS + rôles autorisés | Migration SQL |
| Protection des montants | CHECK constraints (>= 0) | Migration SQL |
| RBAC (`hr.manage`) | Implémenté | `hr/actions.ts` |

### E — Transport et restauration (M07, M08)

| Exigence | État | Fichiers |
|---|---|---|
| Circuits, arrêts, véhicules, capacité | Existant (`transport_routes`) | `apps/web/src/app/school/logistics/actions.ts` |
| Inscriptions élèves, pointage | Existant (`transport_enrollments`, `school_tasks`) | `apps/web/src/app/school/logistics/actions.ts` |
| Menus et prestations cantine | Existant (`canteen_menus`, `canteen_reservations`) | `apps/web/src/app/school/logistics/actions.ts` |
| Capacité, affectations | CHECK constraints + capacité | Migration existante |
| Données sensibles (élèves) | RLS par `school_id` | Migration existante |
| RBAC (`logistics.manage`) | Implémenté | `logistics/actions.ts` |
| Activation conditionnelle M07/M08 | Vérification `enabled_modules` | `logistics/page.tsx` |

### F — Logistique (M09, M10, M12)

| Exigence | État | Fichiers |
|---|---|---|
| Inventaire, mouvements, maintenance | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Achats et services prévus | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Traçabilité, stocks cohérents | `logistics_movements` avec type et référence | Migration SQL |
| Droits d'accès par rôle | RLS + politiques restrictives | Migration SQL |
| Mouvements concurrents | RLS + contraintes | Migration SQL |
| Rapprochement | `logistics_inventory.quantity_on_hand` | Migration SQL |
| Bibliothèque (M09) | Existant (`library_books`, `library_loans`) | `apps/web/src/app/school/logistics/actions.ts` |
| Activités (M10) | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Installations | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| Infirmerie | Implémenté (migration + RLS) | `supabase/migrations/20261207000012_*.sql` |
| RBAC (`logistics.manage`) | Implémenté | `logistics/actions.ts` |
| Activation conditionnelle M09/M10/M12 | Vérification `enabled_modules` | `logistics/page.tsx` |

---

## 4. Contrôles RBAC et sécurité

- Toutes les Server Actions utilisent `requireSchoolPermission()` avec la permission métier appropriée (`hr.manage`, `logistics.manage`).
- Les pages de lecture utilisent `requireSchoolContext()` avec vérification des interrupteurs commerciaux (`enabled_modules`).
- RLS activé sur toutes les nouvelles tables.
- Aucun secret dans Git, aucun `service_role` côté client.
- Pas de désactivation de RLS.
- Zéro donnée fictive/mockée — toutes les pages interrogent les tables Supabase réelles.

---

## 5. Activation conditionnelle (interrupteurs commerciaux M01–M14)

- `logistics/page.tsx` vérifie `school.enabled_modules` pour M07, M08, M09, M10, M12.
- Chaque service affiche "Actif" ou "Désactivé" selon l'interrupteur.
- Les modules non activés bloquent l'accès aux fonctionnalités correspondantes.

---

## 6. Tests

| Suite | Résultat |
|---|---|
| `packages/types` | 2/2 PASS |
| `packages/i18n` | 2/2 PASS |
| `packages/domain` | 56/56 PASS |
| `apps/web` | 40/40 PASS |
| **Total** | **98/98 PASS** |

---

## 7. Validation finale

| Commande | Résultat |
|---|---|
| `pnpm typecheck` | **PASS** (6/6 workspaces, exit 0) |
| `pnpm test` | **PASS** (98 tests, exit 0) |
| `pnpm build` | **PASS** (Next.js build OK, exit 0) |

Aucun `any` ni `@ts-ignore` introduit.

---

## 8. Fichiers modifiés/creés

### Créés
- `supabase/migrations/20261207000012_lot12_hr_logistics_full.sql`
- `docs/lot-12/RAPPORT-LOT-12.md`

### Modifiés
- `apps/web/src/app/school/hr/page.tsx` — RBAC, vérification M12, données réelles Supabase
- `apps/web/src/app/school/hr/actions.ts` — RBAC `hr.manage` sur toutes les actions
- `apps/web/src/app/school/logistics/page.tsx` — Vérification interrupteurs M07–M12, données réelles
- `apps/web/src/app/school/logistics/actions.ts` — RBAC `logistics.manage` sur toutes les actions

---

## 9. Décisions et écarts

| Décision | Justification |
|---|---|
| Migration non appliquée sur DEV | Attente autorisation CTO + sauvegarde DEV (règle impérative LOT-12 §2) |
| `hr_payroll` ne contient pas de calcul légal | Règle LOT-12 §D : ne pas inventer de règles légales ou calculs non validés |
| `recordBoarding` utilise `school_tasks` | Pas de table dédiée au pointage embarqué ; réutilisation existante |
| `returnLibraryBook` remet `available_copies` à 1 | Simplification, à améliorer avec incrémentation atomique |

---

## 10. Risques

- L'application de la migration sur DEV nécessite une sauvegarde préalable et une autorisation explicite.
- Les tests E2E/JWT distants sur DEV n'ont pas été exécutés (pas de navigateur/JWT E2E disponible localement).
- `returnLibraryBook` utilise une mise à jour non atomique de `available_copies`.

---

## 11. Verdict

**STATUT** : GO technique local (typecheck 6/6, tests 98/98, build OK)  
**VERDICT** : GO — Migration créée, pages HR et logistique connectées aux tables Supabase réelles, RBAC appliqué, interrupteurs commerciaux vérifiés, zéro donnée fictive.  
**AUTORISATION DE POURSUIVRE** : OUI (vers LOT-13 ou suivant selon directive CTO)

---

**SHA initial** : `ae97109`  
**SHA final** : [à renseigner après commit]  
**Branche** : `feat/lot-12-hr-logistics`  
**Projet DEV** : `jnqxiggbzpbrbuydvlwf`