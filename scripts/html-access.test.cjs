const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {destinations,platform,group,school} = require('../sms-pro-html/access.js');
const active = {status:'active'};
const row = role_code => ({role_code,...active,organizations:active,schools:active});
for(const [i,codes] of [platform,group,school].entries()){
  for(const code of codes) test('HTML '+code,()=>{
    const rows=[[],[],[]];
    rows[i].push(row(code));
    assert.equal(destinations(rows)[0].code,code);
    const html = readFileSync(__dirname+'/../sms-pro-html/'+code+'.html','utf8');
    const markup = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi,'');
    assert.match(markup,/supabase-js@2"><\/script>[\s\S]*src="supabase-client\.js"[\s\S]*defer src="access\.js"/);
    rows[i][0].status='suspended';
    assert.deepEqual(destinations(rows),[]);
  });
}
test('rejects invalid scopes, inactive organizations and suspended schools',()=>{
  assert.deepEqual(destinations([[row('director')],[{...row('group_owner'),organizations:null}],[row('super_admin'),{...row('owner'),schools:{status:'suspended'}}]]),[]);
});
test('keeps both assignments and orders them deterministically',()=>{
  assert.deepEqual(destinations([[],[],[row('parent'),row('teacher')]]).map(x=>x.code),['teacher','parent']);
});
const {choose,key}=require('../sms-pro-html/access.js');
const a={code:'teacher',schoolId:'one'},b={code:'teacher',schoolId:'two'},c={code:'parent',schoolId:'one'};
test('retains the selected school across login and refresh',()=>{
  assert.equal(choose([a,b,c],key(b),'login'),b);
  assert.equal(choose([a,b,c],key(b),'teacher'),b);
});
test('revoked context cannot be restored from storage',()=>{
  assert.equal(choose([a,c],key(b),'teacher'),a);
  assert.equal(choose([c],key(b),'teacher'),c);
});
test('authorized deep link overrides the previous role',()=>{
  assert.equal(choose([a,b,c],key(b),'parent'),c);
});
