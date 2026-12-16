# 01 — Référentiel canonique SMS-ARCH-027

Produit : MadrassaOS — SMS PRO · Dépôt ABDELHADI2024/madrassaos · HEAD main `f082c02a` · Supabase DEV `jnqxiggbzpbrbuydvlwf`
Date de génération : 2026-12-15 (LOT 00, depuis les sources du dépôt — aucune nomenclature inventée)

## Sources documentaires (par priorité décroissante)
1. Décisions fondateur validées : `docs/sms-fonctionnel-003/00-REFERENTIEL-MAITRE.md` (vision validée, baseline b407f63), `01-INTERFACES.md` (catalogue cible : Super Admin 1/2, Groupe, Établissement, Enseignant, Parent, Élève), `03-CIRCUITS.md` (20 circuits configurables).
2. Référence maître : `docs/master-reference/07-CATALOGUE-FONCTIONNEL.md`, `16-TRACABILITE-ET-ECARTS.md`.
3. Catalogue normatif code : `packages/types/src/catalog.ts` (9 pôles, 56 modules, 244 sous-modules, 14 interrupteurs M01–M14), `FUNCTIONAL-COVERAGE-V4.csv` (244 lignes, statuts d'implémentation au 2026-12).
4. Guide produit : `docs/guide-produit/01-CARTOGRAPHIE-DES-ESPACES.md` + fiches par espace (02–08).
5. Recettes antérieures : `docs/autopsie-fonctionnelle/` (matrice pages, connexions, anomalies FPS-001), `docs/recette-027/` (SMS-RECETTE-027).
6. Migrations Supabase : `supabase/migrations/` (dont provisioning démo `20261212140000`/`20261212141000`).

## Architecture fonctionnelle (constante — `.types` + AGENTS.md)
- **9 pôles** : GOV Gouvernance (6 modules/26), PED Pédagogie (13/60), FIN Finance (7/31), COM Communication (7/29), LOG Logistique (7/30), HR RH (4/16), PIL Pilotage (4/17), DOC Documents (4/17), SEC Sécurité (4/18). Total **56 modules / 244 sous-modules**.
- **14 interrupteurs commerciaux M01–M14** (voir 08-).
- **7 interfaces** : Super Admin commercial (/platform), Super Admin écoles (/platform/schools), Groupe (/group), Établissement (/school), Enseignant (/portal/teacher), Parent (/portal/parent), Élève (/portal/student).
- **Séparation stricte** : Finance SaaS (`saas_*`) vs Finance scolaire (`school_*`).

## Recensement des 244 sous-modules (depuis FUNCTIONAL-COVERAGE-V4.csv)
Total : **244** — par pôle : GOV=26 · PED=60 · FIN=31 · COM=29 · LOG=30 · HR=16 · PIL=17 · DOC=17 · SEC=18
Par statut catalogue : INTERFACE UNIQUEMENT=159 · IMPLEMENTE NON TESTE=24 · NON IMPLEMENTE=61

## Règles de lecture
- Un sous-module ≠ une page ≠ un interrupteur commercial. Le rattachement page/route est dans la colonne `route_web` du CSV, confronté aux 92 routes réelles (`page.tsx`) dans 03-/05-.
- Les statuts du CSV sont historiques (V4) ; les verdicts LOT 11 de SMS-ARCH-027 sont dans 05- (recalculés avec présence de route code).
- Contradictions documentaires : le référentiel maître SMS-FONCTIONNEL-003 (décision fondateur) prime sur les anciens documents ; le code actuel n'est jamais la seule définition du besoin.
