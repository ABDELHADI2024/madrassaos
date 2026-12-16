# INDEX-REFERENTIEL — Documents canoniques (M00-003)

Plan d'exécution officiel : **M00 → M15** (protocole MACV). Les anciens LOTS (plan directeur 16 lots, SMS-FONCTIONNEL-003) restent des sources documentaires et historiques, sans suppression de leurs spécifications.

| Document canonique | Chemin sur cette branche | Version / SHA source | Périmètre |
|--------------------|--------------------------|----------------------|-----------|
| Protocole MACV V1.0 | `docs/macv/PROTOCOLE-MACV-V1.md` | V1.0 (fondateur, 2026-12-15) | Règles permanentes M00–M15 |
| Registre de progression | `docs/macv/REGISTRE-PROGRESSION.csv` | Initialisé M00 depuis la matrice audit (244 + 15 lignes M00) | Suivi unique des micro-tâches |
| Référentiel canonique arch-027 | `docs/arch-027/01-REFERENTIEL-CANONIQUE.md` | SMS-ARCH-027, PR #29 `0659c1e` | Sources, pôles, recensement 244 |
| Matrice 27 rôles | `docs/arch-027/02-MATRICE-27-ROLES.md` | idem | Rôles, comptes, atterrissages |
| Inventaire routes | `docs/arch-027/03-INVENTAIRE-PAGES-ET-ROUTES.md` | idem | 92 routes (à l'époque) |
| Fiches de conformité pages | `docs/arch-027/04-FICHES-CONFORMITE-PAGES.md` | idem | Pages vs catalogue |
| Matrice 244 sous-modules | `docs/arch-027/05-MATRICE-244-SOUSMODULES.md` | idem | Statuts V4 recoupés routes |
| Responsabilités | `docs/arch-027/06-RESPONSABILITES-BASE-ET-SUPPLEMENTAIRES.md` | idem | Mécanisme groupes/permissions |
| Matrice permissions | `docs/arch-027/07-MATRICE-PERMISSIONS.md` | idem | Comptages par rôle |
| 14 modules activables | `docs/arch-027/08-MATRICE-14-MODULES-ACTIVABLES.md` | idem | M01–M14 + garde routes |
| Circuits inter-rôles | `docs/arch-027/09-CIRCUITS-INTER-ROLES.md` | idem | 20 workflows, instances |
| Anomalies (arch-027) | `docs/arch-027/10-ANOMALIES-ET-CORRECTIONS.md` | idem | ANOM-027-001…006 |
| Preuves Chromium (arch-027) | `docs/arch-027/11-PREUVES-CHROMIUM.md` | idem | Connexions 27 rôles |
| Validation Supabase (arch-027) | `docs/arch-027/12-VALIDATION-SUPABASE.md` | idem | Structures DEV |
| Validation CI/Vercel | `docs/arch-027/13-VALIDATION-CI-VERCEL.md` | idem | Builds, déploiements |
| Couverture web/mobile | `docs/arch-027/14-COUVERTURE-WEB-MOBILE.md` | idem | Mobile NOT TESTED |
| Rapport final arch-027 | `docs/arch-027/15-RAPPORT-FINAL.md` | idem | NON CLÔTURÉ (assumé) |
| Audit socle (18 livrables) | `docs/audit-socle-001/00` → `17` | SMS-SOCLE-AUDIT-001, commit `af183c5` (branche `docs/audit-socle-001`) | Autopsie exhaustive lecture seule |
| Fiches rôles audit (27) | `docs/audit-socle-001/fiches-roles/` | idem | Format A–I par rôle |
| Fiches pages audit (92) | `docs/audit-socle-001/fiches-pages/` | idem | Format LOT 04 §1–9 |
| Matrice globale CSV | `docs/audit-socle-001/15-MATRICE-GLOBALE.csv` | idem | Source du registre MACV |
| Registre d'anomalies audit | `docs/audit-socle-001/14-REGISTRE-ANOMALIES.md` | idem | AUD-001…015 (P1–P4) |
| Plan corrections M01–M15 | `docs/audit-socle-001/16-PLAN-CORRECTIONS-M01-M15.md` | idem | Micro-tâches par mission |
| Rapport final audit | `docs/audit-socle-001/17-RAPPORT-FINAL.md` | idem | Verdicts DOC INCOMPLET / PRODUIT NO GO |
| M01 Super Admin (rapports) | `docs/m01-super-admin/01` → `08` | PR #30 (branche `feat/m01-super-admin-completion`) | Conformité INT1/INT2, circuits |
| Référentiel maître fondateur | `docs/sms-fonctionnel-003/00-REFERENTIEL-MAITRE.md` | SMS-FONCTIONNEL-003 (baseline b407f63) | Vision validée, 7 interfaces, 20 circuits (`01/03`) |
| Référence maître technique | `docs/master-reference/07-CATALOGUE-FONCTIONNEL.md` (+03/04/05/08/16) | Historique | Architecture, catalogue, traçabilité |
| Guide produit | `docs/guide-produit/01` → `11` | Historique | Cartographie des espaces (indicative) |
| Autopsie fonctionnelle | `docs/autopsie-fonctionnelle/00` → `08` | SMS-FONCTIONNEL-001 | Matrice pages, connexions, anomalies FPS |
| Catalogue normatif (code) | `packages/types/src/catalog.ts` | main + branches | 9 pôles / 56 modules / 244 / M01–M14 |
| Couverture V4 (données) | `FUNCTIONAL-COVERAGE-V4.csv` (racine, main) | V4 | Statuts d'implémentation 244 lignes |
| Règles agents du dépôt | `AGENTS.md` (racine, main) | main | 9 pôles/56/244, séparation SaaS/scolaire, MFA, DEV/STAGING/PROD |
| Rapport M00 | `docs/macv/M00-RAPPORT-FINAL.md` | M00 (cette branche) | Clôture technique M00 |

## Documents historiques associés (conservés, non canoniques pour l'exécution)
`docs/phase-1/` → `phase-4/`, `docs/lot-02` → `lot-17`, `docs/v1-reports/`, `docs/recette/` (SMS-INT2), `docs/decisions/`, rapports `RAPPORT-*.md` et `PASSATION*.md` à la racine, `docs/sms-fonctionnel-003/infra/05-MATRICE-MIGRATIONS.csv`.

## Écarts relevés (non arbitrés silencieusement)
- Découpage : plan directeur 16 lots (`master-reference/08`) vs missions M00–M15 du protocole → **M00–M15 fait foi pour l'exécution** (article 20), anciens lots = historique.
- Documents nommés dans les prompts (`MADRASSAOS_MASTER_REFERENCE.md`, spécification d'ouverture, REF-005/REF-006 en fichiers distincts) : introuvables sous ces noms ; contenus repris par les sources ci-dessus.
- Statuts V4 antérieurs aux merges SF003 (#13–#27) : à revalider pendant les missions, pas à reconduire.
