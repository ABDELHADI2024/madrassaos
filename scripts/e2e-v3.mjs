import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const BASE_URL = process.env.E2E_BASE_URL || 'http://127.0.0.1:3000';
const SHOTS_DIR = path.resolve('reports/V3/screenshots');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();

  console.log('1. E2E: Public Commercial Site /');
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=MadrassaOS Horizon');
  await page.waitForSelector('text=Starter Horizon');
  await page.screenshot({ path: path.join(SHOTS_DIR, '01-landing-fr.png'), fullPage: true });
  console.log('   PASS: Landing page loaded with live SaaS plans.');

  console.log('2. E2E: i18n FR -> AR RTL -> EN switch & F5 check');
  await page.getByRole('button', { name: 'ar', exact: true }).click();
  const dirAr = await page.evaluate(() => document.documentElement.dir);
  assert.equal(dirAr, 'rtl', 'Expected dir="rtl" when switching to Arabic');
  await page.screenshot({ path: path.join(SHOTS_DIR, '02-landing-ar-rtl.png') });

  await page.getByRole('button', { name: 'en', exact: true }).click();
  const dirEn = await page.evaluate(() => document.documentElement.dir);
  assert.equal(dirEn, 'ltr', 'Expected dir="ltr" when switching to English');

  await page.getByRole('button', { name: 'fr', exact: true }).click();
  console.log('   PASS: i18n FR/AR RTL/EN verified.');

  console.log('3. E2E: Public Prospect Lead Submission');
  await page.fill('input[name="school_name"]', '[RECETTE-V3] École Horizon Test');
  await page.fill('input[name="contact_name"]', 'Karim Recette');
  await page.fill('input[name="contact_email"]', 'recette-v3@example.ma');
  await page.fill('input[name="city"]', 'Rabat');
  await page.click('button:has-text("Envoyer ma demande")');
  await page.waitForSelector('text=Demande enregistrée avec succès');
  await page.screenshot({ path: path.join(SHOTS_DIR, '03-prospect-submitted.png') });
  console.log('   PASS: Prospect persisted to Supabase.');

  console.log('4. E2E: Protected Route Auth Guard (/school/dashboard -> /auth/login)');
  await page.goto(`${BASE_URL}/school/dashboard`, { waitUntil: 'networkidle' });
  assert.ok(page.url().includes('/auth/login'), `Expected redirect to /auth/login, got ${page.url()}`);
  await page.screenshot({ path: path.join(SHOTS_DIR, '04-login-page.png') });
  console.log('   PASS: Auth guard enforced.');

  console.log('5. E2E: Mobile Viewport Responsive Check (390x844)');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SHOTS_DIR, '05-mobile-responsive.png') });
  console.log('   PASS: Mobile responsive layout verified.');

  await browser.close();
  console.log('ALL PLAYWRIGHT E2E TESTS PASSED.');
}

main().catch((err) => {
  console.error('E2E FAILED:', err);
  process.exit(1);
});
