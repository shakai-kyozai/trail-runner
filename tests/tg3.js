const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.addInitScript(()=>{window.__speed=4;let nx=0,stuck=0,lastX=0,lastT=0;window.__blog=[];
 window.__bot=()=>{const R=window.TR,S=R.S,C=R.C,CH=R.CH,K=R.KEY;K.L=K.R=K.S=0;if(!S||S.dead||S.state!=='run')return;const t=S.t;
  if(S.mode==='climb'){if(Math.abs(R.wind)>.7)return;if(t>=nx){nx=t+.42;const m=R.bestMove();if(m)R.cmd(m.l,m.h)}return}
  if(S.mode==='rope'){if(t>=nx){const sv=Math.abs(S.rp.segs[S.rp.on.LH].velocity.x);if(sv<.6){nx=t+.4;R.ropePull(S.rp.last==='LH'?'RH':'LH')}}return}
  if(S.mode!=='walk')return;
  const x=CH.base.position.x,y=CH.base.position.y,p=R.PL[S.plat];const li=C.legs.findIndex(l=>l.p===S.plat);if(li<0&&p&&p.det&&S.mode==='walk'){const q1=p.dir<0;if(q1){if(x<R.X0(p)+16)K.R=1;else K.L=1}else K.R=1;return}const L=C.legs[li],dir=Math.sign(L.b-L.a)||1,nxt=C.legs[li+1];
  const gnd=S.t-S.gnd<.12;
  // 道具
  const need=(k,cond)=>{if(!cond)return false;if(!gnd)return true;R.useItem(k);window.__blog.push(k+'@'+Math.round(t));return true};
  if((R.S.limit-t)<75&&!S.eq.lamp&&need('lamp',1))return;
  if(!S.eq.rain&&(document.title&&0)){}
  const ice=(p.ice||[])[0];const iceAhead=ice&&(dir>0?x>ice[0]-90&&x<ice[1]:x<ice[1]+90&&x>ice[0]);
  if(need('cramp',iceAhead&&S.eq.feet!=='cramp'))return;
  if(need('cramp',!iceAhead&&S.eq.feet==='cramp'&&!(p.ice&&0)&&!(nxt&&nxt.p&&R.PL[nxt.p].ice)))return;
  if(need('oxy',y<C.thinY+60&&!S.eq.oxy&&S.oxy>0))return;
  const ropeNext=nxt&&nxt.w&&R.WL[nxt.w].rope&&Math.abs(L.b-x)<160;
  if(need('rope',ropeNext&&S.eq.hand!=='rope'))return;
  if(need('pole',!ropeNext&&!S.eq.hand))return;
  if(S.stam<25&&S.food>0&&gnd){R.useItem('food');return}
  if(p.exposed&&Math.abs(R.wind)>.78&&!(p.scree&&p.scree.some(s=>x>=s[0]&&x<=s[1]))){window.__wait=(window.__wait||0)+1;return}window.__go=(window.__go||0)+1;
  // 進む向き（つづら折りの角では次の向き）
  let d=dir;if(Math.abs(x-L.b)<12&&nxt&&nxt.p){const nd=Math.sign(nxt.b-nxt.a);d=nd}
  if(d>0)K.R=1;else K.L=1;
  // ジャンプ
  const ahead=(v,a,c)=>d*(v-x)>a&&d*(v-x)<c;
  for(const lg of p.logs||[])if(ahead(lg,12,34))R.jump();
  for(let i=1;i<p.pts.length;i++){const A=p.pts[i-1],B=p.pts[i],an=Math.abs(Math.atan2(B[1]-A[1],B[0]-A[0]))*180/Math.PI;if(an>48&&an<132){const st=d>0?A[0]:B[0];if(ahead(st,2,16))R.jump()}}
  const gp=C.gaps.find(q=>d>0?Math.abs(q.a-x)<120:false);if(gp){if(gp.kind==='crev'&&gp.a-x<90)K.S=1;if(gp.a-x<10&&gp.a-x>0)R.jump()}
  // 引っかかったら跳ぶ
  if(Math.abs(x-lastX)<.5){if(t-lastT>.8){R.jump();lastT=t}}else{lastX=x;lastT=t}
 }});
await p.addInitScript(({acc})=>{window.__evlog=[];let bt=0;setInterval(()=>{const Y=window.TR;if(Y&&Y.S&&Y.S.state==='run'&&window.__bot)window.__bot()},16);
 setInterval(()=>{const bs=[...document.querySelectorAll('[data-c]')];if(bs.length&&!bs[0].disabled&&!window.__ans){window.__ans=1;
    setTimeout(()=>{window.__ans=0;const S=TR.S;if(!S||!S.ev)return;window.__evlog.push(S.ev.type);const q=S.ev.q;const c=Math.random()<acc?q.answer:(q.answer+1)%4;const btn=document.querySelector(`[data-c="${c}"]`);if(btn&&!btn.disabled)btn.click()},300)}
    const nb=document.querySelector('#nb');if(nb&&!nb.disabled)nb.click();
    const ph=document.querySelector('[data-ph]');if(ph&&document.querySelector('#mk')&&document.querySelector('#mk').disabled){ph.click()}
    const mk=document.querySelector('#mk');if(mk&&!mk.disabled)mk.click();},50);},{acc:+(process.env.ACC||1)});
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.click(`[data-i="${process.env.MI||0}"]`);
let res=null,k=0,tr=[];for(;k<(+process.env.MAXK||330)&&!res;k++){await p.waitForTimeout(250);res=await p.evaluate(()=>window.__last||null);
  if(k%8==0)tr.push(await p.evaluate(()=>{const S=TR.S;if(!S||!S.mode)return'';return S.state+':'+S.mode+':'+S.plat+':'+Math.round(TR.CH.base.position.x)+':st'+Math.round(S.stam)+':q'+S.qi+':t'+Math.round(S.t)}));
  if(process.env.SHOT&&k%process.env.SHOT==3)await p.screenshot({path:`m_${k}.png`,clip:{x:0,y:0,width:1280,height:720}});}
if(process.env.TR)console.log(tr.join(' | '));
console.log(JSON.stringify(res&&{sum:res.r.summit,by:res.r.fellBy,sec:res.r.seconds,ans:res.r.answered,c:res.r.correct,mark:res.r.mark,err:res.err}),await p.evaluate(()=>window.__evlog.join(',')),errs.slice(0,3));
await b.close()})();
