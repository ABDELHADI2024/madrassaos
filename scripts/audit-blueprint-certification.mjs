#!/usr/bin/env node
import fs from "node:fs";
const masterPath = process.argv[2] ?? "docs/MADRASSAOS-MASTER-BLUEPRINT.md";
const b05Path = process.argv[3] ?? "docs/lot-05/B05-MATRICE-AUDIT-ROLES-023.csv";
const md = fs.readFileSync(masterPath, "utf8"), csv = fs.readFileSync(b05Path, "utf8");
function parseCsv(s) {
  const out=[]; let row=[], val="", q=false;
  for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='"'&&s[i+1]==='"'){val+='"';i++;}else if(c==='"')q=false;else val+=c;}
    else if(c==='"')q=true;else if(c===","){row.push(val);val="";}
    else if(c==="\n"){row.push(val);out.push(row);row=[];val="";}else if(c!=="\r")val+=c;}
  if(row.length||val){row.push(val);out.push(row);}
  const h=out.shift();return out.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(h.map((x,i)=>[x,r[i]??""])));
}
function pipeTable(text, heading) {
  const at = text.indexOf(heading);
  if (at < 0) throw new Error("Missing heading: " + heading);
  const expected = heading.includes("35.7") ? 10 : 15;
  const lines = text.slice(at).split(/\r?\n/);
  const raw = [];
  let current = "", started = false;
  const countCells = line => line.split("|").length - 2;
  const finish = () => { if (current) raw.push(current); current = ""; };
  for (const line of lines) {
    if (!started) { if (line.startsWith("|")) { started = true; current = line; } continue; }
    if (current && countCells(current) >= expected) {
      finish();
      if (!line.startsWith("|")) break;
      current = line;
    } else if (line.startsWith("|")) current += line;
    else if (current) current += " " + line.trim();
  }
  finish();
  const parsed = raw.map(line => line.split("|").slice(1, -1).map(x => x.trim()));
  return parsed.length >= 2 ? parsed.slice(2) : [];
}
const roleSections=new Map(), heads=[...md.matchAll(/^### (R\d{2}) — ([^\n]+)/gm)];
for(let i=0;i<heads.length;i++){const chunk=md.slice(heads[i].index,heads[i+1]?.index??md.length);
  for(const s of chunk.matchAll(/\*\*(\d{2}) ([^*]+):\*\*([\s\S]*?)(?=\n\*\*\d{2} [^*]+:\*\*|\n---)/g))roleSections.set(heads[i][1]+"/"+s[1],s[3].trim());}
const screenIds=new Set([...md.matchAll(/\bBP-[A-Z0-9]+-\d{3}\b/g)].map(x=>x[0]));
const routes=new Set([...md.matchAll(/\x60(\/(?:platform|group|school|portal)[^\x60\s]*)\x60/g)].map(x=>x[1]));
const chapters=new Set([...md.matchAll(/^## (\d{2})(?:\.\d+)? /gm)].map(x=>x[1]));
const b05=parseCsv(csv),pending=b05.filter(r=>r.content_status==="NOT TESTED"),b05Findings=[];
for(const r of pending){const key=r.role_id+"/"+r.section_no,body=roleSections.get(key)||"",words=body.split(/\s+/).filter(Boolean).length;
 const placeholder=/\b(TODO|TBD|lorem ipsum|placeholder)\b|à (définir|compléter)/i.test(body);
 const badSections=[...body.matchAll(/§(\d{2})(?:\.\d+)?/g)].map(x=>x[1]).filter(x=>!chapters.has(x));
 const badScreens=[...body.matchAll(/\bBP-[A-Z0-9]+-\d{3}\b/g)].map(x=>x[0]).filter(x=>!screenIds.has(x));
 const badRoutes=["19","20","21","22"].includes(r.section_no)?[...body.matchAll(/\x60(\/(?:platform|group|school|portal)[^\x60\s]*)\x60/g)].map(x=>x[1]).filter(x=>!routes.has(x)):[];
 if(!body||placeholder||badSections.length||badScreens.length||badRoutes.length||words<5)b05Findings.push({id:key,empty:!body,short:words<5,placeholder,badSections,badScreens,badRoutes});}
const b04Rows=pipeTable(md,"### 35.7 Registre des 4 380 contrôles"),pairs=new Set(),screens=new Set(),controls=new Set();
let duplicatePairs=0,genericEvidence=0,pass=0,fail=0;const b04Invalid=[],b04NonGeneric=[];
for(const r of b04Rows){
 let [screen,control,,,,proof,verdict]=r;
 screen=(screen||"").replace(/\s/g,"");control=(control||"").replace(/\s/g,"");
 proof=proof||"";verdict=(verdict||"").replace(/\s/g,"");
 if(!/^BP-[A-Z0-9]+-\d{3}$/.test(screen)||!/^C\d{2}$/.test(control)){b04Invalid.push(r.slice(0,3));continue;}
 const key=screen+"/"+control;
 if(pairs.has(key))duplicatePairs++;pairs.add(key);screens.add(screen);controls.add(control);
 const proofCompact=proof.replace(/\s/g,"").normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
 if(/fichebp-[a-z0-9-]+,controlec\d+verifieparscript/.test(proofCompact))genericEvidence++;
 else b04NonGeneric.push({screen,control,proof});
 if(verdict==="PASS")pass++;if(verdict==="FAIL")fail++;
}
const required=Array.from({length:30},(_,i)=>"C"+String(i+1).padStart(2,"0"));
const missing=[...screens].flatMap(s=>required.filter(c=>!pairs.has(s+"/"+c)));
const b06Rows=pipeTable(md,"## 31.5 Tableau de traçabilité complet");
const canon=new Map(),sub=[...md.matchAll(/\*\*([A-Z]{2,3}-[A-Z0-9]+-\d{2}) — ([^*]+)\*\*/g)].filter(x=>x.index>md.indexOf("## 12.")&&x.index<md.indexOf("## 13."));
for(let i=0;i<sub.length;i++){const t=md.slice(sub[i].index,sub[i+1]?.index??md.indexOf("## 13."));
 const circuit=t.match(/^- Circuit ?: (.+)$/m)?.[1]?.trim()||"";const universe=new Set([...md.matchAll(/^\| R\d{2} \|[^|]*\| \x60([^\x60]+)\x60 \|/gm)].map(x=>x[1]));const roleFields=[...t.matchAll(/^- R(?:ôle|ôles) (?:initiateur|lecteurs|modificateurs|validateurs) ?: (.+)$/gm)];const roles=roleFields.flatMap(x=>x[1].split(",").map(v=>v.trim().match(/^([a-z][a-z0-9_]*)(?:\s|\(|$)/)?.[1]).filter(v=>v&&universe.has(v)));canon.set(sub[i][1],{circuit,roles:[...new Set(roles)].sort()});}
const norm=s=>{s=s.replace(/ — identifiant à rattacher dans §16$/,"").trim();const ids=[...s.matchAll(/CIRC-\d+/g)].map(x=>x[0]);for(const x of s.matchAll(/circuit\s+(\d+)/ig))ids.push("CIRC-"+String(x[1]).padStart(2,"0"));return [...new Set(ids)].sort().join(",")||(/aucun|non applicable/i.test(s)?"Aucun":s.trim());};
const circuitMismatches=b06Rows.flatMap(r=>{const s=canon.get(r[4]);return s&&norm(r[13]||"")!==norm(s.circuit)?[{id:r[4],matrix:r[13],section12:s.circuit}]:[];});
const unresolvedRoleRows=b06Rows.filter(r=>/^À préciser/.test(r[8]||"")).length;
const roleMismatches=b06Rows.flatMap(r=>{const s=canon.get(r[4]);if(!s||/^À préciser/.test(r[8]||""))return[];const a=(r[8]||"").split(",").map(x=>x.trim()).filter(Boolean).sort();return a.join("|")!==s.roles.join("|")?[{id:r[4],matrix:a,section12:s.roles}]:[];});
const unresolvedPermissionRows=b06Rows.filter(r=>/voir section J/i.test(r[11]||"")).length;
const genericDataRows=b06Rows.filter(r=>/détail en 17\.2\.17\+/i.test(r[12]||"")).length;
const h=md.slice(md.indexOf("## 31.5"),md.indexOf("\n|---",md.indexOf("## 31.5")));
console.log(JSON.stringify({b05:{rows:b05.length,pendingExecuted:pending.length,matched:pending.filter(r=>roleSections.has(r.role_id+"/"+r.section_no)).length,findings:b05Findings,qualitativeStatus:"NOT TESTED until the §35.2 content rubric is independently reviewed"},
 b04:{rows:pass+fail,screens:screens.size,controls:controls.size,registeredPASS:pass,registeredFAIL:fail,duplicatePairs,missingPairs:missing,invalidRows:b04Invalid,nonGenericEvidence:b04NonGeneric,genericEvidence,scope:"structure only; not historical qualitative reproduction"},
 b06:{rows:b06Rows.length,uniqueSubmodules:new Set(b06Rows.map(r=>r[4])).size,canonicalSubmodules:canon.size,missingSchemaColumns:["Exigence","Espace(s)","Pôle","Module","Sous-module","Action(s)","Permission(s)","Donnée(s)","Circuit(s)"].filter(x=>!h.includes(x)),circuitMismatches,roleMismatches,unresolvedRoleRows,unresolvedPermissionRows,genericDataRows}},null,2));
