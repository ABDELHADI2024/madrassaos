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
  const session = await getSessionView();
  return (
    <html lang="fr" dir="ltr">
      <body>
        <AppProvider>
          <AppShell session={session}>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
