const assert=require('node:assert/strict');
require('../ui/routes.js');
const roles=Object.entries(SMSRoutes.ROLE_ROUTES);
const base='http://127.0.0.1:8765';
async function check(){
 assert.equal(roles.length,27);
 let scripts=0;
 for(const [role,d] of roles){
  const client={rpc:async()=>({data:role==='super_admin'}),auth:{getUser:async()=>({data:{user:{id:'test'}}})},from:table=>({select(){return this},eq(field){return field==='user_id'?this:{data:table===d.scope+'_memberships'?[{role_code:role}]:[]}}})};
  assert.equal((await SMSRoutes.resolveBestRole(client)).route,d.route);
  const url=base+d.route;
  const html=await (await fetch(url)).text();
  assert(html.includes('data-sms-required-role="'+role+'"'),role);
  for(const [,src] of html.matchAll(/<script[^>]* src="([^"]+)"/g)){
   const u=new URL(src,url);
   if(u.origin!==base)continue;
   const r=await fetch(u);
   assert(r.ok&&r.headers.get('content-type').includes('javascript'),u.href);
   await r.text();scripts++;
  }
 }
 console.log(roles.length,'routes simulées vérifiées,',scripts,'scripts chargés');
}
check().catch(e=>{console.error(e);process.exitCode=1});
