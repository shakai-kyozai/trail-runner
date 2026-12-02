// 岩壁・ロープのテンポの試し：F・J を決まった間かく（TAPS 秒）で交互に押し、登りきるまでの秒数とミスを出す（例：SD=s3 TAPS=0.2,0.3 node tests/tclimb.js）
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.goto('file://'+ROOT+'engine/index.html');await p.waitForFunction(()=>window.TR);
for(const tap of (process.env.TAPS||'0.15,0.25,0.4').split(',').map(Number)){for(const rope of [0,1]){
 await p.evaluate(sd=>TR.start(3,sd),process.env.SD||'s1');await p.waitForTimeout(300);
 const ok=await p.evaluate(rope=>{const C=TR.C,w=C.walls.find(w=>!!w.rope===!!rope);if(!w)return false;const pl=C.plats.find(q=>q.wall===w.id);const x=Math.max(...pl.pts.map(q=>q[0]))-25;TR.setChar(x,TR.surf(pl,x));TR.S.plat=pl.id;TR.S.safe={x,plat:pl.id};if(rope){TR.S.eq.hand='rope'}TR.S.mode='walk';window.__w=w.id;return true},rope);
 if(!ok){console.log('no wall',rope);continue}
 const r=await p.evaluate(async([tap,rope])=>{const S=TR.S;TR.KEY.R=1;const t0=performance.now();let L='LH',n=0,st=null,log=[];
   while(performance.now()-t0<60000){await new Promise(r=>setTimeout(r,16));const S=TR.S;if(S.mode==='climb'||S.mode==='rope'){TR.KEY.R=0;if(st==null)st=S.t;if(S.t>=(window.__nt||0)){window.__nt=S.t+tap;TR.handPress(L);L=L==='LH'?'RH':'LH';n++}}
     if(st!=null&&(S.mode==='mant'||S.mode==='walk'&&S.t-st>1)){return{sec:+(S.t-st).toFixed(1),taps:n,mis:(window.__mlog||[]).slice(-6),mode:S.mode}}}
   return{sec:null,taps:n,mode:TR.S.mode,mis:(window.__mlog||[]).slice(-6)}},[tap,rope]);
 console.log('tap',tap,rope?'rope':'wall',JSON.stringify(r));await p.evaluate(()=>{window.__nt=0;window.__mlog=[]})}}
console.log(errs);await b.close()})();
