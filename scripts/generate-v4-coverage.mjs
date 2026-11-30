import fs from 'node:fs';

const source = fs.readFileSync('packages/types/src/catalog.ts', 'utf8');
const catalogStart = source.indexOf('export const SUBMODULE_CATALOG');
const catalog = source.slice(catalogStart);
const idMatches = [...catalog.matchAll(/id:\s*'([^']+)'/g)];
const entries = idMatches.map((match, index) => {
  const start = match.index;
  const end = index + 1 < idMatches.length ? idMatches[index + 1].index : catalog.length;
  const block = catalog.slice(start, end);
  const status = block.match(/status:\s*'([^']+)'/)?.[1] ?? 'planned';
  const route = block.match(/route:\s*'([^']+)'/)?.[1] ?? '';
  const labelMatch = block.match(/labelFr:\s*(?:'([^']*)'|"([^"]*)")/);
  const label = labelMatch?.[1] ?? labelMatch?.[2] ?? match[1];
  return [match[1], label, status, route];
});
if (entries.length !== 244) throw new Error(`Expected 244 submodules, found ${entries.length}`);

const lines = ['id,name,roles_authorises,route_web,tables_operations_supabase,disponibilite_mobile,test_associe,resultat_reel,anomalies_restantes'];
for (const [id, label, status, route] of entries) {
  const moduleCode = id.slice(0, id.lastIndexOf('-'));
  let result = 'INTERFACE UNIQUEMENT';
  let anomaly = 'Validation métier E2E non prouvée';
  if (status === 'implemented' && ['/school/academics/classes', '/school/academics/years', '/school/governance/delegations', '/school/governance/roles', '/school/attendance', '/school/grades', '/school/massar'].includes(route)) {
    result = 'IMPLEMENTE NON TESTE';
    anomaly = 'Aucune session authentifiée de recette disponible';
  } else if (status === 'partial') {
    anomaly = 'Fonctionnalité partielle ou interface sans couverture complète';
  } else if (status === 'planned') {
    result = 'NON IMPLEMENTE';
    anomaly = 'Sous-module sans implémentation vérifiée';
  }
  const mobile = ['COM-PRT', 'COM-SPO', 'COM-TPO'].includes(moduleCode) ? 'Oui (interface Expo)' : 'Non vérifié';
  lines.push([
    id,
    `"${label.replace(/"/g, '""')}"`,
    'Selon les politiques RLS du pôle',
    route,
    'À préciser par sous-module',
    mobile,
    'À associer à un test de recette',
    result,
    `"${anomaly.replace(/"/g, '""')}"`,
  ].join(','));
}

fs.writeFileSync('FUNCTIONAL-COVERAGE-V4.csv', lines.join('\n') + '\n');
console.log('Generated FUNCTIONAL-COVERAGE-V4.csv with 244 rows.');
