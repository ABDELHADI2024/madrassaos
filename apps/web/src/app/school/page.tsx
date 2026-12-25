import { redirect } from 'next/navigation';

export default async function SchoolPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; year?: string }>;
}) {
  const { school, year } = await searchParams;
  const query = new URLSearchParams();
  if (school) query.set('school', school);
  if (year) query.set('year', year);
  const suffix = query.toString();
  redirect(`/school/dashboard${suffix ? `?${suffix}` : ''}`);
}



