/* ===== トレイルランナー 物理の試しコース =====
   体・岩壁・ロープ・落石は Matter.js（物理エンジン）で動かし、絵はアバターの部品で描く。 */
let Engine,Bodies,Body,Composite,Constraint,Events;function initMatter(){({Engine,Bodies,Body,Composite,Constraint,Events}=Matter)}
// 画面の大きさ（論理の長さ）。高さはいつも 720。横は窓の形に合わせて変わる（src/t4_stage.js の stageFit）
let LW=1280;const LH=720;let Z=1.5;
const TT={walk:2.1,jx:2,dash:1.7,jump:6.2,maxDrive:48,step:1000/60,
  st:{max:100,up:.1,upk:.012,down:.04,dash:5,jump:2.5,move:.9,food:45,eat:2.5,rest:15,restSt:15,still:3,stillT:1,terrace:8,low:25,tired:.6}};
// still＝道で立ち止まっている間、1秒にもどるスタミナ（stillT 秒止まってから。川の中・めまい中はもどらない）
// terrace＝大岩壁の岩だな（テラス）で立ち止まっている間、1秒にもどるスタミナ
// food＝行動食1つでもどるスタミナ　eat＝食べ終わるまでの秒数（歩きながら食べる）　rest・restSt＝食料がないときに座って休む秒数と、もどるスタミナ
// 倒木の当たりの大きさ（横・高さ）
const LOG={w:60,h:20};
/* ---- レベルごとの条件 ---- */
// gust＝突風の強さ（0〜1）。強いほど、ときどき体が風に流されて、思いどおりに歩けなくなる
// stamK＝スタミナの減り方（1が標準）　food＝最初に持っている行動食の数　trip＝スタミナが0のとき、1秒あたりにつまずいて転ぶ割合
// huts＝山小屋の数（山小屋の問題は、ミスの問題とは別に、配られた問題の最後のほうから使う）
// thinSt＝空気がうすい所で酸素を使わないとき、1秒あたりに減るスタミナ　dizzyT・dizzy＝酸素を使わずに何秒いると、めまいが起きはじめるかと、そのあと1秒あたりに起きる割合
const LEVELS=[
 {n:1,name:'晴れ',gust:0,dy:22,extra:1,loose:.08,wind:.25,wet:0,snow:0,hang:.2,reach:0,cold:0,guide:'on',sky:0,posts:1,stamK:1,food:2,trip:.15,thinSt:0,dizzyT:0,dizzy:0,huts:1},
 {n:2,name:'くもり・風',gust:0.25,dy:24,extra:.8,loose:.14,wind:.45,wet:0,snow:0,hang:.25,reach:4,cold:0,guide:'on',sky:.18,posts:1,stamK:1.3,food:2,trip:.2,thinSt:0,dizzyT:0,dizzy:0,huts:1},
 {n:3,name:'雨',gust:0.35,dy:26,extra:.5,loose:.2,wind:.55,wet:.25,snow:0,hang:.3,reach:6,cold:.1,guide:'late',sky:.42,rain:1,stamK:1.5,food:2,trip:.3,thinSt:0,dizzyT:0,dizzy:0,huts:2},
 {n:4,name:'強風',gust:1,dy:28,extra:.2,loose:.26,wind:.95,wet:.1,snow:0,hang:.35,reach:7,cold:.1,guide:'off',sky:.3,rain:.3,stamK:1.65,food:2,trip:.35,thinSt:2.4,dizzyT:8,dizzy:.3,huts:2},
 {n:5,name:'吹雪',gust:0.8,dy:30,extra:0,loose:.3,wind:1,wet:0,snow:.45,hang:.4,reach:8,cold:.18,guide:'off',sky:.55,blizzard:1,stamK:1.8,food:2,trip:.4,thinSt:3,dizzyT:6,dizzy:.35,huts:2}];
/* ---- 登山の道具 ---- */
// kg＝重さ。PACK.cap＝リュックに入る重さ（kg）　PACK.k＝いっぱいに入れたとき、スタミナが何割多く減るか　PACK.foodMax＝食料を持てる数
const GUSTW=1,GUSTV=.55;   // 突風の何秒前に知らせるか
const PACK={cap:7,k:.3,foodMax:4};
const ITEMS=[
 {k:'rope',name:'ロープ',kg:2,slot:'hand',desc:'一枚岩を登るときに使う'},
 {k:'axe',name:'ピッケル',kg:1,slot:'hand',desc:'雪の上ですべっても止まれる'},
 {k:'pole',name:'ストック',kg:0.5,slot:'hand',desc:'坂道でつかれにくく、体がふらつきにくい'},
 {k:'cramp',name:'アイゼン',kg:1,slot:'feet',desc:'凍った斜面を歩ける（土や岩の道では歩きにくい）'},
 {k:'oxy',name:'酸素ボンベ',kg:3,slot:'oxy',desc:'空気がうすい所で使う（使うと減る）'},
 {k:'lamp',name:'ヘッドランプ',kg:0.2,slot:'lamp',desc:'日がくれても足もとが見える'},
 {k:'rain',name:'雨具',kg:0.5,slot:'rain',desc:'雨や雪で体が冷えない'},
 {k:'food',name:'食料',kg:0.5,slot:'food',desc:'歩きながら食べる行動食。スタミナが40もどる'}];
let LV=LEVELS[0],C=null,E1=null,E2=null,CH=null,cam={x:0,y:0},T=0;
const WIND={t:0,v:0},KEY={L:0,R:0,S:0,U:0,D:0};let jumpQ=0,foodQ=0,usedKeys=0,hover=null,shownHint={},toastT=0;
const PL={},WL={};const PH=64,PS=PH/120;
/* ---- アバター（見本Aの部品） ---- */
const RIG={front:null,back:null,pivot:null};let RIGD=null,RC={arm:'#e2b934',leg:'#3b4650',boot:'#5a3b25'};
const RIGK=3;   // 部品の絵の細かさ（100×120 の座標の何倍で焼くか）
function svgImg(gs){return new Promise(ok=>{const im=new Image(),W=100*RIGK,H=120*RIGK;im.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);ok(c)};im.onerror=()=>ok(null);
  // 足もとの影の輪は、体といっしょに回ると変なので取りのぞく（影は body.js が地面にかく）
  gs=String(gs).replace(/<ellipse[^>]*cy="11\d"[^>]*fill="rgba\(0,0,0[^>]*\/>/,'');
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="'+W+'" height="'+H+'">'+gs+'</svg>')})}
const col=(s,re,d)=>{const m=String(s||'').match(re);return m?m[1]:d};
// アバターの部品（ソーシャルトレイルの avatarRig）を読みこむ
async function loadRig(rd){RIGD=rd;RIG.front=RIG.back=null;if(!rd||!rd.front||!rd.back)return;RIG.pivot=rd.pivot;
  RC={arm:col(rd.back.armL,/stroke="(#[0-9a-fA-F]{3,6})"/,'#e2b934'),leg:col(rd.back.legL,/fill="(#[0-9a-fA-F]{3,6})"/,'#3b4650'),boot:col(rd.back.legL,/rect[^>]*fill="(#[0-9a-fA-F]{3,6})"/,'#5a3b25')};
  const o={};for(const v of ['front','back']){o[v]={};for(const k of ['head','body','armL','armR','legL','legR'])o[v][k]=rd[v][k]?await svgImg(rd[v][k]):null}RIG.front=o.front;RIG.back=o.back}
const ready=()=>RIG.back&&RIG.back.body&&RIG.front&&RIG.front.head;

/* ---- 地形の計算 ---- */
const X0=p=>p.pts[0][0],X1=p=>p.pts[p.pts.length-1][0];
function surf(p,x){const a=p.pts;if(x<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(x<=a[i][0]){const f=(x-a[i-1][0])/((a[i][0]-a[i-1][0])||1);return a[i-1][1]+(a[i][1]-a[i-1][1])*f}return a[a.length-1][1]}
const inR=(rs,x)=>(rs||[]).some(s=>x>=s[0]&&x<=s[1]);
// すき間（gap）の両がわの道。つづら折りでは、同じ x に高さのちがう道が重なるので、高さのいちばん近い組をえらぶ（pa・pb＝道の番号、ya・yb＝両がわのふちの高さ）
function gapLk(g){if(g.pa!==undefined)return g;g.pa=g.pb=null;let d0=1e9;const R0=C.plats.filter(q=>Math.abs(X0(q)-g.b)<3);for(const a of C.plats)if(Math.abs(X1(a)-g.a)<3)for(const b of R0){if(a===b)continue;const ya=surf(a,g.a),yb=surf(b,g.b),d=Math.abs(ya-yb);if(d<d0){d0=d;g.pa=a.id;g.pb=b.id;g.ya=ya;g.yb=yb}}return g}
// x の所にあるすき間のうち、高さ y の道にいちばん近い物（m＝両がわへ広げて見るはば、lim＝高さのちがいの限度、f＝種類の条件）
function gapAt(x,y,m,lim,f){let r=null,d0=lim;for(const g of C.gaps){if(x<=g.a-m||x>=g.b+m||f&&!f(g)||gapLk(g).pa==null)continue;const d=Math.min(Math.abs(y-g.ya),Math.abs(y-g.yb));if(d<d0){d0=d;r=g}}return r}
function makeHolds(w){const r=rng(w.seed*31+LV.n),H=[];if(w.rope){w.holds=[];return}if(NV){alpHolds(w);return}const dy=LV.dy,n=Math.ceil((w.by-w.top-6)/dy);let id=0;
  for(let i=1;i<=n;i++){const f=i/n,y=Math.max(w.top+6,w.by-i*dy),cx=w.bx+14+(w.ex-w.bx-14)*f;
    const a={id:w.id+'_'+(id++),x:cx-13+(r()-.5)*7,y:y+(r()-.5)*5},b={id:w.id+'_'+(id++),x:cx+13+(r()-.5)*7,y:y+(r()-.5)*5};
    if(i>1&&i<n-1&&r()<LV.loose){const L=r()<.5?a:b;L.loose=true;H.push({id:w.id+'_'+(id++),x:L.x+(L===a?-9:9),y:L.y+9})}
    H.push(a,b);if(i%3===0&&r()<LV.extra)H.push({id:w.id+'_'+(id++),x:cx+(i%2?-30:30)+(r()-.5)*6,y:y-6+(r()-.5)*6})}
  for(const h of H){if(r()<LV.wet)h.wet=true;if(r()<LV.snow)h.snow=true}w.holds=H}
let ROUTE_LEN=1;
// 近道（br）の上では、折り返しの地点と合流する地点の道のりを、高さの割合でつなぐ
function rxAt(r){const L=C.legs.find(l=>l.p===r.p);return L?L.s+Math.max(0,Math.min(L.len,Math.abs(r.x-L.a))):0}
function rxBr(br){const f=Math.max(0,Math.min(1,(br.y0-CH.base.position.y)/(br.y0-br.y1)));const a=rxAt(br.r0),b=rxAt(br.r1);return a+(b-a)*f}
function rxNow(){if(!S)return 0;const w=S.cl?S.cl.w:S.rp?S.rp.w:null;if(w){if(w.br)return rxBr(w.br);const L=C.legs.find(l=>l.w===w.id);return L.s+Math.max(0,Math.min(L.len,w.by-CH.base.position.y))}
  if(S.mode==='mant'&&S.mant&&S.mant.w&&S.mant.w.br)return rxBr(S.mant.w.br);
  const L=C.legs.find(l=>l.p===S.plat);if(!L){const p=PL[S.plat];if(p&&p.br)return rxBr(p.br);if(p&&p.det){const WLg=C.legs.find(l=>l.w===p.det.w);return WLg.s+WLg.len*Math.max(0,Math.min(1,(p.det.y0-CH.base.position.y)/(p.det.y0-p.det.y1)))}return 0}return L.s+Math.max(0,Math.min(L.len,Math.abs(CH.base.position.x-L.a)))}

/* ---- 物理の世界をつくる ---- */
const CAT={ter:1,ch:2,fx:4,cur:8};
function segBody(a,b,th,opt){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,vx=-uy,vy=ux;
  return Bodies.rectangle((a[0]+b[0])/2+vx*th/2,(a[1]+b[1])/2+vy*th/2,len+1.5,th,Object.assign({isStatic:true,angle:Math.atan2(dy,dx)},opt))}
function buildWorld(){
  E1=Engine.create({gravity:{x:0,y:1,scale:.001}});E2=Engine.create({gravity:{x:0,y:1,scale:.001}});
  for(const p of C.plats){p.segs=[];for(let i=1;i<p.pts.length;i++){const a=p.pts[i-1],b=p.pts[i],mx=(a[0]+b[0])/2;const ice=inR(p.ice,mx);
      const s1=segBody(a,b,12,{friction:ice?.02:.9,frictionStatic:ice?.05:2,label:'ter',collisionFilter:{category:CAT.ter,mask:CAT.ch}});s1.plat=p;s1.ice=ice;p.segs.push(s1);Composite.add(E1.world,s1);
      const s2=segBody(a,b,12,{friction:.4,collisionFilter:{category:CAT.ter,mask:CAT.fx}});(p.fxSegs=p.fxSegs||[]).push(s2);Composite.add(E2.world,s2)}
    for(const L of p.logs||[]){const y=surf(p,L),an=Math.atan2(surf(p,L+5)-surf(p,L-5),10);const lg=Bodies.rectangle(L,y-LOG.h/2+.5,LOG.w,LOG.h,{isStatic:true,angle:an,chamfer:{radius:9},label:'ter',friction:.8,collisionFilter:{category:CAT.ter,mask:CAT.ch}});lg.plat=p;lg.log=1;Composite.add(E1.world,lg)}}
  // 岩壁・一枚岩の下では、それ以上前へ進めないようにする（ロープを出していないときに、道のはしから落ちないように）
  for(const p of C.plats)if(p.wall){const e=p.pts[p.pts.length-1];Composite.add(E1.world,Bodies.rectangle(e[0]+4,e[1]-25,6,50,{isStatic:true,label:'post',friction:0,collisionFilter:{category:CAT.ter,mask:CAT.ch}}))}
  // つづら折りの曲がり角には、行き過ぎないように岩を置く（posts:1 のレベルだけ。レベル3からは置かない）
  C.posts=[];const brk=C.brk||[];if(LV.posts)for(const p of C.plats)for(const q of C.plats){if(p===q)continue;for(const [ep,eq] of [[p.pts[p.pts.length-1],q.pts[q.pts.length-1]],[p.pts[0],q.pts[0]]]){if(Math.abs(ep[0]-eq[0])<1&&Math.abs(ep[1]-eq[1])<1&&!brk.some(k=>Math.abs(k.x-ep[0])<2&&Math.abs(k.y-ep[1])<2)&&!C.posts.some(o=>Math.abs(o.x-ep[0])<2&&Math.abs(o.y-ep[1])<2)){
    const right=ep===p.pts[p.pts.length-1];const o={x:ep[0]+(right?9:-9),y:ep[1]-10};C.posts.push(o);Composite.add(E1.world,Bodies.rectangle(o.x,o.y,10,28,{isStatic:true,chamfer:{radius:3},label:'post',friction:.2,collisionFilter:{category:CAT.ter,mask:CAT.ch}}))}}}
  Events.on(E1,'collisionStart',e=>{for(const pr of e.pairs)contact(pr,true)});
  Events.on(E1,'collisionActive',e=>{for(const pr of e.pairs)contact(pr,false)});
}
// 道は下からはすり抜け、上からは乗れる（つづら折りの下の道を歩けるように）
function contact(pr,start){const a=pr.bodyA,b=pr.bodyB;const ter=a.label==='ter'?a:b.label==='ter'?b:null;if(!ter||!CH)return;const part=ter===a?b:a;
  const body=part.parent||part,p=ter.plat;
  if(S&&S.ign===p&&!S.dead){pr.isActive=false;return}
  if(S&&p&&p.bridge&&(S.mode==='trav'||S.dead)){pr.isActive=false;return}
  // 上の道の倒木には、下からはぶつからない（下の道でジャンプしたとき、頭の上の丸太に引っかからないように）
  if(ter.log&&S&&!S.dead&&p&&S.plat!==p.id&&CH.base.position.y>ter.position.y-6){pr.isActive=false;return}
  if(start&&!ter.log){const sy=surfLine(ter,part.position.x);const fb=S&&!S.dead?CH.base:body,bot=S&&!S.dead?CH.base.bounds.max.y:part.bounds.max.y;const dy=Math.max(0,fb.position.y-fb.positionPrev.y);if(bot-dy>sy+5){pr.isActive=false;return}}
  if(body===CH.base&&pr.isActive){const n=pr.collision.normal;S.gnd=T;S.gndN=Math.abs(n.y);S.gndPlat=p;S.gndIce=!!ter.ice}}
function surfLine(seg,x){const p=seg.plat;return surf(p,Math.max(X0(p),Math.min(X1(p),x)))}
/* ---- 体（頭と胴は1つ、足の玉、2本の腕） ---- */
function makeChar(x,y){const grp=Body.nextGroup(true);const F={group:grp,category:CAT.ch,mask:CAT.ter};
  const base=Bodies.circle(x,y-5,5,{friction:0,frictionStatic:0,inertia:Infinity,restitution:0,density:.006,collisionFilter:F,label:'base'});
  const tb=Bodies.rectangle(x,y-20,22,20,{chamfer:{radius:6}}),hc=Bodies.circle(x,y-42,11);
  const torso=Body.create({parts:[tb,hc],friction:.4,frictionAir:.02,collisionFilter:{group:grp,category:CAT.ch,mask:0},label:'torso'});
  const o0={x:tb.position.x-torso.position.x,y:tb.position.y-torso.position.y};
  const arm=(sx)=>Bodies.rectangle(x+sx,y-26+8,4,16,{density:.0008,frictionAir:.04,collisionFilter:{group:grp,category:CAT.ch,mask:0}});
  const armL=arm(-10),armR=arm(10);
  const sh=(b,sx)=>Constraint.create({bodyA:torso,pointA:{x:o0.x+sx,y:o0.y-6},bodyB:b,pointB:{x:0,y:-8},length:0,stiffness:.9,damping:.1});
  const hip=sx=>Constraint.create({bodyA:torso,pointA:{x:o0.x+sx,y:o0.y+10},bodyB:base,pointB:{x:0,y:0},length:Math.hypot(sx,5),stiffness:.45,damping:.12});
  const cs=[sh(armL,-10),sh(armR,10),hip(-4),hip(4)];
  Composite.add(E1.world,[base,torso,armL,armR,...cs]);
  return{base,torso,armL,armR,o0,shL:cs[0],shR:cs[1],hips:[cs[2],cs[3]],grab:{LH:null,RH:null},foot:null}}
function setChar(x,y){const c=CH;Body.setPosition(c.base,{x,y:y-5});Body.setPosition(c.torso,{x:x-c.o0.x,y:y-20-c.o0.y});Body.setAngle(c.torso,0);
  Body.setPosition(c.armL,{x:x-10,y:y-18});Body.setPosition(c.armR,{x:x+10,y:y-18});Body.setAngle(c.armL,0);Body.setAngle(c.armR,0);
  for(const b of [c.base,c.torso,c.armL,c.armR]){Body.setVelocity(b,{x:0,y:0});Body.setAngularVelocity(b,0)}}
const tp=(b,lx,ly)=>{const c=Math.cos(b.angle),s=Math.sin(b.angle);return{x:b.position.x+lx*c-ly*s,y:b.position.y+lx*s+ly*c}};
const shoulder=l=>tp(CH.torso,CH.o0.x+(l==='LH'?-10:10),CH.o0.y-6);
const handPt=l=>tp(l==='LH'?CH.armL:CH.armR,0,8);
const feetY=()=>CH.base.position.y+5;

/* ---- 状態 ---- */
// 山小屋と看板：道のりの決まった割合の所の、平らで安全な道に置く。看板は小屋の手前に2つ（seed から決めるので、みんなで登るときも同じ場所）
// HUT_TOP＝山頂の手前、この道のり（ゲームの中の長さ）より上には山小屋を置かない
const HUT_TOP=420;
function placeHuts(seed){C.huts=[];C.boards=[];const n=LV.huts||0;if(!n)return;const lastLeg=C.legs[C.legs.length-1];const fr=n===1?[.5]:n===2?[.36,.7]:Array.from({length:n},(_,i)=>(i+1)/(n+1));
  const busy=(p,x,w)=>p.river||(C.rivers||[]).some(r=>x>r.a-w-60&&x<r.b+w+40)||(p.logs||[]).some(v=>Math.abs(v-x)<w+30)||inR(p.scree,x)||inR(p.ice,x)||C.gaps.some(g=>x>g.a-w-40&&x<g.b+w+40)
    ||Object.values(C.bigs||{}).some(b=>b&&b.p===p.id&&Math.abs(b.x-x)<w+100)||(C.signs||[]).some(s=>s.p===p.id&&Math.abs(s.x-x)<w+20);
  // 道のりの長さ（rx）の所が道（岩壁でない）なら、その道と x を返す
  const at=rx=>{for(const l of C.legs){if(rx>=l.s&&rx<=l.s+l.len){if(!l.p)return null;const k=rx-l.s;if(k<12||l.len-k<12)return null;return{p:l.p,x:l.a+Math.sign(l.b-l.a)*k}}}return null};
  for(const f of fr){const want=f*ROUTE_LEN;let best=null,bd=1e9;
    for(const l of C.legs){if(!l.p||l.len<120||l===lastLeg)continue;const p=PL[l.p],d0=l.b>l.a?1:-1;   // 山頂の道には、山小屋を置かない
      for(let k=50;k<=l.len-50;k+=10){const x=l.a+d0*k,rx=l.s+k;if(rx>ROUTE_LEN-HUT_TOP)continue;if(busy(p,x,50)||Math.abs(surf(p,x-50)-surf(p,x+50))>34)continue;
        // 看板を置けない所は、少し遠くても選ばない（看板2つ＞看板1つ）
        const b1=at(rx-110),b2=at(rx-230)||at(rx-180),nb=(b1&&!busy(PL[b1.p],b1.x,10)?1:0)+(b2&&!busy(PL[b2.p],b2.x,10)?1:0);const d=Math.abs(rx-want)+(2-nb)*400;
        if(d<bd&&!C.huts.some(h=>Math.abs(h.rx-rx)<350)){bd=d;best={p:l.p,x,rx,d:d0,b1:nb&&b1&&!busy(PL[b1.p],b1.x,10)?b1:null,b2:b2&&!busy(PL[b2.p],b2.x,10)?b2:null}}}}
    if(best){const i=C.huts.length;C.huts.push({i,p:best.p,x:best.x,rx:best.rx,d:best.d});
      if(best.b2)C.boards.push({p:best.b2.p,x:best.b2.x,hut:i,k:best.b1?'next':'hut'});if(best.b1)C.boards.push({p:best.b1.p,x:best.b1.x,hut:i,k:'hut'})}}}
function hutTick(dt){const x=CH.base.position.x,b=CH.base;S.board=null;
  for(const bd of C.boards||[])if(S.plat===bd.p&&Math.abs(x-bd.x)<60){S.board=bd;break}
  for(const h of C.huts||[]){if(NV&&h.done&&(S.plat!==h.p||Math.abs(x-h.x)>70))h.done=0;if(h.done||S.plat!==h.p)continue;const d=Math.abs(x-h.x);
    if(d<120&&!h.told){h.told=1;if(NV&&dhOn()){alpTell('hut','入り口の前で止まると、中で休み、ここから先の登り方を決めなおせます。',4)}else toast(NV?`<b>${h.n}</b>　${Math.round(h.h).toLocaleString()} m<br>入り口の前で止まると、中で休み、ここから先の登り方を決めなおせます。`:'山小屋があります。入り口の前で止まると、中に入れます。',NV?3.4:2.6)}
    // 入り口の前で止まった（体が0.5秒ほど、ほとんど動かない）
    if(d<26&&T-S.gnd<.12&&!KEY.L&&!KEY.R){if(S.hutX==null||Math.abs(x-S.hutX)>4){S.hutX=x;S.hutWait=0}S.hutWait+=dt;if(S.hutWait>.5){S.hutWait=0;S.hutX=null;h.done=1;if(typeof onHut==='function')onHut(h)}return}}
  S.hutWait=0;S.hutX=null}
function useSt(v){S.stam=Math.max(0,S.stam-v*(LV.stamK||1)*(S.packK||1));
  if(S.stam<TT.st.low&&S.stam>0&&!S.toldLow){S.toldLow=1;toast(S.food>0?'スタミナが少なくなりました。8 キーで食料を食べると、歩きながらスタミナがもどります。立ち止まっても少しずつもどります。':'スタミナが少なくなりました。食料はもうありません。立ち止まると少しずつもどります。',3.4)}
  if(S.stam<=0&&!S.toldEmpty){S.toldEmpty=1;toast('スタミナがなくなりました。足がもつれて転びやすくなり、岩壁やロープも登れません。食料を食べます。',3.4)}}
// 山道を作る（登山者 S は、まだ作らない。山小屋で道をえらび直すときも、ここから作り直す）
function buildCourse(lv,seed,extra){initMatter();LV=LEVELS[lv-1];const plan=wParse(seed);if(plan&&extra&&extra.practice)plan.prac=1;C=genCourse(lv,seed,plan?{plan}:null);NV=C.nv||null;
  for(const k in PL)delete PL[k];for(const k in WL)delete WL[k];C.plats.forEach(p=>PL[p.id]=p);C.walls.forEach(w=>{WL[w.id]=w;makeHolds(w)});
  let acc=0;for(const l of C.legs){l.len=l.p?Math.abs(l.b-l.a):(WL[l.w].by-WL[l.w].top);l.s=acc;acc+=l.len}ROUTE_LEN=acc;if(NV)nvAfter();else placeHuts(seed);
  buildWorld();riverInit();dirtReset();scrReset();RVK={U:0,D:0};CH=makeChar(40,surf(C.plats[0],40))}
function startCourse(lv,seed,extra){seed=seed||('t'+Date.now().toString(36));buildCourse(lv,seed,extra);
  S=Object.assign({x:40,plat:C.plats[0].id,mode:'walk',stam:TT.st.max,food:LV.food==null?2:LV.food,oxy:100,rest:0,t:0,limit:240,mis:0,face:1,safe:{x:40,plat:C.plats[0].id},
     eq:{hand:null,feet:'boots',oxy:false,lamp:false,rain:false},bag:false,gnd:-9,gndN:1,bigDone:{},fx:[],cl:null,rp:null,dead:null,ign:null,tilt:0,thinT:0},extra||{});if(NV){S.limit=S.practice?nvPrac(NV,S.limit):nvLimit(NV,S.limit);nvStart()}
  if(NV)alpInit();invInit();lureInit();buildScenery();WIND.t=0;T=0;shownHint={};usedKeys=0;cam.x=-200;cam.y=-400;Z=ZOOM.walk;if(typeof sndNewClimb==='function')sndNewClimb()}
/* ---- 風 ---- */
function windNow(){if(!LV.wind)return 0;const t=WIND.t,dirn=NV?NV.wdir:Math.sin(t*.045+1)>-.35?-1:1;
  const gust=Math.max(0,Math.sin(t*.55)+Math.sin(t*1.37+1)*.6+Math.sin(t*.23+2)*.5-.35)/1.6;return dirn*Math.min(1.25,LV.wind*(.3+gust*1.1))}
/* ---- ミス（本番では、ここで問題が出る） ---- */
const DIEMSG={gap:'穴の底へ落ちる',crumble:'崩れた足場とともに谷へ落ちる',edge:'縁から手がはなれて落ちる',crevasse:'クレバスに落ちる',blow:'風に飛ばされる',fallover:'転んで斜面を転げ落ちる',loose:'岩壁から落ちる',windhand:'岩壁から落ちる',threepoint:'岩壁から落ちる',tired:'岩壁から落ちる',swing:'ロープから落ちる',
  iceslip:'凍った斜面をすべり落ちる',snowslip:'雪の斜面をすべり落ちる',rainslip:'ぬれた道ですべり落ちる',hypoxia:'息が苦しくなって倒れる',trip:'つまずいて転び、斜面を転げ落ちる',dizzy:'めまいでたおれ、斜面を転げ落ちる',collapse:'落石に当たる',flood:'鉄砲水に流される',avalanche:'雪崩にのまれる',lightning:'雷に打たれる',ford:'川の流れに足をとられて、流される',bridge:'吊り橋の穴から、川へ落ちる',trav:'ロープから手がはなれて、川へ落ちる',wethold:'岩壁から落ちる',icehold:'氷の壁から落ちる',cold:'体が冷えきって、たおれる'};
function miss(type,msg,big){S.mis++;(window.__mlog=window.__mlog||[]).push(type+'@'+Math.round(CH.base.position.x));onMiss(type,msg,big)}
function backToSafe(){const p=PL[S.safe.plat];S.dig=null;if(typeof lureBack==='function')lureBack();releaseAll();S.tv=null;S.brg=null;S.wade=0;S.ign=null;S.mode='walk';S.cl=null;S.rp=null;S.plat=p.id;setChar(S.safe.x,surf(p,S.safe.x));useSt(6)}

/* ---- 歩く・跳ぶ ---- */
function geoGround(){const b=CH.base,x=b.position.x,fy=b.position.y+5;let best=null,bd=1e9;
  for(const p of C.plats){if(p===S.ign||p.gone||x<X0(p)||x>X1(p))continue;const d=surf(p,x)-fy;if(d>-2.5&&d<3.5&&Math.abs(d)<bd){bd=Math.abs(d);best=p}}
  for(const p of C.plats){if(!p.logs||x<X0(p)-20||x>X1(p)+20)continue;for(const L of p.logs){if(Math.abs(x-L)<LOG.w/2){const d=surf(p,L)-LOG.h+.5-fy;if(d>-2.5&&d<3.5){S.gnd=T;S.gndN=1;S.gndAng=0;S.gndPlat=p;return}}}}
  if(best){const a=best.pts;let i=1;while(i<a.length-1&&x>a[i][0])i++;const an=Math.atan2(a[i][1]-a[i-1][1],a[i][0]-a[i-1][0]);S.gnd=T;S.gndN=Math.abs(Math.cos(an));S.gndAng=an;S.gndPlat=best}}
const zoneOfY=y=>zoneAt(y);
function walkCtl(dt){const c=CH,b=c.base,dir=(S.pick||S.dig)?0:(KEY.R?1:0)-(KEY.L?1:0);geoGround();const gnd=T-S.gnd<.12;if(dir)S.face=dir;
  if(foodQ){foodQ=0;if(gnd){useItem('food');return}}
  const p=PL[S.plat];const x=b.position.x;
  // 今いる道（足もとの道）と、つづら折りの曲がり角
  if(gnd&&S.gndPlat){S.plat=S.gndPlat.id}
  // 下の道から上の道へ跳び乗って、倒れた木の中に入ってしまったら、近いほうの横へ出す（はさまって動けなくならないように）
  if(gnd){const q=PL[S.plat];for(const L of q.logs||[])if(Math.abs(x-L)<LOG.w/2-4&&feetY()>surf(q,L)-LOG.h+8){const nx=L+(x<L?-1:1)*(LOG.w/2+8);if(nx>X0(q)+4&&nx<X1(q)-4)setChar(nx,surf(q,nx));break}}
  if(S.ign&&Math.abs(x-S.ignX)>34)S.ign=null;
  if(gnd&&dir&&b.velocity.x*dir>-.3&&!S.ign){for(const q of C.plats){if(q===p)continue;for(const e of [q.pts[0],q.pts[q.pts.length-1]]){if(Math.abs(e[0]-x)<18&&Math.abs(e[1]-feetY())<16){
      const nx=e[0]+dir*20;if(nx<X0(q)||nx>X1(q)||nx<X0(p)||nx>X1(p))continue;if(x>=X0(q)-1&&x<=X1(q)+1&&surf(q,nx)<surf(p,nx)-3){S.ign=p;S.ignX=e[0];S.plat=q.id;const up=Math.min(0,surf(q,x)-5.5-b.position.y);if(up<0){for(const o of [b,c.torso,c.armL,c.armR]){Body.setPosition(o,{x:o.position.x,y:o.position.y+up});Body.setVelocity(o,{x:o.velocity.x,y:0})}}}}}}}
  // 段のかどに体が引っかかって、足が着かないまま動けなくなったら、道の上にもどす
  if(gnd||Math.abs(x-(S.hx||0))>.8||Math.abs(b.position.y-(S.hy||0))>.8){S.hT=0;S.hx=x;S.hy=b.position.y}else if((S.hT+=dt)>.45){S.hT=0;setChar(x-dir*3,surf(p,wCl(x-dir*3,X0(p)+2,X1(p)-2)))}
  // 岩壁・一枚岩の下まで来た
  if(dir>0&&p.wall&&x>X1(p)-8&&gnd&&(S.stam<=0||S.eat)){if(S.t>(S.toldNoSt||0)){S.toldNoSt=S.t+4;toast(S.eat?'食べ終わってから登ります。':S.food>0?'力が残っていないので、登りはじめられません。8 キーで食料を食べます。':'力が残っていないので、登りはじめられません。食料がないので、8 キーを押して、座って休みます。',3)}Body.setVelocity(b,{x:Math.min(0,b.velocity.x),y:b.velocity.y})}
  else if(dir>0&&p.wall&&x>X1(p)-8&&gnd){const w=WL[p.wall];if(w.rope){if(w.fixed||S.eq.hand==='rope'||alpOld(w)){startRope(w);return}if(!alpNoRope()&&!S.toldRope){S.toldRope=1;toast('手がかりのない一枚岩です。1 キーでロープを出します。',3)}}else{startWall(w);return}}
  S.brace=!!(KEY.D&&!dir&&T-S.gnd<.12&&(S.burst||S.gustW||Math.abs(WIND.v)>.72));
  const dash=KEY.S&&dir&&S.stam>0&&!S.eat&&!S.dizzy;S.dashing=dash;if(dash)useSt(TT.st.dash*dt);
  let sp=TT.walk*(dash?TT.dash:1)*(S.stam<=0?TT.st.tired:1);
  const onIce=inR(p.ice,x);if(S.eq.feet==='cramp'&&!onIce&&!(NV?snP(p):p.zk==='snow'||p.zk==='ridge'))sp*=.8;if(p.sand&&!dash)sp*=.72;
  sp*=alpSnow(p,dir,gnd,dt);
  const thin=inThin()&&(NV||!S.eq.oxy);if(thin)sp*=NV?1-NVT.air.sp*NV.air:.72;if(S.eat)sp*=.7;if(S.dizzy)sp*=.5;
  const wv=WIND.v,gs=LV.gust||0;if(dir)sp*=dir*wv>0?1+(.1+.3*gs)*Math.abs(wv):Math.max(.35,1-(.25+.3*gs)*Math.abs(wv));
  if(inR(p.scree,x)&&!dash)sp*=.7;if(S.wade)sp*=S.wadeK||1;
  const slopeOK=S.gndN>Math.cos(TT.maxDrive*Math.PI/180);
  // 雪の斜面で強い風を受けながら進もうとすると、足をすべらせて道をすべり落ちる
  const snowy=snP(p)||!NV&&snY(b.position.y);
  if(!S.slip&&snowy&&gnd&&dir&&S.t>(S.slipCool||0)){const ws=Math.abs(WIND.v)+(S.burst?.5:0);if(ws>.55){const ch=(ws-.45)*1.1*(S.eq.feet==='cramp'?.35:1)*(dir*WIND.v<0?1.3:1);
      if(Math.random()<ch*dt){S.slip={t:0,dur:S.eq.hand==='axe'?.5:1.1+Math.random()*.7,v:0};
        if(!S.toldSlip){S.toldSlip=1;toast('強い風で、雪の斜面で足をすべらせました。風が弱いときに進むか、アイゼンをつけます。ピッケルがあると早く止まれます。',3.6)}}}}
  if(S.slip){const L=S.slip;L.t+=dt;const an=S.gndAng||0,sd=Math.abs(an)>.04?Math.sign(an):Math.sign(WIND.v||1),end=L.t>L.dur;
    L.v=end?L.v*.85:Math.min(3.4,L.v+dt*7);if(gnd)Body.setVelocity(b,{x:Math.cos(an)*sd*L.v,y:Math.sin(an)*sd*L.v});
    Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity*.9+sd*.012);
    if(Math.random()<dt*14)puff(b.position.x-sd*4,b.position.y-2,1);
    if(end&&L.v<.4){S.slip=null;S.slipCool=S.t+2.5;if(S.eq.hand==='axe'&&typeof sndPlay==='function')sndPlay('axe');if(S.eq.hand==='axe')toast('ピッケルを雪に突きさして、止まりました。',1.8)}}
  else if(gnd&&slopeOK){const an=S.gndAng||0,up=dir*-an>0,f=up?Math.max(.45,1-Math.abs(an)*180/Math.PI/75):1;const tx=Math.cos(an)*dir*sp*f,ty=Math.sin(an)*dir*sp*f;
    if(dir){S.holdP=null;window.__dbg=[tx.toFixed(2),ty.toFixed(2),b.velocity.x.toFixed(2),sp.toFixed(2),f.toFixed(2)];Body.setVelocity(b,{x:b.velocity.x+(tx-b.velocity.x)*.8,y:b.velocity.y+(ty-b.velocity.y)*.8})}else if(S.burst&&!S.brace&&gs>0){const q=S.burst,v=q.s*Math.sin(Math.min(1,q.t/q.dur)*Math.PI)*GUSTV;S.holdP=null;Body.setVelocity(b,{x:Math.cos(an)*v,y:Math.sin(an)*v})}   // 立ったままだと、突風で風下へじりじり流される
    else{Body.setVelocity(b,{x:b.velocity.x*.5,y:b.velocity.y*.5});if(!S.holdP||Math.abs(S.holdP.x-b.position.x)>3)S.holdP={x:b.position.x,y:b.position.y};else if(!inR(p.scree,x)&&!(p.ice&&inR(p.ice,x)&&S.eq.feet!=='cramp'))Body.setPosition(b,{x:S.holdP.x,y:Math.min(b.position.y,S.holdP.y)})}}
  else if(!gnd&&dir)Body.setVelocity(b,{x:b.velocity.x+(dir*sp-b.velocity.x)*.08,y:b.velocity.y});
  // 突風：ときどき強い風が吹きつけ、体が風下へ流される。風に向かって進むと少したえられる
  if(gs>0){if(S.nextBurst==null)S.nextBurst=S.t+4;
    // 突風の前ぶれ（GUSTW 秒前）：画面のはしに知らせが出る。↓ でしゃがむと、ほとんど流されない
    if(!S.burst&&!S.gustW&&S.t>S.nextBurst-GUSTW&&Math.abs(wv)>.4)S.gustW={at:S.t+GUSTW,s:Math.sign(wv)};
    if(!S.burst&&S.gustW&&S.t>S.gustW.at){const wv=S.gustW.s;S.gustW=null;S.burst={t:0,dur:.8+Math.random()*.7,s:Math.sign(wv)*(.8+Math.random()*.7)*gs};
      if(!S.toldBurst){S.toldBurst=1;toast('突風です！　体が風に流されます。↓ でしゃがむと、流されにくくなります。',3.2)}}
    if(S.burst){const B=S.burst;B.t+=dt;const k=Math.sin(Math.min(1,B.t/B.dur)*Math.PI),against=dir&&Math.sign(dir)!==Math.sign(B.s);
      if(!(gnd&&!dir)){      const push=B.s*k*(gnd?(S.brace?.12:against?.45:1):1.5);Body.setVelocity(b,{x:b.velocity.x+push*.4,y:b.velocity.y});Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity+B.s*k*.01)}
      if(B.t>=B.dur){S.burst=null;S.nextBurst=S.t+2+Math.random()*(5/gs)}}}else{S.burst=null;S.gustW=null}   // 風がおさまったら、突風の知らせも消す
  // 歩いている間は、上半身の重さを足にかけない（坂で後ろへずり落ちないように）
  if(gnd){for(const q of [c.torso,c.armL,c.armR])Body.applyForce(q,q.position,{x:0,y:-q.mass*.001});Body.setVelocity(c.torso,{x:c.torso.velocity.x+(b.velocity.x-c.torso.velocity.x)*.5,y:c.torso.velocity.y+(b.velocity.y-c.torso.velocity.y)*.5})}else Body.setVelocity(c.torso,{x:c.torso.velocity.x+(b.velocity.x-c.torso.velocity.x)*.25,y:c.torso.velocity.y});
  if(gnd&&!dir&&inR(p.scree,x)){Body.setVelocity(b,{x:-p.dir*.18,y:b.velocity.y});S.slide=1}else S.slide=0;
  // ジャンプの受けつけ：着地の少し前に押しても（.14秒）、道のはしをこえたすぐあとに押しても（.16秒）、とべる
  if(jumpQ){if(S.pick||S.dig)jumpQ=0;else if(gnd||T-S.gnd<.16){jumpQ=0;S.gnd=-9;const jx=dir?dir*TT.jx*(dash?TT.dash:1)*(S.stam<=0?.8:1):b.velocity.x;Body.setVelocity(b,{x:jx,y:-TT.jump});Body.setVelocity(c.torso,{x:jx,y:-TT.jump*.95});useSt(TT.st.jump)}else if((jumpQ+=dt)>1.14)jumpQ=0}
  // スタミナ
  if(gnd&&Math.abs(b.velocity.x)>.2){const up=-b.velocity.y*Math.sign(b.velocity.x||1)>0;const ang=Math.acos(Math.min(1,S.gndN))*180/Math.PI;const pk=S.eq.hand==='pole'?.6:1;
    if(up)useSt((TT.st.up+ang*TT.st.upk)*pk*(dash?1.4:1)*dt);else useSt(TT.st.down*pk*dt)}
  if(thin)useSt((LV.thinSt||1.2)*dt);
  if(S.dizzy)Body.setAngularVelocity(c.torso,c.torso.angularVelocity+Math.sin(S.t*2.6)*.0045);
  // つかれて足がもつれる：スタミナが0のまま歩くと、ときどきつまずいて転ぶ
  if(S.stam<=0&&gnd&&dir&&Math.abs(b.velocity.x)>.4&&!S.slip&&!S.burst&&S.t>(S.tripCool||0)&&Math.random()<(LV.trip||0)*dt){startTrip();return}
  // 安全な場所の記録
  if(gnd&&slopeOK&&!S.slip&&!p.river&&!p.cr&&x-X0(p)>40&&X1(p)-x>40&&!onIce)S.safe={x,plat:p.id};
  // 足をすべらせる（雪・雨・氷）
  if(gnd&&dash&&snP(p)&&Math.acos(Math.min(1,S.gndN))>.35){S.wetT=(S.wetT||0)+dt;if(S.wetT>.7){S.wetT=0;Body.setVelocity(b,{x:-dir*3,y:0});
    if(S.eq.hand==='axe'&&typeof sndPlay==='function')sndPlay('axe');if(S.eq.hand==='axe')toast('雪で足をすべらせましたが、ピッケルを突きさして止まりました。',2.4);else miss('snowslip','急な雪の斜面でダッシュして、足をすべらせました。ピッケルがあれば止まれます。')}}
  if(gnd&&dash&&LV.rain&&Math.acos(Math.min(1,S.gndN))>.4){S.wetT=(S.wetT||0)+dt;if(S.wetT>.7){S.wetT=0;Body.setVelocity(b,{x:-dir*3,y:0});miss('rainslip','ぬれた急な道でダッシュして、足をすべらせました。')}}
  if(onIce&&S.eq.feet!=='cramp'&&gnd&&Math.abs(b.velocity.x)>1.2&&b.velocity.x*p.dir<0&&!S.iceT){S.iceT=1;miss('iceslip','凍った斜面ですべりました。アイゼンをつけてから進みます。');setTimeout(()=>S&&(S.iceT=0),2500)}
  // 穴（すき間・クレバス）に落ちかけたら、向こう側の地面の縁を手でつかむ（向こうの縁にぶつかって、はね返ったときも、進む向きの縁をつかむ）
  if(b.velocity.y>0&&T-S.gnd>.06){const gp=gapAt(x,surf(PL[S.plat],x),-1,70,q=>q.kind!=='crumble');
    if(gp){const dir=S.face||Math.sign(b.velocity.x)||1,rx=dir>0?gp.b:gp.a,fp=PL[dir>0?gp.pb:gp.pa];
      if(fp){const ry=dir>0?gp.yb:gp.ya;if(feetY()>ry+14){grabLedge(rx,ry,dir,fp,gp.kind==='crev'?'crevasse':'gap');return}}}}
  // 道のはし（つづら折りの曲がり角など）から足をふみはずしたら、その道の縁を手でつかむ
  if(T-S.gnd>.06&&b.velocity.y>0&&!gapAt(x,surf(p,x),30,70)){const ep=x>X1(p)?p.pts[p.pts.length-1]:x<X0(p)?p.pts[0]:null;
    if(ep&&Math.abs(x-ep[0])>3&&feetY()>ep[1]+14&&!C.plats.some(q=>q!==p&&x>=X0(q)-2&&x<=X1(q)+2&&Math.abs(surf(q,x)-(b.position.y+12))<14)){grabLedge(ep[0],ep[1],x>ep[0]?-1:1,p,'edge');return}}
  // すき間・クレバスに落ちた
  const sp2=PL[S.safe.plat];if(b.position.y>surf(sp2,S.safe.x)+230){const gp=gapAt(x,surf(sp2,S.safe.x),60,1e9);
    if(gp&&gp.kind==='crev'&&S.eq.hand==='axe'){backToSafe();if(typeof sndPlay==='function')sndPlay('axe');toast('クレバスに落ちかけましたが、ピッケルで体を支えて、はい上がりました。',3);return}
    if(gp&&gp.kind==='crumble'){backToSafe();miss('crumble',(gp.snow?'雪の橋':'もろい岩棚')+'の上で足が止まり、足場ごと落ちました。乗ったら止まらずに、ひと続きにわたります。');return}
    backToSafe();miss(gp&&gp.kind==='crev'?'crevasse':'gap',gp&&gp.kind==='crev'?'クレバスに落ちかけました。ダッシュ（Shift）しながらジャンプします。':'足をふみはずしました。すき間の手前でジャンプします。');return}
}
// 腕：歩くと前後にふる。走ると大きく、跳ぶと広げる（体からぶら下がった物理の腕に、角度の目標をあたえる）
function armCtl(){const c=CH,b=c.base,t=c.torso,gnd=T-S.gnd<.12,mv=Math.min(1,Math.abs(b.velocity.x)/1.1);
  S.ph=(S.ph||0)+Math.abs(b.velocity.x)*.17;const amp=(S.dashing?.95:.6)*mv,k=Math.sin(S.ph)*amp;
  let tl,tr;if(S.mode==='rest'){tl=t.angle+.5;tr=t.angle-.5}else if(!gnd){tl=t.angle+1.3;tr=t.angle-1.3}else{tl=t.angle+k+.08;tr=t.angle-k-.08}
  for(const [arm,tg] of [[c.armL,tl],[c.armR,tr]]){let d=tg-arm.angle;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;Body.setAngularVelocity(arm,arm.angularVelocity*.45+d*.32)}}
// 体を立てる力（ぐらぐらするが、起き上がろうとする）
function uprightCtl(dt,k){const t=CH.torso;let a=t.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;Body.setAngle(t,a);
  const dir=(KEY.R?1:0)-(KEY.L?1:0);const tgt=S.mode==='walk'?dir*.12+(S.dashing?dir*.1:0)-WIND.v*.18:0;
  Body.setAngularVelocity(t,t.angularVelocity*.86+(tgt-a)*k);
  // 転んだ
  if(S.mode==='walk'){if(Math.abs(a)>1.15)S.tilt+=dt;else S.tilt=0;if(S.tilt>.45){S.tilt=0;setChar(CH.base.position.x,CH.base.position.y+5);
    miss(Math.abs(WIND.v)>.7?'blow':'fallover',Math.abs(WIND.v)>.7?'強い風にあおられて、たおれました。風が強いときは止まってたえます。':'バランスをくずして、たおれました。')}}}
function windForce(){const f=WIND.v*.00011;for(const b of [CH.torso,CH.armL,CH.armR])Body.applyForce(b,b.position,{x:f*b.mass*(S.mode==='walk'?(PL[S.plat].exposed?.6:.25):S.mode==='trav'?.15:1),y:0});
  if(S.rp)for(const s of S.rp.segs)Body.applyForce(s,s.position,{x:f*s.mass*1.5,y:0})}

/* ---- 岩壁（手がかりを、手でつかむ） ---- */
const LIMBS=['LH','RH'],KEYL={LH:'F',RH:'J'},NAME={LH:'左手',RH:'右手'},SPAN={y:40,x:46};
// 岩壁・ロープのテンポ：early＝手の動きがここまで進む前に反対の手を押すと、手をはなしてしまう（三点支持のミス）。それより後に押すと、終わってすぐ次の手を出す（先に押しておける）
// win＝手の動きが終わってから、この秒数のうちに反対の手を押すと「リズム」が続く　k・max＝リズム1つで手の動きが何割速くなるかと、その上限
const CLIMB={early:.2,win:.45,k:.09,max:5,sway:1.25};   // sway＝ロープがこれより速くゆれているときにたぐると、手がはずれる
// F・J（左手・右手）を押した
function handPress(l){if(!S)return;
  if(S.mode==='walk'){if(l==='LH'&&typeof lurePick==='function')lurePick();return}
  if(S.mode==='trav'){travPress(l);return}
  if(S.mode==='climb'){const cl=S.cl;usedKeys=1;if(cl.mv){if(cl.mv.t>=CLIMB.early||cl.next){if(!cl.next)cl.next=l;return}cmd(l,null);return}climbGo(l)}
  else if(S.mode==='rope'){const r=S.rp;if(r.mv){if(!r.next)r.next=l;return}ropeGo(l)}}
function tempo(o,l){const alt=o.lastL&&o.lastL!==l,gap=S.t-(o.endT==null?-9:o.endT);o.combo=alt&&gap<CLIMB.win?Math.min(CLIMB.max,(o.combo||0)+1):0;o.lastL=l;if(o.combo>=2)S.rhythm={n:o.combo,t:S.t}}
function climbGo(l){const cl=S.cl;tempo(cl,l);cmd(l,keyTarget(l))}
function ropeGo(l){const r=S.rp;if(l!==r.last)tempo(r,l);else r.combo=0;ropePull(l)}
function okPair(a,b){if(!a||!b)return true;const dy=Math.abs(a.y-b.y),dx=b.x-a.x;return dy<=SPAN.y&&dx>=-14&&dx<=SPAN.x}
function occupied(h){return S.cl&&LIMBS.some(l=>S.cl.H[l]===h)}
function canMove(l,h){const cl=S.cl;if(!cl||h.gone||occupied(h)||(h.snow&&!h.seen))return false;const o=cl.H[l==='LH'?'RH':'LH'];
  return l==='LH'?okPair(h,o):okPair(o,h)}
function grabC(l,pt,len){const arm=l==='LH'?CH.armL:CH.armR;const c=Constraint.create({pointA:{x:pt.x,y:pt.y},bodyB:arm,pointB:{x:0,y:8},length:len||0,stiffness:.5,damping:.1});Composite.add(E1.world,c);return c}
function releaseAll(){for(const l of LIMBS){if(CH.grab[l]){Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=null}}if(CH.foot){Composite.remove(E1.world,CH.foot);CH.foot=null}
  if(S&&S.rp){for(const l of LIMBS)S.rp.on[l]=null}}
function setFoot(x,y){if(CH.foot)Composite.remove(E1.world,CH.foot);CH.foot=Constraint.create({pointA:{x,y},bodyB:CH.base,pointB:{x:0,y:0},length:0,stiffness:.06,damping:.2});Composite.add(E1.world,CH.foot)}
function startWall(w){let best=null,bs=1e9;const low=w.holds.slice().sort((a,b)=>b.y-a.y).slice(0,10);
  for(const a of low)for(const b of low){if(a===b||a.x>=b.x||a.loose||b.loose||!okPair(a,b))continue;const sc=Math.abs((a.y+b.y)/2-(w.by-44))+Math.abs(a.y-b.y)*.3;if(sc<bs){bs=sc;best=[a,b]}}
  if(!best){toast('手がかりに届きません。');return}
  if(NV){alpStart(w);best=alpPair(w,alpCx(w,w.by-36),w.by-36)||best}
  S.mode='climb';S.cl={w,H:{LH:best[0],RH:best[1]},mv:null,idle:0,slipT:0};CH.grab.LH=grabC('LH',best[0],8);CH.grab.RH=grabC('RH',best[1],8);setFoot((best[0].x+best[1].x)/2,w.by-4);
  if(!S.toldClimb){S.toldClimb=1;toast('岩壁です。左手（F）と右手（J）を交互に押して登ります。輪が光ったときに押すと、早く登れます。<br>光っている手がかりをクリックしても、手がのびます。',4.6)}}
function pickLimb(h){let best=null,bs=-1e9;const c=CH.torso.position;
  for(const l of LIMBS){if(!canMove(l,h))continue;const gain=S.cl.H[l].y-h.y;const side=(h.x<c.x)===(l==='LH');const sc=(gain>2?100:0)+gain*.5+(side?6:0);if(sc>bs){bs=sc;best=l}}return best}
// F・J で手をのばす先：上へ登れる手がかり、横切る岩壁では出口の向きへ進める手がかりを選ぶ。浮き石は、ほかに手がかりがあれば選ばない
function keyTarget(l){if(NV)return alpTarget(l);const cl=S.cl,w=cl.w,dx=Math.sign((w.ex||0)-(w.bx||0)),o=cl.H[l==='LH'?'RH':'LH'];let best=null,bs=-1e9;
  for(const h of w.holds){if(h.gone||occupied(h)||!canMove(l,h))continue;const up=cl.H[l].y-h.y,side=dx*(h.x-cl.H[l].x),H2={...cl.H,[l]:h},spread=H2.RH.x-H2.LH.x;
    const sc=up+(dx?side*.7:0)-(h.loose?60:0)-(spread<4?20-spread:0)-Math.max(0,o.y-h.y-30)*.5;if((up>2||(dx&&side>4))&&sc>bs){bs=sc;best=h}}
  return best}
function bestMove(){const cl=S&&S.cl;if(!cl||cl.mv)return null;let b=null,f=null;if(NV&&(b=alpBest()))return b;
  for(const l of LIMBS)for(const h of cl.w.holds){if(h.loose||!canMove(l,h))continue;const gain=cl.H[l].y-h.y,H2={...cl.H,[l]:h},spread=H2.RH.x-H2.LH.x;
    const sc=gain+(cl.H[l].y-Math.max(cl.H.LH.y,cl.H.RH.y)+40)*.4-(spread<4?20-spread:0);if(gain>0&&(!b||sc>b.sc))b={l,h,sc};const fs=gain*.3+spread;if(!f||fs>f.sc)f={l,h,sc:fs}}return b||f}
function cmd(l,h){const cl=S.cl;if(!cl||S.mode!=='climb')return;
  if(cl.mv){const m=cl.mv;cl.mv=null;if(CH.grab[m.l]){Composite.remove(E1.world,CH.grab[m.l]);CH.grab[m.l]=null}CH.grab[m.l]=grabC(m.l,cl.H[m.l],4);useSt(6);
    miss('threepoint','手が止まる前に、もう片方の手をはなしてしまいました。<br>両足と片手で体を支え、手は片方ずつ動かします（三点支持）。');return}
  if(!h){toast(NAME[l]+'（'+KEYL[l]+'）の届く手がかりがありません。もう片方の手を先に上げます。',2);return}
  if(!canMove(l,h)){toast('そこには届きません。もう片方の手を先に上げます。',2);return}
  const wv=Math.abs(WIND.v);const hp=handPt(l);if(CH.grab[l]){Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=null}
  cl.idle=0;cl.mv={l,to:h,t:0,dur:(S.stam<=0?.55:.3)*(LV.rain?1.25:1)*(1-CLIMB.k*(cl.combo||0))*(NV?1+.35*(S.numb||0):1),d0:Math.hypot(h.x-hp.x,h.y-hp.y),miss:wv>.72&&Math.random()<(wv-.65)*1.6};useSt(TT.st.move+(NV&&h.s==='k'?ALP.hold.move:0));if(typeof sndPlay==='function')sndPlay('climb')}
function climbCtl(dt){const cl=S.cl,w=cl.w;if(NV){if(alpHang(dt))return}else{useSt(LV.hang*dt);if(cl.mv)useSt(LV.reach*dt)}cl.idle+=dt;
  for(const h of w.holds)if(h.snow&&!h.seen&&Math.hypot(h.x-CH.torso.position.x,h.y-CH.torso.position.y)<(NV?100:72))h.seen=true;
  if(S.stam<=0){cl.slipT+=dt;if(cl.slipT>1&&Math.random()<.12*dt){cl.slipT=0;miss('tired','力がつきて、手がすべりました。');if(!NV)dropWall();return}}
  if(cl.mv){const m=cl.mv;m.t+=dt/m.dur;
    if(m.t>=.35&&!m.reach){m.reach=1;
      if(m.miss){cl.mv=null;CH.grab[m.l]=grabC(m.l,cl.H[m.l],6);useSt(3);miss('windhand','風にあおられて、手が手がかりからはずれました。<br>風が弱まるのを待ってから、手をのばします。');return}
      if(!NV&&m.to.wet&&Math.random()<.35){cl.mv=null;CH.grab[m.l]=grabC(m.l,cl.H[m.l],6);useSt(2);toast('ぬれた岩で、手がすべりました。',1.6);return}
      // 手がかりをつかみ、体を引き上げる
      CH.grab[m.l]=grabC(m.l,m.to,m.d0*.6)}
    if(m.reach&&CH.grab[m.l])CH.grab[m.l].length=Math.max(0,CH.grab[m.l].length-dt*90);
    if(m.t>=1){cl.mv=null;cl.endT=S.t;
      if(m.to.loose){m.to.gone=true;crumble(m.to);Composite.remove(E1.world,CH.grab[m.l]);CH.grab[m.l]=null;useSt(4);
        miss('loose','つかんだ石がくずれました（浮き石）。<br>ひびの入った石は、つかまないようにします。');
        setTimeout(()=>{if(S&&S.cl===cl&&!CH.grab[m.l])CH.grab[m.l]=grabC(m.l,cl.H[m.l],10)},700)}
      else cl.H[m.l]=m.to;
      setFoot((cl.H.LH.x+cl.H.RH.x)/2,(cl.H.LH.y+cl.H.RH.y)/2+64);
      if(cl.H.LH.y<=w.top+30&&cl.H.RH.y<=w.top+30){mantle(w);return}
      if(cl.next){const n=cl.next;cl.next=null;climbGo(n)}}}}
function dropWall(){releaseAll();const w=S.cl?S.cl.w:S.rp.w;S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.mode='walk';const p=C.plats.find(q=>q.wall===w.id);S.plat=p.id;setChar(X1(p)-30,surf(p,X1(p)-30))}
function mantle(w){releaseAll();S.mode='mant';S.mant={t:0,w,from:{x:CH.base.position.x,y:feetY()}}}
/* ---- 縁につかまる（穴に落ちかけたとき・道のはしから足をふみはずしたとき）
   side＝ぶら下がった体から見て、地面がある向き（右なら1）。問題に正しく答えると、はい上がって道にもどる ---- */
const LEDGE_MSG={gap:'穴に落ちかけて、向こう側の縁に手をかけました。すき間の手前でジャンプします。',crevasse:'クレバスに落ちかけて、向こう側の縁に手をかけました。ダッシュ（Shift）しながらジャンプします。',edge:'道のはしから足をふみはずし、縁に手をかけました。つづら折りの曲がり角では止まって、向きを変えます。',bridge:'吊り橋の板がぬけた穴をふんで、板のはしにぶら下がりました。穴のある列は、↑・↓で列を移ってよけます。'};
function grabLedge(rx,ry,side,plat,type){releaseAll();S.ign=null;S.mode='ledge';S.face=side;S.bag=false;
  S.ledge={rx,ry,side,plat:plat.id,type,t:0,ph:'lunge',fx:CH.base.position.x,fy:feetY(),hx:rx-side*7,hy:ry+40};
  for(const b of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(b,{x:0,y:0});puff(rx,ry,3)}
function ledgeCtl(dt){const L=S.ledge;L.t+=dt;
  if(L.ph==='lunge'){const f=Math.min(1,L.t/.2),e=1-(1-f)*(1-f);setChar(L.fx+(L.hx-L.fx)*e,L.fy+(L.hy-L.fy)*e);
    if(f>=1){CH.grab.LH=grabC('LH',{x:L.rx+L.side*1,y:L.ry+1});CH.grab.RH=grabC('RH',{x:L.rx+L.side*6,y:L.ry+1});setFoot(L.rx-L.side*4,L.ry+40);L.ph='grab';L.t=0;S.shake=.2;puff(L.rx+L.side*3,L.ry,4)}return}
  if(L.ph==='grab'){if(L.t>.3){L.ph='hang';L.t=0;
      if(L.type==='crevasse'&&S.eq.hand==='axe')toast('クレバスに落ちかけましたが、ピッケルを縁に打ちこんで、はい上がりました。',3);
      else miss(L.type,LEDGE_MSG[L.type])}return}
  if(L.ph==='hang'&&L.t>.8){releaseAll();const p=PL[L.plat],tx=L.rx+L.side*10;S.mode='mant';S.mant={t:0,from:{x:CH.base.position.x,y:feetY()},to:{x:tx,y:surf(p,tx),plat:p.id,face:L.side}};S.ledge=null}}
function mantCtl(dt){const m=S.mant,w=m.w,to=m.to;m.t+=dt/.7;const f=Math.min(1,m.t);const x=m.from.x+((to?to.x:w.ex+8)-m.from.x)*f,y=m.from.y+((to?to.y:w.top)-m.from.y)*Math.sin(f*Math.PI/2)-Math.sin(f*Math.PI)*8;
  setChar(x,y);if(m.t>=1&&to){S.mode='walk';S.mant=null;S.plat=to.plat;S.face=to.face;setChar(to.x,to.y);S.safe={x:to.x,plat:to.plat};S.gnd=T;return}
  if(m.t>=1&&w.land){const p=PL[w.land.plat],lx=w.land.x;S.mode='walk';S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.plat=p.id;setChar(lx,surf(p,lx));S.face=1;S.safe={x:lx,plat:p.id};S.mant=null;return}
  if(m.t>=1){const p=C.plats.find(q=>Math.abs(X0(q)-w.ex)<25&&Math.abs(surf(q,X0(q))-w.top)<8);S.mode='walk';S.cl=null;if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.plat=p.id;setChar(X0(p)+8,surf(p,X0(p)+8));S.face=1}}
function crumble(h){const b=Bodies.polygon(h.x,h.y,5,5,{density:.002,friction:.4,collisionFilter:{category:CAT.fx,mask:CAT.ter}});b.kind='rock';b.r=5;Composite.add(E2.world,b);S.fx.push(b)}

/* ---- ロープ（くさりのようにつながったロープを、手でたぐる） ---- */
function startRope(w){const ax=w.bx+14,ay=w.top-2,n=Math.ceil((w.by-w.top)/9);const segs=[];const comp=Composite.create();
  for(let i=0;i<n;i++){const s=Bodies.circle(ax,ay+9*(i+.5),2.5,{isStatic:w.fixed==='ladder',density:.002,frictionAir:.03,collisionFilter:{category:CAT.fx,mask:0}});segs.push(s)}
  Composite.add(comp,segs);Composite.add(comp,Constraint.create({pointA:{x:ax,y:ay},bodyB:segs[0],length:4.5,stiffness:.95}));
  for(let i=1;i<n;i++)Composite.add(comp,Constraint.create({bodyA:segs[i-1],bodyB:segs[i],length:9,stiffness:.95,damping:.05}));
  Composite.add(E1.world,comp);S.mode='rope';const iL=n-6,iR=n-7,old=!w.fixed&&alpNoRope()?alpOldCut(w):0;S.rp={w,segs,comp,on:{LH:iL,RH:iR},last:null,mv:null,old};
  CH.grab.LH=Constraint.create({bodyA:segs[iL],bodyB:CH.armL,pointB:{x:0,y:8},length:2,stiffness:.6});CH.grab.RH=Constraint.create({bodyA:segs[iR],bodyB:CH.armR,pointB:{x:0,y:8},length:2,stiffness:.6});
  Composite.add(E1.world,[CH.grab.LH,CH.grab.RH]);
  if(!S.toldRope2&&!w.fixed){S.toldRope2=1;toast((old?'残置ロープをつかみました。':'ロープを岩に固定しました。')+'左手（F）と右手（J）を交互に押して、ロープをたぐって登ります。<br>クリック（タップ）でも登れます。ロープが大きくゆれている間は待ちます。',4.2)}}
function ropePull(l){const r=S.rp;if(!r||r.mv)return;
  if(l===r.last){r.last=null;for(const k of LIMBS){r.on[k]=Math.min(r.segs.length-2,r.on[k]+2);regrab(k)}useSt(2);toast('同じ手を続けて動かすと、すべり落ちます。左右の手を交互に動かします。',1.8);return}
  const sv=Math.abs(r.segs[r.on.LH].velocity.x);if(sv>CLIMB.sway+.15*(r.combo||0)){for(const k of LIMBS){r.on[k]=Math.min(r.segs.length-2,r.on[k]+3);regrab(k)}r.last=null;
    miss('swing','ロープが大きくゆれている間に手をはなしました。ゆれがおさまってから、たぐります。');return}
  r.last=l;const o=l==='LH'?'RH':'LH';r.on[l]=Math.max(0,Math.min(r.on[o]-1,r.on[l])-2-((r.combo||0)>=3?1:0));r.mv={l,t:0};regrab(l,5);useSt(TT.st.move*(r.old?ALP.old.st:1));if(typeof sndPlay==='function')sndPlay('rope');if(r.old&&alpOldGo(r))return;
  if(Math.max(r.on.LH,r.on.RH)<=1)mantle(r.w)}
function regrab(l,len){const r=S.rp;if(CH.grab[l])Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=Constraint.create({bodyA:r.segs[r.on[l]],bodyB:l==='LH'?CH.armL:CH.armR,pointB:{x:0,y:8},length:len||2,stiffness:.6});Composite.add(E1.world,CH.grab[l])}
function ropeCtl(dt){const r=S.rp;useSt(LV.hang*dt);if(r.mv){r.mv.t+=dt/(.25*(1-CLIMB.k*(r.combo||0)));if(CH.grab[r.mv.l])CH.grab[r.mv.l].length=Math.max(2,CH.grab[r.mv.l].length-dt*20);if(r.mv.t>=1){r.mv=null;r.endT=S.t;if(r.next){const n=r.next;r.next=null;ropeGo(n)}}}
  if(S.stam<=0&&Math.random()<.1*dt){miss('tired','力がつきて、ロープから手がすべりました。');dropWall()}}

/* ---- 道具 ---- */
function useItem(k){const it=ITEMS.find(i=>i.k===k);if(!it)return;const e=S.eq;
  if(S.carry&&k!=='food'&&!S.carry[k]){toast(it.name+'は、持ってきていません。',1.8);S.bag=false;return}
  if(S.mode!=='walk'||T-S.gnd>.2){toast('道具は、道に立っているときに出し入れします。',1.8);return}
  if(k==='food'){S.bag=false;if(S.eat)return;
    if(S.food<=0){if(S.stam>=TT.st.max/2){toast('食料はもうありません。');return}if(S.wade||(S.brg&&S.plat===S.brg.r.p)){toast('川の中や吊り橋の上では、座って休めません。向こう岸まで進みます。',2.4);return}S.mode='rest';S.rest=NV?ALP.sit.t:TT.st.rest;toast(`食料がないので、座って${S.rest}秒休みます。スタミナが少しもどります。`,2.6);return}
    S.food--;S.eat={t:0};toast('歩きながら行動食を食べます。',1.8);return}
  // 道具：体の装備の場所と、リュックのます目を行き来する（engine/inv.js）
  invToggle(k);S.bag=false}
function updIce(){for(const p of C.plats)for(const s of p.segs)if(s.ice){s.friction=S.eq.feet==='cramp'?.9:.02;s.frictionStatic=S.eq.feet==='cramp'?2:.05}}

/* ---- 大きなできごと ---- */
function bigTick(){const x=CH.base.position.x;for(const ty in C.bigs){const B=C.bigs[ty];if(S.bigDone[ty]||S.plat!==B.p||Math.abs(x-B.x)>12)continue;S.bigDone[ty]=1;
  const E={collapse:'岩場がくずれます！大きな岩がなだれ落ちてきます！',flood:'沢の水が、いきなり増えてきました！',avalanche:'雪崩です！雪が流れ落ちてきます！',lightning:'雷が近づいています！'}[ty];
  if(typeof sndPlay==='function'){if(ty==='collapse')sndPlay('rockfall');else if(ty==='avalanche')sndPlay('avalanche')}
  // 落石・雪崩は、画面の上の外から落ちてくる。上の道はすりぬけて、今いる道でだけ跳ねたりすべったりし、道のはしから下へ落ちていく
  if(ty==='collapse'||ty==='avalanche'){const p=PL[S.plat],dn=-(p.dir||1),top=cam.y-40,ahead=(S.face||p.dir||1);for(const q of C.plats)for(const s of q.fxSegs||[])s.collisionFilter.category=q===p?CAT.ter|CAT.cur:CAT.ter;
    if(ty==='collapse')for(let i=0;i<10;i++){const r=i<3?9+Math.random()*5:4+Math.random()*3;const b=Bodies.polygon(x+ahead*(40+Math.random()*220),top-Math.random()*420,6,r,{density:.003,friction:.3,restitution:.35,collisionFilter:{category:CAT.fx,mask:CAT.cur|CAT.fx}});
      Body.setVelocity(b,{x:dn*(.5+Math.random()*1.5),y:2+Math.random()*2});Body.setAngularVelocity(b,(Math.random()-.5)*.3);b.kind='rock';b.r=r;b.fall=1;Composite.add(E2.world,b);S.fx.push(b)}
    if(ty==='avalanche')for(let i=0;i<55;i++){const r=4+Math.random()*7;const b=Bodies.circle(x+ahead*(-60+Math.random()*360),top-Math.random()*520,r,{density:.001,friction:.05,frictionAir:.012,collisionFilter:{category:CAT.fx,mask:CAT.cur|CAT.fx}});
      Body.setVelocity(b,{x:dn*(1.5+Math.random()*2.5),y:2+Math.random()*2});b.kind='snow';b.r=r;b.fall=1;Composite.add(E2.world,b);S.fx.push(b)}}
  if(ty==='flood')S.flood={x,y:CH.base.position.y,t:0};if(ty==='lightning')S.flash=1;
  miss(ty,'<b>'+E+'</b>',true)}}

/* ---- 滑落（ラグドール） ---- */
function die(type){if(S.dead)return;if(typeof sndPlay==='function'&&type!=='dusk'&&type!=='lightning')sndPlay(['iceslip','snowslip','rainslip','fallover','hypoxia','trip','dizzy','blow','avalanche','slide','slip'].includes(type)?'slide':'scream');if(type==='collapse')return dieRock();const c=CH;
  const down=-(PL[S.plat]?PL[S.plat].dir||1:1);   // 来た道の方（下り）へ転げ落ちる
  const LG=S.mode==='ledge'?S.ledge:null;S.ledge=null;S.dead={type,t:0,bt:.55,down,blood:BLOOD()};if(LG){S.dead.camMax=LG.ry;S.dead.hole=1}const wasWall=!!(S.cl||S.rp);S.tv=null;releaseAll();if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.cl=null;S.bag=false;
  // もう道には乗らない。体の力が抜けて、山の斜面を転げ落ちていく
  for(const b of [c.base,c.torso,c.armL,c.armR])b.collisionFilter={group:b.collisionFilter.group,category:CAT.ch,mask:0};
  for(const h of CH.hips)h.stiffness=.1;
  const ty=type,wd=WIND.v>=0?1:-1;let k=[down*3,-5],spin=.35;
  if(ty==='blow'||ty==='windhand'){k=[wd*10,-8];spin=.7}
  else if(ty==='avalanche'){k=[down*9,-3];spin=.6}
  else if(ty==='lightning'){k=[down*1.5,-2];S.flash=1;S.dead.stiff=.5}
  else if(ty==='ford'){k=[1,-1.5];spin=.2;S.dead.hole=1}
  else if(LG){k=[-LG.side*.5,.6];spin=-LG.side*.12;S.dead.down=-LG.side*.3}
  else if(wasWall){k=[down*1.5,-1.5];spin=.25}
  else if(['iceslip','snowslip','rainslip','fallover','hypoxia','trip','dizzy'].includes(ty)){k=[down*5,-3];spin=.45}
  for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:k[0]+(Math.random()-.5)*2,y:k[1]+(Math.random()-.5)*2});
  Body.setAngularVelocity(c.torso,spin*down*(.8+Math.random()*.4));
  for(const b of [c.armL,c.armR])Body.setAngularVelocity(b,(Math.random()-.5)*.8);
  puff(c.torso.position.x,c.torso.position.y,10);if(S.dead.blood)splat(c.torso.position.x,c.torso.position.y,ty==='collapse'?30:14);
  S.shake=.5;S.mode='dead'}
function BLOOD(){const el=document.getElementById('blood');return typeof R!=='undefined'&&R&&R.blood!=null?!!R.blood:!!(el&&el.checked)}
function puff(x,y,n){const snow=snY(y)&&(!NV||snP(PL[S.plat]));for(let i=0;i<n;i++)S.fx.push({puff:1,x:x+(Math.random()-.5)*14,y:y+(Math.random()-.5)*10,vx:(Math.random()-.5)*2,vy:-Math.random()*1.2,r:4+Math.random()*6,life:1+Math.random()*.6,snow})}
function splat(x,y,n){for(let i=0;i<n;i++)S.fx.push({drop:1,x,y,vx:(Math.random()-.5)*7,vy:-1-Math.random()*5,life:1.8})}
// 落石が直撃する：その場で岩が当たり、当たった部分（頭・左腕・右腕）が取れて、その場にくずれ落ちる
function dieRock(){const c=CH;releaseAll();if(S.rp){Composite.remove(E1.world,S.rp.comp);S.rp=null}S.cl=null;S.bag=false;
  const part=['head','LH','RH'][Math.floor(Math.random()*3)];const tgt=part==='head'?tp(c.torso,c.o0.x,c.o0.y-22):handPt(part==='LH'?'LH':'RH');
  const side=part==='LH'?-1:part==='RH'?1:(Math.random()<.5?-1:1);
  S.dead={type:'collapse',t:0,rockHit:false,part,side,blood:BLOOD(),down:-1,off:{},rock:{x:tgt.x+side*70,y:tgt.y-260,tx:tgt.x,ty:tgt.y,vx:0,vy:0,r:11,a:0}};
  // 地面には乗ったまま（転げ落ちない）
  c.torso.collisionFilter={group:c.base.collisionFilter.group,category:CAT.ch,mask:CAT.ter};
  S.mode='dead'}
function rockTick(dt){const d=S.dead,c=CH,r=d.rock;
  if(!d.rockHit){const f=Math.min(1,d.t/.38);r.px=r.x+(r.tx-r.x)*f;r.py=r.y+(r.ty-r.y)*f*f;r.a+=dt*8;
    for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:0,y:Math.min(0,b.velocity.y)});
    if(f>=1){d.rockHit=true;r.vx=d.side*2.2;r.vy=-2.5;S.shake=.7;puff(r.px,r.py,12);
      if(d.part==='head'){const hp=tp(c.torso,c.o0.x,c.o0.y-22);const hb=Bodies.circle(hp.x,hp.y,10,{density:.002,friction:.6,restitution:.3,collisionFilter:{category:CAT.ch,mask:CAT.ter}});
        Composite.add(E1.world,hb);Body.setVelocity(hb,{x:d.side*1.4,y:-2.2});Body.setAngularVelocity(hb,d.side*.15);hb.frictionAir=.04;d.off.head=hb;d.headAng0=c.torso.angle}
      else{const arm=d.part==='LH'?c.armL:c.armR;Composite.remove(E1.world,d.part==='LH'?c.shL:c.shR);arm.collisionFilter={category:CAT.ch,mask:CAT.ter};Body.setVelocity(arm,{x:d.side*3,y:-2.5});Body.setAngularVelocity(arm,d.side*.5);d.off[d.part]=true}
      // 体は、岩に押されてその場にくずれる
      for(const h of c.hips)h.stiffness=.04;Body.setVelocity(c.torso,{x:-d.side*1.2,y:1.5});Body.setAngularVelocity(c.torso,-d.side*.12);
      if(d.blood)for(let i=0;i<22;i++)S.fx.push({drop:1,x:r.tx,y:r.ty,vx:(Math.random()-.5)*5+d.side*1.5,vy:-1-Math.random()*4,life:1.6})}}
  else{r.vy+=.3;r.px+=r.vx;r.py+=r.vy;r.a+=dt*5*d.side;if(r.py>r.ty+6&&r.vy>0){r.vy*=-.3;r.vx*=.6;r.py=r.ty+6}}}
// 転げ落ちる：はずむたびに砂ぼこり（雪けむり）を上げ、回りながら下へ
function deadTick(dt){const d=S.dead,c=CH;d.t+=dt;if(d.type==='collapse'&&d.rock){rockTick(dt);return}
  if(d.stiff&&d.t<d.stiff){for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:0,y:0});return}
  d.bt-=dt;const t=c.torso;
  if(d.hole){if(d.t<.25)puff(t.position.x,t.position.y-10,1);return}
  if(d.bt<=0&&t.velocity.y>2){d.bt=.32+Math.random()*.25;const v=-(2.2+Math.random()*2.2);
    for(const b of [c.base,c.torso,c.armL,c.armR])Body.setVelocity(b,{x:b.velocity.x*.7+d.down*(1+Math.random()*1.5),y:v+(Math.random()-.5)});
    Body.setAngularVelocity(t,t.angularVelocity*.6+d.down*(.25+Math.random()*.35));puff(t.position.x,t.position.y+8,7);S.shake=Math.max(S.shake||0,.25);
    if(d.blood&&Math.random()<.6)splat(t.position.x,t.position.y,5)}
  if(S.dead.type==='avalanche'&&Math.random()<.5)S.fx.push({puff:1,x:t.position.x+(Math.random()-.5)*40,y:t.position.y+(Math.random()-.5)*20,vx:d.down*2,vy:0,r:6+Math.random()*8,life:1.2,snow:true})}
/* ---- 1こま ---- */
function engineStep(dt){T+=dt;if(!S)return;
  S.t+=dt;WIND.t+=dt;if(NV)nvTick(dt);WIND.v=windNow();
  if(!S.dead){
    if(S.t>=S.limit){onTimeUp();return}
    lureTick(dt);if(NV){alpTick(dt);if(S.halt)return}
    if(LV.cold&&!S.eq.rain)useSt(LV.cold*dt);
    if(S.eq.oxy){S.oxy=Math.max(0,S.oxy-dt*.6);if(S.oxy<=0){S.eq.oxy=false;toast('酸素ボンベが空になりました。')}}
    if(S.mode!=='walk'){S.burst=null;S.gustW=null;S.slip=null}
    if(S.mode==='walk'){quickTick(dt);walkCtl(dt);{const tp0=PL[S.plat];if(S.mode==='walk'&&T-S.gnd<.12&&!KEY.L&&!KEY.R&&!S.dashing&&!S.wade&&!S.dizzy&&!S.eat){S.still=(S.still||0)+dt;if(tp0&&tp0.terrace)S.stam=Math.min(stCap(),S.stam+TT.st.terrace*dt);else if(S.still>TT.st.stillT)S.stam=Math.min(stCap(),S.stam+(NV?ALP.still:TT.st.still)*dt)}else S.still=0}if(S.mode==='walk'&&!S.halt){bigTick();if(S.halt)return;hintTick();hutTick(dt);if(S.halt)return;onWalk();if(S.plat===C.summitPlat&&CH.base.position.x>=C.summit){onSummit();return}}}
    else if(S.mode==='climb')climbCtl(dt);else if(S.mode==='rope')ropeCtl(dt);else if(S.mode==='mant')mantCtl(dt);else if(S.mode==='drop')dropCtl(dt);else if(S.mode==='ledge')ledgeCtl(dt);else if(S.mode==='trav')travCtl(dt);
    else if(S.mode==='rest'){S.rest-=dt;if(S.rest<=0){S.mode='walk';S.stam=Math.min(stCap(),S.stam+(NV?ALP.sit.st:TT.st.restSt));S.toldEmpty=0;S.toldLow=0;toast('休けいを終えました。スタミナが少しもどりました。')}}
    else if(S.mode==='trip')tripCtl(dt);
    if(S.eat){S.eat.t+=dt;if(S.eat.t>=TT.st.eat){S.eat=null;if(NV)S.warm=Math.min(100,S.warm+ALP.cold.eat);S.stam=Math.min(stCap(),S.stam+TT.st.food);S.toldEmpty=0;S.toldLow=0;toast(`行動食を食べ終えました。スタミナが${TT.st.food}もどりました。`,2)}}
    if(!S.halt&&!S.dead){riverTick(dt);dirtTick(dt);scrTick(dt)}
    hypTick(dt);
    if(S.halt)return;
    if(S.mode==='walk'||S.mode==='rest')armCtl();
    if(S.mode!=='trip')uprightCtl(dt,S.mode==='rest'?.12:S.mode==='walk'?(S.eq.hand==='pole'?.1:.07):.03);windForce()}
  else{deadTick(dt);riverTick(dt);if(S.dead.t>3.6&&!S.dead.shown){S.dead.shown=1;onDeadDone(S.dead.type)}}
  physStep(dt)}
// つまずいて転ぶ：たおれる → （問題） → 起き上がる
function startTrip(){S.mode='trip';S.trip={t:0,ph:'down',d:S.face||1};S.dashing=false;S.burst=null;S.slip=null;S.bag=false;S.eat=null}
function tripCtl(dt){const tr=S.trip,t=CH.torso,b=CH.base;tr.t+=dt;Body.setVelocity(b,{x:b.velocity.x*.86,y:b.velocity.y});
  let a=t.angle;while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;Body.setAngle(t,a);
  if(tr.ph==='down'){Body.setAngularVelocity(t,t.angularVelocity*.8+(tr.d*1.5-a)*.07);
    if(tr.t>.75){tr.ph='lie';tr.t=0;puff(t.position.x+tr.d*10,b.position.y,5);miss('trip','つかれて足がもつれ、転びました。食料を食べてスタミナをもどします。')}}
  else if(tr.ph==='lie'){Body.setAngularVelocity(t,t.angularVelocity*.7+(tr.d*1.5-a)*.05);if(tr.t>.6){tr.ph='up';tr.t=0}}
  else{Body.setAngularVelocity(t,t.angularVelocity*.7+(-a)*.12);
    if(tr.t>.8&&Math.abs(a)<.25||tr.t>2){if(tr.t>2)setChar(b.position.x,b.position.y+5);S.mode='walk';S.trip=null;S.tilt=0;S.tripCool=S.t+5+Math.random()*4}}}
// 高山病：空気がうすい所で酸素を使わずにいると、息苦しさがたまり、めまいが起きる（画面がゆがむ）
function hypTick(dt){if((!NV&&C.thinY<=-1e9)||!LV.dizzy){S.hyp=0;return}
  S.hyp=inThin()&&!S.eq.oxy?(S.hyp||0)+dt:Math.max(0,(S.hyp||0)-dt*2);
  if(!S.dizzy&&S.mode==='walk'&&S.hyp>LV.dizzyT&&S.t>(S.dizCool||0)&&Math.random()<LV.dizzy*dt){S.dizzy={t:0,dur:5,asked:0}}
  const D=S.dizzy;if(!D)return;D.t+=dt;if(S.eq.oxy&&D.dur>D.t+1.5)D.dur=D.t+1.5;
  if(!D.asked&&D.t>1.3&&S.mode==='walk'){D.asked=1;miss('dizzy','空気がうすい所で酸素を使わずにいたので、めまいがしました。5 キーで酸素ボンベを使います。')}
  if(D.t>=D.dur){S.dizzy=null;S.dizCool=S.t+5;S.hyp=LV.dizzyT*.5}}
// 物理を1こま進める（問題に答えている間は、体を止めて落石などだけ動かす）
function physStep(dt,fxOnly){if(S.flash>0)S.flash=Math.max(0,S.flash-dt*2);if(!fxOnly&&S.mode!=='mant'&&S.mode!=='drop'&&!(S.mode==='ledge'&&S.ledge.ph==='lunge'))Engine.update(E1,TT.step);Engine.update(E2,TT.step);
  for(const f of S.fx)if(f.drop){f.vy+=.3;f.x+=f.vx;f.y+=f.vy;f.life-=dt}else if(f.puff){f.x+=f.vx;f.y+=f.vy;f.vy*=.96;f.r+=dt*14;f.life-=dt}S.fx=S.fx.filter(f=>{if(f.drop||f.puff)return f.life>0;if(f.fall&&f.position){f.age=(f.age||0)+dt;
    // 今いる道で少し跳ねたら、その下へ落ちていく（道に当たらなくする）
    if(f.age>2.2+(f.r||5)*.04&&f.collisionFilter.mask){f.collisionFilter={category:CAT.fx,mask:0}}
    if(f.position.y>cam.y+LH/Z+900){Composite.remove(E2.world,f);return false}}return true});if(S.shake>0)S.shake=Math.max(0,S.shake-dt);
  camTick(dt)}
function hintTick(){const x=CH.base.position.x;for(const h of C.hints){if(h.k==='rope'&&alpNoRope())continue;const k=h.p+h.x;if(!shownHint[k]&&S.plat===h.p&&Math.abs(x-h.x)<22){shownHint[k]=1;toast(h.t,3.4)}}}
// カメラの近さ（1＝世界の1が画面の1）。大きいほど登山者が大きく見え、見える先が短くなる
const ZOOM={walk:1.75,climb:2.3,ask:2.15},TZ=()=>ZOOM.walk;
function camTick(dt){const b=S.dead?CH.torso:CH.base;let tx,ty;
  // 山頂に着いたとき（世界の山）：カメラを引いて、まわりの山と空を見せる
  if(S.cheer&&NV&&!S.practice){const k=1-Math.exp(-dt*1.7),z=Z+(1.3-Z)*k,q=.82;Z=z;cam.x+=(b.position.x-LW/Z*.5-cam.x)*k;cam.y+=(b.position.y-LH/Z*q-cam.y)*k;return}const climbing=S.mode==='climb'||S.mode==='rope'||S.mode==='mant'||S.mode==='drop'||S.mode==='ledge'||S.mode==='trav';
  if(climbing){tx=b.position.x-LW/Z*.5;ty=b.position.y-LH/Z*.62}else{tx=b.position.x-LW/Z*(dhOn()&&DV.map?.8:.5-.16*S.face);ty=b.position.y-LH/Z*.6}
  // 問題に答えている間は、登山者に近づいて、画面の下のほうに見せる（上は問題のカード）
  const ask=!S.dead&&(S.state==='event'||S.state==='quiz');if(ask){tx=b.position.x-LW/Z*.5;ty=b.position.y-LH/Z*.86}
  if(S.dead&&S.dead.camMax!=null)ty=Math.min(ty,S.dead.camMax-LH/Z*.45);const k=1-Math.exp(-dt*4);cam.x+=(tx-cam.x)*k;cam.y+=(ty-cam.y)*k;
  const zt=S.dead?1.55:ask?ZOOM.ask:climbing?ZOOM.climb:ZOOM.walk,nz=Z+(zt-Z)*(1-Math.exp(-dt*3));const mx=cam.x+LW/Z/2,my=cam.y+LH/Z/2;Z=nz;cam.x=mx-LW/Z/2;cam.y=my-LH/Z/2}
