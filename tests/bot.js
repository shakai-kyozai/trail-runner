// 試しの自動プレイ（tg3.js と tvs.js で使う）。山道を進み、問題に答え、滑落したら標識を立てる
module.exports=async function addBot(p,acc){
await p.addInitScript(()=>{try{localStorage.setItem('tr_opt',JSON.stringify({q:'low',shake:0,flash:0,aq:1}))}catch(e){}window.__speed=4;let nx=0,stuck=0,lastX=0,lastT=0;window.__blog=[];
 window.__bot=()=>{const R=window.TR,S=R.S,C=R.C,CH=R.CH,K=R.KEY;K.L=K.R=K.S=0;if(!S||S.dead||S.state!=='run')return;const t=S.t;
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
  const x=CH.base.position.x,y=CH.base.position.y,p=R.PL[S.plat];if(p&&p.terrace&&S.mode==='walk'&&S.stam<75){window.__blog&&!window.__tr0&&(window.__tr0=1,window.__blog.push('terrace@'+Math.round(t)));return}const li=C.legs.findIndex(l=>l.p===S.plat);if(li<0&&p&&p.det&&S.mode==='walk'){const q1=p.dir<0;if(q1){if(x<R.X0(p)+16)K.R=1;else K.L=1}else K.R=1;return}if(li<0){const g0=S.t-S.gnd<.12;if(g0&&!S.eat&&S.stam<25&&S.food>0){R.useItem('food');return}if(g0&&S.stam<=0&&S.food<=0){R.useItem('food');return}if(g0&&p&&p.wall&&R.WL[p.wall].rope&&S.eq.hand!=='rope'){R.useItem('rope');return}K.R=1;return}const L=C.legs[li],dir=Math.sign(L.b-L.a)||1,nxt=C.legs[li+1];
  const gnd=S.t-S.gnd<.12;
  // 道具
  const need=(k,cond)=>{if(!cond)return false;if(!gnd){if(dir>0)K.L=1;else K.R=1;return true}R.useItem(k);window.__blog.push(k+'@'+Math.round(t));return true};
  if((R.S.limit-t)<75&&!S.eq.lamp&&need('lamp',1))return;
  if(need('rain',!S.eq.rain&&S.carry&&S.carry.rain&&R.LV&&R.LV.cold>0))return;
  const ice=(p.ice||[])[0];const iceAhead=ice&&(dir>0?x>ice[0]-90&&x<ice[1]:x<ice[1]+90&&x>ice[0]);
  if(need('cramp',iceAhead&&S.eq.feet!=='cramp'))return;
  if(need('cramp',!iceAhead&&S.eq.feet==='cramp'&&!(p.ice&&0)&&!(nxt&&nxt.p&&R.PL[nxt.p].ice)))return;
  if(need('oxy',y<C.thinY+60&&!S.eq.oxy&&S.oxy>0))return;
  const ropeNext=nxt&&nxt.w&&R.WL[nxt.w].rope&&Math.abs(L.b-x)<160;
  if(need('rope',ropeNext&&S.eq.hand!=='rope'))return;
  if(need('pole',!ropeNext&&!S.eq.hand))return;
  if(S.stam<25&&S.food>0&&gnd&&!S.eat){R.useItem('food');return}
  if(S.stam<=0&&S.food<=0&&gnd&&S.mode==='walk'){R.useItem('food');return}
  if(p.exposed&&Math.abs(R.wind)>.78&&!(p.scree&&p.scree.some(s=>x>=s[0]&&x<=s[1]))){window.__wait=(window.__wait||0)+1;return}window.__go=(window.__go||0)+1;
  // 山小屋：入り口の前で止まる
  {const hut=(C.huts||[]).find(h=>!h.done&&h.p===S.plat&&Math.abs(h.x-x)<12);if(hut)return}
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
await p.addInitScript(({acc})=>{window.__evlog=[];let bt=0;setInterval(()=>{const Y=window.TR;if(Y&&Y.S&&Y.S.state==='run'&&window.__bot)window.__bot()},16);
 setInterval(()=>{const bs=[...document.querySelectorAll('[data-c]')];if(bs.length&&bs.some(x=>!x.disabled)&&!window.__ans){window.__ans=1;
    setTimeout(()=>{window.__ans=0;const S=TR.S;if(!S||!S.ev)return;window.__evlog.push(S.ev.type);const q=S.ev.q;const c=Math.random()<acc?q.answer:(q.answer+1)%4;const btn=document.querySelector(`[data-c="${c}"]`);if(btn&&!btn.disabled)btn.click()},window.__ansDelay||300)}
    const nb=document.querySelector('#nb');if(nb&&!nb.disabled)nb.click();
    const np=document.querySelector('#nopr');if(np)np.click();
    // 出発の準備：予報に出た道具を入れ、残りに食料を入れる
    const pg=document.querySelector('#pgo')||document.querySelector('#prdy');
    if(pg&&!window.__prep&&document.querySelector('[data-gear]')){window.__prep=1;const needs=[...document.querySelectorAll('[data-need]')].map(e=>e.dataset.need);
      for(const b of [...document.querySelectorAll('[data-gear].on')]){const k=b.dataset.gear;const c=document.querySelector(`[data-gear="${k}"].on`);if(c)c.click()}
      for(const k of ['rope','oxy','cramp','rain','pole','axe','lamp'])if(needs.includes(k)){const b=document.querySelector(`[data-gear="${k}"]`);if(b&&!b.classList.contains('on')&&!b.disabled)b.click()}
      for(let i=0;i<4;i++){const f=document.querySelector('[data-food="1"]'),n=+((document.querySelector('.fn')||{}).textContent||0);if(f&&!f.disabled&&n<3)f.click()}
      window.__pack=JSON.parse(localStorage.getItem('trailPack')||'null');(document.querySelector('#pgo')||document.querySelector('#prdy')).click()}
    const hq=document.querySelector('#hutq');if(hq&&!window.__holdHut)hq.click();
    const hc=[...document.querySelectorAll('[data-hc]')];if(hc.length&&hc.some(x=>!x.disabled)&&!window.__hans){window.__hans=1;setTimeout(()=>{window.__hans=0;const qt=(document.querySelector('.q')||{}).textContent;const h=(TR.C.huts||[]).find(h=>h.q&&h.q.text===qt);if(!h)return;window.__hut=(window.__hut||0)+1;const c=Math.random()<acc?h.q.answer:(h.q.answer+1)%4;const b=document.querySelector(`[data-hc="${c}"]`);if(b&&!b.disabled)b.click()},400)}
    const rw=[...document.querySelectorAll('[data-rw]')].find(b=>!b.disabled);if(rw&&!window.__holdHut){window.__rw=(window.__rw||[]).concat(rw.dataset.rw);rw.click()}
    const ho=document.querySelector('#hutok');if(ho&&!ho.disabled)ho.click();
    const ph=document.querySelector('[data-ph]');if(ph&&document.querySelector('#mk')&&document.querySelector('#mk').disabled){ph.click()}
    const mk=document.querySelector('#mk');if(mk&&!mk.disabled)mk.click();},50);},{acc});
};
