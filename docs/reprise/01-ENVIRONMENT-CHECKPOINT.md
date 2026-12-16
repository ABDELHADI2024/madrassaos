# 01 — Checkpoint environnement (nouveau PC, 2026-12-13)

| Outil | Version | Disponible | Anomalie | Action |
|---|---|---|---|---|
| Windows | 11 (build 26300) | Oui | — | — |
| PowerShell | 7.6.11 | Oui | — | — |
| Disque C: | ~102 Go libres | Oui | — | — |
| Git | 2.56.1.2 | Oui (installé M00) | Absent au départ ; source msstore winget en échec (certificat), installé via source `winget` | Fait |
| Node.js | v26.15.0 | Oui | Exigence projet ≥22 : OK, mais CI épinglé Node 22 — écart à surveiller | Tester aussi sous Node 22 si écart |
| npm | 11.21.3 | Oui | — | — |
| pnpm | 11.2.2 | Via `npm exec` | Pas d'installation globale (pas de corepack dans ce Node) | `npm exec --yes pnpm@11.2.2 -- <cmd>` |
| Corepack | — | Non | Absent du Node 26 installé | Optionnel |
| GitHub CLI | — | Non | Clone HTTPS public OK sans auth | Installer si push/PR nécessaires |
| Supabase CLI | — | Non | Aucune opération distante en M00 | À installer en mission autorisée |
| Vercel CLI | — | Non | Aucun déploiement en M00 | À installer si besoin |
| Docker | — | Non | Tests SQL locaux impossibles | À installer pour baseline SQL locale |
| Expo CLI | — | Non (via projet) | Typecheck mobile OK via workspace | `pnpm --filter @sms-pro/mobile` |

**Git** : `C:\Users\Abdelhadi\madrassaos`, remote `origin` unique (https://github.com/ABDELHADI2024/madrassaos.git), branche `main`, HEAD local = distant = `f082c02…`, arbre propre avant installation. Tags distants : `mobile-v1…v10`, `stable-2026-12-12-main-b407f63`.

**Variables d'environnement requises** (noms uniquement, voir `.env.example` et code) : `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (web, absentes → `getSessionView` renvoie `null` mais le build passe), `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` (mobile). Aucun `.env` réel créé en Mission 00.
