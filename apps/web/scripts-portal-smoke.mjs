import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try {
 for(const width of [375,1440]){
  const page=await browser.newPage({viewport:{width,height:850}});
  await page.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:3000'?route.continue():route.abort());
  for(const path of ['/auth/continue','/platform','/platform/schools','/group','/school/dashboard','/portal/teacher','/portal/student','/portal/parent','/portal/parent/bulletins','/portal/parent/transport','/portal/parent/cantine','/portal/student/timetable','/portal/student/library','/portal/student/assignments']){
    await page.goto('http://127.0.0.1:3000'+path);
    assert.equal(new URL(page.url()).pathname,'/auth/login');
    await page.locator('#login-email').waitFor({timeout:5000});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log('PASS login',width,path);
  }
  await page.locator('#login-email').focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.id),'login-password');
  console.log('PASS keyboard',width);
  if(process.env.SMS_SCREEN_DIR) await page.screenshot({path:process.env.SMS_SCREEN_DIR+'/login-'+width+'.png',fullPage:true});
  await page.close();
 }
} finally { await browser.close(); }
