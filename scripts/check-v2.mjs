import assert from 'node:assert/strict';import fs from 'node:fs';import {test} from 'node:test';
const c=JSON.parse(fs.readFileSync('catalogue/historique.json')).entries;
test('244 unique historical IDs',()=>{assert.equal(c.length,244);assert.equal(new Set(c.map(e=>e.id)).size,244)});
test('9 poles and 56 modules',()=>{assert.equal(new Set(c.map(e=>e.id.split('-')[0])).size,9);assert.equal(new Set(c.map(e=>e.id.split('-').slice(0,2).join('-'))).size,56)});
test('security migration exists (v3_04 + v4_01)',()=>{const v3_04=fs.readFileSync('supabase/migrations/20261129171204_v3_04_security_rls_and_functions.sql','utf8');const v4_01=fs.readFileSync('supabase/migrations/20261129180000_v4_01_security_core.sql','utf8');assert.ok(v3_04.includes('DROP POLICY')||v3_04.includes('CREATE POLICY'));assert.ok(v4_01.includes('DROP POLICY')||v4_01.includes('CREATE POLICY'));});
