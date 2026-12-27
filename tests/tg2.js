const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.addInitScript(o=>{window.__bopt=o},{noitem:process.env.NOITEM==='1',tap:+(process.env.TAP||0),riv:process.env.RIV||null});
await p.addInitScript(require('./botcore.js'));
// RIV=bridge または rope で、深い川のわたり方を決める（なければ交互）
await p.goto('file://'+ROOT+'engine/index.html');await p.waitForFunction(()=>window.TR);await p.evaluate(([lv,sd])=>TR.start(lv,sd),[+(process.env.LV||1),process.env.SEED||'a']);
console.log(await p.evaluate(()=>TR.C.legs.map(l=>l.p?l.p+'('+Math.round(l.a)+'→'+Math.round(l.b)+(TR.PL[l.p].logs?' log'+TR.PL[l.p].logs.map(Math.round):'')+')':l.w+(TR.WL[l.w].rope?'R':'')).join(' ')+' gaps '+JSON.stringify(TR.C.gaps.map(g=>[Math.round(g.a),Math.round(g.b),g.kind]))));
if(process.env.TP){const [pl,x]=process.env.TP.split(',');await p.evaluate(([pl,x])=>{TR.setChar(+x,TR.surf(TR.PL[pl],+x));TR.S.plat=pl;TR.S.safe={x:+x,plat:pl}},[pl,x])}
let res=null,k=0,tr=[];for(;k<(+process.env.MAXK||300)&&!res;k++){await p.waitForTimeout(250);res=await p.evaluate(()=>window.__last||null);
  if(k%(+process.env.TK||8)==0)tr.push(await p.evaluate(()=>{const S=TR.S;if(!S)return'';return S.mode+':'+S.plat+':'+Math.round(TR.CH.base.position.x)+','+Math.round(TR.CH.base.position.y)+':st'+Math.round(S.stam)+':m'+S.mis+':t'+Math.round(S.t)+':K'+TR.KEY.L+TR.KEY.R+(S.ign?':ign'+S.ign.id:'')+(S.bag?':BAG':'')+':'+S.gndPlat?.id+':g'+(S.t-S.gnd<.12?1:0)+':v'+TR.CH.base.velocity.x.toFixed(1)}));
  if(process.env.SHOT&&k%process.env.SHOT==3)await p.screenshot({path:`q_${k}.png`,clip:{x:0,y:0,width:1280,height:720}});}
if(process.env.TR)console.log(tr.join(' | '));if(process.env.PAIRS)console.log(await p.evaluate(()=>{const C=TR.CH;const out=[];for(let i=0;i<40;i++){}return TR.E1.pairs.list.filter(pr=>pr.isActive).map(pr=>{const n=b=>b.label+(b.plat?b.plat.id:'')+(b===C.base?'BASE':'')+(b.parent===C.torso?'TORSO':'');return n(pr.bodyA)+'-'+n(pr.bodyB)}).join(' ')+' | bodies '+TR.E1.world.bodies.length+' comps '+TR.E1.world.composites.length+' cons '+TR.E1.world.constraints.length}));
console.log(await p.evaluate(()=>(window.__mlog||[]).join(' ')+' wait'+window.__wait+' go'+window.__go));console.log('STAT '+JSON.stringify(Object.assign({lv:+(process.env.LV||1),seed:process.env.SEED||'a',noitem:process.env.NOITEM==='1'},await p.evaluate(()=>{const s=window.__st,S=TR.S;return{min:Math.round(s.min),zero:Math.round(s.zero),thin:Math.round(s.thin),thinNo:Math.round(s.thinNo),food:s.food,oxy:S?Math.round(S.oxy):null,mlog:(window.__mlog||[]).map(x=>x.split('@')[0])}}),res||{sum:false,timeout:true})));
console.log('RIV',await p.evaluate(()=>JSON.stringify((TR.C.rivers||[]).map(r=>[r.kind,Math.round(r.a),Math.round(r.b),r.rising?'rise':'',r.holes?r.holes.length:''])))+' DRT '+await p.evaluate(()=>JSON.stringify(TR.DRT)));console.log(JSON.stringify(res),await p.evaluate(()=>window.__blog.join(',')),errs.slice(0,3));await b.close()})();
