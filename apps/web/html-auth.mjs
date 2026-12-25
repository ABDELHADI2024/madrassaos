// Only accepts the ephemeral Supabase CLI stack created by html-auth.
import { chromium } from '@playwright/test';
import { createClient } from '@supabase/supabase-js';
import { readFile } from 'node:fs/promises';
import { createHmac, randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';
import roles from '../../sms-pro-html/access.js';
let input='';
for await (const chunk of process.stdin) input+=chunk;
const {API_URL,ANON_KEY,SERVICE_ROLE_KEY}=JSON.parse(input);
if(API_URL!=='http://127.0.0.1:25421'||!ANON_KEY||!SERVICE_ROLE_KEY) throw Error('Expected local test stack');
const admin=createClient(API_URL,SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
const origin=API_URL+'/ui/';
const root=new URL('../../sms-pro-html/',import.meta.url);
const sdk=await readFile(new URL('./node_modules/@supabase/supabase-js/dist/umd/supabase.js',import.meta.url));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
const check=({error,data})=>{if(error) throw Error(error.code||error.name||'Supabase error');return data;};
function totp(secret){
  const bits=[...secret.replace(/=+$/,'')].map(c=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c).toString(2).padStart(5,'0')).join('');
  const key=Buffer.from(bits.match(/.{8}/g).map(b=>parseInt(b,2)));
  const counter=Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(Date.now()/30000)));
  const mac=createHmac('sha1',key).update(counter).digest();
  return String((mac.readUInt32BE(mac[19]&15)&0x7fffffff)%1000000).padStart(6,'0');
}
const sensitive=['super_admin','group_owner','group_director','group_finance','owner','director','finance'];
async function run(code,table){
  const email=code+'@example.test',password=randomUUID()+'aA7!';
  const {user}=check(await admin.auth.admin.createUser({email,password,email_confirm:true}));
  check(await admin.from(table).insert({user_id:user.id,role_code:code,status:'active'}));
  const page=await browser.newPage({viewport:{width:375,height:812}});
  page.setDefaultTimeout(12000);
  await page.route('**/*',async route=>{
    const url=route.request().url();
    if(url.startsWith(API_URL+'/auth/') || url.startsWith(API_URL+'/rest/')) return route.continue();
    if(url==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2') return route.fulfill({body:sdk,contentType:'application/javascript'});
    if(!url.startsWith(origin)) return route.abort();
    const name=url.slice(origin.length);
    if(!/^[a-z_-]+\.(html|js)$/.test(name)) return route.abort();
    let body=await readFile(new URL(name,root),'utf8');
    if(name==='config.js'||name==='supabase-client.js') body=body.replace(/SUPABASE_URL: '[^']+'/,"SUPABASE_URL: '"+API_URL+"'").replace(/SUPABASE_ANON_KEY: '[^']+'/,"SUPABASE_ANON_KEY: '"+ANON_KEY+"'");
    return route.fulfill({body,contentType:name.endsWith('.js')?'application/javascript':'text/html; charset=utf-8'});
  });
  await page.addInitScript(()=>{window.lucide={createIcons(){}};window.tailwind={};});
  const requests=[];
  page.on('response',r=>{
    const path=new URL(r.url()).pathname;
    if (path.startsWith('/auth/')||path.startsWith('/rest/')) requests.push(path.replace(/[a-f0-9-]{32,}/gi,'id')+'='+r.status());
  });
  try{
  await page.goto(origin+'login.html');
  await page.fill('#email',email);
  await page.fill('#password',password);
  const enrollment=sensitive.includes(code)?page.waitForResponse(r=>new URL(r.url()).pathname==='/auth/v1/factors' && r.request().method()==='POST'):null;
  await page.click('#access button');
  if(enrollment){
    const {totp:factor}=await (await enrollment).json();
    if(!factor?.secret) throw Error('Enrollment failed');
    await page.waitForSelector('#otp');
    if(Date.now()%30000>27500) await new Promise(resolve=>setTimeout(resolve,2600));
    await page.fill('#otp',totp(factor.secret));
    await page.click('#mfa button');
  }
  await page.waitForURL(origin+code+'.html');
  const logout=page.locator('body > button').filter({hasText:'Se déconnecter'}).last();
  await logout.waitFor();
  const own=await page.evaluate(async table=>{
    const result=await window.SMS.client.from(table).select('role_code');
    return result.data?.map(r=>r.role_code);
  },table);
  assert.deepEqual(own,[code]);
  if(code==='super_admin'){
    assert.equal(await page.textContent('#kpi-trials'),'1');
    assert.equal(await page.textContent('#kpi-tickets'),'1');
    await page.click('#nav-schools');
    await page.click('#schools-list summary');
    page.on('dialog',dialog=>dialog.accept());
    const toggle=page.locator('[data-module="ACA-STU"]');
    for(const enabled of [true,false]){
      const refresh=page.waitForResponse(r=>r.url().includes('/rest/v1/audit_logs?'));
      await toggle.click();
      await refresh;
      assert.equal(await toggle.isChecked(),enabled);
      const saved=check(await admin.from('schools').select('active_modules').eq('id',1).single());
      assert.equal(saved.active_modules.includes('ACA-STU'),enabled);
    }
    assert.equal(check(await admin.from('audit_logs').select('id').eq('action','toggle_module')).length,2);
    console.log('PASS INT2 toggle on/off and audit, INT1 dashboard counts');
  }
  if(code==='teacher'){
    check(await admin.from(table).update({status:'suspended'}).eq('user_id',user.id));
    await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
    await page.waitForURL(origin+'login.html');
    await page.waitForSelector('#notice:has-text("Aucune affectation")');
    await page.click('#exit');
  } else if(code==='parent'){
    check(await admin.from(table).insert({user_id:user.id,role_code:'teacher',status:'active'}));
    await page.reload();
    const picker=page.getByLabel('Mes rôles');
    await picker.waitFor();
    assert.equal(await picker.locator('option').count(),2);
    await picker.selectOption({index:0});
    await page.waitForURL(origin+'teacher.html');
    await logout.waitFor();
    check(await admin.from(table).update({status:'suspended'}).eq('user_id',user.id).eq('role_code','teacher'));
    await page.evaluate(()=>window.dispatchEvent(new Event('focus')));
    await page.waitForURL(origin+'parent.html');
    await logout.waitFor();
    assert.equal(await picker.count(),0);
    await logout.click();
    console.log('PASS multi-role parent + teacher, targeted withdrawal on focus');
  }else await logout.click();
  await page.waitForURL(origin+'login.html');
  await page.waitForSelector('#access button:enabled');
  }catch(error){
    console.error('HTTP status',code,requests.join(' '));
    throw error;
  } finally {await page.close();}
  console.log('PASS',code,sensitive.includes(code)?'MFA':'password');
}
try{
  const errors=[];
  for(const scope of ['school','group','platform']){
    for(const code of roles[scope]){
      try {await run(code,scope+'_memberships');}
      catch(err){console.error('FAIL',code,err.name,err.message.split('\n')[0].slice(0,110));errors.push(code);if(errors.length>=3) throw Error('Repeated failures');}
    }
  }
  assert.deepEqual(errors,[]);
  assert.equal(roles.platform.length+roles.group.length+roles.school.length,27);
}finally{await browser.close();}
