import { isModuleSubscribed } from '@sms-pro/domain';
import { requireSchoolContext } from '@/lib/school-context';
import { redirect } from 'next/navigation';

export const SCHOOL_ROUTE_MODULE_MAP: ReadonlyArray<{ prefix: string; moduleCode: string }> = [
  { prefix: '/school/academics', moduleCode: 'M03' },
  { prefix: '/school/homework', moduleCode: 'M03' },
  { prefix: '/school/year-transition', moduleCode: 'M03' },
  { prefix: '/school/admissions', moduleCode: 'M04' },
  { prefix: '/school/attendance', moduleCode: 'M05' },
  { prefix: '/school/discipline', moduleCode: 'M05' },
  { prefix: '/school/grades', moduleCode: 'M06' },
  { prefix: '/school/finance', moduleCode: 'M07' },
  { prefix: '/school/hr', moduleCode: 'M08' },
  { prefix: '/school/logistics', moduleCode: 'M09' },
  { prefix: '/school/communication', moduleCode: 'M10' },
  { prefix: '/school/documents', moduleCode: 'M11' },
  { prefix: '/school/massar', moduleCode: 'M12' },
];

export function resolveModuleForPath(pathname: string): string | null {
  const match = SCHOOL_ROUTE_MODULE_MAP.find((entry) => pathname === entry.prefix || pathname.startsWith(`${entry.prefix}/`));
  return match?.moduleCode ?? null;
}

export async function requireSchoolModule(moduleCode: string, selectedSchoolId?: string) {
  const ctx = await requireSchoolContext(selectedSchoolId);
  if (ctx.isPlatformAdmin) return ctx;
  if (!ctx.school || !isModuleSubscribed(ctx.school.enabled_modules, moduleCode)) {
    redirect('/school/dashboard?error=' + encodeURIComponent(`Module ${moduleCode} non souscrit`));
  }
  return ctx;
}
