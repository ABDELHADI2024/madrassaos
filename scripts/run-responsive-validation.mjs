import { chromium } from 'playwright';
import * as fs from 'fs';
import * as path from 'path';

const rootDir = 'C:\\Users\\A\\Downloads\\SMS-PRO-V5-ULTRA-CORRECTIF';
const envTestLocalPath = path.join(rootDir, 'apps', 'web', '.env.test.local');
const screenshotsDir = path.join(rootDir, 'apps', 'web', 'reports', 'V5', 'screenshots', 'validation-responsive');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

function parseEnv(filePath) {
  const result = {};
  if (!fs.existsSync(filePath)) return result;
  const content = fs.readFileSync(filePath, 'utf-8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
      const idx = trimmed.indexOf('=');
      const key = trimmed.slice(0, idx).trim();
      const val = trimmed.slice(idx + 1).trim();
      result[key] = val;
    }
  }
  return result;
}

const VIEWPORTS = [
  { width: 320, height: 568, name: '320x568' },
  { width: 360, height: 800, name: '360x800' },
  { width: 390, height: 844, name: '390x844' },
  { width: 430, height: 932, name: '430x932' },
  { width: 768, height: 1024, name: '768x1024' },
  { width: 1366, height: 768, name: '1366x768' },
  { width: 1440, height: 900, name: '1440x900' },
];

async function runValidation() {
  const envTestLocal = parseEnv(envTestLocalPath);
  const email = envTestLocal.E2E_OWNER_EMAIL || '';
  const password = envTestLocal.E2E_OWNER_PASSWORD || '';

  const browser = await chromium.launch({ headless: true });
  const results = [];

  console.log('Authentification...');
  const authContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const authPage = await authContext.newPage();
  await authPage.goto('http://localhost:3000/auth/login', { waitUntil: 'networkidle' });
  await authPage.waitForTimeout(1000);
  await authPage.fill('input[id="login-email"]', email);
  await authPage.fill('input[id="login-password"]', password);
  await authPage.click('button[type="submit"]');
  await authPage.waitForURL(url => url.toString().includes('/school/dashboard'), { timeout: 30000 });
  await authPage.waitForLoadState('networkidle');

  const storageState = await authContext.storageState();
  await authContext.close();

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      storageState
    });
    const page = await context.newPage();

    // 1. Français (LTR)
    await page.goto('http://localhost:3000/school/dashboard', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    const frButton = page.locator('header button:text-is("fr")');
    if (await frButton.isVisible()) {
      await frButton.click();
      await page.waitForTimeout(300);
    }

    const measFR = await page.evaluate((vpWidth) => {
      const winW = window.innerWidth;
      const docW = document.documentElement.scrollWidth;
      const bodyW = document.body.scrollWidth;
      const overflow = Math.max(0, Math.max(docW, bodyW) - winW);

      const navUsable = document.querySelector('header') !== null;
      const essentialVisible = document.querySelector('h1') !== null;

      return {
        winW,
        docW,
        bodyW,
        overflow,
        status: overflow <= 1 ? 'PASS' : 'FAIL',
        navUsable,
        essentialVisible
      };
    }, vp.width);

    const shotFR = path.join(screenshotsDir, `dashboard-${vp.name}-fr-after.png`);
    await page.screenshot({ path: shotFR, fullPage: true });

    // 2. Arabe (RTL)
    const arButton = page.locator('header button:text-is("ar")');
    if (await arButton.isVisible()) {
      await arButton.click();
      await page.waitForTimeout(400);
    }

    const measAR = await page.evaluate((vpWidth) => {
      const winW = window.innerWidth;
      const docW = document.documentElement.scrollWidth;
      const bodyW = document.body.scrollWidth;
      const dir = document.documentElement.getAttribute('dir') || 'ltr';
      const overflow = Math.max(0, Math.max(docW, bodyW) - winW);

      const navUsable = document.querySelector('header') !== null;
      const essentialVisible = document.querySelector('h1') !== null;

      return {
        winW,
        docW,
        bodyW,
        dir,
        overflow,
        status: overflow <= 1 ? 'PASS' : 'FAIL',
        navUsable,
        essentialVisible
      };
    }, vp.width);

    const shotAR = path.join(screenshotsDir, `dashboard-${vp.name}-ar-after.png`);
    await page.screenshot({ path: shotAR, fullPage: true });

    // 3. Test Drawer Mobile si mobile/tablette (< 1024px)
    let drawerResult = null;
    if (vp.width < 1024) {
      const menuBtn = page.locator('button[aria-label="Open menu"]');
      if (await menuBtn.isVisible()) {
        await menuBtn.click();
        await page.waitForTimeout(300);
        const drawerMeas = await page.evaluate((vpWidth) => {
          const docW = document.documentElement.scrollWidth;
          const bodyW = document.body.scrollWidth;
          return {
            docW,
            bodyW,
            overflow: Math.max(0, Math.max(docW, bodyW) - vpWidth),
            status: (Math.max(docW, bodyW) - vpWidth) <= 1 ? 'PASS' : 'FAIL'
          };
        }, vp.width);
        drawerResult = drawerMeas;

        const closeBtn = page.locator('button[aria-label="Close menu"]');
        if (await closeBtn.isVisible()) {
          await closeBtn.click();
          await page.waitForTimeout(200);
        }
      }
    }

    results.push({
      viewport: vp.name,
      dimensions: `${vp.width} × ${vp.height}`,
      FR: measFR,
      AR: measAR,
      drawer: drawerResult,
      screenshots: {
        fr: `dashboard-${vp.name}-fr-after.png`,
        ar: `dashboard-${vp.name}-ar-after.png`
      }
    });

    console.log(`[${vp.name}] FR: docW=${measFR.docW} overflow=${measFR.overflow}px (${measFR.status}) | AR (RTL): docW=${measAR.docW} overflow=${measAR.overflow}px (${measAR.status}) | Drawer: ${drawerResult ? drawerResult.status : 'N/A'}`);

    await context.close();
  }

  await browser.close();

  const reportDataPath = path.join(rootDir, 'apps', 'web', 'reports', 'V5', 'responsive-results.json');
  fs.writeFileSync(reportDataPath, JSON.stringify(results, null, 2));
  console.log('Résultats enregistrés :', reportDataPath);
}

runValidation().catch(err => {
  console.error('ERROR:', err);
  process.exit(1);
});
