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

/**
 * Horizon Premium — Design tokens (palette, typographie, espacements, rayons, ombres).
 * Ces valeurs sont les defaults ; elles peuvent être surchargées par le branding tenant.
 */
export const HORIZON_TOKENS = {
  // --- Couleurs (palette sémantique) ---
  ink: '#10243a',
  inkSoft: '#334155',
  inkMuted: '#64748b',
  line: '#dce4ed',
  lineSoft: '#f1f5f9',
  bg: '#f4f7fb',
  bgElevated: '#ffffff',
  primary: '#087f78',
  primaryHover: '#075b56',
  primarySoft: '#e8f5f1',
  accent: '#10b981',
  accentSoft: '#ecfdf5',
  danger: '#dc2626',
  dangerSoft: '#fef2f2',
  warning: '#d97706',
  warningSoft: '#fffbeb',
  success: '#059669',
  successSoft: '#f0fdf4',

  // --- Typographie ---
  fontSans:
    'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
  fontArabic:
    '"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif',
  fontMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',

  // --- Espacements (échelle 4px) ---
  space: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
  },

  // --- Rayons de bordure ---
  radius: {
    sm: '0.375rem',  // 6px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
    '2xl': '1.5rem', // 24px
    full: '9999px',
  },

  // --- Ombres ---
  shadow: {
    sm: '0 1px 2px 0 rgb(16 36 58 / 0.06)',
    md: '0 4px 18px -8px rgb(16 36 58 / 0.08)',
    lg: '0 12px 36px -24px rgb(16 36 58 / 0.12)',
    xl: '0 24px 64px -32px rgb(16 36 58 / 0.16)',
  },

  // --- Transitions ---
  transition: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

/**
 * Construit les variables CSS tenant à partir du branding + tokens Horizon.
 */
export function buildHorizonCssVariables(branding: Partial<SchoolBranding>): Record<string, string> {
  return {
    '--sms-primary': branding.primaryColor ?? DEFAULT_BRANDING.primaryColor,
    '--sms-secondary': branding.secondaryColor ?? DEFAULT_BRANDING.secondaryColor,
    '--sms-accent': branding.accentColor ?? DEFAULT_BRANDING.accentColor,
    '--horizon-ink': HORIZON_TOKENS.ink,
    '--horizon-ink-soft': HORIZON_TOKENS.inkSoft,
    '--horizon-ink-muted': HORIZON_TOKENS.inkMuted,
    '--horizon-line': HORIZON_TOKENS.line,
    '--horizon-line-soft': HORIZON_TOKENS.lineSoft,
    '--horizon-bg': HORIZON_TOKENS.bg,
    '--horizon-bg-elevated': HORIZON_TOKENS.bgElevated,
    '--horizon-primary': HORIZON_TOKENS.primary,
    '--horizon-primary-hover': HORIZON_TOKENS.primaryHover,
    '--horizon-primary-soft': HORIZON_TOKENS.primarySoft,
    '--horizon-accent': HORIZON_TOKENS.accent,
    '--horizon-accent-soft': HORIZON_TOKENS.accentSoft,
    '--horizon-danger': HORIZON_TOKENS.danger,
    '--horizon-danger-soft': HORIZON_TOKENS.dangerSoft,
    '--horizon-warning': HORIZON_TOKENS.warning,
    '--horizon-warning-soft': HORIZON_TOKENS.warningSoft,
    '--horizon-success': HORIZON_TOKENS.success,
    '--horizon-success-soft': HORIZON_TOKENS.successSoft,
    '--horizon-radius-sm': HORIZON_TOKENS.radius.sm,
    '--horizon-radius-md': HORIZON_TOKENS.radius.md,
    '--horizon-radius-lg': HORIZON_TOKENS.radius.lg,
    '--horizon-radius-xl': HORIZON_TOKENS.radius.xl,
    '--horizon-radius-2xl': HORIZON_TOKENS.radius['2xl'],
    '--horizon-radius-full': HORIZON_TOKENS.radius.full,
    '--horizon-shadow-sm': HORIZON_TOKENS.shadow.sm,
    '--horizon-shadow-md': HORIZON_TOKENS.shadow.md,
    '--horizon-shadow-lg': HORIZON_TOKENS.shadow.lg,
    '--horizon-shadow-xl': HORIZON_TOKENS.shadow.xl,
    '--horizon-transition-fast': HORIZON_TOKENS.transition.fast,
    '--horizon-transition-normal': HORIZON_TOKENS.transition.normal,
    '--horizon-transition-slow': HORIZON_TOKENS.transition.slow,
  };
}
