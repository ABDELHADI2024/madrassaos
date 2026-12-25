// Chromium smoke test with isolated Supabase doubles. No live requests.
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
try {
  const page = await browser.newPage({ viewport:{width:375,height:812} });
  page.setDefaultTimeout(8000);
  const origin = 'https://sms.test/';
  await page.route('**/*',async route=>{
    const url = route.request().url();
    if (!url.startsWith(origin)) return route.abort();
    const name = url.slice(origin.length);
    if (!/^[a-z_-]+\.(html|js)$/.test(name)) return route.abort();
    const body = await readFile(new URL('../../sms-pro-html/'+name,import.meta.url));
    return route.fulfill({body,contentType:name.endsWith('.js')?'application/javascript':'text/html; charset=utf-8'});
  });
  await page.addInitScript(()=>{
    window.lucide={createIcons(){}};
    window.tailwind={};
    window.supabase={createClient:()=>({
      auth:{
        onAuthStateChange(){},
        getSession:()=>({data:{session:localStorage.user}}),
        getUser:()=>({data:localStorage.user?{user:{id:'u'}}:null}),
        signInWithPassword:({password})=>password==='ok'?{data:localStorage.user='u'}:{error:true},
        signOut:()=>{localStorage.clear();return {};},
        mfa:{
          getAuthenticatorAssuranceLevel:()=>({data:{currentLevel:localStorage.level||'aal1'}}),
          listFactors:()=>({data:{totp:[{status:'verified',id:'test'}]}}),
          challengeAndVerify:()=>({data:localStorage.level='aal2'})
        }
      },
      from:table=>({
        select(){return this;},eq(){return this;},
        order(){return {data:table==='school_memberships'?[{role_code:localStorage.role||'teacher',status:'active',school_id:'s',schools:{status:'active'}}]:[]};}
      })
    })};
  });
  const submit = async password=>{
    await page.fill('#email','demo@example.invalid');
    await page.fill('#password',password);
    await page.click('#access button');
  };
  await page.goto(origin+'index.html');
  await page.waitForURL('**/login.html');
  await submit('bad');
  await page.waitForSelector('#notice:has-text("impossible")');
  await submit('ok');
  await page.waitForURL('**/teacher.html');
  const logout = page.locator('body > button').filter({hasText:'Se déconnecter'}).last();
  await logout.waitFor();
  await page.goto(origin+'owner.html');
  await page.waitForURL('**/teacher.html');
  await logout.click();
  await page.waitForURL('**/login.html');
  await page.evaluate(()=>{localStorage.role='director';});
  await submit('ok');
  await page.fill('#otp','123456');
  await page.click('#mfa button');
  await page.waitForURL('**/director.html');
  await logout.waitFor();
  assert.equal(await page.evaluate(()=>localStorage.level),'aal2');
  console.log('PASS HTML Chromium 375px: bad credentials, teacher, wrong role, logout, director MFA (simulated)');
} finally {
  await browser.close();
}
