import { test, expect, type Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const SCREENSHOT_DIR = path.join(__dirname, '..', 'reports', 'V5', 'screenshots');

const resolutions = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const locales = ['fr', 'ar', 'en'];

async function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function captureScreenshot(page: Page, category: string, name: string, viewportName: string) {
  const dir = path.join(SCREENSHOT_DIR, category, viewportName);
  await ensureDir(dir);
  const filePath = path.join(dir, `${name}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  console.log(`Captured: ${category}/${viewportName}/${name}.png`);
  return filePath;
}

async function captureAtViewport(page: Page, viewportName: string, width: number, height: number, category: string, name: string, url: string) {
  await page.setViewportSize({ width, height });
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);
  await captureScreenshot(page, category, name, viewportName);
}

test.describe('Public Site', () => {
  for (const vp of resolutions) {
    test(`Homepage - ${vp.name}`, async ({ page }) => {
      await captureAtViewport(page, vp.name, vp.width, vp.height, 'public', 'homepage', '/');
    });
  }
});

test.describe('Public Site - RTL', () => {
  for (const vp of resolutions) {
    test(`Homepage RTL - ${vp.name}`, async ({ page }) => {
      await captureAtViewport(page, vp.name, vp.width, vp.height, 'rtl', 'homepage', '/?locale=ar');
    });
  }
});

test.describe('Authentication', () => {
  for (const vp of resolutions) {
    test(`Login page - ${vp.name}`, async ({ page }) => {
      await captureAtViewport(page, vp.name, vp.width, vp.height, 'auth', 'login', '/auth/login');
    });

    for (const locale of locales) {
      test(`Login page - ${locale} - ${vp.name}`, async ({ page }) => {
        await captureAtViewport(page, vp.name, vp.width, vp.height, 'auth', `login-${locale}`, `/auth/login?locale=${locale}`);
      });
    }
  }
});

const authenticatedRoutes = [
  { path: '/school/workspace', name: 'workspace', category: 'dashboard' },
  { path: '/school/dashboard', name: 'dashboard', category: 'dashboard' },
  { path: '/school/academics', name: 'academics', category: 'modules' },
  { path: '/school/academics/classes', name: 'classes', category: 'modules' },
  { path: '/school/academics/timetable', name: 'timetable', category: 'modules' },
  { path: '/school/academics/subjects', name: 'subjects', category: 'modules' },
  { path: '/school/academics/evaluations', name: 'evaluations', category: 'modules' },
  { path: '/school/academics/competencies', name: 'competencies', category: 'modules' },
  { path: '/school/academics/years', name: 'years', category: 'modules' },
  { path: '/school/attendance', name: 'attendance', category: 'modules' },
  { path: '/school/homework', name: 'homework', category: 'modules' },
  { path: '/school/grades', name: 'grades', category: 'modules' },
  { path: '/school/finance', name: 'finance', category: 'modules' },
  { path: '/school/finance/fees', name: 'fees', category: 'modules' },
  { path: '/school/finance/invoices', name: 'invoices', category: 'modules' },
  { path: '/school/finance/payments', name: 'payments', category: 'modules' },
  { path: '/school/finance/cash', name: 'cash', category: 'modules' },
  { path: '/school/finance/expenses', name: 'expenses', category: 'modules' },
  { path: '/school/admissions', name: 'admissions', category: 'modules' },
  { path: '/school/communication', name: 'communication', category: 'modules' },
  { path: '/school/communication/messages', name: 'messages', category: 'modules' },
  { path: '/school/communication/notifications', name: 'notifications', category: 'modules' },
  { path: '/school/communication/tasks', name: 'tasks', category: 'modules' },
  { path: '/school/governance', name: 'governance', category: 'modules' },
  { path: '/school/governance/roles', name: 'roles', category: 'modules' },
  { path: '/school/governance/memberships', name: 'memberships', category: 'modules' },
  { path: '/school/governance/delegations', name: 'delegations', category: 'modules' },
  { path: '/school/governance/approvals', name: 'approvals', category: 'modules' },
  { path: '/school/logistics', name: 'logistics', category: 'modules' },
  { path: '/school/logistics/transport', name: 'transport', category: 'modules' },
  { path: '/school/logistics/canteen', name: 'canteen', category: 'modules' },
  { path: '/school/logistics/library', name: 'library', category: 'modules' },
  { path: '/school/logistics/activities', name: 'activities', category: 'modules' },
  { path: '/school/hr', name: 'hr', category: 'modules' },
  { path: '/school/hr/employees', name: 'employees', category: 'modules' },
  { path: '/school/hr/leaves', name: 'leaves', category: 'modules' },
  { path: '/school/discipline', name: 'discipline', category: 'modules' },
  { path: '/school/documents', name: 'documents', category: 'modules' },
  { path: '/school/massar', name: 'massar', category: 'modules' },
  { path: '/school/settings/branding', name: 'branding', category: 'modules' },
  { path: '/school/catalog', name: 'catalog', category: 'modules' },
  { path: '/school/year-transition', name: 'year-transition', category: 'modules' },
  { path: '/portal/teacher', name: 'teacher-portal', category: 'dashboard' },
  { path: '/portal/parent', name: 'parent-portal', category: 'dashboard' },
  { path: '/portal/student', name: 'student-portal', category: 'dashboard' },
  { path: '/group', name: 'group', category: 'dashboard' },
  { path: '/platform', name: 'platform', category: 'dashboard' },
];

test.describe('Authenticated Routes (redirect to login)', () => {
  for (const vp of resolutions) {
    for (const route of authenticatedRoutes) {
      test(`${route.name} - ${vp.name} (redirect)`, async ({ page }) => {
        await captureAtViewport(page, vp.name, vp.width, vp.height, route.category, `${route.name}-redirect`, route.path);
      });
    }
  }
});

test.describe('Mobile-specific', () => {
  test('Homepage mobile navigation', async ({ page }) => {
    const vp = resolutions.find(r => r.name === 'mobile')!;
    await captureAtViewport(page, 'mobile', vp.width, vp.height, 'mobile', 'homepage', '/');
  });

  test('Login mobile', async ({ page }) => {
    const vp = resolutions.find(r => r.name === 'mobile')!;
    await captureAtViewport(page, 'mobile', vp.width, vp.height, 'mobile', 'login', '/auth/login');
  });
});

test.describe('Error States', () => {
  for (const vp of resolutions) {
    test(`404 page - ${vp.name}`, async ({ page }) => {
      await captureAtViewport(page, vp.name, vp.width, vp.height, 'public', '404', '/nonexistent-page');
    });
  }
});