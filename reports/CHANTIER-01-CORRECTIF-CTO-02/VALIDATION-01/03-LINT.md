# 03 — Lint (`pnpm lint`)

## Résultat global

- **Commande** : `pnpm lint` (`pnpm -r lint`)
- **Code de sortie** : `0`
- **Durée** : `32 640 ms` (`32,64 s`)
- **Erreurs** : `0`
- **Avertissements** : `54` avertissements ESLint dans `apps/web` (+ avertissement de configuration `next lint` déprécié, plugin Next.js absent dans la config ESLint, et détection d'un lockfile parent `C:\Users\A\package-lock.json`)

## Fichiers et lignes concernés (Warnings uniquement)

- `apps/web/src/app/portal/teacher/actions.ts` : lignes `87`, `152` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/academics/actions.ts` : lignes `249`, `250` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/academics/years/page.tsx` : lignes `31`, `33`, `37`, `38`, `39` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/attendance/actions.ts` : ligne `36` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/attendance/page.tsx` : lignes `3`, `4`, `65`, `69` (`@typescript-eslint/no-unused-vars`) ; lignes `126`, `156`, `159`, `160`, `161` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/finance/fees/page.tsx` : lignes `48`, `49`, `50`, `54`, `56`, `57` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/governance/delegations/page.tsx` : ligne `46` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/governance/memberships/page.tsx` : lignes `65`, `66`, `67`, `71`, `72`, `73`, `123` (x2) (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/governance/roles/page.tsx` : lignes `43`, `46`, `47`, `48`, `49`, `50` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/app/school/grades/actions.ts` : ligne `6` (`@typescript-eslint/no-unused-vars`)
- `apps/web/src/components/app-shell.tsx` : lignes `25`, `42` (`@typescript-eslint/no-unused-vars`)
- `apps/web/src/components/ui/avatar.tsx` : ligne `73` (`@next/next/no-img-element`) ; ligne `99` (`@typescript-eslint/no-unused-vars`)
- `apps/web/src/components/ui/modal.tsx` : ligne `202` (x3 `@typescript-eslint/no-explicit-any`) ; ligne `221` (`@typescript-eslint/no-unused-vars`)
- `apps/web/src/components/ui/select.tsx` : lignes `36`, `159`, `214`, `362` (`@typescript-eslint/no-unused-vars`)
- `apps/web/src/components/ui/table.tsx` : ligne `85` (`@typescript-eslint/no-explicit-any`)
- `apps/web/src/components/ui/toast.tsx` : lignes `171`, `172`, `173`, `174`, `175` (`@typescript-eslint/no-unused-vars`)
