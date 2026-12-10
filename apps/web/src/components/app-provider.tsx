'use client';

import * as React from 'react';
import type { Locale, SchoolBranding } from '@sms-pro/types';
import { getDictionary, getDirection, type TranslationDictionary } from '@sms-pro/i18n';
import { buildTenantCssVariables, DEFAULT_BRANDING } from '@sms-pro/ui';
import { ToastProvider } from '@sms-pro/ui';

interface AppContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  dir: 'ltr' | 'rtl';
  t: TranslationDictionary;
  branding: SchoolBranding;
  setBranding: (b: SchoolBranding) => void;
  activeRoleLabel: string;
  setActiveRoleLabel: (r: string) => void;
}

const AppContext = React.createContext<AppContextValue | null>(null);

export function AppProvider({ children, initialLocale = 'fr' }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = React.useState<Locale>(initialLocale);
  const [branding, setBranding] = React.useState<SchoolBranding>(DEFAULT_BRANDING);
  const [activeRoleLabel, setActiveRoleLabel] = React.useState<string>('');

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof document !== 'undefined') {
      document.cookie = `madrassa_locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
      document.documentElement.lang = next;
      document.documentElement.dir = getDirection(next);
    }
  }, []);

  React.useEffect(() => {
    const vars = buildTenantCssVariables(branding);
    for (const [k, v] of Object.entries(vars)) {
      document.documentElement.style.setProperty(k, v);
    }
  }, [branding]);

  const value: AppContextValue = {
    locale,
    setLocale,
    dir: getDirection(locale),
    t: getDictionary(locale),
    branding,
    setBranding,
    activeRoleLabel,
    setActiveRoleLabel,
  };

  return (
    <AppContext.Provider value={value}>
      <ToastProvider>
        {children}
      </ToastProvider>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}