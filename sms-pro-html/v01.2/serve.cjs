const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const base=path.join(__dirname,'ui'),origin='127.0.0.1:8765';
const routes=new Map(require('./ui/vercel.json').rewrites.map(r=>[r.source,r.destination]));
const server=http.createServer((req,res)=>{
 const url=req.url.split('?')[0]; const file=(routes.get(url)||url).slice(1)||'login.html';
 if(req.headers.host!==origin||!/^[-a-z0-9_]+\.(html|js)$/.test(file)){res.writeHead(404);return res.end()}
 fs.readFile(path.join(base,file),(err,data)=>{
 if(err){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':(file.endsWith('.js')?'text/javascript':'text/html')+'; charset=utf-8','Cache-Control':'no-store'});res.end(data)
 })
});
server.on('error',()=>{console.error('Port 8765 indisponible. Fermez la premiere fenetre SMS PRO puis relancez.');process.exitCode=1});
server.listen(8765,'127.0.0.1',()=>{
 console.log('SMS PRO http://'+origin+'/login.html - Gardez cette fenetre ouverte. Ctrl+C pour quitter.');
 if(process.platform==='win32')require('node:child_process').spawn('explorer.exe',['http://'+origin+'/login.html']);
});
