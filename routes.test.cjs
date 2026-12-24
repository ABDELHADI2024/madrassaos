const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ui = path.join(__dirname, 'sms-pro-html');
require(path.join(ui, 'routes.js'));
const {ROLE_ROUTES, redirectToBestRole} = global.SMSRoutes;
const {rewrites} = require(path.join(ui, 'vercel.json'));
function client(roles, admin = roles.includes('super_admin')) {
  return {
    auth: {getUser: async () => ({data:{user:{id:'test'}}})},
    rpc: async name => ({data: name === 'is_super_admin' && admin}),
    from(table) {
      const data = roles.filter(r => table === ROLE_ROUTES[r].scope + '_memberships')
        .map(role_code => ({role_code, status:'active', user_id:'test'}));
      return {data, select(){return this}, eq(k,v){this.data=this.data.filter(row=>row[k]===v);return this}};
    }
  };
}
(async () => {
  assert.equal(Object.keys(ROLE_ROUTES).length,27);
  for (const local of [true,false]) {
    let dest;
    global.location = {protocol:local?'file:':'https:',hostname:'example.org',replace(url){dest=url}};
    for (const [role,def] of Object.entries(ROLE_ROUTES)) {
      assert.equal(rewrites.find(r=>r.source===def.route)?.destination,'/'+def.file);
      const html = fs.readFileSync(path.join(ui,def.file),'utf8');
      assert(html.includes('data-sms-required-role="'+role+'"'),role);
      assert(html.includes('data-sms-scope="'+def.scope+'"'),role);
      assert.equal(await redirectToBestRole(client([role])),'ok');
      assert.equal(dest,local?def.file:def.route);
    }
    for (const preferredNext of ['/portal/teacher?tab=1','teacher.html','/school/finance','https://example.org','//example.org']) {
      const roles = ['owner','teacher'];
      await redirectToBestRole(client(roles),{preferredNext});
      const def = ROLE_ROUTES[preferredNext.includes('teacher')?'teacher':'owner'];
      assert.equal(dest,local?def.file:def.route);
    }
    assert.equal(await redirectToBestRole(client(['super_admin'],false)),'no-access');
    assert.equal(await redirectToBestRole(client([])),'no-access');
  }
  console.log('27 rôles, 2 modes, cumul et refus OK');
})().catch(e=>{console.error(e);process.exitCode=1});
