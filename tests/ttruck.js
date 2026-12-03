// 車のモードの試作（proto/truck.html）の試し：自動で走らせ、どこまで進めたか・荷物・はまった回数を出し、画面を写す
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:1100}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.goto('file://'+ROOT+'proto/truck.html');await p.waitForFunction(()=>window.TT);
for(const lv of (process.env.LVS||'1,2,3,4,5').split(',').map(Number)){await p.evaluate(lv=>{TT.lv=lv;TT.seed='a1';TT.reset()},lv);
  const r=await p.evaluate(async lv=>{const t0=performance.now();let shots=0,stuck=0;
    while(performance.now()-t0<(+location.hash.slice(1)||70000)){await new Promise(r=>setTimeout(r,50));const S=TT.S,tk=TT.trk;if(S.done)break;if(S.dead){if(stuck>=3)break;stuck++;S.dead=false;S.stuckT=0;S.stall=0;S.rollT=0;S.msgT=0;TT.doWinch();continue}
      const sunk=Math.max(...tk.sink),x=tk.ch.position.x,vx=tk.ch.velocity.x;if(x>TT.ter.hut-60){TT.key.R=0;TT.key.L=vx>.4?1:0;continue}TT.key.R=sunk>.55&&Math.random()<.5?0:1;}
    const S=TT.S;return{lv,stuck,done:S.done,dead:S.dead,msg:S.msg,x:Math.round(TT.trk.ch.position.x),end:TT.ter.hut,t:Math.round(S.t),lost:S.lost,mud:TT.feat.mud.length,river:TT.feat.river.length}},lv);
  console.log(JSON.stringify(r));await p.evaluate(()=>{TT.key.R=0;TT.key.L=0});await p.screenshot({path:`/tmp/truck_${lv}.png`,clip:{x:0,y:0,width:1280,height:900}})}
console.log(errs);await b.close()})();
