import type { MobileUserContext } from './types';

export function isAdminOnlyMobileAccount(
  context: Pick<MobileUserContext, 'isPlatformAdmin' | 'rolesBySchool'>
): boolean {
  const roles = Object.values(context.rolesBySchool).flat();
  const hasMobileRole = roles.some((role) => role !== 'staff');
  const hasAdministrativeRole = roles.includes('staff');

  return !hasMobileRole && (context.isPlatformAdmin || hasAdministrativeRole);
}
