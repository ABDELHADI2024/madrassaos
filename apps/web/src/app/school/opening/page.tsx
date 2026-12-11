import { OpeningScreen } from './screen';

export default async function SchoolOpeningPage({ searchParams }: {
  searchParams: Promise<{ school?: string; error?: string }>;
}) {
  return <OpeningScreen {...await searchParams} />;
}
