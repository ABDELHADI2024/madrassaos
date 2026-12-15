# 04 - Recette fonctionnelle des 27 rôles

## Mission SMS-RECETTE-027 — MadrassaOS SMS PRO

### Méthode : MACV (Autopsie Chirurgicale et de Validation)

Pour chaque rôle : 15 étapes obligatoires par session Chromium isolée :
1. Connexion
2. Vérification de la redirection
3. Vérification du tableau de bord
4. Inventaire des menus visibles
5. Ouverture de chaque page autorisée
6. Vérification des boutons et formulaires
7. Création d'une donnée de recette (si autorisé)
8. Consultation
9. Modification
10. Suppression (si autorisée et sans risque)
11. Vérification des circuits de validation
12. Vérification des permissions interdites
13. Accès direct à une route non autorisée
14. Vérification de la persistance en base
15. Déconnexion

### Ordre obligatoire de recette

| REC | Rôle(s) | Interface | Statut connexion+atterrissage | Preuve |
|-----|---------|-----------|------------------------------|--------|
| REC-01 | Super Admin SaaS (super_admin) | /platform | ✅ LOGGED_IN — « Console Opérateur Plateforme » | `recette-027/rec-roles/rec-super_admin.png` |
| REC-02 | 7 rôles groupe scolaire | /group | ✅ LOGGED_IN x7 — « Gouvernance de Groupe Scolaire » | `recette-027/rec-roles/rec-group_*.png` |
| REC-03 | Propriétaire établissement (owner) | /school/dashboard | ✅ LOGGED_IN (46 menus) | `recette-027/rec-roles/rec-owner.png` |
| REC-04 | Direction (director, pedagogic_director) | /school/dashboard, /school/academics | ✅ LOGGED_IN (42 / 18 menus) | captures rec-roles/ |
| REC-05 | school_admin, finance, admissions, secretary, hr, communication | /school/* | ✅ LOGGED_IN x6 (atterrissages par rôle) | captures rec-roles/ |
| REC-06 | surveillant_general, surveillant, staff | /school/attendance, workspace | ✅ LOGGED_IN x3 | captures rec-roles/ |
| REC-07 | transport, canteen, librarian, nurse | /school/logistics/* | ✅ LOGGED_IN x4 | captures rec-roles/ |
| REC-08 | teacher | /portal/teacher | ✅ LOGGED_IN — « Mes classes & activités (1) » | captures rec-roles/ |
| REC-09 | parent | /portal/parent | ✅ LOGGED_IN au retest (données enfant affichées) | `recette-027/rec-parent-debug.png` |
| REC-10 | student | /portal/student | ✅ LOGGED_IN | captures rec-roles/ |

Portée réelle de cette session : connexions Chromium (27 contextes isolés), URL d'atterrissage, H1 et inventaire initial des menus par rôle, captures d'écran. Les 15 étapes détaillées par écran (CRUD, validations, circuits) restent **NOT TESTED** dans cette session et sont référencées au catalogue `FUNCTIONAL-COVERAGE-V4.csv` (statuts historiques : INTERFACE UNIQUEMENT / IMPLEMENTE NON TESTE). Aucun PASS n'est déclaré au-delà des preuves ci-dessus.

### Bilan chiffré (à remplir en cours de recette)

| Indicateur | Cible | Réel (preuves 2026-12-15) | Statut |
|------------|-------|---------------------------|--------|
| Comptes opérationnels sur 27 | 27 | 27 | ✅ PASS |
| Connexions réussies sur 27 | 27 | 27 (API sign-in 27/27 ; Chromium 26/27 au 1er passage + parent retesté PASS) | ✅ PASS |
| Rôles avec atterrissage vérifié sur 27 | 27 | 27 | ✅ PASS |
| Rôles entièrement testés (15 étapes) sur 27 | 27 | 0 | NOT TESTED (portée limitée connexion+atterrissage) |
| Nombre total de pages | Catalogue V4 | ~15 URLs d'atterrissage distinctes observées | ⏳ PARTIEL |
| Pages testées (atterrissage) | — | 27 sessions (15 URLs distinctes) | ✅ PASS (portée limitée) |
| Actions métier testées | — | 0 (hors connexion) | NOT TESTED |
| Circuits complets validés | — | 0 | NOT TESTED |
| Anomalies détectées | — | 6 (voir 05-ANOMALIES.md) | — |
| Anomalies corrigées | — | 3 (001, 002 résolues ; 005 retest) | — |
| Anomalies restantes | — | 3 (003 documentée, 004 MFA ouverte P1, 006 à confirmer) | — |

### Circuits métier à tester (d'après catalogue FUNCTIONAL-COVERAGE-V4.csv)

**Gouvernance** : Posts et services, Cumul de fonctions, Affectations et rattachements, Historique organisationnel, Nomination des responsables, Délégations temporaires, Révocation et expiration, Suppléances, Catalogue des permissions, Politiques d'approbation, Séparation des tâches, Seuils et exceptions, Demandes en attente, Fiche école et identité visuelle, Sites et bâtiments, Cycles et niveaux, Calendrier et années scolaires, Assistant de rentrée, Établissements du groupe, Politiques communes, Autonomie locale, Validations inter-établissements, Tâches manuelles et automatiques, Échéances et escalades, Workflows configurables, Notifications de responsabilité.

**Pédagogie** : Formulaires de candidature, Pièces et dossiers, Listes d'attente, Décisions d'admission, Réinscriptions, Dossier élève, Responsables légaux, Contacts et autorisations de sortie, Relations fratrie, Transferts sécurisés, Consentements, Niveaux et filières, Classes et groupes, Affectation des élèves, Passage et redoublement, Changement de classe, Référentiels par pays, Matières et coefficients, Progressions pédagogiques, Objectifs d'apprentissage, Créneaux et calendriers, Salles et ressources, Disponibilités enseignants, Génération sans conflits, Remplacements ponctuels, Appel enseignant...

**Statuts observés dans le catalogue** : INTERFACE UNIQUEMENT, IMPLEMENTE NON TESTE, NON IMPLEMENTE, Validation métier E2E non prouvée, Aucune session authentifiée de recette disponible, Fonctionnalité partielle ou interface sans couverture complète, Sous-module sans implémentation vérifiée.

### Statut actuel : BLOQUÉ — Phase B

La recette fonctionnelle nécessite les 27 comptes créés dans Supabase DEV (Phase B). Sans accès authentifié au dashboard Supabase, les comptes ne peuvent pas être créés et la recette ne peut pas commencer.

**Action requise** : connexion au dashboard Supabase `https://supabase.com/dashboard/project/jnqxiggbzpbrbuydvlwf`.
