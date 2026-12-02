const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.goto('file://'+ROOT+'engine/index.html');await p.waitForFunction(()=>window.TR);
const r=await p.evaluate(()=>{const out=[];for(let i=0;i<60;i++){const sd='practice-'+i;TR.start(2,sd);const C=TR.C;const legs=C.legs,ws=C.walls;
  const slab=ws.filter(w=>w.rope).length,wall=ws.filter(w=>!w.rope).length,gap=C.gaps.length,logs=C.plats.reduce((a,q)=>a+(q.logs?q.logs.length:0),0);
  // 最初の倒木・すき間・岩壁・一枚岩が出てくる順番
  out.push({sd,slab,wall,gap,logs,n:legs.length,H:Math.round(Math.max(...C.walls.map(w=>w.by-w.top)))})}
 return out.filter(o=>o.slab>=1&&o.wall>=1&&o.gap>=1&&o.logs>=1).sort((a,b)=>a.n-b.n).slice(0,8)});
console.log(JSON.stringify(r));await b.close()})();
