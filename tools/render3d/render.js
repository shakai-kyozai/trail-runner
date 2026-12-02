// GLB を真横などから描いて PNG にする（ページは playwright の route で site/ から出す）
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
// 使い方：tools/render3d/site/ に three（npm の three@0.160.0 の中身）と .glb を置き、node tools/render3d/render.js 出力先 '[{"f":"x.glb","az":0,"el":3,"name":"prop_hut_1"}]'
const SITE=path.join(__dirname,'site'),OUT=process.argv[2]||'/tmp/r3';fs.mkdirSync(OUT,{recursive:true});
const jobs=JSON.parse(process.argv[3]);
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1024,height:1024}});
 p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
 await p.route('http://r3.local/**',r=>{const pn=decodeURIComponent(new URL(r.request().url()).pathname),f=pn==='/r.html'?path.join(__dirname,'r.html'):path.join(SITE,pn);if(!(f.startsWith(SITE)||pn==='/r.html')||!fs.existsSync(f))return r.fulfill({status:404});
   const ct=f.endsWith('.html')?'text/html':f.endsWith('.js')?'application/javascript':'application/octet-stream';r.fulfill({path:f,contentType:ct})});
 await p.goto('http://r3.local/r.html');await p.waitForFunction(()=>window.ready,null,{timeout:60000});
 for(const j of jobs){const r=await p.evaluate(j=>window.render(j.f,j.az,j.el,j.opt||{}),j);fs.writeFileSync(path.join(OUT,j.name+'.png'),Buffer.from(r.url.split(',')[1],'base64'));console.log(j.name,JSON.stringify(r.size))}
 await b.close()})();
