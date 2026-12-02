const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.goto('file://'+ROOT+'engine/index.html');await p.waitForFunction(()=>window.TR);
const shots=[[1,'c',0.05],[1,'c',0.5],[3,'c',0.3],[4,'c',0.75],[5,'c',0.85],[2,'c',0.6]];let i=0;
for(const [lv,sd,fr] of shots){await p.evaluate(([lv,sd,fr])=>{TR.start(lv,sd);const ps=TR.C.plats;const pl=ps[Math.min(ps.length-1,Math.floor(ps.length*fr))];const x=(TR.X0(pl)+TR.X1(pl))/2;TR.setChar(x,TR.surf(pl,x));TR.S.plat=pl.id;TR.S.safe={x,plat:pl.id};document.getElementById('toast').classList.remove('on')},[lv,sd,fr]);
 await p.keyboard.down('ArrowRight');await p.waitForTimeout(1700);await p.keyboard.up('ArrowRight');await p.evaluate(()=>document.getElementById('toast').classList.remove('on'));await p.screenshot({path:`vis_${i++}.png`,clip:{x:0,y:0,width:1280,height:720}})}
console.log(errs);await b.close()})();
