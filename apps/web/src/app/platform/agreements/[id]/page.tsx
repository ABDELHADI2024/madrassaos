import { Records } from '../../records';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}){
  return Records({kind:'agreements',id:(await params).id});
}
