// Optional local preview server; run npm run build && npm run preview.
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'dist');
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',xml:'application/xml',txt:'text/plain'};
http.createServer((req,res)=>{
 const pathname=decodeURI((req.url||'/').split('?')[0]);
 const relative=pathname.replace(/^\/+/, '');
 let file=path.resolve(root,relative);
 if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);return res.end('Forbidden');}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)){res.writeHead(404);return res.end('Not found');}
 res.setHeader('Content-Type',types[path.extname(file).slice(1)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
}).listen(4173,()=>console.log('Preview: http://localhost:4173'));
