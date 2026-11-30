import type { SchoolBranding } from '@sms-pro/types';

export const DEFAULT_BRANDING: SchoolBranding = {
  officialName: 'MadrassaOS',
  commercialName: 'MadrassaOS SaaS',
  logoUrl: null,
  bannerUrl: null,
  primaryColor: '#0F4C81',
  secondaryColor: '#0F172A',
  accentColor: '#10B981',
  countryCode: 'MA',
  currencyCode: 'MAD',
  timezone: 'Africa/Casablanca',
};

export function buildTenantCssVariables(branding: Partial<SchoolBranding>): Record<string, string> {
  return {
    '--sms-primary': branding.primaryColor ?? DEFAULT_BRANDING.primaryColor,
    '--sms-secondary': branding.secondaryColor ?? DEFAULT_BRANDING.secondaryColor,
    '--sms-accent': branding.accentColor ?? DEFAULT_BRANDING.accentColor,
  };
}
