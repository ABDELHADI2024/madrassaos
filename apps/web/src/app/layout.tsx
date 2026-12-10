import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import './globals.css';
import { getSessionView } from '@/lib/session-view';
import { AppProvider } from '@/components/app-provider';
import { AppShell } from '@/components/app-shell';

export const metadata: Metadata = {
  title: 'MadrassaOS · Horizon',
  description: 'Plateforme SaaS multi-établissements de gestion scolaire',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const savedLocale = (await cookies()).get('madrassa_locale')?.value;
  const locale = savedLocale === 'ar' || savedLocale === 'en' ? savedLocale : 'fr';
  const session = await getSessionView();
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body>
        <AppProvider initialLocale={locale}>
          <AppShell session={session}>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
