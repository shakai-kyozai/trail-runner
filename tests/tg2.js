const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.addInitScript(()=>{window.__speed=+(new URLSearchParams(location.search).get('sp')||4);let nx=0,stuck=0,lastX=0,lastT=0;window.__blog=[];
 const NOI=/noitem=1/.test(location.search);window.__st={min:100,zero:0,thin:0,thinNo:0,last:0,food:0};
 window.__bot=()=>{const R=window.TR,S=R.S,C=R.C,CH=R.CH,K=R.KEY;K.L=K.R=K.S=0;if(!S||S.dead)return;const t=S.t;const TAP=+(new URLSearchParams(location.search).get('tap')||0);
  {const st=window.__st,dt=t-st.last;st.last=t;if(dt>0&&dt<.5){st.min=Math.min(st.min,S.stam);if(S.stam<=0)st.zero+=dt;if(CH.base.position.y<C.thinY){st.thin+=dt;if(!S.eq.oxy)st.thinNo+=dt}}}
  // F・J を一定のテンポで交互に押す（TAP＝押す間かくの秒数）
  if(TAP&&(S.mode==='climb'||S.mode==='rope')){if(S.mode==='climb'&&Math.abs(R.wind)>.7)return;window.__tapT=window.__tapT||0;if(t>=window.__tapT){window.__tapT=t+TAP;window.__tapL=window.__tapL==='LH'?'RH':'LH';R.handPress(window.__tapL);window.__taps=(window.__taps||0)+1}return}
  if(S.mode==='climb'){if(Math.abs(R.wind)>.7)return;if(t>=nx){nx=t+.42;const m=R.bestMove();if(m)R.cmd(m.l,m.h)}return}
  if(S.mode==='rope'){if(t>=nx){const sv=Math.abs(S.rp.segs[S.rp.on.LH].velocity.x);if(sv<.6){nx=t+.4;R.ropePull(S.rp.last==='LH'?'RH':'LH')}}return}
  // 川：深い川の岸では吊り橋かロープを選ぶ（RIV=bridge・rope、なければ交互）。吊り橋では、前の穴をよけて列を移る。ロープではゆれが小さいときにたぐる
  if(S.mode==='trav'){if(t>=nx&&Math.abs(CH.torso.velocity.x)<.55){nx=t+.38;R.travPress(S.tv.last==='LH'?'RH':'LH')}return}
  if(S.mode==='walk'&&S.choose){const w=(new URLSearchParams(location.search).get('riv'))||window.__riv||'rope';window.__blog.push(w+'@'+Math.round(t));if(w==='rope')R.startTrav(S.choose);else R.chooseBridge(S.choose);return}
  if(S.mode==='walk'&&S.brg&&S.plat===S.brg.r.p){const B=S.brg,bx=CH.base.position.x,ln=B.lane,h=B.r.holes.find(o=>o.lane===ln&&o.x1>bx-2&&o.x0-bx<34);if(h){const o2=B.r.holes.find(o=>o.lane!==ln&&o.x1>bx-6&&o.x0-bx<26);if(!o2)B.lane=1-ln}
    if(Math.abs(B.lz-B.lane)>.3&&B.r.holes.some(o=>o.lane===(B.lz<.5?0:1)&&o.x0-bx<10&&o.x1>bx))return}
  if(S.mode==='walk'){const rv=(C.rivers||[]).find(r=>r.kind==='ford'&&r.a-CH.base.position.x>0&&r.a-CH.base.position.x<70);if(rv&&S.stam<70&&S.food>0&&!S.eat&&S.t-S.gnd<.12){R.useItem('food');return}}
  if(S.mode!=='walk')return;
  // 突風：知らせが出たら、しゃがんで待つ
  K.D=0;if((S.gustW||S.burst)&&S.t-S.gnd<.12&&!S.slip){K.D=1;return}
  const x=CH.base.position.x,y=CH.base.position.y,p=R.PL[S.plat];if(p&&p.terrace&&S.mode==='walk'&&S.stam<75){window.__blog&&!window.__tr0&&(window.__tr0=1,window.__blog.push('terrace@'+Math.round(t)));return}const li=C.legs.findIndex(l=>l.p===S.plat);if(li<0&&p&&p.det&&S.mode==='walk'){const q1=p.dir<0;if(q1){if(x<R.X0(p)+16)K.R=1;else K.L=1}else K.R=1;return}const L=C.legs[li],dir=Math.sign(L.b-L.a)||1,nxt=C.legs[li+1];
  const gnd=S.t-S.gnd<.12;
  // 道具
  const need=(k,cond)=>{if(!cond)return false;if(NOI&&(k==='oxy'))return false;if(!gnd)return true;R.useItem(k);window.__blog.push(k+'@'+Math.round(t));return true};
  if((R.S.limit-t)<75&&!S.eq.lamp&&need('lamp',1))return;
  if(!S.eq.rain&&(document.title&&0)){}
  const ice=(p.ice||[])[0];const iceAhead=ice&&(dir>0?x>ice[0]-90&&x<ice[1]:x<ice[1]+90&&x>ice[0]);
  if(need('cramp',iceAhead&&S.eq.feet!=='cramp'))return;
  if(need('cramp',!iceAhead&&S.eq.feet==='cramp'&&!(p.ice&&0)&&!(nxt&&nxt.p&&R.PL[nxt.p].ice)))return;
  if(need('oxy',y<C.thinY+60&&!S.eq.oxy&&S.oxy>0))return;
  const ropeNext=nxt&&nxt.w&&R.WL[nxt.w].rope&&Math.abs(L.b-x)<160;
  if(need('rope',ropeNext&&S.eq.hand!=='rope'))return;
  if(need('pole',!ropeNext&&!S.eq.hand))return;
  if(!NOI&&S.stam<25&&S.food>0&&gnd&&S.mode==='walk'&&!S.eat){window.__st.food++;R.useItem('food');return}
  if(S.stam<=0&&S.food<=0&&gnd&&S.mode==='walk'){R.useItem('food');return}
  if(p.exposed&&Math.abs(R.wind)>.78&&!(p.scree&&p.scree.some(s=>x>=s[0]&&x<=s[1]))){window.__wait=(window.__wait||0)+1;return}window.__go=(window.__go||0)+1;
  // 進む向き（つづら折りの角では次の向き）
  let d=dir;if(Math.abs(x-L.b)<12&&nxt&&nxt.p){const nd=Math.sign(nxt.b-nxt.a);d=nd}
  if(d>0)K.R=1;else K.L=1;
  // ジャンプ
  const ahead=(v,a,c)=>d*(v-x)>a&&d*(v-x)<c;
  for(const lg of p.logs||[])if(ahead(lg,26,48))R.jump();
  for(let i=1;i<p.pts.length;i++){const A=p.pts[i-1],B=p.pts[i],an=Math.abs(Math.atan2(B[1]-A[1],B[0]-A[0]))*180/Math.PI;if(an>48&&an<132){const st=d>0?A[0]:B[0];if(ahead(st,2,16))R.jump()}}
  const gp=C.gaps.find(q=>d>0?q.a-x>-2&&q.a-x<120&&q.kind!=='crumble':false);if(gp){if(gp.kind==='crev'&&gp.a-x<90)K.S=1;if(gp.rhy&&gp.a-x<50)K.S=1;if(gp.a-x<(gp.rhy?20:10)&&gp.a-x>0)R.jump()}
  // 引っかかったら跳ぶ
  if(Math.abs(x-lastX)<.5){if(t-lastT>.8){R.jump();lastT=t}}else{lastX=x;lastT=t}
 }});
// RIV=bridge または rope で、深い川のわたり方を決める（なければ交互）
await p.goto('file://'+ROOT+'engine/index.html?'+[process.env.NOITEM==='1'?'noitem=1':'',process.env.TAP?'tap='+process.env.TAP:'',process.env.RIV?'riv='+process.env.RIV:''].filter(Boolean).join('&'));await p.waitForFunction(()=>window.TR);await p.evaluate(([lv,sd])=>TR.start(lv,sd),[+(process.env.LV||1),process.env.SEED||'a']);
console.log(await p.evaluate(()=>TR.C.legs.map(l=>l.p?l.p+'('+Math.round(l.a)+'→'+Math.round(l.b)+(TR.PL[l.p].logs?' log'+TR.PL[l.p].logs.map(Math.round):'')+')':l.w+(TR.WL[l.w].rope?'R':'')).join(' ')+' gaps '+JSON.stringify(TR.C.gaps.map(g=>[Math.round(g.a),Math.round(g.b),g.kind]))));
if(process.env.TP){const [pl,x]=process.env.TP.split(',');await p.evaluate(([pl,x])=>{TR.setChar(+x,TR.surf(TR.PL[pl],+x));TR.S.plat=pl;TR.S.safe={x:+x,plat:pl}},[pl,x])}
let res=null,k=0,tr=[];for(;k<(+process.env.MAXK||300)&&!res;k++){await p.waitForTimeout(250);res=await p.evaluate(()=>window.__last||null);
  if(k%(+process.env.TK||8)==0)tr.push(await p.evaluate(()=>{const S=TR.S;if(!S)return'';return S.mode+':'+S.plat+':'+Math.round(TR.CH.base.position.x)+','+Math.round(TR.CH.base.position.y)+':st'+Math.round(S.stam)+':m'+S.mis+':t'+Math.round(S.t)+':K'+TR.KEY.L+TR.KEY.R+(S.ign?':ign'+S.ign.id:'')+(S.bag?':BAG':'')+':'+S.gndPlat?.id+':g'+(S.t-S.gnd<.12?1:0)+':v'+TR.CH.base.velocity.x.toFixed(1)}));
  if(process.env.SHOT&&k%process.env.SHOT==3)await p.screenshot({path:`q_${k}.png`,clip:{x:0,y:0,width:1280,height:720}});}
if(process.env.TR)console.log(tr.join(' | '));if(process.env.PAIRS)console.log(await p.evaluate(()=>{const C=TR.CH;const out=[];for(let i=0;i<40;i++){}return TR.E1.pairs.list.filter(pr=>pr.isActive).map(pr=>{const n=b=>b.label+(b.plat?b.plat.id:'')+(b===C.base?'BASE':'')+(b.parent===C.torso?'TORSO':'');return n(pr.bodyA)+'-'+n(pr.bodyB)}).join(' ')+' | bodies '+TR.E1.world.bodies.length+' comps '+TR.E1.world.composites.length+' cons '+TR.E1.world.constraints.length}));
console.log(await p.evaluate(()=>(window.__mlog||[]).join(' ')+' wait'+window.__wait+' go'+window.__go));console.log('STAT '+JSON.stringify(Object.assign({lv:+(process.env.LV||1),seed:process.env.SEED||'a',noitem:process.env.NOITEM==='1'},await p.evaluate(()=>{const s=window.__st,S=TR.S;return{min:Math.round(s.min),zero:Math.round(s.zero),thin:Math.round(s.thin),thinNo:Math.round(s.thinNo),food:s.food,oxy:S?Math.round(S.oxy):null,mlog:(window.__mlog||[]).map(x=>x.split('@')[0])}}),res||{sum:false,timeout:true})));
console.log('RIV',await p.evaluate(()=>JSON.stringify((TR.C.rivers||[]).map(r=>[r.kind,Math.round(r.a),Math.round(r.b),r.rising?'rise':'',r.holes?r.holes.length:''])))+' DRT '+await p.evaluate(()=>JSON.stringify(TR.DRT)));console.log(JSON.stringify(res),await p.evaluate(()=>window.__blog.join(',')),errs.slice(0,3));await b.close()})();
