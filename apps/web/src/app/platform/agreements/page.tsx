import { Records,type Filters } from '../records';
export const dynamic='force-dynamic';
export default async function Page({searchParams}:{searchParams:Promise<Filters>}){
  return Records({kind:'agreements',filters:await searchParams});
}
