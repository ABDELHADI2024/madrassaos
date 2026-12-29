const assert=require('node:assert/strict');
require('../ui/routes.js');
let target;
global.location={protocol:'https:',hostname:'madrassaos.vercel.app',replace:x=>target=x};
const roles=SMSRoutes.ROLE_ROUTES;
function mock(list,status='active'){
 return {rpc:async()=>({data:status==='active'&&list.includes('super_admin')}),auth:{getUser:async()=>({data:{user:{id:'u'}}})},from:table=>({select(){return this},eq(k,v){if(k==='user_id'){assert.equal(v,'u');return this}
 assert.equal(k,'status');assert.equal(v,'active');
 return {data:list.filter(r=>status===v&&table===roles[r].scope+'_memberships').map(role_code=>({role_code}))}}})};
}
(async()=>{
 let count=0;
 for(const [r,d] of Object.entries(roles)){
  for(const t of Object.values(roles)){
   target=null;
   assert.equal(await SMSRoutes.redirectToBestRole(mock([r]),{preferredNext:t.route}),'ok');
   assert.equal(target,d.route);count++;
  }
  assert.equal(await SMSRoutes.resolveBestRole(mock([r],'inactive')),null);
  await SMSRoutes.redirectToBestRole(mock(['super_admin','owner',r]),{preferredNext:d.route+'?a=1'});
  assert.equal(target,d.route);
 }
 for(const path of ['//example.com','https://example.com','/portal/student','/school/owner']){
  await SMSRoutes.redirectToBestRole(mock(['parent','teacher']),{preferredNext:path});
  assert.equal(target,roles.teacher.route);
 }
 location.hostname='localhost';
 await SMSRoutes.redirectToBestRole(mock(['owner','teacher']),{preferredNext:'teacher.html'});
 assert.equal(target,'teacher.html');
 console.log(count,'couples rôle/page, 27 inactifs, 27 cumuls, 5 autres contrôles OK');
})();
