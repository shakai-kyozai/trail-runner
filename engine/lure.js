/* ===== ミスを誘うしかけ：崩れる足場と、落とし物（遺失物） =====
   山の形と置き場所は gen.js（LURE・LOST）で決める。ここでは、足場が崩れる動きと、落とし物を拾う動き・絵をあつかう。
   リズム崩し（間かくの短い岩のすき間）は、ふつうの岩のすき間と同じ動きなので、ここには何もない。 */
const CRUM={shake:.5,back:4};   // shake＝崩れる前にゆれはじめる秒数（崩れるまでののこり）　back＝崩れたあと、手前にもどると足場がもとにもどるまでの秒数
const LOSTT={pick:.5,near:12};   // pick＝F を押してから、かがんで拾い終わるまでの秒数（その間は動けない）　near＝拾える近さ（落とし物と足もとの横のへだたり）
function lureInit(){S.finds=0;S.findsN=(C.lost||[]).length;S.crFx=[];S.lostSeen=0;S.pick=null;
  for(const L of C.lost||[]){L.got=0;L.pk=0;const p=PL[L.p];L.y=p?surf(p,Math.max(X0(p),Math.min(X1(p),L.x)))-2:0}
  for(const c of C.crumbles||[]){c.goneT=null;for(const id of c.ps){const p=PL[id];p.crT=null;p.gone=0}}}
function crGone(p,c){if(p.gone)return;p.gone=1;for(const s of p.segs||[])Composite.remove(E1.world,s);for(const s of p.fxSegs||[])Composite.remove(E2.world,s);
  const y=p.pts[0][1];for(let i=0;i<5;i++){const x=X0(p)+(X1(p)-X0(p))*(i+.5)/5;S.crFx.push({x,y:y+4,vx:(Math.random()-.5)*.8,vy:Math.random()*.6,a:Math.random()*6,va:(Math.random()-.5)*.3,r:3+Math.random()*3.5,snow:c.snow,life:2.4})}
  puff((X0(p)+X1(p))/2,y+2,3);if(typeof sndPlay==='function')sndPlay('rockfall',.35)}
function crBack(p){if(!p.gone)return;p.gone=0;p.crT=null;for(const s of p.segs||[])Composite.add(E1.world,s);for(const s of p.fxSegs||[])Composite.add(E2.world,s)}
// 安全な場所にもどったときは、崩れた足場をもとにもどす（もう一度わたれるように）
function lureBack(){for(const c of C.crumbles||[]){for(const id of c.ps)crBack(PL[id]);c.goneT=null}}
function lureTick(dt){const gnd=T-S.gnd<.12,gp=S.gndPlat,x=CH.base.position.x;
  if(gnd&&gp&&gp.cr&&!gp.gone&&gp.crT==null&&S.mode==='walk'){gp.crT=T;if(typeof sndPlay==='function')sndPlay('rockfall',.12,1.6)}
  for(const c of C.crumbles||[]){let any=false;
    for(const id of c.ps){const p=PL[id];if(p.crT!=null&&!p.gone&&T-p.crT>=c.delay)crGone(p,c);if(p.gone)any=true}
    // 崩れたあと手前の道にもどってしばらくたつと、足場がもとにもどる（わたれなくならないように）
    if(any){if(c.goneT==null)c.goneT=T;if(T-c.goneT>CRUM.back&&x<c.a-20&&gnd&&S.mode==='walk')lureBack()}}
  for(const f of S.crFx){f.vy+=.25;f.x+=f.vx;f.y+=f.vy;f.a+=f.va;f.life-=dt}S.crFx=S.crFx.filter(f=>f.life>0);
  if(typeof invFoodSync==='function')invFoodSync();
  // 落とし物：そばで F を押すと、かがんで拾い、リュックに入れる（かがんでいる間は動けないので、足場が崩れたり、すべったりすることがある）
  if(S.dead)return;const b=CH.base.position;S.lostNear=null;
  if(S.pick){S.pick.t+=dt;if(S.mode!=='walk'){S.pick=null}else if(S.pick.t>=LOSTT.pick){const L=S.pick.L;S.pick=null;if(!L.got){if(invPickLost(L))lostGot(L);else{toast(`${L.name}を拾おうとしましたが、リュックに空きがありません。<br>I でリュックを開き、捨てる物を選ぶと、入れられます。`,3.6)}}}}
  if(S.invPend&&(S.invPend.got||Math.abs(b.x-S.invPend.x)>60))S.invPend=null;
  for(const L of C.lost||[]){if(L.got)continue;const dx=Math.abs(b.x-L.x),dy=Math.abs(b.y+5-L.y);
    if(!S.lostSeen&&dx<200&&dy<120){S.lostSeen=1;toast('登山者の落とし物があります。そばで F を押すと拾えます。拾って届けると、ソーシャルトレイルのポイントになります。<br><span class="small">危ない場所に落ちていることが多いので、気をつけて拾います。</span>',3.8)}
    if(dx<LOSTT.near&&dy<16&&S.mode==='walk')S.lostNear=L}}
// F（左手のボタン）：近くの落とし物を拾う。かがんでいる間（LOSTT.pick 秒）は止まる
function lurePick(){const L=S&&S.lostNear;if(!L||S.pick||S.mode!=='walk'||T-S.gnd>.12)return false;S.pick={L,t:0};S.invPend=null;return true}
function lostGot(L){if(!L)return;lostChime();toast(`落とし物の<b>${L.name}</b>を拾って、リュックに入れました（${S.finds}／${S.findsN}）。下山したら届けます。`,2.6)}
function lostChime(){if(!SND.ctx||!SND.on)return;try{const t=SND.ctx.currentTime;for(const [f,d] of [[880,0],[1320,.09]]){const o=SND.ctx.createOscillator(),g=SND.ctx.createGain();o.type='sine';o.frequency.value=f;
  g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(.12,t+d+.02);g.gain.exponentialRampToValueAtTime(.001,t+d+.35);o.connect(g);g.connect(SND.out);o.start(t+d);o.stop(t+d+.4)}}catch(e){}}
/* ---- 絵 ---- */
function drawLure(){if(!C.crumbles&&!C.lost)return;W();
  for(const c of C.crumbles||[])for(const id of c.ps){const p=PL[id];if(p.gone)continue;const x0=X0(p),x1=X1(p),y=p.pts[0][1];
    let k=0;if(p.crT!=null)k=Math.max(0,Math.min(1,(T-p.crT-(c.delay-CRUM.shake))/CRUM.shake));const dx=k?(Math.random()-.5)*k*2.4:0,dy=k*k*2;
    G.save();G.translate(dx,dy);
    if(c.snow){G.fillStyle='#f4f8fc';G.beginPath();G.moveTo(x0-1,y);G.lineTo(x1+1,y);G.quadraticCurveTo(x1-2,y+9,(x0+x1)/2,y+11);G.quadraticCurveTo(x0+2,y+9,x0-1,y);G.fill();
      G.fillStyle='rgba(110,160,210,.55)';G.beginPath();G.moveTo(x0+2,y+6);G.quadraticCurveTo((x0+x1)/2,y+13,x1-2,y+6);G.quadraticCurveTo((x0+x1)/2,y+9,x0+2,y+6);G.fill()}
    else{G.fillStyle='#8c7a62';G.strokeStyle='#4a3e30';G.lineWidth=1;G.beginPath();G.moveTo(x0-.5,y-1);G.lineTo(x1+.5,y-1);G.lineTo(x1-2,y+7);G.lineTo((x0+x1)/2+hh(x0)*4,y+10);G.lineTo(x0+2,y+7);G.closePath();G.fill();G.stroke();
      G.strokeStyle='rgba(235,222,200,.5)';G.beginPath();G.moveTo(x0,y-.5);G.lineTo(x1,y-.5);G.stroke()}
    // ひび（乗ったあとは広がる）
    G.strokeStyle=c.snow?'rgba(90,130,170,.7)':'rgba(30,24,18,.75)';G.lineWidth=.8+k;G.beginPath();const mx=x0+(x1-x0)*(.35+hh(x0+3)*.3);G.moveTo(mx,y);G.lineTo(mx+3,y+4);G.lineTo(mx-1,y+8);if(p.crT!=null){G.moveTo(mx+3,y+4);G.lineTo(mx+9,y+3)}G.stroke();
    G.restore()}
  for(const f of S.crFx||[]){G.save();G.translate(f.x,f.y);G.rotate(f.a);G.globalAlpha=Math.min(1,f.life);G.fillStyle=f.snow?'#eef4fa':'#7d6d58';G.beginPath();G.moveTo(-f.r,-f.r*.6);G.lineTo(f.r*.8,-f.r*.7);G.lineTo(f.r,f.r*.5);G.lineTo(-f.r*.6,f.r*.7);G.closePath();G.fill();G.restore()}
  for(const L of C.lost||[]){if(L.got)continue;const x=L.x,y=L.y-5;
    // 目につくように、ときどき光る
    const gl=(T*.7+L.i*.37)%1;if(gl<.18){const a=Math.sin(gl/.18*Math.PI);G.strokeStyle=`rgba(255,250,215,${a*.9})`;G.lineWidth=1.2;G.beginPath();G.moveTo(x+7-6*a,y-8);G.lineTo(x+7+6*a,y-8);G.moveTo(x+7,y-8-6*a);G.lineTo(x+7,y-8+6*a);G.stroke()}
    G.fillStyle='rgba(0,0,0,.22)';G.beginPath();G.ellipse(x,L.y+1,8,1.8,0,0,7);G.fill();
    // 近くにいるときは「F で拾う」、拾っているときは輪をかく
    if(S.pick&&S.pick.L===L){G.strokeStyle='rgba(255,255,255,.95)';G.lineWidth=2;G.beginPath();G.arc(x,y-30,6,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,S.pick.t/LOSTT.pick));G.stroke()}
    else if(S.lostNear===L){G.font='bold 9px "BIZ UDPGothic"';const t='F で拾う',w=G.measureText(t).width+10;G.fillStyle='rgba(20,26,34,.85)';G.beginPath();G.roundRect(x-w/2,y-44,w,14,4);G.fill();G.fillStyle='#ffd25a';G.textAlign='center';G.fillText(t,x,y-34);G.textAlign='left'}
    const im=aimg('lost_'+L.k,0);if(im){const h=14,w=h*im.width/im.height;G.drawImage(im,x-w/2,L.y+1-h,w,h);continue}
    drawLostItem(L.k,x,y)}}
// 落とし物の絵（画像がないときのかんたんな絵。長さは 15 ほど）
function drawLostItem(k,x,y){G.save();G.translate(x,y);G.lineWidth=1;G.strokeStyle='#2b2620';
  if(k==='bottle'){G.rotate(-.5);G.fillStyle='#3f7fb6';G.beginPath();G.roundRect(-3.5,-6,7,13,2.5);G.fill();G.stroke();G.fillStyle='#2b3138';G.fillRect(-2,-8.5,4,3);G.fillStyle='rgba(255,255,255,.45)';G.fillRect(-2,-4,1.2,8)}
  else if(k==='glove'){G.rotate(.3);G.fillStyle='#d9682b';G.beginPath();G.roundRect(-4,-2,8,8,2);G.fill();G.stroke();for(let i=0;i<4;i++){G.beginPath();G.roundRect(-4+i*2.1,-7,1.9,6,1);G.fill();G.stroke()}G.beginPath();G.roundRect(3,-1,4,2.2,1);G.fill();G.stroke();G.fillStyle='#3b3b3b';G.fillRect(-4,4,8,2)}
  else if(k==='map'){G.rotate(-.2);G.fillStyle='#efe6cf';G.beginPath();G.moveTo(-7,-5);G.lineTo(-2,-6);G.lineTo(2,-5);G.lineTo(7,-6);G.lineTo(7,5);G.lineTo(2,6);G.lineTo(-2,5);G.lineTo(-7,6);G.closePath();G.fill();G.stroke();
    G.strokeStyle='rgba(120,90,50,.6)';G.beginPath();G.moveTo(-2,-6);G.lineTo(-2,5);G.moveTo(2,-5);G.lineTo(2,6);G.stroke();G.strokeStyle='#b0442c';G.beginPath();G.moveTo(-5,3);G.quadraticCurveTo(0,-4,5,1);G.stroke()}
  else if(k==='cap'){G.fillStyle='#b23a3a';G.beginPath();G.arc(0,2,6,Math.PI,0);G.closePath();G.fill();G.stroke();G.beginPath();G.ellipse(6,2,5,1.6,0,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.beginPath();G.arc(0,-3.8,1,0,7);G.fill()}
  else if(k==='compass'){G.fillStyle='#c9a43c';G.beginPath();G.arc(0,0,6,0,7);G.fill();G.stroke();G.fillStyle='#f6f2e6';G.beginPath();G.arc(0,0,4.4,0,7);G.fill();G.fillStyle='#c0392b';G.beginPath();G.moveTo(0,-4);G.lineTo(1.2,0);G.lineTo(-1.2,0);G.closePath();G.fill();G.fillStyle='#2b2620';G.beginPath();G.moveTo(0,4);G.lineTo(1.2,0);G.lineTo(-1.2,0);G.closePath();G.fill()}
  else{G.fillStyle='#2f3437';G.beginPath();G.roundRect(-7,-4,6,9,2);G.fill();G.stroke();G.beginPath();G.roundRect(1,-4,6,9,2);G.fill();G.stroke();G.fillStyle='#6d7780';G.fillRect(-1,-2,2,4);G.fillStyle='rgba(160,200,230,.8)';G.beginPath();G.arc(-4,4,2,0,7);G.arc(4,4,2,0,7);G.fill()}
  G.restore()}
function drawLureHud(){if(!S.findsN)return;G.setTransform(KS,0,0,KS,0,0);const t=`落とし物 ${S.finds}／${S.findsN}`;G.font='bold 16px "BIZ UDPGothic"';const w=G.measureText(t).width+24;
  G.fillStyle='rgba(247,244,238,.93)';G.strokeStyle='#3a3f46';G.lineWidth=2;G.beginPath();G.roundRect(16,228,w,30,8);G.fill();G.stroke();G.fillStyle='#1d232b';G.textAlign='left';G.fillText(t,28,249)}
