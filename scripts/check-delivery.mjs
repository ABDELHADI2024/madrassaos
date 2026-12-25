import {readFileSync,existsSync,readdirSync,writeFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import ts from 'typescript';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const catalog=readFileSync('packages/types/src/feature-catalog.ts','utf8');
const ast=ts.createSourceFile('catalog.ts',catalog,ts.ScriptTarget.Latest);
const features=[];
function inspect(node){
  if(ts.isObjectLiteralExpression(node)){
    const fields=Object.fromEntries(node.properties.filter(p=>p.name && p.initializer).map(p=>[p.name.getText(ast),p.initializer.text]));
    if(fields.source==='historique-244') features.push(fields);
  }
  ts.forEachChild(node,inspect);
}
inspect(ast);
assert.equal(features.length,244);
assert.equal(new Set(features.map(f=>f.id)).size,244);
assert.equal(new Set(features.map(f=>f.moduleCode)).size,56);
const report=[['Code','Libellé','Déclaration','Chemin','Contrôle statique','Recette métier']];
for(const f of features){
  assert.ok(f.labelFr && f.id.startsWith(f.moduleCode+'-'),f.id);
  if(f.route) assert.ok(existsSync('apps/web/src/app'+f.route+'/page.tsx'),f.id+' '+f.route);
  report.push([f.id,f.labelFr,f.status,f.route||'',f.route?'PAGE PRÉSENTE':'SANS ROUTE','NON CERTIFIÉ']);
}
const circuits=JSON.parse(readFileSync('docs/recette/circuits.json','utf8'));
assert.equal(circuits.length,20);
const base='apps/web/src/app/';
const files=readdirSync(base,{recursive:true}).filter(s=>/\.tsx?$/.test(s)&&!s.includes('.test.')).map(s=>[s,readFileSync(base+s,'utf8')]);
for(const [i,c] of circuits.entries()){
  assert.equal(c.Code,'CIRC-'+String(i+1).padStart(2,'0'));
  const matches=c.declencheur?files.filter(([,s])=>new RegExp("startCircuitInstance\\([^,]+,[^,]+,\\s*['\"]"+c.declencheur+"['\"]").test(s)).map(([s])=>s):[];
  if(c.declencheur) assert.ok(matches.length,c.Code);
  report.push([c.Code,c['États'],c.declencheur,matches.join(' | '),matches.length?'APPEL PRÉSENT':'DÉCLENCHEUR À VÉRIFIER','NON CERTIFIÉ']);
}
const csv=report.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\n')+'\n';
const target='docs/recette/controle-244-20.csv';
if(process.argv.includes('--write'))writeFileSync(target,csv);
else assert.equal(readFileSync(target,'utf8')===csv,true,'Actualiser avec node scripts/check-delivery.mjs --write');
console.log('244 identités, 56 modules,',features.filter(f=>f.route).length,'avec page, 20 circuits,',circuits.filter(c=>c.declencheur).length,'déclencheurs identifiés. Contrôle statique uniquement.');
