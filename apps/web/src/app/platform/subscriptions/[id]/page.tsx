import { Records } from '../../records';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}){
  return Records({kind:'subscriptions',id:(await params).id});
}
