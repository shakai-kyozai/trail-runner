/* ===== 川（歩いてわたる浅い川・吊り橋かロープでわたる深い川）・増水・体の汚れ・山小屋へ運ぶ物資 =====
   川の場所と形は engine/gen.js の genCourse が決める（C.rivers）。
   水：トレイルドライバーと同じく、4px ごとの水の柱が、高い所から低い所へ流れる。歩くと波が立ち、川底の泥がまい上がって水がにごる。雨の日は泥水の色になる。
   浅い川（ford）：水の中ではスタミナが急に減る。深いほど速く減り、流れに体がゆさぶられる。
     スタミナが ford.ask より少なくなるか、水かさが ford.deep より深くなると、問題が出る。正しく答えるとふんばれる。まちがえると流される。
   深い川（deep）：ロープだけでわたる（吊り橋はなくした）。岸で → を押すとロープにつかまる。
     吊り橋：板が奥と手前の2列にならぶ。ところどころ板がぬけた穴があるので、↑・↓で列を移ってよける。穴をふむと板のはしにぶら下がり、問題が出る。
     ロープ：川の上に張ったロープに両手でぶら下がり、F（左手）と J（右手）を交互に押して一歩ずつ進む。風が吹いても、交互に押せばかならず前へ進む。力（スタミナ）がつきると、問題が出る。
       水かさが増えると足が水につかり、流れに引っぱられて、スタミナが早く減る。
   増水：雨の日はすべての川、そのほかの日は gen.js の river.rise の割合の川で、時間とともに水面が上がる。
   体の汚れ：川の水・雨・泥・雪で、体がぬれたり汚れたりする（足もとから、つかった高さまで）。ぬれたまま寒い所にいると、スタミナが減る。
   先生が変える数値（RIV）
     ford.slow＝ひざまでつかったときの歩く速さ（1がふつう）　ford.st・ford.stand＝水の中で、歩いているとき・止まっているときに1秒で減るスタミナ（ひざまでの深さのとき）
     ford.ask＝スタミナがこれより少なくなると問題が出る　ford.deep＝水かさがこれより深くなると（px。38px で1m）問題が出る　ford.ok＝正しく答えたときにもどるスタミナ
     rise.per＝1秒に水面が上がる高さ（px）　rise.ford・rise.deep＝水面が上がる高さの上限（px）　rise.rain＝雨の日に、出発したときにもう上がっている高さ（px）
     bridge.lane＝板の列を移るのにかかる秒数
     trav.step＝ロープで1回に手を進める長さ　trav.st＝1回たぐるたびに減るスタミナ　trav.hang＝ぶら下がっている間に1秒で減るスタミナ　trav.wet＝足が水につかっているときに、さらに1秒で減るスタミナ
     trav.sway＝体のゆれがこれより大きいときに手をはなすと、手がすべる　trav.y・trav.sag＝岸でのロープの高さと、まん中のたるみ
     dirt.cold＝ぬれた服で寒い所にいるとき、1秒で減るスタミナ　dirt.dry＝ぬれた服が1秒で乾く量（1でずぶぬれ）
     cargo.kg・cargo.max＝物資1つの重さ（kg。リュックのます目に入れて運ぶ。大きさは engine/inv.js の ISZ.cargo）と、持っていける数　cargo.food＝物資1つを届けると、お礼にもらえる食料の数 */
const RIV={ford:{slow:.55,st:5,stand:2,ask:25,deep:46,ok:45},rise:{per:.06,ford:16,deep:34,rain:5},bridge:{lane:.22},
  trav:{step:15,st:1.3,hang:1.3,wet:5,sway:1.05,y:72,sag:44},dirt:{cold:.12,dry:.012},cargo:{kg:2,max:3,food:1}};
const WPX=38,WDX=4;   // 38px で1m。水の柱の幅は 4px
let RVK={U:0,D:0};
// 深い川の谷：上は川はばいっぱい、下へいくほどせまくなる（gorgeHW＝その高さでの谷の半分のはば）
const gorgeBot=r=>r.wy+46;
function gorgeHW(r,t){return (r.b-r.a)/2*(1-.55*Math.pow(Math.max(0,Math.min(1,t)),1.3))}
function gorgeBed(r,x){const W2=(r.b-r.a)/2,d=Math.abs(x-(r.a+r.b)/2)/W2;if(d>=1)return r.y;const t=Math.min(1,Math.pow(Math.max(0,(1-d)/.55),1/1.3));return r.y+t*(gorgeBot(r)-r.y)+(t>=1?Math.sin(x*.07)*2:0)}
function ropeY(r,x){const L=r.b-r.a+16,t=Math.max(0,Math.min(1,(x-(r.a-8))/L));return r.y-RIV.trav.y+RIV.trav.sag*4*t*(1-t)}
/* ---- 水の計算（トレイルドライバーと同じしくみ。高さは m、上がプラス） ---- */
function riverInit(){for(const r of C.rivers||[]){const p=PL[r.p],n=Math.ceil((r.b-r.a)/WDX)+1,gd=new Float32Array(n),h=new Float32Array(n),q=new Float32Array(n+1),tb=new Float32Array(n);
    for(let i=0;i<n;i++){const x=r.a+i*WDX;const by=r.kind==='ford'?surf(p,Math.min(r.b,x)):gorgeBed(r,x);gd[i]=-by/WPX}
    r.W={n,gd,h,q,tb};r.L0=-r.wy/WPX;r.rising=!!(r.rise||LV.rain>=1);r.post=null;
    for(let i=0;i<n;i++)r.W.h[i]=Math.max(0,r.L0-gd[i]);
    if(r.kind==='deep'){r.post=Bodies.rectangle(r.a+3,r.y-25,6,50,{isStatic:true,label:'post',friction:0,collisionFilter:{category:CAT.ter,mask:CAT.ch}});Composite.add(E1.world,r.post)}}}
function riseNow(r){if(!r.rising)return 0;return Math.min(r.kind==='ford'?RIV.rise.ford:RIV.rise.deep,(LV.rain>=1?RIV.rise.rain:0)+RIV.rise.per*S.t)}
function waterStep(r,dt){const w=r.W,{n,gd,h,q}=w,g=9.8,dx=WDX/WPX,k=dt/dx;
  // 増える川：時間とともに水面が上がる
  if(r.rising){const tg=r.L0+riseNow(r)/WPX;for(let i=0;i<n;i++)if(gd[i]+h[i]<tg)h[i]=Math.min(tg-gd[i],h[i]+.5*dt)}
  for(let i=1;i<n;i++){const H0=gd[i-1]+h[i-1],H1=gd[i]+h[i],up=H0>H1?h[i-1]:h[i];q[i]=q[i]*.995+dt*g*Math.min(1.2,up+.02)*(H0-H1)/dx;if(up<.002)q[i]=0}
  q[0]=0;q[n]=0;   // 岸の外へは流れ出ない
  for(let i=0;i<n;i++){const out=Math.max(0,q[i+1])+Math.max(0,-q[i]);if(out*k>h[i]&&out>0){const f=h[i]/(out*k);if(q[i+1]>0)q[i+1]*=f;if(q[i]<0)q[i]*=f}}
  // 濁り：水といっしょに流れ、少しずつ広がり、ゆっくり沈む
  {const tb=w.tb,m=new Float32Array(n);for(let i=0;i<n;i++)m[i]=tb[i]*h[i];for(let i=1;i<n;i++){const F=k*q[i]*(q[i]>0?tb[i-1]:tb[i]);m[i-1]-=F;m[i]+=F}
   for(let i=0;i<n;i++){const hn=h[i]+k*(q[i]-q[i+1]);tb[i]=hn>.02?Math.max(0,Math.min(1,m[i]/hn)):0}for(let i=1;i<n-1;i++)tb[i]+=(tb[i-1]+tb[i+1]-2*tb[i])*.04;for(let i=0;i<n;i++)tb[i]*=1-.03*dt}
  for(let i=0;i<n;i++){h[i]+=k*(q[i]-q[i+1]);if(h[i]<0)h[i]=0}}
// x の所の水面（px）と深さ（px）。水がなければ null。同じ x に高さのちがう川が重なる山もあるので、いまの体の高さにいちばん近い川を見る（岸より下にいるときは、真下の川まで）
function waterAt(x){const y0=(S&&S.dead?CH.torso:CH.base).position.y;let r=null,d0=1e9;for(const q of C.rivers||[]){if(!q.W||x<q.a||x>q.b||q.y<y0-130)continue;const d=Math.abs(q.y-y0);if(d<d0){d0=d;r=q}}
  if(!r)return null;{const w=r.W,f=(x-r.a)/WDX,i=Math.min(w.n-2,Math.floor(f)),t=f-i,hh=w.h[i]*(1-t)+w.h[i+1]*t;if(hh<.03)return null;
    return{top:-(w.gd[i]*(1-t)+w.gd[i+1]*t+hh)*WPX,d:hh*WPX,r,i}}}
// 水に入った体が、波を立て、川底の泥をかき回し、しぶきを上げる
function stirWater(x,vx,dt,k){const wt=waterAt(x);if(!wt)return null;const w=wt.r.W,i=wt.i;if(i>0&&i<w.n)w.q[i]+=vx*.01*Math.min(1,wt.d/WPX)*k;
  for(let j=Math.max(0,i-2);j<=Math.min(w.n-1,i+2);j++)w.tb[j]=Math.min(1,w.tb[j]+2.5*dt*(.3+Math.abs(vx)*.4)*k);
  if(Math.abs(vx)>.8&&Math.random()<dt*14*k)for(let m=0;m<2;m++)S.fx.push({drop:1,x:x+(Math.random()-.5)*8,y:wt.top,vx:(Math.random()-.5)*1.4+vx*.3,vy:-1.5-Math.random()*1.5,life:.7,wet:1});return wt}
/* ---- 毎こま ---- */
function riverTick(dt){if(!C.rivers||!C.rivers.length)return;const b=CH.base,x=b.position.x;
  for(const r of C.rivers){if(Math.abs(x-(r.a+r.b)/2)>LW*1.2)continue;waterStep(r,dt/3);waterStep(r,dt/3);waterStep(r,dt/3)}
  if(S.dead){const d=S.dead;if(!d.swept){const t=CH.torso.position,wt=waterAt(t.x);if(wt&&t.y>wt.top-4){d.swept=1;d.hole=1;splash(t.x,wt.top,10)}}if(d.swept)sweptTick(dt);return}
  if(S.mode!=='walk'&&S.mode!=='trav'&&S.mode!=='ledge'){S.wade=0;return}
  const gnd=T-S.gnd<.12,eU=KEY.U&&!RVK.U,eD=KEY.D&&!RVK.D;RVK.U=KEY.U;RVK.D=KEY.D;
  if(S.mode==='trav'){const wt=waterAt(b.position.x);if(wt&&feetY()>wt.top){stirWater(b.position.x,b.velocity.x,dt,.6);const d=Math.min(30,feetY()-wt.top);useSt(RIV.trav.wet*Math.min(1,d/12)*dt);
      for(const o of [CH.base,CH.torso])Body.applyForce(o,o.position,{x:.00004*o.mass*d*(1+Math.sin(S.t*2.3)),y:0});dirtAdd('wet',dt*3,d+4);
      if(!S.toldTravWet){S.toldTravWet=1;toast('水かさが増えて、足が水につかりました。流れに引っぱられて、スタミナが早く減ります。急いでわたります。',3.4)}}return}
  if(S.mode!=='walk')return;
  // 浅い川を歩いてわたる
  const wt=waterAt(x),dep=wt?Math.max(0,feetY()-wt.top):0;S.wade=wt&&dep>3&&PL[S.plat]&&PL[S.plat].river?dep:0;
  if(S.wade){const mv=Math.abs(b.velocity.x)>.2,kd=Math.max(.5,dep/25);useSt((mv?RIV.ford.st:RIV.ford.stand)*kd*dt);stirWater(x,b.velocity.x,dt,1);
    S.wadeK=Math.max(.25,1-(1-RIV.ford.slow)*dep/25);
    // 流れに体がゆさぶられる
    Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity+(Math.random()-.5)*.012*kd+Math.sin(S.t*1.7)*.0025*kd);
    dirtAdd('wet',dt*3,dep+6);const tb=wt.r.W.tb[wt.i]||0;dirtAdd('mud',tb*dt*.5,dep*.7+3);if(DRT.mud.h<dep+4)DRT.mud.a=Math.max(0,DRT.mud.a-dt*.06);
    if(!S.toldFord){S.toldFord=1;toast('川を歩いてわたります。水の中ではスタミナが急に減ります。止まらずに進みます。<br>深い所ほどスタミナが早く減り、流れに足をとられます。',3.8)}
    if(S.t>(S.fordOK||0)){if(dep>RIV.ford.deep){S.fordOK=S.t+6;miss('ford','水かさが増えて、腰より深くなりました。水かさが増える川は、早いうちにわたります。');return}
      if(S.stam<RIV.ford.ask){S.fordOK=S.t+6;miss('ford','川の流れに足をとられそうになりました。川に入る前に食料を食べて、スタミナをもどしておきます。');return}}}
  else S.wadeK=1;
  // 深い川の岸：→ で進むと、川の上に張ったロープにつかまる（吊り橋はない）
  S.choose=null;
  for(const r of C.rivers){if(r.kind!=='deep')continue;
    if(S.plat===r.bank&&x>r.a-40&&x<r.a+2&&gnd&&!S.brg){S.choose=r;
      if(!S.toldDeep){S.toldDeep=1;toast('深い川です。歩いてはわたれません。<br>岸で → を押すと、川の上に張ったロープにつかまります。',4)}
      if((KEY.R&&x>r.a-16)||eU||eD){startTrav(r);return}}}
  // 吊り橋の上
  const B=S.brg;if(B){const r=B.r;if(x>r.b+30||x<r.a-50){S.brg=null}else{
    if(eU)B.lane=0;if(eD)B.lane=1;B.lz+=Math.sign(B.lane-B.lz)*Math.min(Math.abs(B.lane-B.lz),dt/RIV.bridge.lane);
    if(!S.toldLane&&x>r.a+4){S.toldLane=1;toast('板が奥と手前の2列にならんでいます。板がぬけた穴は、↑（奥の列）・↓（手前の列）で列を移ってよけます。',4)}
    if(gnd&&S.plat===r.p&&Math.abs(B.lane-B.lz)<.35){const ln=B.lz<.5?0:1,h=r.holes.find(o=>o.lane===ln&&x>o.x0+3&&x<o.x1-3);
      if(h){const side=b.velocity.x<-.1?-1:1,rx=side>0?h.x1:h.x0;S.wade=0;grabLedge(rx,surf(PL[r.p],rx),side,PL[r.p],'bridge');return}}}}}
// 吊り橋はなくした（深い川はロープだけでわたる）。前の操作（↑）や自動プレイから呼ばれても、ロープでわたる
function chooseBridge(r){startTrav(r)}
/* ---- ロープでわたる ---- */
function startTrav(r){S.mode='trav';S.choose=null;S.bag=false;S.eat=null;S.wade=0;const u=r.a-4;
  S.tv={r,on:{LH:u,RH:u+7},last:null,mv:null,combo:0,endT:-9};releaseAll();setChar(u+3,ropeY(r,u+3)+60);
  for(const l of LIMBS)CH.grab[l]=grabC(l,{x:S.tv.on[l],y:ropeY(r,S.tv.on[l])},6);
  if(!S.toldTrav){S.toldTrav=1;toast('ロープに両手でぶら下がりました。左手（F）と右手（J）を交互に押して、一歩ずつ進みます。<br>風で体が大きくゆれている間は、手をはなさずに待ちます。',4.4)}}
function travPress(l){const v=S&&S.tv;if(!v||S.mode!=='trav')return;usedKeys=1;if(v.mv){if(!v.next)v.next=l;return}travGo(l)}
function travGo(l){const v=S.tv,r=v.r,o=l==='LH'?'RH':'LH';tempo(v,l);
  // 同じ手を続けて押しても進まない（もどりもしない）。風で体がゆれていても、F・J を交互に押せば、かならず前へ進む
  if(l===v.last){if(S.t>(v.toldSame||0)){v.toldSame=S.t+3;toast('左手（F）と右手（J）を、交互に押して進みます。',1.6)}return}
  // 力が残っていなくても、交互に押せば、ゆっくり前へ進む（立ち往生させない）
  const slow=S.stam<=0;if(slow&&S.t>(v.toldLow||0)){v.toldLow=S.t+6;toast('力が残っていないので、ゆっくりしか進めません。手を止めて待つと、少し力がもどります。',2)}
  v.last=l;v.on[l]=Math.min(r.b+6,v.on[o]+RIV.trav.step+((v.combo||0)>=3?3:0));v.mv={l,t:0,k:slow?.3:1};travGrab(l,12);
  const up=ropeY(r,v.on[l])<ropeY(r,v.on[o]);useSt(RIV.trav.st*(up?1.6:1));if(typeof sndPlay==='function')sndPlay('rope')}
function travGrab(l,len){const v=S.tv;if(CH.grab[l])Composite.remove(E1.world,CH.grab[l]);CH.grab[l]=grabC(l,{x:v.on[l],y:ropeY(v.r,v.on[l])},len)}
function travCtl(dt){const v=S.tv,r=v.r;useSt(RIV.trav.hang*dt);
  // 風や流れで体が横にゆれすぎないように、横の動きをおさえる（進む向きは、手の動きだけで決まる）
  for(const o of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(o,{x:o.velocity.x*.9,y:o.velocity.y});
  // ぶら下がったまま、ゆれが小さいときは、少しずつ力がもどる
  if(!v.mv&&S.t-v.endT>1.2&&Math.abs(CH.torso.velocity.x)<.3&&S.stam<15)S.stam=Math.min(15,S.stam+dt*3);
  if(v.mv){v.mv.t+=dt*(v.mv.k||1)/(.26*(1-CLIMB.k*(v.combo||0)));const g=CH.grab[v.mv.l];if(g)g.length=Math.max(0,g.length-dt*45);if(v.mv.t>=1){v.mv=null;v.endT=S.t;if(v.next){const n=v.next;v.next=null;if(Math.min(v.on.LH,v.on.RH)<r.b-2)travGo(n)}}}   // 向こう岸に両手がとどいたら、続けて押していても、そこで渡り終える
  for(const k of LIMBS)if(CH.grab[k]&&!(v.mv&&v.mv.l===k))CH.grab[k].length=Math.max(0,CH.grab[k].length-dt*20);
  if(S.stam<=0&&Math.random()<.22*dt){miss('trav','力がつきて、ロープから手がすべりそうになりました。');return}
  if(Math.min(v.on.LH,v.on.RH)>=r.b-2&&!v.mv){releaseAll();const p=C.plats.filter(q=>Math.abs(X0(q)-r.b)<3&&q.id!==r.p).sort((a,b)=>Math.abs(surf(a,r.b)-r.y)-Math.abs(surf(b,r.b)-r.y))[0];S.mode='walk';S.tv=null;
    if(p){S.plat=p.id;setChar(r.b+14,surf(p,r.b+14));S.safe={x:r.b+14,plat:p.id}}S.face=1;S.gnd=T;toast('向こう岸に着きました。',1.6)}}
/* ---- 流される（まちがえたとき） ---- */
function splash(x,y,n){for(let k=0;k<n;k++)S.fx.push({drop:1,x:x+(Math.random()-.5)*16,y,vx:(Math.random()-.5)*3,vy:-2-Math.random()*3,life:.9,wet:1})}
function sweptTick(dt){const d=S.dead,t=CH.torso.position,wt=waterAt(t.x)||waterAt(t.x-6)||waterAt(t.x+6);d.st=(d.st||0)+dt;
  const top=wt?wt.top:t.y,bob=Math.sin(d.st*3)*2+Math.min(14,d.st*4);
  for(const o of [CH.base,CH.torso,CH.armL,CH.armR]){Body.setVelocity(o,{x:o.velocity.x*.8+.25,y:(top+bob-6-o.position.y)*.12})}
  Body.setAngularVelocity(CH.torso,CH.torso.angularVelocity*.9+.01);if(wt&&Math.random()<dt*8)stirWater(t.x,1.5,dt,1);dirtAdd('wet',dt*4,80)}
/* ---- 問題に正しく答えたあと ---- */
function onMissOk(type){if(!S)return;if(NV)alpOk(type);
  if(type==='ford'){S.stam=Math.min(stCap(),Math.max(S.stam,RIV.ford.ok));S.fordOK=S.t+6}
  if(type==='trav'&&S.tv){const v=S.tv;v.mv=null;v.next=null;v.last=null;for(const k of LIMBS)travGrab(k,2);for(const b of [CH.base,CH.torso,CH.armL,CH.armR])Body.setVelocity(b,{x:b.velocity.x*.1,y:b.velocity.y*.3});S.stam=Math.max(S.stam,20)}}
/* ---- 体の汚れ（wet＝水にぬれる、mud＝泥、snow＝雪）。a＝濃さ（0〜1）、h＝足もとからの高さ（px） ---- */
let DRT={wet:{a:0,h:0},mud:{a:0,h:0},snow:{a:0,h:0}};
function dirtReset(){DRT={wet:{a:0,h:0},mud:{a:0,h:0},snow:{a:0,h:0}}}
// DIRT_TOP＝どろや水の汚れがつく高さの上限（足もとから。胸より下）。雪だけは顔までつくが、E で画面をぬぐうと顔の雪もとれる
const DIRT_TOP=34;
function dirtAdd(k,da,h){const o=DRT[k];if(!o||!(da>0))return;o.a=Math.min(1,o.a+da);o.h=Math.max(o.h,Math.min(k==='snow'?80:DIRT_TOP,h))}
function dirtTick(dt){if(!S||S.dead||!CH)return;const b=CH.base,p=PL[S.plat],gnd=T-S.gnd<.12,mv=gnd&&Math.abs(b.velocity.x)>.3,zk=zoneOfY(b.position.y),snowy=NV?snP(p):snY(b.position.y),rain=LV.rain>=1;
  if(rain)dirtAdd('wet',dt*.03,S.eq.rain?24:76);
  if(LV.blizzard)dirtAdd('snow',dt*.02,76);
  if(mv&&rain&&!snowy&&p&&!p.bridge)dirtAdd('mud',dt*.05,10+Math.min(10,Math.abs(b.velocity.x)*4));
  if(mv&&snowy)dirtAdd('snow',dt*.05,10+(S.dashing?8:0));
  if(S.slip)dirtAdd(snowy?'snow':'mud',dt*.9,70);
  // 乾く・とける
  if(!S.wade&&!rain){DRT.wet.a=Math.max(0,DRT.wet.a-RIV.dirt.dry*dt);if(DRT.wet.a<=0)DRT.wet.h=0}
  if(!snowy&&DRT.snow.a>0){const m=Math.min(DRT.snow.a,dt*.025);DRT.snow.a-=m;dirtAdd('wet',m*.6,DRT.snow.h)}
  DRT.mud.a=Math.max(0,DRT.mud.a-dt*.002);for(const k in DRT)if(DRT[k].a<=.01)DRT[k].h=0;
  // ぬれた服で寒い所にいると、体が冷える
  if(DRT.wet.a>.35&&DRT.wet.h>30&&(LV.cold||snowy||zk==='ridge')){useSt(RIV.dirt.cold*DRT.wet.a*dt);if(!S.toldWet){S.toldWet=1;toast('服がぬれたまま寒い所にいるので、体が冷えてスタミナが減っています。<br>ぬれた服は、時間がたつと乾きます。',3.6)}}}
// 転んだり、落ちかけたりしたとき
const DIRT_MISS={trip:70,fallover:70,blow:70,dizzy:70,snowslip:70,rainslip:70,iceslip:60,gap:44,edge:44,crevasse:50,bridge:40};
function dirtMiss(type){const h=DIRT_MISS[type];if(!h||!CH)return;const snowy=(NV?snP(PL[S.plat]):snY(CH.base.position.y))||type==='crevasse'||type==='snowslip';
  dirtAdd(snowy?'snow':'mud',snowy?.55:(LV.rain>=1?.6:.35),h)}
// 汚れをぬった部品の絵（部品の形の中だけをぬる）
const DIRTC={};
function dirtTex(im,k){if(!im)return null;const key=k+'|'+(im.src||'').length+'|'+(im.width||0);if(DIRTC[key]&&DIRTC[key].im===im)return DIRTC[key].c;
  const w=im.naturalWidth||im.width||100,h=im.naturalHeight||im.height||120,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);x.globalCompositeOperation='source-atop';
  let s=hashStr(k+w+'x'+h);const rr=()=>{s=(s*1103515245+12345)>>>0;return s/4294967296};
  if(k==='wet'){x.fillStyle='rgba(18,30,46,.55)';x.fillRect(0,0,w,h)}
  else if(k==='snowF'||k==='snowS'){x.fillStyle=k==='snowF'?'#fbfdff':'#b4c9dc';x.fillRect(0,0,w,h)}
  else{const col=k==='mud'?['rgba(92,64,36,','rgba(70,48,28,','rgba(118,86,52,']:['rgba(246,249,252,','rgba(226,234,244,','rgba(255,255,255,'];
    for(let i=0;i<(w*h)/90;i++){const cx=rr()*w,cy=rr()*h,rad=(k==='mud'?1.5:2)+rr()*(k==='mud'?7:9)*(w/100);x.fillStyle=col[i%3]+(.55+rr()*.45)+')';x.beginPath();x.ellipse(cx,cy,rad,rad*(.6+rr()*.6),rr()*3,0,7);x.fill()}
    if(k==='mud'){for(let i=0;i<(w*h)/400;i++){x.fillStyle='rgba(60,40,22,.8)';x.beginPath();x.arc(rr()*w,rr()*h,.8+rr()*1.6,0,7);x.fill()}}}
  DIRTC[key]={im,c};return c}
let DIRTK=null;
// 雪（描画の絵）：くつ・ひざ・肩・ヘルメットなどに、かたまりでつく。体を全部白くぬると、りんかくが消えて、雪の上で見えなくなるため
function drawSnowOn(o){const P=BF&&BF.P;if(!P||S.dead)return;const R0=BF.R0,h=P.head,Q=[],top=-o.h/PS,a=P.tilt+P.lean*.35,c=Math.cos(a),s=Math.sin(a),A=(x,y,rx,ry,q)=>{const f=(o.a-q)*5;if(f>0&&y-P.bob>top)Q.push([x,y-P.bob,rx*(.6+.4*Math.min(1,f)),ry*(.6+.4*Math.min(1,f))])},H=(x,y,rx,ry,q)=>A(h[0]+x*c-y*s,h[1]+x*s+y*c,rx,ry,q);
  for(const k of ['l','r']){const l=k==='l'?0:1,L=P['L'+k],M=P['A'+k];A(L[2]+(l?2:-2),L[3]+2.5,8,4.6,.02+l*.04);A((L[0]+L[2])/2+(l?2:-2),(L[1]+L[3])/2,4.2,3.4,.16+l*.1);A(L[0]+(l?-2:2),L[1]-1,4,3.2,.52-l*.1);A(M[4]+(l?1:-1),M[5]-2.5,7.5,4.2,.3+l*.06);A(M[0],M[1]-1.5,4.4,3.4,.66-l*.08)}
  H(-11,-19,9,5.2,.42);H(6,-24.500,8.500,4.2,.36);H(19,-12,4.6,4.2,.74);A(P.hipX-6,P.hipY-12,4.6,3.2,.58);A(P.hipX+8,P.hipY-5,3.8,2.8,.8);if(!Q.length)return;
  for(const [k,col,dy] of [['snowS','#b4c9dc',1.5],['snowF','#fbfdff',0]]){G.save();W();G.translate(R0.x,R0.y);G.rotate(R0.a);G.scale(PS,PS);G.beginPath();for(const [x,y,rx,ry] of Q){G.moveTo(x+rx,y+dy);G.ellipse(x,y+dy,rx,ry,0,0,7)}G.clip();W();DIRTK={k,col};try{drawChar()}finally{DIRTK=null}G.restore()}}
function drawDirt(){if(!S||!CH||!ready()||(S.dead&&S.dead.off&&Object.keys(S.dead.off).length))return;const b=CH.base.position,fy=b.y+6;
  for(const k of ['wet','mud','snow']){const o=DRT[k];if(o.a<.03||o.h<2)continue;if(k==='snow'&&isFlat()){drawSnowOn(o);continue}
    for(const [dh,ka] of [[0,.45],[5,.75]]){G.save();W();G.beginPath();G.rect(b.x-90,fy-o.h+dh,180,o.h+60);G.clip();G.globalAlpha=Math.min(1,o.a)*ka;
    DIRTK={k,col:k==='wet'?'rgba(18,30,46,.5)':k==='mud'?'#5e4126':'#f2f6fa'};try{drawChar()}finally{DIRTK=null}G.restore()}}}
/* ---- 山小屋へ運ぶ物資：転んだり、落ちかけたりすると、1つ落とす ---- */
const CARGO_DROP=['trip','fallover','blow','gap','edge','crevasse','ford','bridge','trav','snowslip','rainslip','iceslip','dizzy'];
function cargoMiss(type){dirtMiss(type);if(!S||!(S.cargo>0)||!CARGO_DROP.includes(type))return;invCargoOut(1);S.cargoLost=(S.cargoLost||0)+1;
  const b=CH.base.position;S.fx.push({drop:1,box:1,x:b.x-(S.face||1)*6,y:b.y-34,vx:-(S.face||1)*1.6,vy:-3,life:2.2});
  setTimeout(()=>{if(S)toast(`リュックの物資を1つ落としました（のこり ${S.cargo} 個）。`,2.4)},900)}
/* ---- かく ---- */
// 奥の物：深い川の谷、吊り橋の奥の列とケーブル、ロープ、選ぶ看板
function drawRiverBack(){if(!C.rivers||!C.rivers.length)return;W();const V=VIEW();
  for(const r of C.rivers){if(r.b<V.x0-80||r.a>V.x1+80)continue;if(r.kind!=='deep')continue;
    if(isFlat()){flGorge(r,gorgeBot(r)+2);flPosts(r);const q=[];for(let x=r.a-8;x<=r.b+8;x+=6)q.push([x,ropeY(r,x)]);flRope(q,2.4);continue}
    const top=r.y,bot=gorgeBot(r)+2,mid=(r.a+r.b)/2,gr=G.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#5a4c3e');gr.addColorStop(.5,'#2f2820');gr.addColorStop(1,'#17130f');G.fillStyle=gr;G.beginPath();
    const N=14,jag=(f,s2)=>Math.sin(f*11+s2)*2.5+Math.sin(f*27+s2*2)*1.2;G.moveTo(r.a-2,top);
    for(let k=0;k<=N;k++){const f=k/N;G.lineTo(mid-gorgeHW(r,f)+jag(f,r.a),top+(bot-top)*f)}for(let k=N;k>=0;k--){const f=k/N;G.lineTo(mid+gorgeHW(r,f)+jag(f,r.b),top+(bot-top)*f)}G.closePath();G.fill();
    // 谷のふちの影
    G.strokeStyle='rgba(20,14,8,.55)';G.lineWidth=2;G.stroke();
    // 谷の岩のすじ
    G.strokeStyle='rgba(255,240,220,.12)';G.lineWidth=1;for(let k=1;k<9;k++){const f=k/9,yy=top+(bot-top)*f,hw=gorgeHW(r,f);G.beginPath();G.moveTo(mid-hw+3,yy);G.lineTo(mid-hw+12,yy+6);G.moveTo(mid+hw-3,yy);G.lineTo(mid+hw-12,yy+6);G.stroke()}
    drawPosts(r);drawBridge(r,0);drawTravRope(r);if(!S.brg&&!S.tv)drawChooseSign(r)}}
// 手前の物：水（体がしずんで見えるように、体のあとにかく）、吊り橋の手前の列と手すり
function drawRiverFront(){if(!C.rivers||!C.rivers.length)return;W();const V=VIEW(),tt=T;
  for(const r of C.rivers){if(r.b<V.x0-80||r.a>V.x1+80)continue;drawWaterSim(r,tt);if(r.kind==='deep')drawBridge(r,1)}
  for(const q of S.fx)if(q.box&&q.life>0){G.fillStyle='#a07a44';G.strokeStyle='#4a3420';G.save();G.translate(q.x,q.y);G.rotate(q.life*4);G.fillRect(-6,-4.5,12,9);G.strokeRect(-6,-4.5,12,9);G.restore()}}
function drawWaterSim(r,tt){if(isFlat()){flWater(r,tt);return}const w=r.W;if(!w)return;const n=w.n,X=i=>r.a+i*WDX,top=i=>-(w.gd[i]+w.h[i])*WPX,bed=i=>-w.gd[i]*WPX,rain=LV.rain>=1;
  const run=[];let st=-1;for(let i=0;i<=n;i++){const on=i<n&&w.h[i]*WPX>.8;if(on&&st<0)st=i;if(!on&&st>=0){run.push([st,i-1]);st=-1}}
  for(const [a,b] of run){let ya=1e9;for(let i=a;i<=b;i++)ya=Math.min(ya,top(i));const wav=i=>top(i)+Math.sin(i*.9+tt*3)*.6*Math.min(1,w.h[i]*3);
    G.beginPath();G.moveTo(X(a)-WDX/2,bed(a));for(let i=a;i<=b;i++)G.lineTo(X(i),wav(i));G.lineTo(X(b)+WDX/2,bed(b));for(let i=b;i>=a;i--)G.lineTo(X(i),bed(i)+2);G.closePath();
    const gr=G.createLinearGradient(0,ya,0,ya+60);const fo=r.kind==='ford'?.82:1;if(rain){gr.addColorStop(0,`rgba(176,158,120,${.82*fo})`);gr.addColorStop(.25,`rgba(138,116,82,${.9*fo})`);gr.addColorStop(1,'rgba(92,74,52,.97)')}else{gr.addColorStop(0,`rgba(92,160,200,${.66*fo})`);gr.addColorStop(1,'rgba(36,84,128,.9)')}G.fillStyle=gr;G.fill();
    // 濁り
    for(let i=a;i<b;i++){const t=(w.tb[i]+w.tb[i+1])/2;if(t<.03)continue;G.fillStyle=`rgba(${rain?'84,58,32':'150,108,58'},${Math.min(.95,t)})`;G.beginPath();G.moveTo(X(i),wav(i));G.lineTo(X(i+1)+.5,wav(i+1));G.lineTo(X(i+1)+.5,bed(i+1));G.lineTo(X(i),bed(i));G.closePath();G.fill()}
    G.strokeStyle=rain?'rgba(230,215,180,.6)':'rgba(220,240,255,.8)';G.lineWidth=1.2;G.beginPath();for(let i=a;i<=b;i++)i===a?G.moveTo(X(i),wav(i)):G.lineTo(X(i),wav(i));G.stroke();
    // 流れの速い所に白い泡
    G.fillStyle='rgba(255,255,255,.75)';for(let i=a;i<=b;i++){const v=Math.abs(w.q[i])/(w.h[i]+.05);if(v>1.2&&Math.random()<.35)G.fillRect(X(i)+Math.random()*WDX,wav(i)-.5-Math.random()*2,1.4,1.4)}
    // 深い川：上流から流れてくる水の白いすじ
    if(r.kind==='deep'){G.strokeStyle='rgba(255,255,255,.35)';G.lineWidth=1;for(let k=0;k<10;k++){const ph=(tt*.4+k*.137)%1,x=r.a+16+((k*.618)%1)*(r.b-r.a-32),y=ya+3+ph*24;G.globalAlpha=1-ph;G.beginPath();G.moveTo(x-5,y);G.quadraticCurveTo(x,y-1,x+5,y);G.stroke()}G.globalAlpha=1}}
  // 増える川：水かさの目もり（赤と黒のしま）
  if(r.rising){const px=r.kind==='ford'?r.a+6:r.a+18,y0=r.kind==='ford'?r.y:r.wy-6;G.fillStyle='#e9e9e6';G.fillRect(px-1.5,y0-6,3,r.kind==='ford'?r.D+6:40);
    for(let k=0;k<8;k++){G.fillStyle=k%2?'#d8322a':'#1e1f22';G.fillRect(px-1.5,y0-6+k*5,3,1.2)}}}
function drawPosts(r){for(const [px,s] of [[r.a-8,-1],[r.b+8,1]]){const y=r.y;G.fillStyle='#5a4230';G.fillRect(px-2,y-38,4,38);G.fillStyle='#46331f';G.fillRect(px-3,y-40,6,3);
    G.fillStyle='#6b4e36';G.fillRect(px-s*4-1.5,y-RIV.trav.y-4,3,RIV.trav.y+4)}}
function bridgeRow(r,lane){const p=PL[r.p],off=lane?2.6:-2.6;G.lineWidth=1;
  for(let x=r.a+1;x<r.b-1;x+=5.2){if(r.holes.some(o=>o.lane===lane&&x+4>o.x0&&x<o.x1))continue;const y=surf(p,x+2)+off;G.fillStyle=lane?'#9a7652':'#7d6046';G.fillRect(x,y-1.6,4.2,3.6);G.strokeStyle='rgba(40,28,18,.6)';G.strokeRect(x,y-1.6,4.2,3.6)}
  for(const o of r.holes)if(o.lane===lane){const y=surf(p,(o.x0+o.x1)/2)+off;G.fillStyle=lane?'#8a6646':'#6d5038';G.save();G.translate(o.x0,y);G.rotate(.5);G.fillRect(0,-1,4,2.4);G.restore();G.save();G.translate(o.x1,y);G.rotate(-.6);G.fillRect(-4,-1,4,2.4);G.restore()}}
function cable(r,yoff,lane){const p=PL[r.p],ya=r.y-30+yoff,mid=(r.a+r.b)/2,cy=x=>{const f=(x-mid)/((r.b-r.a)/2+8);return ya+16*(1-f*f)+surf(p,Math.max(r.a,Math.min(r.b,x)))-r.y};
  G.strokeStyle=lane?'#4a3a2a':'#3a2e22';G.lineWidth=lane?1.6:1.2;G.beginPath();for(let x=r.a-8;x<=r.b+8;x+=4)x===r.a-8?G.moveTo(x,cy(x)):G.lineTo(x,cy(x));G.stroke();
  G.lineWidth=.8;G.beginPath();for(let x=r.a+6;x<r.b;x+=10){G.moveTo(x,cy(x));G.lineTo(x,surf(p,x)+(lane?2:-2))}G.stroke()}
function drawBridge(r,pass){return;const B=S.brg&&S.brg.r===r?S.brg:null,onFront=B&&B.lz>=.5;   // 吊り橋はかかない（ロープだけ）
  if(pass===0){cable(r,-3,0);bridgeRow(r,0);if(!B||onFront)bridgeRow(r,1)}else{if(B&&!onFront)bridgeRow(r,1);cable(r,3,1)}}
function drawTravRope(r){G.strokeStyle='#c8432b';G.lineWidth=1.6;G.lineCap='round';G.beginPath();for(let x=r.a-8;x<=r.b+8;x+=4){const y=ropeY(r,x);x===r.a-8?G.moveTo(x,y):G.lineTo(x,y)}G.stroke();G.lineCap='butt'}
function drawChooseSign(r){const x=r.a-30,p=PL[r.bank];if(!p||x<X0(p))return;const y=surf(p,x);G.fillStyle='#4a3a28';G.fillRect(x-1.2,y-46,2.4,46);
  G.fillStyle='rgba(244,239,228,.96)';G.strokeStyle='#4a3a28';G.lineWidth=1;G.beginPath();G.rect(x-28,y-74,56,28);G.fill();G.stroke();
  G.fillStyle='#222';G.textAlign='center';G.font='bold 7px "BIZ UDPGothic"';G.fillText('深い川',x,y-65);G.font='6.5px "BIZ UDPGothic"';G.fillText('ロープでわたる',x,y-55);G.textAlign='left'}
// 吊り橋の上では、奥の列にいるときは少し上に、手前の列では少し下にかく
function bridgeLaneOff(){const B=S&&S.brg;if(!B||S.plat!==B.r.p||S.mode!=='walk')return 0;return(B.lz-.5)*5.2}
// 物資（背負子）：背中に箱をかく
function drawCargo(){return;   // 物資はリュックの中に入れるので、背中にはかかない
  if(!S||!(S.cargo>0)||S.dead||!CH)return;W();const t=CH.torso,face=S.mode==='walk'?(S.face||1):1;
  for(let i=0;i<S.cargo;i++){const p=tp(t,CH.o0.x-face*15,CH.o0.y-2-i*9);G.save();G.translate(p.x,p.y);G.rotate(t.angle);G.fillStyle=['#b08a52','#a07a44','#c09a62'][i%3];G.strokeStyle='#4a3420';G.lineWidth=1;G.fillRect(-6,-4.5,12,9);G.strokeRect(-6,-4.5,12,9);G.beginPath();G.moveTo(-6,0);G.lineTo(6,0);G.stroke();G.restore()}}
// 画面の下の知らせ（岸で選ぶとき・吊り橋・ロープ・増える川）
/* ===== 吹雪：画面（ゴーグル）に雪の粒がついて、まわりから見えにくくなる。E キー（またはボタンをタップ）で、手で雪をどかす =====
   SCR.rate＝1秒につく雪の粒の数（風が強いほど多い）　SCR.show＝見えにくさがこれをこえると「雪をぬぐう」の知らせを出す
   SCR.wipe＝ぬぐうのにかかる秒数　SCR.max＝粒の数の上限 */
const SCR={rate:16,show:.2,wipe:1.2,max:520};   // wipe＝手で雪を払うのにかかる秒数（上から下へ、下から上への1往復）
let SNOWS={f:[],cov:0,wipe:null,btn:null,told:0};
window.__snows=()=>SNOWS;
function scrReset(){SNOWS={f:[],cov:0,wipe:null,btn:null,told:0}}
function scrTick(dt){if(!S||!LV.blizzard||S.dead){if(SNOWS.f.length&&!LV.blizzard)scrReset();return}const zk=zoneOfY(CH.base.position.y);
  const k=(zk==='forest'?.5:1)*(.5+Math.abs(WIND.v));let n=SCR.rate*k*dt;
  while(n>0&&SNOWS.f.length<SCR.max){if(Math.random()>n)break;n-=1;
    // はじめは画面のふちにつき、たまるほど内側へ広がる
    let x=0,y=0;for(let tr=0;tr<6;tr++){x=Math.random();y=Math.random();const e=Math.max(Math.abs(x-.5),Math.abs(y-.5))*2;if(e>1-.15-SNOWS.cov*1.1||Math.random()<.08)break}
    SNOWS.f.push({x,y,r:6+Math.random()*16,a:0,rot:Math.random()*6,v:Math.floor(Math.random()*4)})}
  let area=0;for(const q of SNOWS.f){q.a=Math.min(1,q.a+dt*1.5);area+=q.r*q.r*3.1*q.a}SNOWS.cov=Math.min(1,area/(LW*LH)*1.6);
  // 手袋をはめた手で、画面を上から下へ、下から上へと1往復して払う。手のはばに当たった雪は、手といっしょに画面の外へ出ていく
  if(SNOWS.wipe){const w=SNOWS.wipe,t0=Math.min(1,w.t);w.t+=dt/SCR.wipe;const t1=Math.min(1,w.t),h0=handAt(t0),h=handAt(t1),pass=t1<.5?1:2;
    if(pass!==w.pass){w.pass=pass;for(const q of SNOWS.f)q.push=0}
    const vy=pass===h0.pass?(h.y-h0.y)/LH:0;
    for(const q of SNOWS.f){const dx=q.x*LW-h.x,dy=q.y*LH-h.y;if(q.push===pass||(Math.abs(dx)<h.hw&&Math.abs(dy)<70)){q.push=pass;q.y+=vy*1.03;q.x+=(Math.random()-.5)*.002;q.a=Math.max(.35,q.a-dt*.4)}}
    SNOWS.f=SNOWS.f.filter(q=>q.x>-.15&&q.x<1.15&&q.y>-.2&&q.y<1.2);if(w.t>=1){SNOWS.wipe=null;for(const q of SNOWS.f)q.push=0}}
  if(SNOWS.cov>SCR.show&&!SNOWS.told){SNOWS.told=1;toast('ゴーグルに雪がついて、前が見えにくくなってきました。E キーを押すと（画面の「雪をぬぐう」を押しても）、雪をぬぐえます。',3.8)}}
function snowWipe(){if(!LV||!LV.blizzard||SNOWS.wipe||!SNOWS.f.length)return;DRT.snow.h=Math.min(DRT.snow.h,DIRT_TOP);SNOWS.wipe={t:0,pass:1};for(const q of SNOWS.f)q.push=0;if(typeof sndPlay==='function')sndPlay('rope',.6,.7)}
// 手の位置（t＝0〜1）：前半は画面の上の外から下の外へ、後半は下から上へもどる。1回目は画面の左半分、2回目は右半分を払う。hw＝雪を払う横のはば（片側）
function handAt(t){const pass=t<.5?1:2,u=pass===1?t*2:(t-.5)*2,e=u<.5?2*u*u:1-2*(1-u)*(1-u),y=pass===1?LH*(-.25+1.5*e):LH*(1.25-1.5*e);
  return{x:LW*(pass===1?.28:.72)+Math.sin(e*Math.PI)*LW*(pass===1?-.02:.02),y,pass,hw:LW*.27,a:pass===1?.08:-.08}}
function drawWipeHand(t){const h=handAt(t);G.save();G.translate(h.x,h.y);G.rotate(h.a);G.scale(2.2,1.5);G.globalAlpha=.97;
  const c1='#3c4350',c2='#2a2f38',c3='#5a6272',dn=h.pass===1;
  // 手首から先の手（手袋）を、指をそろえて横に広げ、画面いっぱいの手のひらで払うように見せる。袖は画面の下（体の側）へのびる
  G.fillStyle=typeof RC!=='undefined'&&RC.arm?RC.arm:'#e2b934';G.beginPath();G.roundRect(-50,60,100,LH,24);G.fill();G.fillStyle='rgba(0,0,0,.18)';G.fillRect(-50,60,18,LH);
  G.fillStyle=c1;G.beginPath();G.ellipse(0,0,150,78,0,0,7);G.fill();G.fillStyle=c2;G.beginPath();G.ellipse(10,10,118,56,0,0,7);G.fill();
  G.fillStyle=c1;G.beginPath();G.ellipse(-150,26,38,24,-.5,0,7);G.fill();G.fillStyle=c3;G.beginPath();G.ellipse(-20,-30,90,28,0,0,7);G.fill();
  G.strokeStyle='rgba(255,255,255,.12)';G.lineWidth=3;G.beginPath();G.ellipse(0,0,142,70,0,3.4,6.0);G.stroke();
  // 指の分かれ目（4本の指をそろえた手袋に見せる）
  G.strokeStyle='rgba(15,18,24,.55)';G.lineWidth=4;for(const fx of [-75,-25,25,75]){G.beginPath();G.moveTo(fx,-74);G.quadraticCurveTo(fx+4,-45,fx,-12);G.stroke()}
  // 進む向きのふちに、かき寄せた雪がつく
  G.fillStyle='rgba(240,246,252,.9)';const sy=dn?1:-1;for(let i=0;i<11;i++){const xx=-130+i*26,yy=sy*(62+Math.sin(i*2.1)*6);G.beginPath();G.arc(xx,yy,10+Math.sin(i*1.7)*4,0,7);G.fill()}
  G.restore();G.globalAlpha=1}
const SNOWIM=[];
function snowSprite(v){if(SNOWIM[v])return SNOWIM[v];const c=document.createElement('canvas'),s=64;c.width=c.height=s;const x=c.getContext('2d');let sd=v*977+13;const rr=()=>{sd=(sd*1103515245+12345)>>>0;return sd/4294967296};
  for(let i=0;i<9;i++){const cx=s/2+(rr()-.5)*s*.45,cy=s/2+(rr()-.5)*s*.45,r=s*(.12+rr()*.2),g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(236,244,252,.75)');g.addColorStop(1,'rgba(220,232,245,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1;for(let i=0;i<5;i++){const a=rr()*6.3,l=s*(.18+rr()*.2);x.beginPath();x.moveTo(s/2,s/2);x.lineTo(s/2+Math.cos(a)*l,s/2+Math.sin(a)*l);x.stroke()}
  return SNOWIM[v]=c}
function drawScreenSnow(){if(!S||!LV.blizzard)return;G.setTransform(KS,0,0,KS,0,0);const cv2=SNOWS.cov;
  // 雪がたまるほど、画面のまわりが白くくもる
  if(cv2>.02){const g=G.createRadialGradient(LW/2,LH/2,Math.min(LW,LH)*(.62-cv2*.5),LW/2,LH/2,Math.max(LW,LH)*.72);g.addColorStop(0,'rgba(236,242,250,0)');g.addColorStop(1,`rgba(236,242,250,${Math.min(.92,cv2*1.4)})`);G.fillStyle=g;G.fillRect(0,0,LW,LH)}
  for(const q of SNOWS.f){const im=snowSprite(q.v),s=q.r*2.4;G.globalAlpha=q.a*.9;G.save();G.translate(q.x*LW,q.y*LH);G.rotate(q.rot);G.drawImage(im,-s/2,-s/2,s,s);G.restore()}G.globalAlpha=1;
  if(SNOWS.wipe)drawWipeHand(Math.min(1,SNOWS.wipe.t))
  // 「雪をぬぐう」：どのボタンを押すかを書く
  SNOWS.btn=null;if(cv2>SCR.show*.7&&!S.dead&&(!S.state||S.state==='run')){const t1='（雪をぬぐう）',t2=(INM.touch)?'ここをタップ':'E キーを押す',w=230,h=62,x=LW-w-150,y=LH-h-150;SNOWS.btn={x,y,w,h};
    const pulse=.75+.25*Math.sin(T*5);G.globalAlpha=.7+.3*pulse;uiPanel(x,y,w,h,14,UI.yel);G.globalAlpha=1;
    G.fillStyle=UI.ink;G.font='bold 24px "BIZ UDPGothic"';G.textAlign='center';G.fillText(t2,x+w/2,y+27);G.fillStyle=UI.ink;G.font='bold 18px "BIZ UDPGothic"';G.fillText(t1,x+w/2,y+51);G.textAlign='left'}}
