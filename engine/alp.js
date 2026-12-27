/* ===== 登り方と、山の危険 =====
   世界の山（作戦の山。NV があるとき）だけで働く。練習の山など、前の作り方の山では使わない。
   ① 岩壁：手がかりの大きさ・ぬれ・浮き石を下から読んで、左右どちらの列を登るかをえらぶ
   ② 支点：ロープを持っていれば、岩壁に支点を打てる。そのあとは、まちがえても支点の所で止まる
   ③ 落石・雪崩・雷：前ぶれを見て、にげる・急いでわたる・しゃがむ
   ④ 寒さ：体が冷えると、手がかじかみ、やがて動けなくなる
   絵は engine/alpart.js。落石・雪崩・雷の起きやすさ（NV.rock・NV.ava・NV.thun）は、engine/env.js が天気・時刻・地形から計算する。 */
/* ---- 先生が変えられる数 ---- */
const ALP={
 // 手がかり　hang＝つかまっている間に1秒でへるスタミナ（b 大きい・m ふつう・k 小さい）　move＝小さい手がかりへ動くとき、よけいにへるスタミナ　rest＝両手とも大きい手がかりのとき、1秒にもどるスタミナ
 // wet・ice＝ぬれた手がかり・氷を、1つの手でつかんでいられる秒数（動かしつづければ、すべらない）
 hold:{hang:{b:.1,m:.8,k:2},move:1.1,rest:6,wet:1.7,ice:1.2},
 // 支点　n＝ロープといっしょに持っていく支点の数　gap＝前の支点から、どれだけ上なら打てるか　t＝打つのにかかる秒数　st＝打つときのスタミナ　hit＝支点で止まったときにへるスタミナ　rest＝止まったあとに残るスタミナの下限
 pit:{n:3,gap:46,t:.7,st:4,hit:12,rest:28},
 // 落石　min＝この危険度より上で起きる　every＝[危険度が低いとき, 高いとき] 何秒ごとか　warn＝前ぶれから落ちてくるまでの秒数　w＝落ちる所のはば（まん中から左右へ）
 rock:{min:.07,every:[20,6],warn:1.5,w:42},
 // 雪崩　min＝この危険度より上で起きる　k＝なだれの通り道にいる間、1秒に起きる割合（危険度1のとき）　warn＝音がしてから雪がとどくまでの秒数　part＝通り道のはば（雪の斜面の長さの何割か）　cool＝1回起きたあと、次に起きるまでの秒数
 ava:{min:.06,k:.55,warn:1.8,part:.38,cool:24},
 // 雷　min＝この危険度より上で起きる　every＝何秒ごとか　warn＝前ぶれ（しびれ・青い光）から落ちるまでの秒数
 bolt:{min:.22,every:[17,8],warn:2.6},
 // 寒さ　numb＝体のあたたかさがこれより下で、手がかじかむ　zero＝0のまま何秒で動けなくなるか　again＝次に起きるまでの秒数　eat＝食べるともどるあたたかさ
 cold:{numb:38,zero:6,again:22,eat:14},
 // 残置ロープ（前の登山者が残した古いロープ。ロープを持ってこなかったときに使う）　wait＝ためしに引く秒数　st＝自分のロープの何倍のスタミナがいるか　cut＝切れはじめる高さ（一枚岩の高さの何割から何割の間か）
 old:{wait:1.2,st:1.6,cut:[.35,.8]},
 still:5,                 // 道で立ち止まっている間、1秒にもどるスタミナ
 sit:{t:8,st:40},         // 食料がないときに、座って休む秒数と、もどるスタミナ
 snow:{sp:.74,slip:.09}}; // アイゼンなしで雪の急な斜面を歩くとき：速さと、1秒に足をすべらせる割合
// 岩壁の左右の列の種類（高さ108の間）　n＝段の数（少ないほど早い）　s＝手がかりの大きさ　wet＝水がしみ出している　ls＝浮き石の数
const ALF={crimp:{n:3,s:'k'},ledge:{n:5,s:'b'},wet:{n:4,s:'m',wet:1},loose:{n:4,s:'m',ls:2}},ALFL=[[],['crimp','ledge'],['crimp','ledge','ledge','wet'],['crimp','ledge','wet','loose'],['crimp','ledge','wet','loose'],['crimp','ledge','wet','loose']];
const ALFH=108;
/* ---- 1回の登山のはじめ ---- */
function alpInit(){S.al={rk:{n:.7+Math.random()*.5,ev:null},av:{cool:0,ev:null},bo:{n:.5+Math.random()*.5,ev:null},co:{z:0,again:0}};S.numb=0;S.drop=null;S.pitT=0;S.atold={};S.pit=!S.carry||S.carry.rope?ALP.pit.n:0;for(const w of C.walls)w.pits=[]}
function alpTell(k,t,s){const o=S.atold||(S.atold={});if(o[k])return false;o[k]=1;toast(t,s||3.4);return true}
const alKey=(a,b)=>INM.touch?b:a;
/* ---- 岩壁の手がかり ----
   s＝大きさ（b・m・k）、sd＝どちらの手のためか（L・R）、wet＝ぬれている、loose＝浮き石、lg＝足をのせて休める岩だな */
const alpCx=(w,y)=>w.bx+14+(w.ex-w.bx-14)*wCl((w.by-y)/((w.by-w.top)||1),0,1);
function alpHolds(w){for(let k=0;k<6;k++){w.holds=alpRows(w,k);alpSolve(w);const a=alpPair(w,alpCx(w,w.by-36),w.by-36);if(a&&alpV(w,a[0],a[1])<900)return}}
function alpRows(w,k){const r=rng(w.seed*37+k*101+11),lv=LV.n,H=[],end=w.top+6,dy=LV.dy,fork=Math.abs(w.ex-w.bx-14)<52&&k<4;let id=0,y=w.by,i=0;w.forks=[];w.ledges=[];
  const put=(x,v,sd,s,o)=>{const q={id:w.id+'_'+(id++),x:alpCx(w,v)+x+(r()-.5)*3,y:v,sd,s};if(o)Object.assign(q,o);H.push(q);return q},
  // ふつうの段：左右に1つずつ。小さい手がかり・ぬれた手がかり・浮き石がまじる
  norm=(v,safe)=>{const sz=()=>r()<.1+.05*lv?'k':'m',a=put(-13+(r()-.5)*4,v+(r()-.5)*4,'L',sz()),b=put(13+(r()-.5)*4,v+(r()-.5)*4,'R',sz()),q=r()<.5?a:b;
    if(i>1&&!safe&&k<5&&r()<LV.loose*1.1){q.loose=1;q.s='m';put(q===a?-24:24,v+9,q.sd,'m')}else if(i>1&&r()<.05+.04*lv)q.wet0=1;i++},
  row=()=>{y-=dy;norm(y)};
  y-=36;norm(y);if(!fork||w.by-w.top>235)row();
  while(y-end>ALFH+6){
    if(fork){const P=ALFL[lv],a=P[Math.floor(r()*P.length)];let b=a;while(b===a)b=P[Math.floor(r()*P.length)];const y0=y;
      [[-1,a],[1,b]].forEach(([sd,t])=>{const F=ALF[t],bad=[];while(bad.length<(F.ls||0)){const q=Math.floor(r()*(F.n-1))*2+(r()<.5?0:1);if(!bad.includes(q))bad.push(q)}
        for(let j=1;j<=F.n;j++){const v=y0-ALFH*j/F.n;[0,1].forEach(h=>put(sd<0?[-26,-4][h]:[6,30][h],v,h?'R':'L',F.s,{f:sd,wet0:F.wet?1:0,loose:bad.includes((j-1)*2+h)?1:0}))}});
      w.forks.push({y0,y1:y0-ALFH,l:a,r:b});y-=ALFH;i+=4}else{row();row();row()}
    // 足をのせて休める岩だな
    if(y-end>50){y-=dy;w.ledges.push(y);put(-12,y,'L','b',{lg:1});put(12,y,'R','b',{lg:1});i++}
    if(y-end>ALFH+6+dy)row()}
  const m=Math.max(1,Math.ceil((y-end)/dy-.15)),st=(y-end)/m;for(let j=1;j<=m;j++){y-=st;norm(j===m?end:y,j>m-2)}
  if(w.snowy&&!w.ice)for(const h of H)if(!h.lg&&r()<.12+.05*lv)h.snow=true;
  return H}
// はじめに取りつく2つの手がかり（(x,y) に近く、つかめる組）
function alpPair(w,x,y){let best=null,bs=1e9;for(const a of w.holds)for(const b of w.holds){if(a===b||a.gone||b.gone||a.loose||b.loose||a.x>=b.x||!okPair(a,b))continue;const s=Math.abs((a.y+b.y)/2-y)+Math.abs((a.x+b.x)/2-x)*.6+Math.abs(a.y-b.y)*.3;if(s<bs){bs=s;best=[a,b]}}return best}
/* ---- 上のはしまでの、いちばんよい登り方（案内の輪と、行き止まりをさけるのに使う）。V＝両手の組から上のはしまでの手間 ---- */
const alpCost=h=>1+(h.loose?1000:0)+(h.s==='k'?.55:h.s==='b'?-.12:0)+(h.wet||h.wet0?.5:0);
function alpSolve(w){const H=w.holds,N=H.length,V=new Float32Array(N*N).fill(1e6),ok=[];H.forEach((h,i)=>{h.ix=i});for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(i!==j&&okPair(H[i],H[j])){ok.push([i,j]);if(H[i].y<=w.top+30&&H[j].y<=w.top+30)V[i*N+j]=0}
  const c=H.map(alpCost),near=H.map((h,i)=>H.map((_,j)=>j).filter(j=>j!==i&&Math.abs(H[j].y-h.y)<84));
  for(let n=0,ch=1;ch&&n<60;n++){ch=0;for(const [i,j] of ok){let b=V[i*N+j];for(const k of near[i])if(k!==j&&H[i].y-H[k].y>-16&&okPair(H[k],H[j])){const v=V[k*N+j]+c[k];if(v<b)b=v}for(const k of near[j])if(k!==i&&H[j].y-H[k].y>-16&&okPair(H[i],H[k])){const v=V[i*N+k]+c[k];if(v<b)b=v}if(b<V[i*N+j]-.001){V[i*N+j]=b;ch=1}}}
  w.V=V;w.N=N}
const alpV=(w,a,b)=>w.V&&a&&b?w.V[a.ix*w.N+b.ix]:0;
const alpAfter=(cl,l,h)=>l==='LH'?alpV(cl.w,h,cl.H.RH):alpV(cl.w,cl.H.LH,h);
// F・J で手をのばす先：まっすぐ上の手がかり。← → を押していると、その向きの手がかりをえらぶ
function alpTarget(l){const cl=S.cl,w=cl.w,dir=(KEY.R?1:0)-(KEY.L?1:0),cur=cl.H[l],L=l==='LH';let best=null,bs=-1e9;
  for(const h of w.holds){if(h.gone||occupied(h)||!canMove(l,h))continue;const up=cur.y-h.y,dx=h.x-cur.x;if(!(up>2||dir&&dx*dir>6&&up>-14))continue;
    let sc=up-Math.abs(h.x-alpCx(w,h.y)-(L?-13:13))*.3-(h.sd!==(L?'L':'R')?14:0)+dir*dx*1.5;if(LV.guide==='on'&&!dir)sc-=(h.loose?80:0)+(h.wet?12:0);if(!h.loose&&alpAfter(cl,l,h)>900)sc-=70;
    if(sc>bs){bs=sc;best=h}}
  return best}
// いちばんよい次の1手（案内・自動登り）
function alpBest(){const cl=S.cl;let b=null;for(const l of LIMBS)for(const h of cl.w.holds){if(h.loose||!canMove(l,h)||cl.H[l].y-h.y<-14)continue;const v=alpCost(h)+alpAfter(cl,l,h)+(l===cl.lastL?.3:0);if(v<900&&(!b||v<b.v))b={l,h,v,sc:-v}}return b}
// 岩壁に取りつくとき：そのときの天気で、手がかりをぬらす
function alpStart(w){const g=NV.wg||0,cold=NV.T<-1;for(const h of w.holds){const q=hh(hashStr(h.id)%977);h.wet=!w.ice&&!!(h.wet0||g>.25&&q<g*.85&&!(h.s==='b'&&q>.25))||w.ice&&!!h.wet0;h.gl=h.wet&&cold?1:0}if(!w.pits)w.pits=[];alpSolve(w);S.pitT=0;
  if(w.ice){const a=S.eq.hand==='axe',c=S.eq.feet==='cramp';if(!a||!c)alpTell('icew',`氷の壁です。${a?'':alKey('2 キーのピッケル','ピッケル')}${a||c?'':'と、'}${c?'':alKey('4 キーのアイゼン','アイゼン')}がないと、手がすぐにすべります。`,4)}
  else if(w.forks&&w.forks.length)alpTell('fork','手がかりが左右の列に分かれています。大きい石は休めますが段が多く、小さい石は早いかわりに力を使います。'+alKey('← → を押しながら F・J で、列をえらびます。','つかみたい手がかりを、指でおしてえらびます。'),6)}
// その手がかりを、1つの手でつかんでいられる秒数（0＝いつまでも）
function alpGrip(h){const w=S.cl.w,A=ALP.hold;if(w.ice){const a=S.eq.hand==='axe',c=S.eq.feet==='cramp';return a&&c?(h.wet?A.wet*1.6:0):a||c?A.ice*2:A.ice}return h.wet?(h.gl?A.ice:A.wet)*(h.s==='k'?.8:1)*(1-.25*(S.numb||0)):0}
// つかまっている間（1こま）。手がすべったら true
function alpHang(dt){const cl=S.cl,w=cl.w,A=ALP.hold,mv=cl.mv,H=cl.H,N=1+.35*(S.numb||0);let d=0,big=!mv;if(!cl.g)cl.g={LH:{t:0},RH:{t:0}};
  for(const l of LIMBS){const q=cl.g[l];if(mv&&mv.l===l&&mv.reach){q.h=null;q.t=0;continue}const h=H[l];if(q.h!==h){q.h=h;q.t=0}if(mv&&mv.l===l)continue;d=Math.max(d,A.hang[h.s]||A.hang.m);if(h.s!=='b')big=false;
    const lim=alpGrip(h);if(lim)big=false;q.f=0;if(lim){q.t+=dt;q.f=q.t/lim;if(q.f>=1){q.t=q.f=0;cl.mv=null;cl.next=null;if(CH.grab[l])Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=grabC(l,h,9);useSt(3);puff(h.x,h.y,2);
      miss(w.ice||h.gl?'icehold':'wethold',w.ice?'氷にかけた手がすべりました。ピッケルとアイゼンをつけると、しっかり止まれます。':'ぬれた手がかりに長くつかまっていたので、手がすべりました。ぬれた岩では、止まらずに次の手を出します。');return true}}}
  if(big){S.stam=Math.min(stCap(),S.stam+A.rest*(1-.5*NV.air)*dt);cl.rest=(cl.rest||0)+dt;if(S.stam>TT.st.low)S.toldEmpty=S.toldLow=0}else{useSt(d*N*dt);cl.rest=0}
  // 支点を打つ：↓ を押しつづける
  const y=(H.LH.y+H.RH.y)/2,L=w.pits[w.pits.length-1],can=S.pit>0&&!mv&&!S.al.rk.ev&&w.by-y>64&&(!L||L.y-y>ALP.pit.gap);S.pitOK=can;
  if(can&&KEY.D){const o=S.pitT;S.pitT+=dt;if(Math.floor(o*5.6)!==Math.floor(S.pitT*5.6))sndSyn('hammer',.5);if(S.pitT>=ALP.pit.t){S.pitT=0;S.pit--;w.pits.push({x:(H.LH.x+H.RH.x)/2,y:y+5,t:T});useSt(ALP.pit.st);sndSyn('hammer',.9);toast(`支点を打って、ロープをかけました（のこり${S.pit}つ）。`,1.8)}}else S.pitT=0;
  if(can&&S.pit===ALP.pit.n&&w.by-y>80)alpTell('pit',alKey('↓ を押しつづけると、岩に支点を打てます。','「支点」を押しつづけると、岩に支点を打てます。')+'まちがえて落ちても、支点の所で止まります。',4.5);
  return false}
/* ---- 残置ロープ：自分のロープがないとき、前の登山者が残した古いロープで一枚岩を登る。とちゅうで、1回だけ切れはじめる ---- */
const alpNoRope=()=>!!(NV&&S&&S.carry&&!S.carry.rope);
function alpOld(w){if(!alpNoRope())return false;if(S.oldW!==w.id){S.oldW=w.id;S.oldT=T;S.oldC=T}if(T-S.oldC>.4)S.oldT=T;S.oldC=T;alpTell('old','ロープを持っていません。前の登山者が残した古いロープ（残置ロープ）を使います。傷んでいて、切れるおそれがあります。',5);return T-S.oldT>ALP.old.wait}
const alpOldCut=w=>ALP.old.cut[0]+(ALP.old.cut[1]-ALP.old.cut[0])*hh(w.seed%911);
// たぐって上がるたびに見る。切れはじめる高さに来たら true
function alpOldGo(r){if(!r.old||r.cut)return false;const f=1-Math.min(r.on.LH,r.on.RH)/r.segs.length;if(f<r.old)return false;r.cut=1;S.shake=.3;sndPlay('rope',1);miss('oldrope','古いロープが切れはじめました。残置ロープは傷んでいるので、自分のロープを持っていくと安全です。');return true}
/* ---- 支点で止まる ---- */
const alpPitOn=()=>NV&&S&&S.mode==='climb'&&S.cl&&S.cl.w.pits&&S.cl.w.pits.length>0;
function alpCatch(){const w=S.cl.w,p=w.pits.pop();releaseAll();S.cl=null;S.mode='drop';S.drop={t:0,w,p,x0:CH.base.position.x,y0:feetY(),y1:Math.min(w.by-4,p.y+70),sd:Math.random()<.5?-1:1};sndPlay('scream',.5)}
function dropCtl(dt){const D=S.drop;D.t+=dt;const tf=Math.sqrt(2*Math.max(12,D.y1-D.y0)/1000),px=D.p.x;let x,y;
  if(D.t<tf){const f=D.t/tf;y=D.y0+(D.y1-D.y0)*f*f;x=D.x0+(px+D.sd*7-D.x0)*f}
  else{const u=D.t-tf;if(!D.hit){D.hit=1;S.shake=.4;sndPlay('rope',1);useSt(ALP.pit.hit);puff(px,D.y1-20,4)}const e=Math.exp(-u*3.2);y=D.y1+Math.sin(u*15)*6*e;x=px+D.sd*(7+Math.sin(u*5)*11)*e;
    if(u>1.05){const w=D.w,h=alpPair(w,px,D.p.y+8)||alpPair(w,alpCx(w,w.by-36),w.by-36);S.drop=null;if(!h){S.cl={w};dropWall();return}S.mode='climb';S.cl={w,H:{LH:h[0],RH:h[1]},mv:null,idle:0,slipT:0};S.stam=Math.max(S.stam,Math.min(stCap(),ALP.pit.rest));setChar((h[0].x+h[1].x)/2,(h[0].y+h[1].y)/2+64);CH.grab.LH=grabC('LH',h[0],8);CH.grab.RH=grabC('RH',h[1],8);setFoot((h[0].x+h[1].x)/2,(h[0].y+h[1].y)/2+64);return}}
  setChar(x,y)}
/* ---- 落石 ---- */
const alpRocky=p=>!!p&&(/[srwWkbya]/.test(p.ch||'')||p.zk==='rock'||p.zk==='scree')&&!(p.easy||p.terrace||p.river||p.bridge);
const alpEv=(A,v)=>{const f=wCl((v-A.min)/(1-A.min),0,1);return A.every[0]+(A.every[1]-A.every[0])*Math.sqrt(f)};
function alpRock(dt){const a=S.al.rk,A=ALP.rock,wall=S.mode==='climb'||S.mode==='rope',b=CH.base,p=PL[S.plat];
  if(!a.ev){if(NV.rock<A.min||!(wall||S.mode==='walk'&&alpRocky(p)&&T-S.gnd<.2&&!S.wade))return;a.n-=dt/alpEv(A,NV.rock);if(a.n>0)return;a.n=.75+Math.random()*.55;
    const vx=b.velocity.x;let x=b.position.x+(wall?0:Math.abs(vx)>.5?Math.sign(vx)*64:0);if(!wall)x=wCl(x,X0(p)+20,X1(p)-20);
    a.ev={t:0,x,wall,p:wall?null:p.id,w:wall?(S.cl||S.rp).w:null,y:wall?b.position.y+8:surf(p,x)};sndPlay('rockfall',.35,1.5);sndSyn('crack',.6);
    alpTell('rock',wall?'小石が落ちてきました。落石です！　'+alKey('↓ を押して','「身をよせる」を押して')+'、岩に体をよせます。':'小石が落ちてきました。落石です！　影の外へ、すぐに動きます。',3);return}
  const e=a.ev;e.t+=dt;
  if(!e.fall&&e.t>A.warn-.42){e.fall=1;alpStones(e);sndPlay('rockfall',.9)}
  if(!e.done&&e.t>A.warn&&e.t<A.warn+.3){const here=e.wall?wall:S.plat===e.p&&S.mode==='walk'&&Math.abs(b.position.x-e.x)<A.w;
    if(here&&!(wall&&KEY.D&&!(S.cl||S.rp).mv)){a.ev=null;miss('collapse',wall?'落石が当たりました。岩壁で小石が落ちてきたら、すぐに体を岩によせます。':'落石が当たりました。小石が落ちてきたら、影の外へ動きます。');return}
    if(e.t>A.warn+.25){e.done=1;S.dodge=(S.dodge||0)+1}}
  if(e.t>A.warn+1)a.ev=null}
// 落ちてくる岩（E2 の物理で動く、見せるだけの岩）
function alpStones(e){const top=cam.y-46,A=ALP.rock,p=e.p&&PL[e.p],D=Math.max(140,e.y-top),v0=(D/.42-210)/60;if(p)for(const q of C.plats)for(const s of q.fxSegs||[])s.collisionFilter.category=q===p?CAT.ter|CAT.cur:CAT.ter;
  for(let i=0;i<9;i++){const r=i<3?8+Math.random()*4:3.4+Math.random()*3,b=Bodies.polygon(e.x+(i<3?[0,-.6,.6][i]*A.w+(Math.random()-.5)*10:(Math.random()-.5)*A.w*2),top-Math.random()*(i<3?16:120),6,r,{density:.003,friction:.3,restitution:.35,frictionAir:0,collisionFilter:{category:CAT.fx,mask:p?CAT.cur:0}});
    Body.setVelocity(b,{x:(Math.random()-.5)*.7,y:v0*(.95+Math.random()*.1)});Body.setAngularVelocity(b,(Math.random()-.5)*.3);b.kind='rock';b.r=r;b.fall=1;Composite.add(E2.world,b);S.fx.push(b)}}
/* ---- 雪崩：雪の急な斜面（p.steepsn）のまん中あたりに、なだれの通り道がある ---- */
function alpGully(p){if(!p||!p.steepsn)return null;if(p.gu===undefined){const a=X0(p),b=X1(p),w=(b-a)*ALP.ava.part,c=a+(b-a)*(.42+.16*hh(Math.round(a)%911));p.gu=[c-w/2,c+w/2]}return p.gu}
function alpAva(dt){const a=S.al.av,A=ALP.ava,p=PL[S.plat],gu=alpGully(p),x=CH.base.position.x;
  if(!a.ev){if(!gu||NV.ava<A.min||S.mode!=='walk')return;const near=x>gu[0]-70&&x<gu[1]+70;if(near)alpTell('gully','ここは、なだれの通り道です。木がなく、雪のかたまりが落ちています。止まらずに、急いでわたります。',4);if(S.t<a.cool||x<gu[0]||x>gu[1])return;
    if(Math.random()<NV.ava*A.k*dt){a.ev={t:0,p:p.id,g:gu};sndSyn('whump',1);sndPlay('avalanche',.6);S.shake=Math.max(S.shake||0,.3);alpTell('ava','足の下で「ドン」と音がしました。雪崩です！　通り道の外へ出ます。',2.6)}return}
  const e=a.ev;e.t+=dt;if(e.t>A.warn-.3&&!e.r){e.r=1;sndPlay('avalanche',1)}if(e.t>A.warn-.4&&e.t<A.warn+.9)S.shake=Math.max(S.shake||0,.12);
  if(!e.done&&e.t>A.warn&&e.t<A.warn+.7&&S.plat===e.p&&(S.mode==='walk'||S.mode==='trip')&&x>e.g[0]+4&&x<e.g[1]-4){a.ev=null;a.cool=S.t+A.cool;miss('avalanche','雪崩にまきこまれました。なだれの通り道では、雪がゆるむ昼すぎをさけ、1人ずつ急いでわたります。');return}
  if(e.t>A.warn+.7&&!e.done){e.done=1;S.dodge=(S.dodge||0)+1}if(e.t>A.warn+1.8){a.ev=null;a.cool=S.t+A.cool}}
/* ---- 雷：尾根や山頂では、しゃがんでやりすごす ---- */
const alpHigh=p=>!!p&&!!(p.exposed||p.ridge||p.top);
function alpBolt(dt){const a=S.al.bo,A=ALP.bolt,p=PL[S.plat],on=S.mode==='walk'&&alpHigh(p);
  if(!a.ev){if(NV.thun<A.min)return;a.n-=dt/alpEv(A,NV.thun);if(a.n>0)return;a.n=.7+Math.random()*.6;if(!on){S.flash=.32;sndSyn('thunder',.45);alpTell('thun0','雷が近づいています。尾根や山頂に出る前に、低い所で待つこともできます。',3.6);return}
    a.ev={t:0};sndSyn('buzz',.8);alpTell('bolt','髪の毛がさか立ち、道具が青く光っています。雷が落ちます！　'+alKey('↓ を押して','「しゃがむ」を押して')+'、その場でしゃがみます。',3);return}
  const e=a.ev;e.t+=dt;if(Math.floor(e.t*2.5)!==Math.floor((e.t-dt)*2.5))sndSyn('buzz',.4+.4*e.t/A.warn);if(e.t<A.warn)return;a.ev=null;sndSyn('thunder',1);
  if(on&&!(KEY.D&&!KEY.L&&!KEY.R&&T-S.gnd<.2)){S.flash=1;miss('lightning','雷が近くに落ちました。しびれや青い光は、雷が落ちる前ぶれです。すぐにしゃがみます。')}else{S.flash=.9;S.shake=.3;S.dodge=(S.dodge||0)+1}}
/* ---- 寒さ ---- */
function alpCold(dt){const a=S.al.co,A=ALP.cold;S.numb=wCl((A.numb-S.warm)/A.numb,0,1);if(S.warm<A.numb)alpTell('numb','体が冷えて、手がかじかんできました。'+(S.eq.rain?'':alKey('雨具（7）を着る、','雨具を着る、'))+'食べる、山小屋やキャンプで休むと、あたたまります。',4);
  if(S.warm>.5){a.z=Math.max(0,a.z-dt);return}a.z+=dt;if(a.z>A.zero&&S.t>a.again&&S.mode==='walk'&&T-S.gnd<.2&&!S.slip){a.z=0;a.again=S.t+A.again;miss('cold','体が冷えきって、足が動かなくなりました。食べて、雨具を着て、山小屋やキャンプであたたまります。')}}
// 危険の1こま（engineStep から）
function alpTick(dt){if(!S.al)return;NV.wg=wCl((NV.wg||0)+dt*(NV.rain>.1?.06*NV.rain:-.006*(1+2*NV.sun)),0,1);if(S.mode==='walk'||S.mode==='climb'||S.mode==='rope'||S.mode==='trip'){alpRock(dt);if(S.halt)return;alpAva(dt);if(S.halt)return;alpBolt(dt);if(S.halt)return;alpCold(dt)}}
// 雪の急な斜面で、アイゼンがないとき：おそくなり、ときどき足をすべらせる（walkCtl から）。戻り値＝速さの割合
function alpSnow(p,dir,gnd,dt){if(!NV||!p.steepsn||S.eq.feet==='cramp')return 1;alpTell('cramp','雪の急な斜面です。'+alKey('4 キーで','')+'アイゼンをつけると、すべりにくくなります。',3);
  if(gnd&&dir&&!S.slip&&S.t>(S.slipCool||0)&&Math.random()<ALP.snow.slip*dt)S.slip={t:0,dur:S.eq.hand==='axe'?.5:1.2+Math.random()*.6,v:0};return ALP.snow.sp}
// 問題に正しく答えたあと（onMissOk から）
function alpOk(type){const s=S;if(type==='cold')s.warm=Math.max(s.warm,34);if(s.ev&&s.ev.pit){alpCatch();return}if(type==='tired'&&s.mode==='climb'){if(s.ev)s.stam=Math.max(s.stam,20);else dropWall()}if(s.al){s.al.rk.ev=s.al.av.ev=s.al.bo.ev=null}}
