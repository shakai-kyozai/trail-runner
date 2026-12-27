// 自動で登る頭（tg2・tg3・tvs・tw で使う）。ページの中で window.__bot() を1こまごとに呼ぶ
// window.__bopt：{naive 何も読まずに F・J を交互に押し、危険に気づくのがおそい（はじめて遊ぶ人のかわり）, noitem 酸素を使わない, tap F・J を一定の間かく（秒）で交互に押す, riv 深い川のわたり方（rope・bridge）, hut 山小屋の前で止まる}
module.exports=function(){window.__speed=window.__speed||4;let nx=0,lastX=0,lastT=0,turn=null;window.__blog=[];window.__st={min:100,zero:0,thin:0,thinNo:0,last:0,food:0};
 const inS=(p,x)=>(p.scree||[]).some(s=>x>=s[0]&&x<=s[1])||(p.ice||[]).some(s=>x>=s[0]&&x<=s[1])||p.cr;
 window.__bot=()=>{const R=window.TR,S=R.S,O=window.__bopt||{};if(!S)return;const C=R.C,CH=R.CH,K=R.KEY,NV=R.NV,E=NV||{};K.L=K.R=K.S=K.D=K.U=0;if(S.dead||(S.state&&S.state!=='run'))return;const t=S.t,log=s=>window.__blog.push(s+'@'+Math.round(t));
  if(window.__bs!==S){window.__bs=S;nx=lastX=lastT=0;turn=null;window.__tapT=0;window.__tr0=0}   // 新しい登山のはじめ
  const thinAt=y=>NV?NV.air>.29:y<C.thinY+60;
  {const st=window.__st,dt=t-st.last;st.last=t;if(dt>0&&dt<.5){st.min=Math.min(st.min,S.stam);if(S.stam<=0)st.zero+=dt;if(NV?NV.air>.3:CH.base.position.y<C.thinY){st.thin+=dt;if(!S.eq.oxy)st.thinNo+=dt}}}
  // F・J を一定のテンポで交互に押す
  if(O.tap&&(S.mode==='climb'||S.mode==='rope')){if(S.mode==='climb'&&Math.abs(R.wind)>.7)return;window.__tapT=window.__tapT||0;if(t>=window.__tapT){window.__tapT=t+O.tap;window.__tapL=window.__tapL==='LH'?'RH':'LH';R.handPress(window.__tapL)}return}
  if(R.botHook&&R.botHook(t))return;
  // 世界の山の危険：落石は影の外へ（岩壁では身をよせる）、雪崩は通り道の外へ、雷はしゃがむ
  const A=NV&&S.al,slow=e=>O.naive&&(e.ig==null&&(e.ig=Math.random()<.45),e.ig||e.t<.75);
  if(A&&(S.mode==='climb'||S.mode==='rope')&&A.rk.ev&&A.rk.ev.wall&&A.rk.ev.t<1.9&&!slow(A.rk.ev)){K.D=1;return}
  if(A&&S.mode==='walk'){const x=CH.base.position.x,e=A.rk.ev,v=A.av.ev;
    if(e&&!e.wall&&e.p===S.plat&&e.t<1.8&&!slow(e)){const dx=x-e.x;if(Math.abs(dx)<54){K[dx>=0?'R':'L']=1;if(Math.abs(dx)<34)K.S=1}return}
    if(v&&v.p===S.plat&&v.t<3&&!slow(v)){if(x>v.g[0]-16&&x<v.g[1]+16){K[(x-v.g[0])/(v.g[1]-v.g[0])>.45?'R':'L']=1;K.S=1}return}
    if(A.bo.ev&&!slow(A.bo.ev)){K.D=1;return}}
  if(S.mode==='climb'){const cl=S.cl;if(NV&&O.naive){if(t>=nx){nx=t+.44;if(Math.abs(R.wind)>.7&&Math.random()<.6)return;R.handPress(cl.lastL==='LH'?'RH':'LH')}return}
    if(NV&&!cl.mv){const H=cl.H,wet=R.alpGrip(H.LH)||R.alpGrip(H.RH);if(H.LH.s==='b'&&H.RH.s==='b'&&!wet&&S.stam<Math.min(72,(S.stCap||100)-8))return;if(S.pitOK&&!wet&&S.stam>18&&cl.w.by-(H.LH.y+H.RH.y)/2>88){K.D=1;return}}
    if(Math.abs(R.wind)>.7&&!(NV&&(R.alpGrip(cl.H.LH)||R.alpGrip(cl.H.RH))))return;if(t>=nx){nx=t+.42;const m=R.bestMove();if(m)R.cmd(m.l,m.h)}return}
  if(S.mode==='rope'){if(t>=nx){const sv=Math.abs(S.rp.segs[S.rp.on.LH].velocity.x);if(sv<.6){nx=t+.4;R.ropePull(S.rp.last==='LH'?'RH':'LH')}}return}
  // 川：深い川ではロープ（ゆれが小さいときにたぐる）。吊り橋では、前の穴をよけて列を移る
  if(S.mode==='trav'){if(t>=nx){nx=t+.38;R.travPress(S.tv.last==='LH'?'RH':'LH')}return}
  if(S.mode==='walk'&&S.choose){const w=O.riv||window.__riv||'rope';log(w);if(w==='rope')R.startTrav(S.choose);else R.chooseBridge(S.choose);return}
  if(S.mode==='walk'&&S.brg&&S.plat===S.brg.r.p){const B=S.brg,bx=CH.base.position.x,ln=B.lane,h=B.r.holes.find(o=>o.lane===ln&&o.x1>bx-2&&o.x0-bx<34);if(h){const o2=B.r.holes.find(o=>o.lane!==ln&&o.x1>bx-6&&o.x0-bx<26);if(!o2)B.lane=1-ln}
    if(Math.abs(B.lz-B.lane)>.3&&B.r.holes.some(o=>o.lane===(B.lz<.5?0:1)&&o.x0-bx<10&&o.x1>bx))return}
  const gnd=R.T-S.gnd<.12;
  if(S.mode==='walk'){const rv=(C.rivers||[]).find(r=>r.kind==='ford'&&r.a-CH.base.position.x>0&&r.a-CH.base.position.x<70);if(rv&&S.stam<70&&S.food>0&&!S.eat&&gnd){R.useItem('food');return}}
  if(S.mode!=='walk')return;
  // 突風：知らせが出たら、しゃがんで待つ
  if((S.gustW||S.burst)&&gnd&&!S.slip){K.D=1;return}
  const x=CH.base.position.x,y=CH.base.position.y,p=R.PL[S.plat];if(p&&p.terrace&&S.stam<75){if(!window.__tr0){window.__tr0=1;log('terrace')}return}
  const li=C.legs.findIndex(l=>l.p===S.plat);
  if(li<0&&p&&p.det){if(p.dir<0){if(x<R.X0(p)+16)K.R=1;else K.L=1}else K.R=1;return}
  if(li<0){if(gnd&&!S.eat&&S.stam<25&&S.food>0){R.useItem('food');return}if(gnd&&S.stam<=0&&S.food<=0){R.useItem('food');return}if(gnd&&p&&p.wall&&R.WL[p.wall].rope&&!R.WL[p.wall].fixed&&S.eq.hand!=='rope'&&(!S.carry||S.carry.rope)){R.useItem('rope');return}K.R=1;return}   // 近道。ロープを持っていなければ、残置ロープで登る
  const L=C.legs[li],dir=Math.sign(L.b-L.a)||1,nxt=C.legs[li+1],nw=nxt&&nxt.w?R.WL[nxt.w]:null,near=Math.abs(L.b-x);
  // 道具
  const has=k=>!S.carry||S.carry[k]||k==='food',need=(k,cond)=>{if(!cond||!has(k))return false;if(O.noitem&&k==='oxy')return false;if(!gnd){if(dir>0)K.L=1;else K.R=1;return true}R.useItem(k);log(k);return true};
  if((NV?E.dark>.3:(S.limit-t)<75)&&!S.eq.lamp&&need('lamp',1))return;
  if(!S.eq.rain&&(NV?E.rain>.12||E.snow>.12||E.feel<-6:S.carry&&R.LV&&R.LV.cold>0)&&need('rain',1))return;
  const ice=(p.ice||[])[0],iceAhead=ice&&(dir>0?x>ice[0]-90&&x<ice[1]:x<ice[1]+90&&x>ice[0]),icew=nw&&nw.ice&&near<150,snowy=NV&&(p.zk==='snow'||p.zk==='glac');
  if(need('cramp',(iceAhead||icew)&&S.eq.feet!=='cramp'))return;
  if(need('cramp',!iceAhead&&!icew&&!snowy&&S.eq.feet==='cramp'&&!(nxt&&nxt.p&&(R.PL[nxt.p].ice||NV&&/snow|glac/.test(R.PL[nxt.p].zk)))))return;
  if(need('oxy',thinAt(y)&&!S.eq.oxy&&S.oxy>0))return;
  const ropeNext=nw&&nw.rope&&!nw.fixed&&near<160;
  if(need('rope',ropeNext&&S.eq.hand!=='rope'))return;
  if(need('axe',!ropeNext&&(icew||snowy)&&S.eq.hand!=='axe'))return;
  if(need('pole',!ropeNext&&!icew&&!S.eq.hand))return;
  // 岩壁・ロープ・川の前では、スタミナをもどしてから進む（食べる。なければ立ち止まる）
  {const cap=S.stCap||100,rv=(C.rivers||[]).find(r=>d0(r.a-x)&&Math.abs(r.a-x)<50),nd=(nw&&near<42)||rv?Math.min(cap-6,nw?48+(nw.by-nw.top)*.12:72):0;function d0(v){return v*dir>0}
    if(nd&&S.stam<nd&&gnd&&!inS(p,x)){if(S.food>0&&!S.eat&&S.stam<nd-20){window.__st.food++;R.useItem('food');return}if(!S.eat){window.__rst=(window.__rst||0)+1;return}}}
  if(NV&&S.warm<24&&S.food>0&&gnd&&!S.eat){window.__st.food++;R.useItem('food');return}
  if(S.stam<25&&S.food>0&&gnd&&!S.eat){window.__st.food++;R.useItem('food');return}
  if(S.stam<=0&&S.food<=0&&gnd){R.useItem('food');return}
  if(p.exposed&&Math.abs(R.wind)>.78&&!(p.scree&&p.scree.some(s=>x>=s[0]&&x<=s[1]))){window.__wait=(window.__wait||0)+1;return}window.__go=(window.__go||0)+1;
  // 山小屋：入り口の前で止まる
  if(O.hut){const hut=(C.huts||[]).find(h=>!h.done&&h.p===S.plat&&Math.abs(h.x-x)<12);if(hut)return}
  // 進む向き（つづら折りの角では次の向き）
  let d=dir;if(near<12&&nxt&&nxt.p){d=Math.sign(nxt.b-nxt.a);if(d!==dir)turn={t:t+.6,d}}else if(turn&&t<turn.t&&near<60)d=turn.d;
  if(d>0)K.R=1;else K.L=1;
  // ジャンプ
  const ahead=(v,a,c)=>d*(v-x)>a&&d*(v-x)<c;
  for(const lg of p.logs||[])if(ahead(lg,26,48))R.jump();
  for(let i=1;i<p.pts.length;i++){const A=p.pts[i-1],B=p.pts[i],an=Math.abs(Math.atan2(B[1]-A[1],B[0]-A[0]))*180/Math.PI;if(an>48&&an<132){const st=d>0?A[0]:B[0];if(ahead(st,2,16))R.jump()}}
  const gp=C.gaps.find(q=>d>0?q.a-x>-2&&q.a-x<120&&q.kind!=='crumble':false);if(gp){if(gp.kind==='crev'&&gp.a-x<90)K.S=1;if(gp.rhy&&gp.a-x<50)K.S=1;if(gp.a-x<(gp.rhy?20:10)&&gp.a-x>0)R.jump()}
  // 引っかかったら跳ぶ
  if(Math.abs(x-lastX)<6){if(t-lastT>.9){R.jump();lastT=t}}else{lastX=x;lastT=t}
 }};
