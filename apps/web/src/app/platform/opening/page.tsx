import { OpeningScreen } from '@/app/school/opening/screen';

export default async function PlatformOpeningPage({ searchParams }: {
  searchParams: Promise<{ school?: string; error?: string }>;
}) {
  return <OpeningScreen {...await searchParams} platform />;
}
