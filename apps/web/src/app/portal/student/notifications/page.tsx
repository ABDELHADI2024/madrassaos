import { PortalView, type PortalSearch } from '../../portal-view';

export const dynamic = 'force-dynamic';

export default async function Page({searchParams}: {searchParams: Promise<PortalSearch>}) {
  return PortalView({role: 'student', view: 'notifications', query: await searchParams});
}
