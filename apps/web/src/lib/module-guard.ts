import { isModuleSubscribed } from '@sms-pro/domain';
import { requireSchoolContext } from '@/lib/school-context';
import { redirect } from 'next/navigation';

export const SCHOOL_ROUTE_MODULE_MAP: ReadonlyArray<{ prefix: string; moduleCode: string }> = [
  { prefix: '/school/students', moduleCode: 'M01' },
  { prefix: '/school/academics', moduleCode: 'M03' },
  { prefix: '/school/homework', moduleCode: 'M03' },
  { prefix: '/school/year-transition', moduleCode: 'M03' },
  { prefix: '/school/grades', moduleCode: 'M03' },
  { prefix: '/school/admissions', moduleCode: 'M02' },
  { prefix: '/school/attendance', moduleCode: 'M04' },
  { prefix: '/school/discipline', moduleCode: 'M04' },
  { prefix: '/school/finance', moduleCode: 'M05' },
  { prefix: '/school/communication', moduleCode: 'M06' },
  { prefix: '/school/logistics/transport', moduleCode: 'M07' },
  { prefix: '/school/logistics/canteen', moduleCode: 'M08' },
  { prefix: '/school/logistics/library', moduleCode: 'M09' },
  { prefix: '/school/logistics/activities', moduleCode: 'M10' },
  { prefix: '/school/logistics', moduleCode: 'M07' },
  { prefix: '/school/massar', moduleCode: 'M11' },
  { prefix: '/school/hr', moduleCode: 'M12' },
  { prefix: '/school/documents', moduleCode: 'M13' },
  { prefix: '/portal/parent', moduleCode: 'M14' },
  { prefix: '/portal/student', moduleCode: 'M14' },
  { prefix: '/portal/teacher', moduleCode: 'M03' },
];

export function resolveModuleForPath(pathname: string): string | null {
  const match = SCHOOL_ROUTE_MODULE_MAP.find((entry) => pathname === entry.prefix || pathname.startsWith(`${entry.prefix}/`));
  return match?.moduleCode ?? null;
}

export async function requireSchoolModule(moduleCode: string, selectedSchoolId?: string) {
  const ctx = await requireSchoolContext(selectedSchoolId, undefined, 'read');
  if (ctx.isPlatformAdmin) return ctx;
  if (!ctx.school || !isModuleSubscribed(ctx.school.enabled_modules, moduleCode)) {
    redirect('/school/dashboard?error=' + encodeURIComponent(`Module ${moduleCode} non souscrit`));
  }
  return ctx;
}