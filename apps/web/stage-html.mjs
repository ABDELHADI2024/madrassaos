// Ship the HTML version tested with Supabase Auth alongside the installed school's UI.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
const src = new URL('../../sms-pro-html/',import.meta.url);
const out = new URL('./public/recette/',import.meta.url);
await mkdir(out,{recursive:true});
const config=await readFile(new URL('./public/sms/config.js',import.meta.url),'utf8');
const key=config.match(/SUPABASE_ANON_KEY: '(sb_publishable_[^']+)'/)?.[1];
if (!key) throw Error('Missing public HTML client configuration');
for (const name of await readdir(src)) {
  if (!/^[a-z_]+\.html$/.test(name) && !['access.js','config.js','supabase-client.js'].includes(name)) continue;
  let data=await readFile(new URL(name,src),'utf8');
  if(name==='config.js') data=config;
  if(name==='supabase-client.js') data=data.replace(/SUPABASE_ANON_KEY: '[^']+'/, "SUPABASE_ANON_KEY: '"+key+"'");
  await writeFile(new URL(name,out),data);
}
