# LOT H — Incidents SSR et filets de sécurité

## Contexte

La mission initiale mentionnait 5 incidents SSR historiques. **Aucun de ces incidents
n'est traçable dans le dépôt** : ni `CHANGELOG.md`, ni `PASSATION*.md`, ni
`RAPPORT*.md`, ni `PROJECT-STATUS.md`, ni `AGENTS.md` ne les nomment, et aucun
journal d'incident n'existe. Ce constat est factuel : les incidents ne sont pas
reconstruits ni inventés ici.

## Mitigation mise en place

| Fichier | Rôle | État |
| --- | --- | --- |
| `apps/web/src/app/error.tsx` | Filet de dernier recours racine | Créé dans cette phase |
| `apps/web/src/app/portal/error.tsx` | Boundary portail | Existant |
| `apps/web/src/app/school/error.tsx` | Boundary espace école | Existant |
| `apps/web/src/app/platform/error.tsx` | Boundary plateforme | Créé (phase précédente) |
| `apps/web/src/app/group/error.tsx` | Boundary groupes scolaires | Créé (phase précédente) |

## Balayage `.single()` dans les Server Components

Pattern à risque : `.single()` lève une exception si la requête renvoie 0 ou plus
d'une ligne, contrairement à `.maybeSingle()` qui renvoie `null`. Dans un Server
Component (`page.tsx`), une exception non interceptée produit un crash SSR.

Méthode : recherche code-search sur `filename:page.tsx` sous `apps/web/src/app`,
puis vérification fichier par fichier **sur la branche
`fix/phase-1-functional-stabilization`**.

Pages candidates identifiées via l'index de recherche (branche par défaut) :

- `portal/student/timetable/page.tsx`
- `portal/student/page.tsx`
- `portal/parent/page.tsx`
- `school/finance/page.tsx`
- `school/finance/expenses/page.tsx`
- `school/finance/payments/page.tsx`

Résultat de la vérification sur la branche de travail : **0 occurrence de
`.single()`** dans ces 6 fichiers. Aucun remplacement nécessaire ; aucun test de
régression à produire faute de site à corriger.

## Pattern à ne pas introduire

```ts
// Interdit dans un page.tsx sans vérification :
const { data } = await db.from('schools').select('*').eq('id', id).single();
// Préférer :
const { data } = await db.from('schools').select('*').eq('id', id).maybeSingle();
if (!data) notFound(); // ou rendu d'un état vide explicite
```
