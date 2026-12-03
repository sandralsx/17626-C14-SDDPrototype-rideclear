import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const html=`<!doctype html><meta charset="utf-8"><title>V2 baseline: verified nested viewports</title><style>body{font:16px Arial;margin:16px}main{display:flex;gap:24px;align-items:flex-start}iframe{display:block;border:1px solid #777;height:780px}h1{font-size:24px}h2{font-size:18px}pre{white-space:pre-wrap;font:16px monospace}</style><h1>Unchanged V2 source: reflow baseline</h1><p>Nested browsing contexts provide actual CSS widths. This checks reflow, not physical phones or browser zoom.</p><button id="measure">Refresh measured widths</button><pre id="metrics">Waiting for frames</pre><main><section><h2>375 CSS pixels</h2><iframe id="v375" title="V2 at 375 CSS pixels" width="375" src="/v2/index.html"></iframe></section><section><h2>320 CSS pixels</h2><iframe id="v320" title="V2 at 320 CSS pixels" width="320" src="/v2/index.html"></iframe></section></main><script>function measure(){document.getElementById('metrics').textContent=JSON.stringify(Array.from(document.querySelectorAll('iframe')).map(f=>{const w=f.contentWindow,d=w.document;return {frame:f.id,actualWidth:w.innerWidth,clientWidth:d.documentElement.clientWidth,scrollWidth:d.documentElement.scrollWidth,overflow:d.documentElement.scrollWidth-d.documentElement.clientWidth};}),null,2)}document.getElementById('measure').onclick=measure;document.querySelectorAll('iframe').forEach(f=>f.onload=measure);</script>`;
const allowed=new Set(['index.html','app.js','domain.js','store.js','styles.css']);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
http.createServer(async(req,res)=>{
 const route=new URL(req.url,'http://127.0.0.1').pathname;
 if(route==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);return;}
 const name=route.startsWith('/v2/')?route.slice(4):'';
 if(!allowed.has(name)){res.writeHead(404);res.end('Not found');return;}
 try{const body=await fs.readFile(path.join(root,'frozen-v2','frontend',name));res.writeHead(200,{'Content-Type':types[path.extname(name)]+'; charset=utf-8','Cache-Control':'no-store'});res.end(body);}catch{res.writeHead(500);res.end('Missing frozen asset');}
}).listen(4184,'127.0.0.1',()=>console.log('Baseline harness http://127.0.0.1:4184'));
