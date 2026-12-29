const {test,expect}=require('@playwright/test');
const {pathToFileURL}=require('url');
require('../ui/routes.js');
for(const [role,def] of Object.entries(global.SMSRoutes.ROLE_ROUTES)){
 test(role,async({page})=>{
 const email=process.env[role.toUpperCase()+'_EMAIL'],pwd=process.env[role.toUpperCase()+'_PASSWORD'];
 test.skip(!email||!pwd,'Identifiants absents');
 await page.goto(pathToFileURL(require('path').resolve('ui/login.html')).href);
 await page.fill('#email',email);await page.fill('#password',pwd);await page.click('#submit');
 await page.waitForURL('**/'+def.file);
 await expect(page.locator('html')).toHaveAttribute('data-sms-authenticated','true');
 await expect(page.locator('body')).toBeVisible();
 if(role==='owner')await expect(page.locator('[data-school]').first()).toHaveText(process.env.OWNER_SCHOOL||'DEMO1');
 if(role==='super_admin')await expect(page.locator('#app-view')).toBeVisible();
 });
}
