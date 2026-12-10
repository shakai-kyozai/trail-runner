/* ===== 描画 ===== */
//@@BG@@
/* ---- 画像（assets/ の webp）。同じ種類が複数あるときは、コースごとに決まった順でまぜて使う。画像がないときは線と色でかく ---- */
const ASSET_LIST=/*@@ALIST@@*/{};
// 雪の上には、灰色の岩（2番と4番）だけを置く。茶色やレンガ色の岩は雪山に合わないため
// 雪をかぶった岩の画像があればそれを使い、なければ灰色の岩（2番と4番）を使う
ASSET_LIST.prop_boulder_snow=(ASSET_LIST.prop_snowrock&&ASSET_LIST.prop_snowrock.length)?ASSET_LIST.prop_snowrock:(ASSET_LIST.prop_boulder||[]).filter(n=>/_(2|4)$/.test(n));
let G=null;// いま絵をかいている画面（ふだんは本番の画面。下書きのときは下書き用のキャンバス）
const IMG={},PATC={},TINT={};
/* ---- 動かない物（山はだ・木・岩・道・岩壁）は、512×512 の下書きに一度だけかいて、毎回はそれを貼るだけにする ---- */
const BK={s:1.5,ts:512,tiles:new Map(),on:null,gen:0};
function bakeReset(){BK.tiles.clear();BK.gen++}
function VIEW(){return BK.on||{x0:cam.x,y0:cam.y,x1:cam.x+LW/Z,y1:cam.y+LH/Z}}
function bakeTile(i,j){const ts=BK.ts,s=BK.s,ws=ts/s,c=document.createElement('canvas');c.width=ts;c.height=ts;const x=c.getContext('2d');
  const sv=G;G=x;BK.on={x0:i*ws,y0:j*ws,x1:(i+1)*ws,y1:(j+1)*ws};try{drawMass();drawTrails()}finally{G=sv;BK.on=null}return c}
// 山より上の空だけの所や、ずっと下の所は、何もかかないので下書きを作らない
function tileEmpty(x0,x1,y0,y1){if(y0>960)return true;let m=Infinity;for(const e of ENV)if(e[0]>=x0-80&&e[0]<=x1+80&&e[1]<m)m=e[1];return m-140>y1}
function drawStatic(){BK.s=Math.max(1,1.5*KS);const ws=BK.ts/BK.s,v=VIEW(),k=Z*KS;G.setTransform(k,0,0,k,-cam.x*k,-cam.y*k);
  const i0=Math.floor(v.x0/ws),i1=Math.floor(v.x1/ws),j0=Math.floor(v.y0/ws),j1=Math.floor(v.y1/ws),ov=1/k;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const key=i+','+j;let t=BK.tiles.get(key);if(!t||t.s!==BK.s){t={c:tileEmpty(i*ws,(i+1)*ws,j*ws,(j+1)*ws)?null:bakeTile(i,j),s:BK.s,i,j};BK.tiles.set(key,t)}if(t.c)G.drawImage(t.c,i*ws,j*ws,ws+ov,ws+ov)}
  if(BK.tiles.size>40){const cx=(i0+i1)/2,cy=(j0+j1)/2;[...BK.tiles.entries()].sort((a,b)=>Math.hypot(b[1].i-cx,b[1].j-cy)-Math.hypot(a[1].i-cx,a[1].j-cy)).slice(0,BK.tiles.size-30).forEach(e=>BK.tiles.delete(e[0]))}}
function loadAssets(){if(loadAssets.done)return;loadAssets.done=1;loadAssets.got=0;const emb=window.__yamaAssets||{},base=window.__yamaBase;
  for(const k in ASSET_LIST)for(const n of ASSET_LIST[k]){const src=emb[n]||(base?base+'assets/'+n+'.webp':null);if(!src)continue;const im=new Image();if(!emb[n])im.crossOrigin='anonymous';loadAssets.want=(loadAssets.want||0)+1;im.onload=()=>{IMG[n]=im;if(++loadAssets.got>=loadAssets.want)bakeReset()};im.onerror=()=>{if(++loadAssets.got>=loadAssets.want)bakeReset()};im.src=src}}
function aname(kind,i){const L=ASSET_LIST[kind];return L&&L.length?L[Math.abs(i|0)%L.length]:null}
function aimg(kind,i){const n=aname(kind,i);return n?IMG[n]||null:null}
function apat(kind){const n=aname(kind,0);if(!n||!IMG[n])return null;if(PATC[n])return PATC[n];try{const p=G.createPattern(IMG[n],'repeat');if(p.setTransform&&window.DOMMatrix)p.setTransform(new DOMMatrix().scale(.8));PATC[n]=p;return p}catch(e){return null}}
// 遠くの物を少し暗く、かすませる（一度だけ作っておく）
function atint(kind,i,col){const n=aname(kind,i),im=n&&IMG[n];if(!im)return null;const key=n+col;if(TINT[key])return TINT[key];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,c.width,c.height);TINT[key]=c;return c}
// 画像の下のまん中を (x,y) に合わせてかく。h は高さ（世界の単位）
function prop(im,x,y,h,flip,dy){if(!im)return false;const w=h*im.width/im.height;G.save();G.translate(x,y+(dy||0));if(flip)G.scale(-1,1);G.drawImage(im,-w/2,-h,w,h);G.restore();return true}
let ENV=[],SPECK=[],TREES=[],DECO=[],BACKD=[];
function buildScenery(){loadAssets();bakeReset();ENV=[];SPECK=[];TREES=[];DECO=[];BACKD=[];let xmin=1e9,xmax=-1e9;for(const p of C.plats){xmin=Math.min(xmin,X0(p));xmax=Math.max(xmax,X1(p))}
  const lastP=PL[C.summitPlat],endY=surf(lastP,X1(lastP));
  for(let x=xmin-500;x<=xmax+500;x+=6){let y=Infinity;for(const p of C.plats)if(!p.cr&&x>=X0(p)&&x<=X1(p))y=Math.min(y,surf(p,x));
    for(const w of C.walls){const a=Math.min(w.bx,w.ex)-10,b=Math.max(w.bx,w.ex)+40;if(x>=a&&x<=b)y=Math.min(y,w.top)}
    if(y===Infinity)y=x<xmin?surf(C.plats[0],xmin)+6:x>xmax?endY+(x-xmax)*1.4:null;ENV.push([x,y])}
  for(let i=0;i<ENV.length;i++)if(ENV[i][1]===null){let j=i;while(ENV[j][1]===null)j++;const a=ENV[i-1],b=ENV[j];for(let k=i;k<j;k++)ENV[k][1]=a[1]+(b[1]-a[1])*(k-i+1)/(j-i+1)}
  for(let pass=0;pass<2;pass++){for(let i=ENV.length-2;i>=0;i--)ENV[i][1]=Math.min(ENV[i][1],ENV[i+1][1]+6*.9);for(let i=1;i<ENV.length;i++)ENV[i][1]=Math.min(ENV[i][1],ENV[i-1][1]+6*1.6)}
  const R0=rng(5);for(let i=0;i<800;i++){const e=ENV[Math.floor(R0()*ENV.length)];SPECK.push({x:e[0],y:e[1]+12+R0()*500,w:6+R0()*18,a:R0()})}
  // 森の木：山はだの中で、高さが森の帯に入る所にだけ立てる
  for(let i=0;i<900&&TREES.length<130;i++){const e=ENV[Math.floor(R0()*ENV.length)],y0=Math.max(e[1]+22,-C.H*.2),y=y0+R0()*(300-y0);if(y0<300)TREES.push({x:e[0]+(R0()-.5)*6,y,s:.7+R0()*.6,v:Math.floor(R0()*99),f:R0()<.5})}
  TREES.sort((a,b)=>a.y-b.y);
  // 山はだに置く物（ハイマツ・岩・雪のかたまり）
  const RD=rng(hashStr(String(C.seed)+'deco'));
  for(let i=0;i<260;i++){const e=ENV[Math.floor(RD()*ENV.length)],y=e[1]+16+RD()*Math.max(60,Math.min(900,300-e[1])),zk=zoneAt(y);let k=null;
    if(zk==='rock'){const q=RD();k=q<.45?'prop_haimatsu':q<.7?'prop_flora':'prop_boulder'}else if(zk==='scree')k=RD()<.3?'prop_haimatsu':'prop_boulder';else if(zk==='snow'||(zk==='ridge'&&C.snow))k=RD()<.5?'prop_ice':'prop_boulder_snow';else if(zk==='ridge')k='prop_boulder';
    if(k)BACKD.push({k,x:e[0],y,v:Math.floor(RD()*99),f:RD()<.5,h:(k==='prop_haimatsu'?16:k==='prop_ice'?13:12)*(.7+RD()*.6)})}
  BACKD.sort((a,b)=>a.y-b.y);
  // 登山道のわきに置く物（道の後ろ側）
  const near=(x,arr,d)=>arr.some(v=>Math.abs(v-x)<d);
  const avoid=[];for(const w of C.walls)avoid.push(w.bx,w.ex);for(const gp of C.gaps)avoid.push(gp.a,gp.b);for(const s of C.signs)avoid.push(s.x);for(const o of C.posts||[])avoid.push(o.x);avoid.push(C.summit);
  for(const p of C.plats){if(p.river||p.cr)continue;const x0=X0(p),x1=X1(p);const logs=p.logs||[];
    for(let x=x0+30+RD()*60;x<x1-30;x+=55+RD()*110){if(near(x,avoid,60)||near(x,logs,34))continue;const r=RD(),zk=p.zk;let k=null,h=0;
      if(zk==='forest'){if(r<.62){k='prop_pine';h=70+RD()*40}else if(r<.5){k='prop_log';h=0}}
      else if(zk==='rock'){if(r<.25){k='prop_haimatsu';h=20+RD()*8}else if(r<.4){k='prop_flora';h=13+RD()*5}else if(r<.5){k='prop_boulder';h=14+RD()*8}else if(r<.58){k='prop_cairn';h=20+RD()*6}}
      else if(zk==='scree'){if(r<.22){k='prop_boulder';h=12+RD()*10}else if(r<.34){k='prop_cairn';h=20+RD()*6}else if(r<.42){k='prop_haimatsu';h=18+RD()*6}else if(r<.5){k='prop_flora';h=12+RD()*4}}
      else if(zk==='snow'){if(r<.18){k='prop_ice';h=14+RD()*8}else if(r<.34){k='prop_boulder_snow';h=13+RD()*7}else if(r<.54){k='prop_pole';h=44+RD()*10}}
      else if(zk==='ridge'){if(r<.25){k='prop_cairn';h=20+RD()*8}else if(r<.35){k=C.snow?'prop_boulder_snow':'prop_boulder';h=13+RD()*6}else if(C.snow&&r<.45){k='prop_pole';h=44+RD()*10}}
      if(k){const zz=zoneAt(surf(p,x)),sn=zz==='snow'||(zz==='ridge'&&C.snow);if(sn&&(k==='prop_boulder'||k==='prop_haimatsu'||k==='prop_flora')){k='prop_boulder_snow';h=13+RD()*6}}
      if(k&&k!=='prop_log')DECO.push({k,x,y:surf(p,x),v:Math.floor(RD()*99),f:RD()<.5,h})}
    for(const s of p.ice||[]){const x=s[1]+14;if(x<x1-10&&!near(x,avoid,50))DECO.push({k:'prop_ice',x,y:surf(p,x),v:Math.floor(RD()*99),f:RD()<.5,h:14+RD()*6})}}
  // 柱・道標・倒木・段の画像は、コースごとに決まった順でまぜる
  C.vseed=Math.floor(RD()*997)}
// 高さ（y）から、そこが森・岩場・ガレ場・雪・稜線のどれかを決める（gen.js の zoneOf と同じ決まり）
function zoneAt(y){const f=-y/C.H,sf=GEN[C.lv].snowFrom;if(f<.2)return'forest';if(f<sf)return f>.42?'scree':'rock';if(f<.9)return'snow';return'ridge'}
const ZTEX={forest:'tex_forest',rock:'tex_rock',scree:'tex_scree',snow:'tex_snow'};
function ztex(z){return z==='ridge'?(C.snow?'tex_snow':'tex_rock'):ZTEX[z]}
// 山はだに岩・土・雪の写真の模様をかさねる。さかい目は少しずつ入れかえる
function drawTex(){const V=VIEW(),x0=V.x0-20,x1=V.x1+20,yt=V.y0-20,yb=V.y1+20,sf=GEN[C.lv].snowFrom,H=C.H;
  const cuts=[[-1e9,.2,'forest'],[.2,Math.min(sf,.42),'rock'],[.42,sf,'scree'],[sf,.9,'snow'],[.9,1e9,'ridge']].filter(c=>c[1]>c[0]);
  const F=26;
  for(const [fa,fb,z] of cuts){const pt=apat(ztex(z));if(!pt)continue;const tz=ztex(z),ov=tz==='tex_rock'||tz==='tex_scree',a0=ov?.68:tz==='tex_forest'?.5:.8;G.globalCompositeOperation=ov?'overlay':'source-over';let yB=fa<-1e8?1e6:-fa*H,yT=fb>1e8?-1e6:-fb*H;// yT<yB
    const top=Math.max(yt,yT-F),bot=Math.min(yb,yB+F);if(top>=bot)continue;G.fillStyle=pt;
    const strip=(y1,y2,a)=>{const s=Math.max(y1,top),e=Math.min(y2,bot);if(e>s){G.globalAlpha=a;G.fillRect(x0,s,x1-x0,e-s)}};
    strip(yT+F,yB-F,a0);for(let i=0;i<6;i++){const k=(i+.5)/6;strip(yT-F+i*F/3,yT-F+(i+1)*F/3,a0*k);strip(yB+F-(i+1)*F/3,yB+F-i*F/3,a0*k)}}
  G.globalAlpha=1;G.globalCompositeOperation='source-over'}

function drawMass(){W();const H=C.H,gr=G.createLinearGradient(0,40,0,-H);const snow=C.snow;
  gr.addColorStop(0,'#55603f');gr.addColorStop(.2,'#5d5a4a');gr.addColorStop(.45,'#6f6b64');gr.addColorStop(snow?Math.max(.5,GEN[C.lv].snowFrom-.02):.85,'#8c8984');gr.addColorStop(snow?Math.max(.52,GEN[C.lv].snowFrom+.04):.95,snow?'#cfd5dc':'#8c8984');gr.addColorStop(1,snow?'#eef2f6':'#9a958e');
  G.beginPath();G.moveTo(ENV[0][0],900);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],900);G.closePath();G.fillStyle=gr;G.fill();
  G.save();G.strokeStyle=snow?'rgba(255,255,255,.55)':'rgba(255,236,200,.4)';G.lineWidth=1.5;G.beginPath();ENV.forEach((e,i)=>i?G.lineTo(e[0],e[1]+1):G.moveTo(e[0],e[1]+1));G.stroke();G.restore();
  G.save();G.beginPath();G.moveTo(ENV[0][0],900);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],900);G.closePath();G.clip();drawTex();for(const s of SPECK){G.strokeStyle=`rgba(${snow&&s.y<-H*GEN[C.lv].snowFrom?'255,255,255':'30,28,24'},${.08+s.a*.1})`;G.lineWidth=1.2;G.beginPath();G.moveTo(s.x,s.y);G.lineTo(s.x+s.w,s.y+s.w*.25);G.stroke()}
  const V=VIEW(),vx0=V.x0-120,vx1=V.x1+120,vy0=V.y0-40,vy1=V.y1+160;
  for(const t of TREES){if(t.x<vx0||t.x>vx1||t.y<vy0||t.y>vy1)continue;if(!prop(atint('prop_pine',t.v,'rgba(22,36,28,.5)'),t.x,t.y,44*t.s,t.f)){G.fillStyle='#2f4a2c';G.beginPath();G.moveTo(t.x,t.y-24*t.s);G.lineTo(t.x-8*t.s,t.y);G.lineTo(t.x+8*t.s,t.y);G.fill()}}
  for(const d of BACKD){if(d.x<vx0||d.x>vx1||d.y<vy0||d.y>vy1)continue;prop(atint(d.k,d.v,'rgba(40,46,56,.3)'),d.x,d.y,d.h,d.f)}G.restore();
  for(const w of C.walls){const a=Math.min(w.bx,w.ex)-24,b=Math.max(w.bx,w.ex)+46;G.fillStyle=w.rope?'#77726b':'#57534d';G.beginPath();G.moveTo(a,w.by+4);for(let y=w.by;y>=w.top;y-=14)G.lineTo(a+Math.sin(y*.3)*(w.rope?1:4)+(w.ex-w.bx)*(w.by-y)/(w.by-w.top)*.3,y);
    G.lineTo(b,w.top);for(let y=w.top;y<=w.by;y+=14)G.lineTo(b+Math.sin(y*.21)*(w.rope?1:5),y);G.closePath();G.fill();
    {const pt=apat(w.rope?'tex_slab':'tex_cliff');if(pt){G.save();G.clip();G.globalAlpha=w.rope?.7:.78;G.fillStyle=pt;G.fillRect(a-10,w.top-10,b-a+20,w.by-w.top+20);G.restore()}}
    if(w.rope){const lg=G.createLinearGradient(a,0,b,0);lg.addColorStop(0,'rgba(255,255,255,.0)');lg.addColorStop(.5,'rgba(255,255,255,.12)');lg.addColorStop(1,'rgba(0,0,0,.1)');G.fillStyle=lg;G.fillRect(a,w.top,b-a,w.by-w.top)}
    else{G.strokeStyle='rgba(20,18,16,.35)';G.lineWidth=1.5;for(let i=0;i<7;i++){const x=a+10+i*(b-a-20)/6;G.beginPath();G.moveTo(x,w.top+8);for(let y=w.top+8;y<w.by;y+=18)G.lineTo(x+Math.sin(y*.13+i)*5,y);G.stroke()}}
    if(w.snowy){G.fillStyle='rgba(255,255,255,.55)';G.fillRect(a,w.top-3,b-a,5)}else{G.fillStyle='rgba(255,255,255,.12)';G.fillRect(a,w.top-2,b-a,4)}}
  for(const gp of C.gaps){const pa=C.plats.find(p=>Math.abs(X1(p)-gp.a)<2),pb=C.plats.find(p=>Math.abs(X0(p)-gp.b)<2);if(!pa||!pb)continue;const ya=surf(pa,gp.a),yb=surf(pb,gp.b);
    drawGap(gp,ya,yb)}}
// 穴・クレバス：ふちはぎざぎざの岩（雪）で、中は下へ行くほど暗くなり、底は見えない
function drawGap(gp,ya,yb){const crev=gp.kind==='crev',w=gp.b-gp.a,D=crev?150:125,top=Math.min(ya,yb),sd=gp.a*.37;
  const N=12,L=[],Rr=[];
  // 上は広く、下へ行くほど細くなる。壁はでこぼこ（下の方は暗くて見えない）
  for(let i=0;i<=N;i++){const f=i/N,y=f*D,k=Math.pow(f,.75),wob=Math.sin(f*7+sd)*3;
    const jl=i?(hh(sd+i)-.5)*9:0,jr=i?(hh(sd+i+50)-.5)*9:0;
    L.push([gp.a+w*.4*k+jl+wob,ya+y+(i?(hh(sd+i*3)-.5)*5:0)]);Rr.push([gp.b-w*.36*k+jr+wob,yb+y+(i?(hh(sd+i*5)-.5)*5:0)])}
  L[0]=[gp.a,ya];Rr[0]=[gp.b,yb];
  // 穴のまわりの地面も少しくぼんで、影になる
  {const cx=(gp.a+gp.b)/2,cy=Math.max(ya,yb)+2,rg=G.createRadialGradient(cx,cy,w*.2,cx,cy,w*1.1);rg.addColorStop(0,crev?'rgba(40,80,130,.22)':'rgba(20,14,8,.26)');rg.addColorStop(1,'rgba(0,0,0,0)');G.fillStyle=rg;G.beginPath();G.ellipse(cx,cy,w*1.1,w*.8,0,0,Math.PI);G.fill()}
  const gr=G.createLinearGradient(0,top,0,top+D);
  if(crev){gr.addColorStop(0,'rgba(140,185,222,1)');gr.addColorStop(.3,'rgba(45,95,150,1)');gr.addColorStop(.65,'rgba(10,28,52,1)');gr.addColorStop(1,'rgba(8,18,32,.2)')}
  else{gr.addColorStop(0,'rgba(88,80,68,1)');gr.addColorStop(.3,'rgba(42,38,32,1)');gr.addColorStop(.7,'rgba(14,12,10,1)');gr.addColorStop(1,'rgba(12,11,10,.25)')}
  G.fillStyle=gr;G.beginPath();G.moveTo(L[0][0],L[0][1]);for(const q of L)G.lineTo(q[0],q[1]);for(let i=Rr.length-1;i>=0;i--)G.lineTo(Rr[i][0],Rr[i][1]);G.closePath();G.fill();
  // 内側の壁のでこぼこ（岩の層・氷のすじ）
  G.save();G.clip();G.lineWidth=1.2;
  for(let k=0;k<5;k++){const y0=top+8+k*(D*.55/5)+hh(sd+k)*6,al=.3*(1-k/6);
    if(crev){G.strokeStyle=`rgba(210,235,255,${al})`;G.beginPath();G.moveTo(gp.a,y0);G.lineTo(gp.a+w*.3,y0+6+hh(sd+k+9)*8);G.stroke();G.beginPath();G.moveTo(gp.b,y0+4);G.lineTo(gp.b-w*.3,y0+12+hh(sd+k+19)*8);G.stroke()}
    else{G.strokeStyle=`rgba(15,12,8,${al+.1})`;G.beginPath();G.moveTo(gp.a-2,y0);G.lineTo(gp.a+w*.35,y0+3+hh(sd+k+9)*5);G.stroke();G.strokeStyle=`rgba(190,175,150,${al*.6})`;G.beginPath();G.moveTo(gp.b+2,y0+5);G.lineTo(gp.b-w*.3,y0+7+hh(sd+k+19)*5);G.stroke()}}
  // 片側は光が当たり、もう片側は影になる
  const sh=G.createLinearGradient(gp.a,0,gp.b,0);sh.addColorStop(0,'rgba(0,0,0,.28)');sh.addColorStop(.5,'rgba(0,0,0,0)');sh.addColorStop(1,crev?'rgba(200,230,255,.12)':'rgba(255,240,210,.08)');G.fillStyle=sh;G.fillRect(gp.a-10,top,w+20,D);G.restore();
  // ふち：ぎざぎざの岩、またはせり出した雪
  for(const [x,y,s] of [[gp.a,ya,1],[gp.b,yb,-1]]){
    if(crev){G.fillStyle='#f3f8fc';G.beginPath();G.moveTo(x-s*14,y-2);G.quadraticCurveTo(x-s*2,y-6,x+s*5,y+1);G.quadraticCurveTo(x+s*2,y+6,x-s*4,y+5);G.lineTo(x-s*14,y+4);G.closePath();G.fill();
      G.fillStyle='rgba(120,170,215,.55)';G.beginPath();G.moveTo(x+s*5,y+1);G.quadraticCurveTo(x+s*1,y+7,x-s*4,y+5);G.lineTo(x-s*1,y+3);G.closePath();G.fill()}
    else{G.fillStyle='#6d665b';G.beginPath();G.moveTo(x-s*12,y);G.lineTo(x+s*1,y-1);G.lineTo(x+s*4,y+4);G.lineTo(x+s*1,y+9);G.lineTo(x+s*3,y+15);G.lineTo(x-s*3,y+20);G.lineTo(x-s*12,y+12);G.closePath();G.fill();
      G.strokeStyle='rgba(235,225,205,.45)';G.lineWidth=1.2;G.beginPath();G.moveTo(x-s*12,y);G.lineTo(x+s*1,y-1);G.lineTo(x+s*4,y+4);G.stroke();
      G.strokeStyle='rgba(20,16,12,.5)';G.beginPath();G.moveTo(x+s*4,y+4);G.lineTo(x+s*1,y+9);G.lineTo(x+s*3,y+15);G.lineTo(x-s*3,y+20);G.stroke()}}}
// 道ぞいの地形：道の下の切り通しの影、道の上の土手、斜面のけば（短い線）、つづら折りの尾根の線
function hh(x){const s=Math.sin(x*12.9898)*43758.5453;return s-Math.floor(s)}
function drawRelief(){const V=VIEW(),vx0=V.x0-60,vx1=V.x1+60;G.lineCap='round';
  const below=(p,x,y)=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-y;if(d>4&&d<m)m=d}return m};
  for(const p of C.plats){const a=p.pts;if(p.bridge||p.cr||X1(p)<vx0||X0(p)>vx1)continue;
    // 道の下の影と、道の上の土手
    G.strokeStyle='rgba(255,246,226,.3)';G.lineWidth=1.4;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]-5):G.moveTo(q[0],q[1]-5));G.stroke();
    // 道の下の斜面：道にそった細い段の線（とぎれとぎれ）と、まばらなけば（下の道にかからない長さ）
    const x0=Math.max(X0(p),vx0)+4,x1=Math.min(X1(p),vx1)-4;
    for(const [off,al] of [[50,.3],[64,.18]]){G.strokeStyle=`rgba(28,20,12,${al})`;G.lineWidth=1.5;G.beginPath();let on=false;
      for(let x=x0;x<x1;x+=6){const y=surf(p,x)+off+Math.sin(x*.05+off)*2.5,ok=hh(Math.floor(x/34)*7+off)>.3&&below(p,x,surf(p,x))>off+14;if(ok){on?G.lineTo(x,y):G.moveTo(x,y);on=true}else on=false}G.stroke()}
    G.strokeStyle='rgba(28,20,12,.4)';G.lineWidth=1.3;G.beginPath();
    for(let x=x0;x<x1;x+=9+hh(x)*16){const y=surf(p,x)+44,L=Math.min(5+hh(x+3)*hh(x+11)*26,below(p,x,y)-12);if(L<4)continue;const sl=(surf(p,x+4)-surf(p,x-4))/8,ang=Math.sign(sl||1)*(.15+hh(x+5)*.45);G.moveTo(x,y);G.lineTo(x+ang*L,y+L)}
    G.stroke()}
  // つづら折りの曲がり角を結ぶ尾根の線（外側に、けばをつける）
  const cs=[];for(const p of C.plats)for(const q of C.plats){if(p.id>=q.id)continue;for(const [e1,e2,sd] of [[p.pts[0],q.pts[0],-1],[p.pts[p.pts.length-1],q.pts[q.pts.length-1],1]])if(Math.hypot(e1[0]-e2[0],e1[1]-e2[1])<3)cs.push({x:e1[0],y:e1[1],sd})}
  for(const sd of [-1,1]){const L=cs.filter(c=>c.sd===sd).sort((a,b)=>b.y-a.y);
    for(let i=0;i<L.length;i++){let nx=null;for(let j=0;j<L.length;j++){const c=L[j];if(c.y<L[i].y-20&&L[i].y-c.y<260&&Math.abs(c.x-L[i].x)<140&&(!nx||c.y>nx.y))nx=c}
      const A=L[i],ox=sd*16;
      if(Math.max(A.x,nx?nx.x:A.x)<vx0||Math.min(A.x,nx?nx.x:A.x)>vx1)continue;
      const B=nx||{x:A.x+sd*10,y:A.y-60};const mx=(A.x+B.x)/2+ox*1.6,my=(A.y+B.y)/2;
      G.strokeStyle='rgba(36,26,16,.5)';G.lineWidth=2.2;G.beginPath();G.moveTo(A.x+ox*.5,A.y+12);G.quadraticCurveTo(mx,my,B.x+ox*.5,B.y+12);G.stroke();
      G.strokeStyle='rgba(28,20,12,.4)';G.lineWidth=1.3;G.beginPath();
      for(let k=0;k<=10;k++){const f=k/10,u=1-f,x=u*u*(A.x+ox*.5)+2*u*f*mx+f*f*(B.x+ox*.5),y=u*u*(A.y+12)+2*u*f*my+f*f*(B.y+12),l=8+hh(x+y)*10;G.moveTo(x+sd*2,y);G.lineTo(x+sd*l,y+l*.7)}
      G.stroke();
      G.strokeStyle='rgba(255,246,226,.26)';G.lineWidth=1.4;G.beginPath();G.moveTo(A.x+ox*.5-sd*2,A.y+10);G.quadraticCurveTo(mx-sd*2,my-2,B.x+ox*.5-sd*2,B.y+10);G.stroke()}}
  G.lineCap='butt'}
// 道の手前の地面：道の下に厚みのある土・岩・雪をかき、道がその上を通っているように見せる
const GCOL={forest:['#5c4a35','#3d3023'],rock:['#6b655c','#433f39'],scree:['#7a736a','#4d4842'],snow:['#e4ecf3','#a9bccd']};
function drawGround(p){const a=p.pts,ym=surf(p,(X0(p)+X1(p))/2),zz=zoneAt(ym),zk=zz==='ridge'?(C.snow?'snow':'rock'):zz,col=GCOL[zk]||GCOL.rock,snow=zk==='snow';
  const thick=x=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-surf(p,x);if(d>4&&d<m)m=d}const e=Math.min(x-X0(p),X1(p)-x),tp=Math.min(1,e/34),tq=.25+.75*tp*tp*(3-2*tp);return Math.max(4,Math.min((30+hh(Math.floor(x/23))*14)*tq,m-12))};
  const top=[],bot=[];for(let x=X0(p);x<=X1(p)+.01;x+=Math.min(6,Math.max(.5,X1(p)-x))){const y=surf(p,x);top.push([x,y]);bot.push([x,y+thick(x)+(hh(x*.7)-.5)*5])}
  const path=(k)=>{G.beginPath();G.moveTo(top[0][0],top[0][1]);for(const q of top)G.lineTo(q[0],q[1]);for(let i=bot.length-1;i>=0;i--){const q=bot[i],t=top[i];G.lineTo(q[0],t[1]+(q[1]-t[1])*k)}G.closePath()};
  // 影 → 地面 → 模様 → 下の暗がり → 上のふちの明るさ
  G.fillStyle='rgba(0,0,0,.22)';G.save();G.translate(0,5);path(1);G.fill();G.restore();
  G.fillStyle=col[0];path(1);G.fill();
  const pt=apat(zk==='forest'?'tex_rock':ztex(zk));if(pt){G.save();path(1);G.clip();G.globalCompositeOperation=snow?'source-over':'overlay';G.globalAlpha=snow?.45:.7;G.fillStyle=pt;G.fillRect(X0(p)-4,Math.min(...top.map(q=>q[1]))-4,X1(p)-X0(p)+8,60);G.restore()}
  G.fillStyle=col[1];G.globalAlpha=.55;G.save();path(1);G.clip();G.beginPath();for(let i=0;i<bot.length;i++){const q=bot[i],t=top[i],y=t[1]+(q[1]-t[1])*.55;i?G.lineTo(q[0],y):G.moveTo(q[0],y)}for(let i=bot.length-1;i>=0;i--)G.lineTo(bot[i][0],bot[i][1]+6);G.closePath();G.fill();G.restore();G.globalAlpha=1;
  // 地面の手前に出た石・根・雪のかたまり
  for(let i=2;i<top.length-2;i+=3){const x=top[i][0],h=hh(x*1.3);if(h<.62)continue;const y=top[i][1]+(bot[i][1]-top[i][1])*(.3+hh(x+2)*.5);
    G.fillStyle=snow?'rgba(255,255,255,.55)':zk==='forest'?'rgba(70,52,34,.7)':'rgba(150,142,130,.6)';G.beginPath();G.ellipse(x,y,2+h*3,1.4+h*1.6,0,0,7);G.fill();
    if(!snow){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(x,y+1.6,2+h*3,.8,0,0,7);G.fill()}}
  // 上のふち：森は草、雪はせり出した雪、岩場は小石
  G.lineCap='round';
  if(zk==='forest'){G.strokeStyle='rgba(98,124,58,.9)';G.lineWidth=1.2;G.beginPath();for(let i=0;i<top.length;i++){const [x,y]=top[i];if(hh(x*2.1)<.35)continue;const l=2+hh(x)*4;G.moveTo(x,y+3);G.lineTo(x+(hh(x+1)-.5)*3,y+3-l)}G.stroke()}
  else if(snow){G.strokeStyle='#f7fbff';G.lineWidth=3.2;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]+3):G.moveTo(q[0],q[1]+3));G.stroke()}
  else{G.fillStyle='rgba(120,112,100,.9)';for(let i=0;i<top.length;i++){const [x,y]=top[i];if(hh(x*3.3)<.7)continue;G.beginPath();G.arc(x,y+4,1.2+hh(x)*1.4,0,7);G.fill()}}
  G.lineCap='butt'}
/* ---- 道具の標識：危険を黄色の三角、必要な道具を青い丸の絵記号で示す（安全標識の決まりにならった形）
   絵記号：game-icons.net（climb・rope、CC BY 3.0）、Material Design Icons（lungs・cyl・snow・cleat、Apache License 2.0） ---- */
const PICTO={"climb":{"vb":512,"d":"m90.67 25l96.83 144.3l-1.5-24.6L105.7 25zM131 25l156.2 123.1l-5-41.8l121.5 129.5L435 487h51.7V25zm70.5 98.2l3.6 61.8c-5 7.4-24.1 32.5-56.9 36.8c-4.1.5-7.2 4-7.2 8.2c0 0-.8 37.2 45.7 83.1l34.7-55.7c-7-7.3-14-16.5-21.5-28.7l27.6-30.1c1.8-1.9 2.5-4.4 2.1-7L218 121.4c-2.7-11.2-16.9-7.5-16.5 1.8m-69.8 27c-9.2 0-16.9 3.8-20.8 10.3c-7.1 11.8-.1 29.1 15.8 38.6s34.5 7.4 41.5-4.5s-.1-29.1-15.9-38.5c-6.5-3.8-13.7-5.9-20.6-5.9m155.5 76.2l-42.6 32.7l-12.1 80.1c12.4 3.1 25.4 4 38.3 2.2l22.5-3.1l45.9 50.4c1.9 2 4.6 3 7.3 2.6l29-4c11.2-3.3 7.2-16.5-1.4-16.6l-21.4.7l-30.6-66.1c-1.1-2.2-3-3.8-5.3-4.5l-38.7-11.2l22.6-19.4L353 289c4.7 1.5 9.3-1.1 10.8-5.3l10.5-34c1.7-11.3-11.7-13.6-15.5-6l-8.1 17.1l-53.9-34.8c-3.2-1.8-6.8-1.5-9.6.4M223.9 285l-24.3 38.9c5.3 3.8 11 7.1 16.9 9.7zm19 74.3L274.4 487h12.8l-31.4-127.4q-6.45.15-12.9-.3"},"rope":{"vb":512,"d":"M248.9 57.48c0 3.7.2 7.9 1.1 12.6c20.6-.3 43 .3 61.4 2.1c-.4-4.3-.4-8.3.2-12.1c-22.7-2.4-41.8-3.3-62.7-2.6m-18 1c-30.5 2.3-57.8 7.8-78.9 15.2c1.5 2.6 3.5 5.7 5.6 9.2c18.1-5.9 44.5-10.2 74.3-12c-.7-4.6-1-8.8-1-12.4m98.5 4.2c-.5 3.2-.4 7.1.6 11.9c17.3 2.8 31 6.6 39.8 11.1c6.2-2.2 12.7-3.5 19-4.1c-18.7-10.1-40.6-15.6-59.4-18.9m-194.2 18c-7.4 3.7-13.5 7.6-17.9 11.4c-6.8 6-9.2 11.22-9.2 15.82c2.9 14.4 16.6 21.4 28 26.7c3.6-7.3 7.9-14.2 13.3-20.3c-10.4-4.1-15.9-8.9-16-13.8c0-3.42 2.6-6.82 7.6-10.12c-2.1-3.4-4.1-6.6-5.8-9.7m243.9 20.92c-3.4 5.5-13.3 10.6-28.4 14.9c2.5 8.6 3.3 17 3.6 25.4c15.8-5 33.1-11.3 45.4-21.9c5.4-5.5 10.7-12.1 8.6-19.4c-9.6-2.12-19.9-1.52-29.2 1m-203.6 13.8c-13.2 8.3-21.9 21.6-27.6 37.8c.9 14.7 1.6 34.9 13 45.5c4.4-31.8 21.3-64.2 39.6-81.5c-8.2-7.8-16.5-7.1-25-1.8m157.5 5.3c-17.9 3.5-39.2 5.8-61.7 6.7c-6.6 12.4-6.9 17.5-8.3 27.4c26.7-.5 51.7-3.5 73.2-8.3c-.2-9-.3-17.6-3.2-25.8m-116.2 6c-9.2 7.6-16.3 15.7-21.7 24c15.4 2.3 32.1 3.8 49.7 4.2c1.5-9.6 2.2-16.8 6.4-27.1c-11.7 0-23.3-.4-34.4-1.1m-120.36.1c-10.37 22.3 13.36 36.6 28.26 44c1.2-6.5 2.8-13.1 4.8-19.4c-13-6.4-25.3-13.4-33.06-24.6m318.16 3.9c-9.5 8.9-22 15.9-32 20.2c2.9 10 3.6 20.3 1 29.7c11.6-4.6 21-9.8 27.4-15.2c7.8-6.4 11-12.5 11.2-18.2c.2-5.1-2.1-10.5-7.6-16.5m-48.9 26.5c-19.5 6.4-42.7 11.1-68.1 13.6c-8.2 7.1-8.3 18.1-7.2 27.2c24.3-1.2 46.8-4.3 66-9c10.2-11.2 13-18.5 9.3-31.8m-279.88 7.4c-16.43 29.7 13.58 45.8 34.28 54.7c.2-9.6.7-19.7 1.8-29.8c-13.9-7.3-26.6-14.2-36.08-24.9m348.98.6c-6.3 9.9-14.8 16.8-24 22.2c2.1 7.4 2.3 14.4.5 21.1c11.6-6.9 26.5-19.5 26.6-32.6c0-3.5-1-7-3.1-10.7m-248.4 2.4c-2.8 7.2-4.7 14.4-6 21.8c5.1 1.1 10.4 2.1 15.9 3.1c.4-8.7 2.7-16 7.3-22.4c-5.9-.7-11.6-1.5-17.2-2.5m39.8 4.5c-7.2 6.4-13 14.6-11.9 23c20.9 2.4 38.8 3.5 58 3.4c-.6-9.6-.5-17.9 2.6-26c-16.3.7-33.6.5-48.7-.4M63.79 194.2c-5.2 10.1-1.05 22.2 4.29 29.4c1.34-4 2.89-8.8 4.97-14.3c-4.05-4.7-7.22-9.7-9.26-15.1m330.81 1.4c-21.7 8.8-47.2 14.4-67.5 17.2c-6.3 6.7-3.7 16-2.4 23.4c24.5-3.9 46.3-9.7 64.1-16.8c2.8-7.6 7.3-16.4 5.8-23.8m-255.5 3c-1.7 20.8-1.1 41.8-.9 58.8c4.9 20.2 23.5 7.1 23.5 4.4c-.3-12.2-1.8-27.1-1.7-43.3c-10.2-5.3-16.7-11.2-20.9-19.9m303.2 8.4c-.9 1-1.8 1.9-2.8 2.8c1.4 10.5 1.7 22.4 1.4 32c4.7-5.6 7-11.1 7.3-16.7c.3-5.8-1.5-11.8-5.9-18.1m-264 .4c-.5 9.6-.3 19.1.2 28.3c10.6 1.8 21.9 3.3 33.6 4.3c-2.1-9.6-2.2-18.6 2-26.8c-12.5-1.4-24.4-3.4-35.8-5.8m127.8 7.6c-25.5 1.7-47.4 1.9-70.7.3c-9.1 6.9-6.9 18.2-3.9 26c25.4 1.1 51.8 0 75.3-2.7c-1.3-8.4-2.6-15.9-.7-23.6m-218.49 7.1c-1.93 5.7-3.42 10.6-5.27 15.4c13.3 9.2 24.56 15.3 37.86 20.8c-.1-6-.2-12.6-.3-19.6c-12.4-4.8-23.26-10.3-32.29-16.6m335.09.6c-16.5 9.8-33.3 16.3-50.3 21.3c-1.4 11.2-4.9 22-1.1 31.8c16.4-4 32.7-9.4 46.9-16.9c4.9-11.3 5.1-26.1 4.5-36.2m38.3 23.7c1.3 4.8 1.8 9.9 1.7 15c6.7-3.2 13.7-3.8 20.1-1.2c0-6.3-.8-12.6-2.4-18.8c-5.2-14.1-21.7-5.2-19.4 5M53.99 234.8c-3.31 5.4-4.88 10.7-4.88 16c2.71 17.2 12 26.6 24.31 35.3c-.92-10.1 1.9-20.1 7.91-27.4c-10.73-7.3-20.11-14.4-27.34-23.9m298.81 14.3c-18 4.1-37.6 7.2-58.5 8.9c-7.4 7.5-7.7 18.4-4.3 27.6c22.7-.5 44-2.7 63.2-6.1c-1.8-10-1.6-21.5-.4-30.4m-173.4 5c.5 7.1-.1 15.4-4 20.9c5.1 1.1 10.4 2.2 15.8 3.2c-1.1-7.9-1.2-15.3 1.5-22.1c-4.5-.6-9-1.3-13.3-2m32.7 4c-5.8 6.5-3.4 16.3-1.8 23.1c21.7 2.7 40.8 4.2 60.9 4.5c-1.8-9.2-1.6-18.1 1.2-26.4c-20.1.8-42.1.3-60.3-1.2m235.3 2.6c-11.1 9.2-24.8 16.7-36 21.3c-2.2 7-.4 13.4 1.2 19.6c14.3-6.1 26-13 34.7-20.2c-.5-7 1.4-14.4.1-20.7m-349.96 7c-9.27 8.4-5.52 22.6-2.7 30.7c13.96 6.6 29.76 11.9 43.16 15.6c-2.4-10.8-2.3-20.6 2.9-29.3c-15.8-5.2-29.9-10.3-43.36-17m375.86 8.8c-20.1 14.4-27.9 35-44.1 52.7c2.7 7 6.2 13.1 9.2 19.4c20.3-20.6 36.1-43.9 42-68c-1.9-2.2-4.5-4.7-7.1-4.1m-80.9 12.2c-20.7 6.3-44.7 10.8-70.9 13.2c-3.9 7.1-.5 16.1 1.7 22.5c27.1-3.5 51.7-9.2 72.5-16.3c-1.8-6.8-3.4-12.9-3.3-19.4m-232.9 1.2c-9 9-3.9 22-.3 29.1c17.7 3.7 37 6.4 57.4 8c-2.8-9.1-3-18.6.4-26.8c-20.3-2.4-39.6-5.9-57.5-10.3m77.9 12.3c-7.9 6.9-4.9 18.4-.6 26c22.7.8 47.2.1 68.1-1.8c-2.4-7.7-4-15.8-2.9-23.2c-23.6.8-43.5.6-64.6-1M51.5 359c.46 7.7 3.53 15.5 6.97 21.5c19.87-17.9 41.63-25.4 65.13-20.2c.9-6.9 4.6-13.9 8.8-18.6c-28.2-7.4-60.89.3-80.9 17.3m362.8-15.1c-10.8 9.8-22.9 19-35.6 27.2c3.4 5.9 7.6 11.7 10.4 17.2c12.5-8.1 24.4-17 35.4-26.7c-2.2-4.4-8.1-19.4-10.2-17.7m-262.2 4.6c-6.4 4.7-11.1 10.2-10.8 17.5c18.5 7.5 37.1 19.4 56.3 31.2c1.3-6 3.5-14.1 6.3-19.6c-16.5-10.3-33.6-21.3-51.8-29.1M36.81 376.4c-6.69 11.2-9.67 24.8-6.04 38.5c1.92 7.2 5.61 14.2 11.05 20.8c3.15-7.2 6.85-12.5 13.04-15.9c-4.23-6.3-6.36-13.8-5.46-20.8c-5.67-6.8-9.89-14.7-12.59-22.6m326.49 4.1c-19.4 11-39.4 19.7-57.8 24.9c-1.8 5.3-2.4 12.2-.5 20.9c22.2-5.6 45.9-15.5 68.7-28.6c-3.3-6.4-7-11.5-10.4-17.2m-144.2 6.4c-3.1 5.6-5.1 11.7-3.4 21.2c22.4 12.8 46.1 23 71.6 21.2c-1.4-7.1-1.7-13.8-1-20c-22 1.6-43.9-8.6-67.2-22.4M61.46 453c4.6 3.2 10.89 1.9 13.98-2.7c3.09-4.7 1.78-10.9-2.91-14c-11.83-7.4-18.76 11.4-11.07 16.7"},"lungs":{"vb":24,"d":"M15.47 3.11C15 2.85 14.37 3.05 14.11 3.54C14.04 3.68 14 3.84 14 4V6.59L13.29 5.88C13.1 5.69 13 5.44 13 5.18V1H11V5.17C11 5.44 10.9 5.69 10.71 5.88L10 6.59V4C10 3.44 9.54 3 9 3C8.83 3 8.67 3.04 8.53 3.11C4.72 5 2 9.97 2 15.77C2 17.67 2.33 19.55 3 21.32C3.19 21.85 3.76 22.13 4.29 21.94C4.34 21.92 4.39 21.9 4.44 21.87L9.5 19.07C9.81 18.9 10 18.56 10 18.19V9.41L11.3 8.12C11.69 7.73 12.32 7.73 12.71 8.12L14 9.42V18.2C14 18.56 14.21 18.9 14.5 19.08L19.58 21.88C20.07 22.14 20.68 21.96 20.94 21.46C20.96 21.42 21 21.37 21 21.32C21.67 19.55 22 17.67 22 15.77C22 9.97 19.29 5 15.47 3.11Z"},"cyl":{"vb":24,"d":"M16,9V14L16,20A2,2 0 0,1 14,22H10A2,2 0 0,1 8,20V14L8,9C8,7.14 9.27,5.57 11,5.13V4H9V2H15V4H13V5.13C14.73,5.57 16,7.14 16,9Z"},"snow":{"vb":24,"d":"M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z"},"cleat":{"vb":24,"d":"M21 8C20.76 8 20.53 8 20.3 8L20.25 7.97C18.14 7.84 16.38 7.17 15.53 6.23L14 7C13.95 7.1 13.89 7.19 13.84 7.28C14.55 7.89 15 8.65 15 9.5C15 9.83 14.91 10.14 14.79 10.45L12.92 8.58C12.7 8.83 12.47 9.07 12.22 9.29L14.25 11.32C14.04 11.57 13.8 11.79 13.5 12L11.43 9.91C11.14 10.11 10.85 10.28 10.55 10.45L12.58 12.5C12.25 12.63 11.89 12.74 11.5 12.82L9.59 10.91C9.25 11.05 8.91 11.18 8.56 11.29L10.26 13C10.17 13 10.09 13 10 13C8.5 13 7.2 12.54 6.28 11.82C5.46 11.95 4.68 12 4 12C2 12 2 15 2 15V15C2 16.11 2.89 17 4 17H4V18C4 18.55 4.45 19 5 19S6 18.55 6 18V17H7V18C7 18.55 7.45 19 8 19S9 18.55 9 18V17H10V18C10 18.55 10.45 19 11 19S12 18.55 12 18V17H15V18C15 18.55 15.45 19 16 19S17 18.55 17 18V17H18V18C18 18.55 18.45 19 19 19S20 18.55 20 18V17H21C21 17 22 17 22 12.5C22 9 21 8 21 8Z"}};const PP={};function pp(k){return PP[k]||(PP[k]=new Path2D(PICTO[k].d))}
const SIGNPIC={rope:['climb','rope'],oxy:['lungs','cyl'],cramp:['snow','cleat']};
function glyph(k,cx,cy,sz,col){const v=PICTO[k].vb;G.save();G.translate(cx-sz/2,cy-sz/2);G.scale(sz/v,sz/v);G.fillStyle=col;G.fill(pp(k));G.restore()}
function drawPictoSign(s,y){const [hz,eq]=SIGNPIC[s.icon],w=64,h=34,x0=s.x-w/2,y0=y-88;
  G.fillStyle='rgba(0,0,0,.25)';G.fillRect(x0+2,y0+2,w,h);
  const mg=G.createLinearGradient(0,y0,0,y0+h);mg.addColorStop(0,'#fbfaf6');mg.addColorStop(1,'#dcd8ce');G.fillStyle=mg;G.strokeStyle='#5a5650';G.lineWidth=1.2;G.beginPath();G.roundRect(x0,y0,w,h,2.5);G.fill();G.stroke();
  G.fillStyle='#8a857c';for(const bx of [x0+3,x0+w-3])for(const by of [y0+3,y0+h-3]){G.beginPath();G.arc(bx,by,.9,0,7);G.fill()}
  // 黄色の三角（この先の危険）
  const tx=x0+17,ty=y0+h/2+1;G.fillStyle='#f3c300';G.strokeStyle='#111';G.lineWidth=1.8;G.lineJoin='round';G.beginPath();G.moveTo(tx,ty-13);G.lineTo(tx+13.5,ty+10.5);G.lineTo(tx-13.5,ty+10.5);G.closePath();G.fill();G.stroke();glyph(hz,tx,ty+3,12.5,'#111');
  // 青い丸（使う道具）
  const cx=x0+w-17,cy=y0+h/2;G.fillStyle='#1f5fae';G.beginPath();G.arc(cx,cy,13,0,7);G.fill();G.strokeStyle='#fff';G.lineWidth=1.1;G.beginPath();G.arc(cx,cy,11.4,0,7);G.stroke();glyph(eq,cx,cy,15.5,'#fff')}
function drawTrails(){W();const V=VIEW(),vx0=V.x0-140,vx1=V.x1+140;for(const d of DECO){if(d.x<vx0||d.x>vx1)continue;prop(aimg(d.k,d.v),d.x,d.y,d.h,d.f,d.k==='prop_pine'?6:3)}
  drawRelief();
  // 道の手前の地面（道は、この地面の上の面を走る）。高い所の道から順にかき、下の道が手前に来るようにする
  for(const p of C.plats.slice().sort((a,b)=>Math.min(...a.pts.map(q=>q[1]))-Math.min(...b.pts.map(q=>q[1]))))if(!p.bridge&&!p.cr&&X1(p)>vx0&&X0(p)<vx1)drawGround(p);
  for(const p of C.plats){const a=p.pts;if(p.bridge||p.cr)continue;
    G.lineJoin='round';G.lineCap='round';
    G.strokeStyle=p.col;G.lineWidth=6;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]+2):G.moveTo(q[0],q[1]+2));G.stroke();
    G.strokeStyle='rgba(255,248,232,.35)';G.lineWidth=1.2;G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]-.5):G.moveTo(q[0],q[1]-.5));G.stroke();
    for(let i=1;i<a.length;i++){const dx=a[i][0]-a[i-1][0],dy=a[i][1]-a[i-1][1];if(Math.abs(Math.atan2(dy,dx))*180/Math.PI>48&&Math.abs(Math.atan2(dy,dx))*180/Math.PI<132&&false){G.fillStyle='#625d56';const lo=a[i-1][1]>a[i][1]?a[i-1]:a[i],hi=lo===a[i]?a[i-1]:a[i];G.beginPath();G.moveTo(lo[0],lo[1]);G.lineTo(hi[0],hi[1]);G.lineTo(hi[0],lo[1]+4);G.closePath();G.fill();G.strokeStyle='#3d3a35';G.lineWidth=1.5;G.stroke()}}
    for(const s of p.scree||[])for(let x=s[0];x<s[1];x+=5){const y=surf(p,x);G.fillStyle='#7d776d';G.beginPath();G.arc(x+(x*7%4),y+1-(x*13%3),1.8+(x%3)*.6,0,7);G.fill()}
    for(const s of p.ice||[]){G.strokeStyle='rgba(170,215,245,.95)';G.lineWidth=6;G.beginPath();for(let x=s[0];x<=s[1];x+=4){const y=surf(p,x)+2;x===s[0]?G.moveTo(x,y):G.lineTo(x,y)}G.stroke();
      G.strokeStyle='rgba(255,255,255,.9)';G.lineWidth=1.2;G.beginPath();for(let x=s[0]+6;x<s[1];x+=14){const y=surf(p,x);G.moveTo(x,y);G.lineTo(x+5,surf(p,x+5))}G.stroke()}
    for(const L of p.logs||[]){const y=surf(p,L);G.save();G.translate(L,y-8);G.rotate(Math.atan2(surf(p,L+5)-surf(p,L-5),10));const v3=Math.round(L)+C.vseed,i3=aimg('prop_log3d',v3),im=aimg('prop_log',v3);if(i3){const w=112,h=w*i3.height/i3.width;if(v3%2)G.scale(-1,1);G.drawImage(i3,-w/2,10-h,w,h)}else if(im){G.drawImage(im,-32,-12,64,22)}else{G.fillStyle='#6b4a2c';G.beginPath();G.roundRect(-20,-8.5,40,17,8);G.fill();G.fillStyle='#c79a63';G.beginPath();G.ellipse(19,0,4,8,0,0,7);G.fill()}G.restore()}}
  for(const o of C.posts||[]){{const sn=zoneAt(o.y)==='snow'||(zoneAt(o.y)==='ridge'&&C.snow);if(prop(aimg(sn?'prop_boulder_snow':'prop_boulder',Math.round(o.x)+C.vseed),o.x,o.y+15,32,o.x%2<1))continue}G.fillStyle='#6b665e';G.strokeStyle='#3d3a35';G.lineWidth=1.2;G.beginPath();G.moveTo(o.x-6,o.y+14);G.lineTo(o.x-4,o.y-12);G.lineTo(o.x+3,o.y-15);G.lineTo(o.x+6,o.y+14);G.closePath();G.fill();G.stroke()}
  // 「この先 川」「この先 一枚岩」などの立て看板は出さない（先生の希望）。出すときは SIGNS_ON を true にする
  if(SIGNS_ON)for(const s of C.signs){const p=PL[s.p],y=surf(p,s.x);if(!prop(aimg('prop_sign',Math.round(s.x)+C.vseed),s.x,y+3,78)){G.strokeStyle='#4a3a28';G.lineWidth=2.5;G.beginPath();G.moveTo(s.x,y);G.lineTo(s.x,y-50);G.stroke()}
    if(s.icon&&SIGNPIC[s.icon]){drawPictoSign(s,y);continue}
    G.font='bold 8px "BIZ UDPGothic"';const w=Math.max(G.measureText(s.t[0]).width,G.measureText(s.t[1]).width)+10;G.fillStyle='rgba(244,239,228,.95)';G.strokeStyle='#4a3a28';G.lineWidth=1;G.beginPath();G.rect(s.x-w/2,y-72,w,24);G.fill();G.stroke();
    G.fillStyle='#222';G.textAlign='center';G.fillText(s.t[0],s.x,y-62);G.font='7px "BIZ UDPGothic"';G.fillText(s.t[1],s.x,y-52);G.textAlign='left'}
  const sp=PL[C.summitPlat],sy=surf(sp,C.summit),sx=C.summit+16;
  if(prop(aimg('prop_summit',C.vseed),sx,sy+5,88)){G.fillStyle='rgba(20,16,12,.88)';G.font='bold 11px "BIZ UDPGothic"';G.textAlign='center';G.fillText('山',sx,sy-58);G.fillText('頂',sx,sy-45);G.textAlign='left'}
  else{G.strokeStyle='#4a3a28';G.lineWidth=3;G.beginPath();G.moveTo(C.summit,sy);G.lineTo(C.summit,sy-46);G.stroke();G.fillStyle='#f4efe4';G.fillRect(C.summit-2,sy-46,44,20);G.fillStyle='#222';G.font='bold 11px "BIZ UDPGothic"';G.fillText('山頂',C.summit+8,sy-32)}}
function drawHolds(pass){W();const cl=S.cl;for(const w of C.walls){if(w.rope)continue;const active=cl&&cl.w===w&&S.mode==='climb';const kt={};
    if(active&&!cl.mv&&usedKeys)for(const l of LIMBS){const h=keyTarget(l);if(h)(kt[h.id]=kt[h.id]||[]).push(KEYL[l])}
    for(const h of w.holds){if(h.gone)continue;const can=active&&!occupied(h)&&!cl.mv&&LIMBS.some(l=>canMove(l,h));
      if(!pass&&h.snow&&!h.seen){G.fillStyle='#eef2f6';G.beginPath();G.ellipse(h.x,h.y-1,7,5,0,0,7);G.fill();continue}
      if(can&&pass){G.fillStyle='rgba(255,226,138,.22)';G.beginPath();G.arc(h.x,h.y,8.5,0,7);G.fill();G.strokeStyle='#ffe28a';G.lineWidth=1.6;G.stroke()}
      if(!pass||can){G.fillStyle=h.wet?'#6f7a86':h.loose?'#a39684':'#9a9184';G.beginPath();G.ellipse(h.x,h.y,6.2,4.3,0,0,7);G.fill();G.fillStyle='rgba(255,255,255,.35)';G.beginPath();G.ellipse(h.x-1,h.y-1.3,3,1.3,0,0,7);G.fill();
        if(h.wet){G.fillStyle='rgba(190,225,255,.7)';G.beginPath();G.ellipse(h.x+1.5,h.y-1.6,2.2,1,0,0,7);G.fill()}
        if(h.snow){G.fillStyle='#f4f7fa';G.beginPath();G.ellipse(h.x,h.y-3,5.6,2,0,0,7);G.fill()}
        if(h.loose){G.strokeStyle='#2a2622';G.lineWidth=.9;G.beginPath();G.moveTo(h.x-3,h.y-2);G.lineTo(h.x,h.y);G.lineTo(h.x-1,h.y+2.5);G.moveTo(h.x,h.y);G.lineTo(h.x+3,h.y-1);G.stroke()}}
      if(kt[h.id]&&pass){const s=kt[h.id].join('');G.fillStyle='rgba(20,24,30,.85)';G.fillRect(h.x+6,h.y-12,4+s.length*6.5,10);G.fillStyle='#fff';G.font='bold 8px "BIZ UDPGothic"';G.fillText(s,h.x+8,h.y-4)}}}
  if(pass&&S.mode==='climb'&&cl&&!cl.mv){const show=(l,h,main)=>{const f=cl.H[l];G.setLineDash([3,3]);G.strokeStyle=main?'rgba(255,240,180,.95)':'rgba(255,255,255,.8)';G.lineWidth=1.3;G.beginPath();G.moveTo(f.x,f.y);G.lineTo(h.x,h.y);G.stroke();G.setLineDash([]);
      const pr=main?1+Math.sin(T*6)*.18:1;G.strokeStyle=main?'#ffd23c':'#fff';G.lineWidth=2.4;G.beginPath();G.arc(h.x,h.y,11*pr,0,7);G.stroke();
      const s=(main?'次：':'')+NAME[l];G.font='bold 9px "BIZ UDPGothic"';const w=G.measureText(s).width+8;G.fillStyle=main?'#ffd23c':'#fff';G.beginPath();G.roundRect(h.x-w/2,h.y-26,w,13,4);G.fill();G.fillStyle='#1d232b';G.fillText(s,h.x-w/2+4,h.y-16.5)};
    const r=bestMove();if(r&&(LV.guide==='on'||(LV.guide==='late'&&cl.idle>5)))show(r.l,r.h,true);
    if(hover){let hb=null,bd=15;for(const h of cl.w.holds){if(h.gone)continue;const d=Math.hypot(h.x-hover.x,h.y-hover.y);if(d<bd){bd=d;hb=h}}if(hb&&(!r||hb!==r.h)){const l=pickLimb(hb);if(l)show(l,hb,false)}}}}
function drawRope(){if(!S.rp)return;W();const r=S.rp,w=r.w;G.strokeStyle='#c8432b';G.lineWidth=2.2;G.lineCap='round';G.beginPath();G.moveTo(w.bx+14,w.top-2);for(const s of r.segs)G.lineTo(s.position.x,s.position.y);G.stroke();
  G.fillStyle='#555';G.beginPath();G.arc(w.bx+14,w.top-3,3,0,7);G.fill()}
function drawFx(){W();if(S.dead&&S.dead.rock&&S.dead.rock.px!=null){const r=S.dead.rock;G.save();G.translate(r.px,r.py);G.rotate(r.a);G.fillStyle='#4a4540';G.strokeStyle='#211e1b';G.lineWidth=1.5;G.beginPath();G.moveTo(-r.r,0);G.lineTo(-r.r*.5,-r.r);G.lineTo(r.r*.6,-r.r*.85);G.lineTo(r.r,r.r*.2);G.lineTo(r.r*.2,r.r);G.lineTo(-r.r*.7,r.r*.7);G.closePath();G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.22)';G.beginPath();G.moveTo(-r.r*.5,-r.r);G.lineTo(r.r*.6,-r.r*.85);G.lineTo(0,-r.r*.2);G.fill();G.restore()}
  for(const f of S.fx){if(f.puff){const im=aimg(f.snow?'fx_snow':'fx_dust',(f.x*7|0));if(im){const s=f.r*(f.snow?3:3.4)*(1.6-Math.min(1,f.life)*.6);G.globalAlpha=Math.min(f.snow?.9:.75,f.life*.6);G.drawImage(im,f.x-s/2,f.y-s/2,s,s*im.height/im.width);G.globalAlpha=1;continue}G.fillStyle=f.snow?`rgba(250,252,255,${Math.min(.85,f.life*.7)})`:`rgba(150,135,115,${Math.min(.6,f.life*.5)})`;G.beginPath();G.arc(f.x,f.y,f.r,0,7);G.fill();continue}if(f.drop){if(f.box)continue;G.fillStyle=f.wet?(LV.rain>=1?'rgba(176,150,110,.9)':'rgba(205,228,245,.9)'):'#9b1018';G.beginPath();G.arc(f.x,f.y,f.wet?1.3:1.8,0,7);G.fill();continue}
    G.save();G.translate(f.position.x,f.position.y);G.rotate(f.angle);if(f.kind==='snow'){G.fillStyle='rgba(248,250,253,.95)';G.beginPath();G.arc(0,0,f.r,0,7);G.fill()}
    else{G.fillStyle='#4a4540';G.strokeStyle='#211e1b';G.lineWidth=1.2;G.beginPath();const v=f.vertices;G.moveTo(v[0].x-f.position.x,v[0].y-f.position.y);for(const q of v){const dx=q.x-f.position.x,dy=q.y-f.position.y,c=Math.cos(-f.angle),s=Math.sin(-f.angle);G.lineTo(dx*c-dy*s,dx*s+dy*c)}G.closePath();G.fill();G.stroke()}G.restore()}
  if(S.flood&&S.flood.t<3){const lv=Math.min(1,S.flood.t)*(S.flood.t>2?3-S.flood.t:1),x0=S.flood.x,y0=S.flood.y;G.fillStyle='rgba(70,110,140,.75)';G.beginPath();G.moveTo(x0-260,y0+120);for(let x=-260;x<=260;x+=10)G.lineTo(x0+x,y0+30-lv*40+Math.sin(x*.08+T*8)*4);G.lineTo(x0+260,y0+120);G.fill()}
  if(S.flash>.4&&aimg('fx_lightning',0)){const b=CH.base.position,im=aimg('fx_lightning',C.vseed),h=380,w=h*im.width/im.height;G.globalCompositeOperation='lighter';G.globalAlpha=Math.min(1,S.flash);G.drawImage(im,b.x+40-w/2,b.y-430,w,h);G.globalAlpha=1;G.globalCompositeOperation='source-over'}
  else if(S.flash>.4){const b=CH.base.position;G.strokeStyle='#fffbe0';G.lineWidth=3;G.beginPath();let x=b.x+40,y=b.y-400;G.moveTo(x,y);while(y<b.y-50){y+=30;x+=(Math.random()-.5)*30;G.lineTo(x,y)}G.stroke()}}
/* ---- 登山者 ---- */
function partRot(v,k,piv,a){const im=rigIm(v,k);if(!im)return;G.save();G.translate(piv[0],piv[1]);G.rotate(a);G.translate(-piv[0],-piv[1]);G.drawImage(im,0,0,100,120);G.restore()}
function sleeve(a,b){G.lineCap='round';if(DIRTK){G.strokeStyle=DIRTK.col;G.lineWidth=4.4;G.beginPath();G.moveTo(a.x,a.y);G.lineTo(b.x,b.y);G.stroke();return}G.strokeStyle='rgba(0,0,0,.25)';G.lineWidth=6;G.beginPath();G.moveTo(a.x,a.y);G.lineTo(b.x,b.y);G.stroke();G.strokeStyle=RC.arm;G.lineWidth=4.4;G.beginPath();G.moveTo(a.x,a.y);G.lineTo(b.x,b.y);G.stroke();
  G.fillStyle=RC.arm;G.beginPath();G.arc(b.x,b.y,3.6,0,7);G.fill();G.strokeStyle='rgba(0,0,0,.3)';G.lineWidth=.8;G.stroke()}
function torsoFrame(){const t=CH.torso;G.translate(t.position.x,t.position.y);G.rotate(t.angle);G.translate(CH.o0.x,CH.o0.y);G.scale(PS,PS);G.translate(-50,-80)}
// 酸素ボンベを使っている間の顔：ゴーグルと酸素マスク（体の絵の座標。頭の絵は 100×120 の中にある）
const OXF={eyeY:47,mouthY:62,cx:50};
function drawOxyFace(){const F=OXF;G.save();
  // ゴーグルのバンド
  G.fillStyle='#2b2f36';G.fillRect(F.cx-30,F.eyeY-5,60,10);
  // ゴーグルのレンズ（2つがつながった形）
  G.fillStyle='#3a4250';G.beginPath();G.roundRect(F.cx-24,F.eyeY-10,48,20,9);G.fill();
  const lg=G.createLinearGradient(0,F.eyeY-8,0,F.eyeY+8);lg.addColorStop(0,'#ffb347');lg.addColorStop(1,'#c2571a');G.fillStyle=lg;
  for(const dx of [-11,11]){G.beginPath();G.ellipse(F.cx+dx,F.eyeY,10,7,0,0,7);G.fill()}
  G.fillStyle='rgba(255,255,255,.55)';for(const dx of [-14,8]){G.beginPath();G.ellipse(F.cx+dx,F.eyeY-3,3,1.6,-.4,0,7);G.fill()}
  // 酸素マスク（鼻と口をおおう）と、ボンベへの管
  G.fillStyle='#e9edf1';G.strokeStyle='#6b7480';G.lineWidth=1.6;G.beginPath();G.moveTo(F.cx-11,F.mouthY-7);G.quadraticCurveTo(F.cx,F.mouthY-12,F.cx+11,F.mouthY-7);G.lineTo(F.cx+9,F.mouthY+7);G.quadraticCurveTo(F.cx,F.mouthY+11,F.cx-9,F.mouthY+7);G.closePath();G.fill();G.stroke();
  G.fillStyle='#9aa3ad';G.beginPath();G.arc(F.cx,F.mouthY+2,3.2,0,7);G.fill();
  G.strokeStyle='#4c88c4';G.lineWidth=3;G.lineCap='round';G.beginPath();G.moveTo(F.cx+2,F.mouthY+9);G.quadraticCurveTo(F.cx+16,F.mouthY+24,F.cx+24,F.mouthY+40);G.stroke();
  G.restore()}
function drawOxyBack(){const F=OXF;G.fillStyle='#2b2f36';G.fillRect(F.cx-30,F.eyeY-5,60,10);G.fillRect(F.cx-30,F.mouthY-2,60,4)}
function drawChar(){W();if(!ready()){G.fillStyle='#d9542b';G.fillRect(CH.base.position.x-6,CH.base.position.y-40,12,40);return}
  const back=S.mode==='climb'||S.mode==='rope'||S.mode==='mant'||S.mode==='ledge'||S.mode==='trav',dk=DIRTK;
  if(back){const b=CH.base.position;for(const s of [-1,1]){const hip=tp(CH.torso,CH.o0.x+s*4,CH.o0.y+10),f={x:b.x+s*5,y:b.y+4};G.strokeStyle=dk?dk.col:RC.leg;G.lineWidth=6;G.lineCap='round';G.beginPath();G.moveTo(hip.x,hip.y);G.lineTo(f.x,f.y);G.stroke();G.fillStyle=dk?dk.col:RC.boot;G.beginPath();G.roundRect(f.x-5,f.y-2,10,5,2);G.fill()}
    G.save();torsoFrame();G.drawImage(rigIm('back','body'),0,0,200,208,0,0,100,104);G.drawImage(rigIm('back','head'),0,0,100,120);if(S.eq.oxy&&!dk)drawOxyBack();G.restore();
    for(const l of LIMBS)sleeve(shoulder(l),handPt(l))}
  else{if(!dk&&!S.dead&&T-S.gnd<.15){const b=CH.base.position;G.fillStyle='rgba(0,0,0,.22)';G.beginPath();G.ellipse(b.x,b.y+4,11,3,0,0,7);G.fill()}
    const mv=Math.min(1,Math.abs(CH.base.velocity.x)/1.2);const k=Math.sin(S.ph||0)*mv,rest=S.mode==='rest';
    G.save();torsoFrame();const pv=RIG.pivot;if(rest){G.translate(0,10)}partRot('front','legL',pv.legL,rest?-1:k*.5);partRot('front','legR',pv.legR,rest?1:-k*.5);G.restore();
    const off=(S.dead&&S.dead.off)||{},hr=handPt('RH');let hl=handPt('LH');
    // 食べる動き：左手で行動食を口へ運び、3回かじる（S.eat の間）。手は体の前にかく
    const eat=S.eat&&!S.dead&&!off.LH?Math.min(1,S.eat.t/TT.st.eat):-1;
    if(eat>=0){const u=Math.max(0,Math.min(1,eat*6,(1-eat)*8))*(.8+.2*Math.cos(Math.PI*6*eat)),m=tp(CH.torso,CH.o0.x+S.face*1.5,CH.o0.y-19);hl={x:hl.x+(m.x-hl.x)*u,y:hl.y+(m.y-hl.y)*u}}
    const armOf=l=>{if(off[l]){const a=l==='LH'?CH.armL:CH.armR,t1=tp(a,0,-8),t2=tp(a,0,8);sleeve(t1,t2);if(S.dead.blood){G.fillStyle='#8e0d14';G.beginPath();G.arc(t1.x,t1.y,2.4,0,7);G.fill()}}else sleeve(shoulder(l),l==='LH'?hl:hr)};
    if(eat<0)armOf('LH');G.save();torsoFrame();G.drawImage(rigIm('front','body'),0,0,100,120);if(!off.head){G.drawImage(rigIm('front','head'),0,0,100,120);if(S.eq.oxy&&!dk)drawOxyFace()}G.restore();
    if(off.head){const hb=off.head;G.save();G.translate(hb.position.x,hb.position.y);G.rotate(hb.angle);G.scale(PS,PS);G.translate(-50,-38);G.drawImage(rigIm('front','head'),0,0,100,120);G.restore();
      if(S.dead.blood){const n=tp(CH.torso,CH.o0.x,CH.o0.y-11);G.fillStyle='#8e0d14';G.beginPath();G.ellipse(n.x,n.y,4,2,CH.torso.angle,0,7);G.fill()}}
    armOf('RH');if(eat>=0){armOf('LH');if(!dk){// 行動食（包みつきの棒）。かじるほど短くなる
      const n=Math.min(3,Math.floor(eat*3+.15)),len=6-n*1.6;G.save();G.translate(hl.x,hl.y);G.rotate(-S.face*.5);G.scale(S.face,1);
      G.fillStyle='#c9452b';G.fillRect(-3,-1.6,3,3.2);if(len>0){G.fillStyle='#b07a3e';G.fillRect(0,-1.4,len,2.8);G.fillStyle='#8a5a2a';G.fillRect(len-1,-1.4,1,2.8)}G.restore()}}
    if(dk)return;
    // 手に持った道具
    const it=S.eq.hand;if(it&&!S.dead){G.strokeStyle=it==='axe'?'#555':'#777';G.lineWidth=1.6;G.beginPath();G.moveTo(hr.x,hr.y-4);G.lineTo(hr.x+2,hr.y+18);G.stroke();if(it==='axe'){G.beginPath();G.moveTo(hr.x-4,hr.y-4);G.lineTo(hr.x+5,hr.y-3);G.stroke()}if(it==='rope'){G.strokeStyle='#c8432b';G.lineWidth=2;G.beginPath();G.arc(hr.x+2,hr.y+4,4,0,7);G.stroke()}}
    if(S.eq.oxy){const t=CH.torso.position;G.fillStyle='#d8d8d8';G.fillRect(t.x-S.face*13-2,t.y-10,4,12)}
    if(S.eq.lamp){const h=tp(CH.torso,CH.o0.x,CH.o0.y-34);G.fillStyle='#fff8c0';G.beginPath();G.arc(h.x+S.face*6,h.y,2,0,7);G.fill()}}}
/* ---- 画面の上に重ねるもの ---- */
//@@WEATHER@@
function drawDark(){const left=S.limit-S.t;if(left>60)return;const a=Math.min(.9,(60-left)/60*.95);G.setTransform(KS,0,0,KS,0,0);const b=CH.base.position,sx=(b.x-cam.x)*Z,sy=(b.y-30-cam.y)*Z;
  const r1=S.eq.lamp?150:30,r2=S.eq.lamp?420:150;const gr=G.createRadialGradient(sx,sy,r1,sx,sy,r2);gr.addColorStop(0,'rgba(8,10,24,0)');gr.addColorStop(1,`rgba(8,10,24,${a})`);G.fillStyle=gr;G.fillRect(0,0,LW,LH);
  if(S.eq.lamp){G.globalCompositeOperation='lighter';const lx=sx+S.face*20,lg=G.createRadialGradient(lx,sy-6,10,lx+S.face*160,sy+10,260);lg.addColorStop(0,`rgba(255,240,190,${.28*a})`);lg.addColorStop(1,'rgba(255,240,190,0)');G.fillStyle=lg;G.beginPath();G.moveTo(lx,sy-8);G.lineTo(lx+S.face*360,sy-120);G.lineTo(lx+S.face*360,sy+140);G.closePath();G.fill();G.globalCompositeOperation='source-over'}
  if(!S.toldDark){S.toldDark=1;toast('日がくれてきました。ヘッドランプを使うと足もとが見えます。',3)}}
/* ---- 画面の部品（山の道しるべの見た目：深い緑の板に、生成り色のふち線と文字。目立たせる所はロープのだいだい色） ----
   UI.navy＝板の地（深い緑）　UI.ink＝外のふち　UI.yel＝生成り色（地図の紙の色。札の地・見出しの文字）
   UI.cy＝空色（道のり・風）　UI.pk＝注意の赤　UI.gr＝スタミナの若葉色　UI.or＝ロープのだいだい色　UI.txt・UI.sub＝板の上の文字 */
const UI={navy:'rgba(36,58,44,.93)',ink:'#18231c',yel:'#f3ead2',cy:'#8cc3df',pk:'#c9452b',gr:'#9ccf62',or:'#e8792f',txt:'#f6f0de',sub:'#c9d6c4',wood:'#7a5233'};
// 道しるべの板：外のふちと、内側に細い生成り色の線（国立公園の案内板のような二重のふち）
function uiPanel(x,y,w,h,r=10,col=UI.navy){G.fillStyle='rgba(10,16,12,.35)';G.beginPath();G.roundRect(x+2,y+3,w,h,r);G.fill();
  G.fillStyle=col;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(x,y,w,h,r);G.fill();G.stroke();
  G.strokeStyle=col===UI.yel?'rgba(36,58,44,.55)':'rgba(243,234,210,.55)';G.lineWidth=1.2;G.beginPath();G.roundRect(x+4,y+4,w-8,h-8,Math.max(2,r-4));G.stroke()}
// 矢印形の道しるべ（右がとがった木の札）
function uiChip(x,y,w,h,col){const tip=Math.min(16,h*.38),path=(dx,dy)=>{G.beginPath();G.moveTo(x+4+dx,y+dy);G.lineTo(x+w-tip+dx,y+dy);G.lineTo(x+w+dx,y+h/2+dy);G.lineTo(x+w-tip+dx,y+h+dy);G.lineTo(x+4+dx,y+h+dy);G.quadraticCurveTo(x+dx,y+h+dy,x+dx,y+h-4+dy);G.lineTo(x+dx,y+4+dy);G.quadraticCurveTo(x+dx,y+dy,x+4+dx,y+dy);G.closePath()};
  G.fillStyle='rgba(10,16,12,.35)';path(2,3);G.fill();G.fillStyle=col;G.strokeStyle=UI.ink;G.lineWidth=2;G.lineJoin='round';path(0,0);G.fill();G.stroke();
  // 木目
  G.strokeStyle=col===UI.yel?'rgba(122,82,51,.18)':'rgba(255,255,255,.12)';G.lineWidth=1;for(let k=1;k<3;k++){G.beginPath();G.moveTo(x+6,y+h*k/3);G.lineTo(x+w-tip-4,y+h*k/3+(k%2?1.5:-1.5));G.stroke()}
  // くぎ
  G.fillStyle=col===UI.yel?'#7a5233':'rgba(243,234,210,.7)';G.beginPath();G.arc(x+8,y+h/2,2,0,7);G.fill()}
// ゲージ（f＝0〜1）。暗いみぞに、色の帯
function uiBar(x,y,w,h,f,col){G.fillStyle='rgba(10,16,12,.75)';G.beginPath();G.roundRect(x,y,w,h,4);G.fill();G.strokeStyle='rgba(243,234,210,.35)';G.lineWidth=1;G.stroke();
  const ww=Math.max(0,(w-4)*Math.min(1,Math.max(0,f)));if(ww>2){G.fillStyle=col;G.beginPath();G.roundRect(x+2,y+2,ww,h-4,3);G.fill();
  // 目もり（10ごと）
  G.strokeStyle='rgba(10,16,12,.35)';G.lineWidth=1;for(let k=1;k<10;k++){const gx=x+2+(w-4)*k/10;if(gx<x+2+ww){G.beginPath();G.moveTo(gx,y+3);G.lineTo(gx,y+h-3);G.stroke()}}}}
// すぐ使う物の列（数字キー 1〜8）。画面の下のまん中にかく（案内の文はその上）
const QB={x:LW/2-238,y:LH-70,w:56,h:60,gap:4,hit(sx,sy){if(!S||typeof quickWhere!=='function')return null;for(let i=0;i<ITEMS.length;i++){const x=this.x+i*(this.w+this.gap);if(sx>x&&sx<x+this.w&&sy>this.y&&sy<this.y+this.h)return ITEMS[i].k}return null}};
function drawQuick(){if(typeof quickWhere!=='function'||S.bag)return;const can=S.mode==='walk';
  ITEMS.forEach((d,i)=>{const x=QB.x+i*(QB.w+QB.gap),y=QB.y,wh=quickWhere(d.k),n=d.k==='food'?S.food:0,on=wh==='body'||(d.k==='food'&&S.eat)||(d.k==='oxy'&&S.eq.oxy);
    G.globalAlpha=wh||(d.k==='food')?(can?1:.55):.35;
    G.fillStyle=on?'rgba(120,70,30,.92)':'rgba(24,35,28,.86)';G.fillRect(x,y,QB.w,QB.h);G.strokeStyle=on?UI.or:'rgba(239,232,214,.55)';G.lineWidth=on?3:1.5;G.strokeRect(x+.5,y+.5,QB.w-1,QB.h-1);
    G.fillStyle=UI.yel;G.fillRect(x+2,y+2,17,17);G.fillStyle=UI.ink;G.font='bold 14px "BIZ UDPGothic"';G.textAlign='center';G.fillText(String(i+1),x+10.5,y+16);
    G.fillStyle=UI.txt;G.font='bold 13px "BIZ UDPGothic"';G.fillText(QNAME[d.k],x+QB.w/2,y+37);
    G.font='11px "BIZ UDPGothic"';G.fillStyle=wh==='pack'?'#d9b98a':UI.sub;
    G.fillText(d.k==='food'?(n>0?`のこり${n}`:'なし'):!wh?'なし':wh==='body'?'使用中':wh==='vest'?'チョッキ':'リュック',x+QB.w/2,y+53);
    if(S.dig&&S.dig.k===d.k){const f=Math.min(1,S.dig.t/QUICK.pack);G.fillStyle='rgba(232,121,47,.45)';G.fillRect(x,y+QB.h*(1-f),QB.w,QB.h*f)}
    G.globalAlpha=1});G.textAlign='left'}
function drawHud(){G.setTransform(KS,0,0,KS,0,0);G.textAlign='left';drawQuick();
  // のこり時間（黄色の札。1分を切ると赤）と、いまいる場所（水色の札）
  const left=Math.max(0,Math.ceil(S.limit-S.t)),tx=`のこり ${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;G.font='bold 26px "BIZ UDPGothic"';const tw=G.measureText(tx).width+44;
  uiChip(16,14,tw,46,left<=60?UI.pk:UI.yel);G.fillStyle=left<=60?'#fff':UI.ink;G.fillText(tx,16+20,47);
  const w=S.cl?S.cl.w:S.rp?S.rp.w:null,z=w?w.zone:(PL[S.plat]||{}).zone||'';if(z){G.font='bold 20px "BIZ UDPGothic"';const zw=G.measureText(z).width+40;uiChip(16+tw+6,14,zw,46,'#3f6b4c');G.fillStyle=UI.txt;G.fillText(z,16+tw+6+18,45)}
  // 体のようす
  uiPanel(16,70,470,102);
  G.font='bold 16px "BIZ UDPGothic"';G.fillStyle=UI.txt;const thin=CH.base.position.y<C.thinY;G.fillText(`標高 ${Math.round(1650+(-CH.base.position.y)*1.25)} m　${S.charm!==undefined?(S.charm?'お守り あり':'お守り なし'):'ミス '+S.mis}${thin?'　空気がうすい':''}　食料 ${S.food}こ`,32,96);
  const e=S.eq,hn=e.hand?ITEMS.find(i=>i.k===e.hand).name:'なし';G.font='15px "BIZ UDPGothic"';G.fillStyle=UI.sub;G.fillText(`手：${hn}　足：${e.feet==='cramp'?'アイゼン':'登山ぐつ'}　酸素：${S.carry&&!S.carry.oxy?'なし':(e.oxy?'使用中 ':'')+Math.round(S.oxy)+'%'}${e.lamp?'　ランプ':''}${e.rain?'　雨具':''}`,32,120);
  G.font='bold 15px "BIZ UDPGothic"';G.fillStyle=UI.yel;G.fillText('スタミナ',32,151);const sf=S.stam/TT.st.max;uiBar(108,134,362,24,sf,sf<.25?UI.pk:S.dashing?UI.or:UI.gr);
  // レベルと風
  {const wv=WIND.v,a=Math.abs(wv),x0=16,y0=182;uiPanel(x0,y0,330,62);
    G.fillStyle=UI.yel;G.font='bold 16px "BIZ UDPGothic"';G.fillText(LV.n?`レベル${LV.n}・${LV.name}`:LV.name,x0+14,y0+24);G.fillStyle=UI.txt;G.textAlign='right';G.fillText('風：'+(a>.8?'とても強い':a>.5?'強い':a>.2?'ふつう':'弱い')+' '+(wv<0?'←':'→'),x0+316,y0+24);G.textAlign='left';
    uiBar(x0+14,y0+34,302,18,a/1.25,a>.8?UI.pk:a>.5?UI.or:UI.cy);G.fillStyle=UI.yel;G.fillRect(x0+14+302*.8/1.25,y0+32,2,22)}
  if(S.board&&S.mode==='walk'&&typeof boardText==='function'){const tx=boardText(S.board);if(tx){G.font='19px "BIZ UDPGothic"';const lines=[];let ln='';for(const ch of tx){if(G.measureText(ln+ch).width>700){lines.push(ln);ln=ch}else ln+=ch}if(ln)lines.push(ln);
    const h2=44+lines.length*28,y0=LH-144-h2;G.fillStyle='rgba(250,244,228,.96)';G.strokeStyle='#5a3d24';G.lineWidth=3;G.beginPath();G.roundRect(LW/2-380,y0,760,h2,8);G.fill();G.stroke();
    G.fillStyle='#5a3d24';G.font='bold 16px "BIZ UDPGothic"';G.fillText('山の看板',LW/2-360,y0+26);G.fillStyle='#1d232b';G.font='19px "BIZ UDPGothic"';lines.forEach((l,i)=>G.fillText(l,LW/2-360,y0+56+i*28))}}
  let msg='';const sw=Math.abs(WIND.v);
  if(S.mode==='climb'&&sw>.72)msg='強い風です。手をのばさずに、風が弱まるのを待ちます。';else if(S.mode==='walk'&&PL[S.plat].exposed&&sw>.8)msg='強い風です。止まってたえ、弱まってから進みます。';
  else if(S.mode==='climb')msg='F（左手）と J（右手）を交互に、リズムよく押して登ります';else if(S.mode==='rope')msg='F（左手）と J（右手）を交互に、リズムよく押してたぐります';
  else if(S.mode==='rest')msg=`休けい中（あと ${Math.ceil(S.rest)} 秒）`;else if(S.mode==='trip')msg='転びました。起き上がっています。';
  else if(S.dizzy)msg='めまいがしています。5 キーで酸素ボンベを使います。';else if(S.eat)msg='行動食を食べています。';
  else if(LV.dizzyT&&S.hyp>LV.dizzyT*.5&&!S.eq.oxy)msg='息が苦しくなってきました。酸素ボンベを使います。';else if(S.slide)msg='足もとがくずれています。止まらずに進みます。';
  if(msg&&!S.bag){G.font='bold 18px "BIZ UDPGothic"';const w2=G.measureText(msg).width+48;uiPanel(LW/2-w2/2,LH-124,w2,42,21);G.fillStyle=UI.yel;G.beginPath();G.arc(LW/2-w2/2+20,LH-103,6,0,7);G.fill();G.fillStyle=UI.txt;G.fillText(msg,LW/2-w2/2+34,LH-97)}
  // 岩壁・ロープ：次に押す手（F・J）を光らせ、リズムが続いた数を出す
  if((S.mode==='climb'||S.mode==='rope'||(S.mode==='trav'&&S.tv))&&!S.bag){const o=S.mode==='climb'?S.cl:S.mode==='rope'?S.rp:S.tv,lt=o.lastL||o.last,nx=lt==='LH'?'RH':lt==='RH'?'LH':null,cy=S.mode==='trav'?LH-240:LH-182;
    for(const [l,k,dx] of [['LH','F',-44],['RH','J',44]]){const on=nx===l,x=LW/2+dx-26;uiPanel(x,cy-(on?3:0),52,44,8,on?UI.or:UI.navy);
      G.fillStyle=UI.txt;G.font='bold 22px "BIZ UDPGothic"';G.textAlign='center';G.fillText(k,x+26,cy+24);G.font='11px "BIZ UDPGothic"';G.fillText(l==='LH'?'左手':'右手',x+26,cy+39)}
    const rh=S.rhythm;if(rh&&S.t-rh.t<1.2&&(o.combo||0)>=2){G.globalAlpha=Math.max(0,1-(S.t-rh.t)/1.2);G.font='bold 22px "BIZ UDPGothic"';G.lineWidth=5;G.strokeStyle=UI.ink;G.lineJoin='round';G.strokeText(`リズム ×${o.combo}`,LW/2,cy-12);G.fillStyle=UI.or;G.fillText(`リズム ×${o.combo}`,LW/2,cy-12);G.globalAlpha=1}G.textAlign='left'}
  const mx=LW-40,top=120,bot=LH-110,f=Math.min(1,Math.max(0,rxNow()/ROUTE_LEN));G.fillStyle='rgba(10,16,12,.6)';G.beginPath();G.roundRect(mx-5,top,10,bot-top,5);G.fill();const my=bot-(bot-top)*f;G.fillStyle=UI.or;G.beginPath();G.roundRect(mx-3,my,6,bot-my,3);G.fill();
  // 標高の目もり
  G.strokeStyle='rgba(243,234,210,.7)';G.lineWidth=1.5;for(let k=0;k<=4;k++){const ty=top+(bot-top)*k/4;G.beginPath();G.moveTo(mx-11,ty);G.lineTo(mx-6,ty);G.stroke()}
  // 山頂の旗
  G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.moveTo(mx,top);G.lineTo(mx,top-26);G.stroke();G.fillStyle=UI.pk;G.beginPath();G.moveTo(mx,top-26);G.lineTo(mx+16,top-21);G.lineTo(mx,top-16);G.closePath();G.fill();
  // いまの位置（登山者の印）
  G.fillStyle=UI.yel;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.moveTo(mx,my-11);G.lineTo(mx+9,my+6);G.lineTo(mx-9,my+6);G.closePath();G.fill();G.stroke();
  G.fillStyle=UI.txt;G.font='bold 13px "BIZ UDPGothic"';G.textAlign='center';G.lineWidth=3;G.strokeStyle='rgba(10,16,12,.7)';G.strokeText('山頂',mx,top-32);G.fillText('山頂',mx,top-32);G.textAlign='left'}
const SIGNS_ON=false;
const BAG={x:LW-510,y:120,w:440,rh:50};
function drawBag(){if(typeof invOverlay==='function')invOverlay()}   // リュックの画面は engine/inv.js（HTML）

/* ---- 画面の効果（光のにじみ・色あい・周辺減光・日ざし・霧・ただようちり） ----
   重い端末では自動で軽くする（光のにじみと、ちりを切る） */
const FX={on:true,auto:true,acc:0,n:0,last:0,amb:[]};
let BL=null,BLc=null;const FXOK=(()=>{try{return 'filter' in document.createElement('canvas').getContext('2d')}catch(e){return false}})();
function fxMeasure(){const now=performance.now();if(FX.last){const d=now-FX.last;if(d<200){FX.acc+=d;FX.n++}}FX.last=now;
  if(FX.auto&&FX.n>=60){const avg=FX.acc/FX.n;FX.acc=0;FX.n=0;if(avg>26&&FX.on){FX.on=false}}}
function zoneMood(){const p=PL[S.plat]||{},z=S.cl||S.rp?'rock':p.zk||'forest';return{z,snow:z==='snow'||(z==='ridge'&&C.snow),forest:z==='forest'}}
function preFx(){G.setTransform(KS,0,0,KS,0,0);
  // 雲海（高く登るほど、下に雲が広がって見える）
  const ci=aimg('fx_clouds',0);if(ci&&C){const f=Math.min(1,Math.max(0,-cam.y/C.H));if(f<.15)return;const w=LW*.95,h=w*ci.height/ci.width,sy=LH*(1.08-.4*f),ox=((-cam.x*Z*.05+T*5)%w+w)%w;
    G.globalAlpha=.55+.35*f;const yb=sy+h/2;for(let x=ox-w;x<LW;x+=w){G.drawImage(ci,x,sy-h/2,w,h);
      // 雲の下は、雲のいちばん下の行をのばして画面の下まで埋める
      if(yb<LH)G.drawImage(ci,0,ci.height-3,ci.width,3,x,yb-1,w,LH-yb+1)}G.globalAlpha=1}}
// 日ざし・光の筋・色あい・周辺減光は、小さな絵に一度まとめてかいておき、1回で重ねる（場面が変わったときだけかき直す）
function overlayCanvas(m,clear,dead){const key=[m.snow,m.forest,clear,dead,!!LV.blizzard].join();if(FX.ov&&FX.ov.key===key)return FX.ov;
  const w=320,h=180,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');c.key=key;
  x.fillStyle=m.snow?'rgba(150,185,255,.10)':m.forest?'rgba(255,190,120,.09)':'rgba(255,214,170,.06)';x.fillRect(0,0,w,h);
  if(clear){const sx=w*.84,sy=h*.06,sg=x.createRadialGradient(sx,sy,0,sx,sy,75);sg.addColorStop(0,'rgba(255,246,214,.42)');sg.addColorStop(.25,'rgba(255,230,180,.12)');sg.addColorStop(1,'rgba(255,220,160,0)');x.fillStyle=sg;x.fillRect(0,0,w,h);
    for(const [f,r,a] of [[.35,2.5,.08],[.55,5,.04],[.8,1.8,.07]]){x.fillStyle=`rgba(255,240,210,${a})`;x.beginPath();x.arc(sx+(w*.5-sx)*f*2,sy+(h*.55-sy)*f*2,r,0,7);x.fill()}
    if(m.forest)for(let i=0;i<4;i++){const x0=w*(.2+i*.22);x.fillStyle='rgba(255,240,200,.05)';x.beginPath();x.moveTo(x0,0);x.lineTo(x0+18,0);x.lineTo(x0-30,h);x.lineTo(x0-65,h);x.closePath();x.fill()}}
  const vg=x.createRadialGradient(w/2,h*.55,h*.35,w/2,h*.55,w*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(10,14,24,${dead?.55:.36})`);x.fillStyle=vg;x.fillRect(0,0,w,h);
  FX.ov=c;return c}
function postFx(){fxMeasure();const m=zoneMood();G.setTransform(1,0,0,1,0,0);const W0=cv.width,H0=cv.height;
  // 光のにじみ（明るい所をぼかして重ねる。3回に1回だけ作り直す。重い端末では自動で切る）
  if(FX.on&&FXOK){const w=Math.max(8,Math.round(W0/8)),h=Math.max(8,Math.round(H0/8));FX.fr=(FX.fr||0)+1;
    if(!BL||BL.width!==w){FX.fr=0;BL=document.createElement('canvas');BL.width=w;BL.height=h;BLc=BL.getContext('2d')}
    if(FX.fr%3===0){BLc.globalCompositeOperation='copy';BLc.filter='brightness(.9) contrast(3.2) saturate(1.35) blur(2px)';BLc.drawImage(cv,0,0,w,h);BLc.filter='none'}
    const k=(m.snow?.45:1)*(LV.blizzard?.6:1)*(S.dead?1.3:1);G.globalCompositeOperation='screen';G.globalAlpha=.36*k;G.drawImage(BL,0,0,W0,H0);G.globalAlpha=1;G.globalCompositeOperation='source-over'}
  G.setTransform(KS,0,0,KS,0,0);
  // ただようちり・花粉（森）、雪のきらめき（雪）
  if(FX.on&&!LV.rain&&!LV.blizzard){if(!FX.amb.length)for(let i=0;i<30;i++)FX.amb.push({x:Math.random()*LW,y:Math.random()*LH,s:.3+Math.random(),p:Math.random()*7});
    for(const a of FX.amb){a.x+=(WIND.v*.6+.15)*a.s;a.y+=Math.sin(T*.8+a.p)*.25;if(a.x>LW+10)a.x=-10;if(a.x<-10)a.x=LW+10;
      const tw=m.snow?Math.max(0,Math.sin(T*3+a.p*5))*.7:.3;G.fillStyle=m.snow?`rgba(255,255,255,${tw})`:`rgba(255,236,170,${.2*a.s})`;G.fillRect(a.x,a.y,m.snow?2:1.6+a.s,m.snow?2:1.6+a.s)}}
  const left=S.limit-S.t,clear=LV.sky<.35&&!LV.blizzard&&left>60;
  G.drawImage(overlayCanvas(m,clear,!!S.dead),0,0,LW,LH)}
// 山小屋（木の壁・赤いトタン屋根・灯りのついた窓）と、手前の看板
const DIM={};
function dimImg(im){if(!im)return null;if(DIM[im.src])return DIM[im.src];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.filter='brightness(.62) saturate(.8)';x.drawImage(im,0,0);return DIM[im.src]=c}
function drawHuts(){if(!C.huts||!C.huts.length&&!(C.boards||[]).length)return;W();
  for(const [i,bd] of (C.boards||[]).entries()){const p=PL[bd.p];if(!p)continue;const y=surf(p,bd.x);
    const bim=aimg('prop_board',hashStr(C.seed+'b'+i));if(bim){prop(bim,bd.x,y,50,false,3);if(S.board===bd){G.fillStyle='#ffd25a';G.beginPath();G.moveTo(bd.x-6,y-60);G.lineTo(bd.x+6,y-60);G.lineTo(bd.x,y-52);G.closePath();G.fill()}continue}G.fillStyle='#5a3d24';G.fillRect(bd.x-2,y-30,4,30);
    G.fillStyle='#c9a46a';G.strokeStyle='#5a3d24';G.lineWidth=1.5;G.beginPath();G.roundRect(bd.x-20,y-44,40,22,2);G.fill();G.stroke();
    G.strokeStyle='rgba(60,40,20,.55)';G.lineWidth=1;for(let i=0;i<3;i++){G.beginPath();G.moveTo(bd.x-14,y-38+i*5);G.lineTo(bd.x+(i===2?4:14),y-38+i*5);G.stroke()}
    if(S.board===bd){G.strokeStyle='#ffd25a';G.lineWidth=2;G.beginPath();G.roundRect(bd.x-22,y-46,44,26,3);G.stroke()}}
  for(const h of C.huts){const p=PL[h.p];if(!p)continue;const x=h.x,y=surf(p,x),yl=Math.max(surf(p,x-50),surf(p,x+50),y),d=h.d,top=y-58;
    const snowy=C.snow&&(p.zk==='snow'||p.zk==='ridge'),him=aimg(snowy&&ASSET_LIST.prop_hut_snow?'prop_hut_snow':'prop_hut',h.i);
    if(him){const w=136,hh=w*him.height/him.width,ys=Math.max(surf(p,x-w*.42),surf(p,x+w*.42));
      G.fillStyle='#5e5a52';G.beginPath();G.moveTo(x-w*.46,surf(p,x-w*.46));G.lineTo(x+w*.46,surf(p,x+w*.46));G.lineTo(x+w*.46,ys+4);G.lineTo(x-w*.46,ys+4);G.closePath();G.fill();
      G.save();G.translate(x,ys+4);if(d<0)G.scale(-1,1);G.drawImage(h.done?dimImg(him):him,-w/2,-hh,w,hh);G.restore();continue}
    G.fillStyle='#6d6a64';G.beginPath();G.moveTo(x-50,surf(p,x-50));G.lineTo(x+50,surf(p,x+50));G.lineTo(x+50,yl+6);G.lineTo(x-50,yl+6);G.closePath();G.fill();
    G.fillStyle='#7a5434';G.fillRect(x-44,top,88,y-top+2);G.strokeStyle='rgba(40,25,12,.45)';G.lineWidth=1;for(let i=1;i<6;i++){G.beginPath();G.moveTo(x-44,top+i*10);G.lineTo(x+44,top+i*10);G.stroke()}
    G.fillStyle='#9a2e22';G.beginPath();G.moveTo(x-56,top+2);G.lineTo(x,top-30);G.lineTo(x+56,top+2);G.lineTo(x+52,top+7);G.lineTo(x,top-23);G.lineTo(x-52,top+7);G.closePath();G.fill();
    G.fillStyle='#7a2219';G.fillRect(x+20,top-26,9,16);
    const dx=x-d*24;G.fillStyle='#3f2918';G.fillRect(dx-9,y-30,18,30);G.fillStyle='#c9a46a';G.beginPath();G.arc(dx+d*5,y-15,1.6,0,7);G.fill();
    const wx=x+d*18;G.fillStyle=h.done?'#3c4048':'#ffd98a';G.fillRect(wx-9,top+14,18,14);G.strokeStyle='#3f2918';G.lineWidth=2;G.strokeRect(wx-9,top+14,18,14);G.beginPath();G.moveTo(wx,top+14);G.lineTo(wx,top+28);G.moveTo(wx-9,top+21);G.lineTo(wx+9,top+21);G.stroke();
    if(!h.done){G.fillStyle='rgba(255,217,138,.18)';G.beginPath();G.arc(wx,top+21,24,0,7);G.fill()}
    G.fillStyle='#2b2016';G.fillRect(x-20,top-12,40,12);G.fillStyle='#f3ead8';G.font='bold 9px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山小屋',x,top-3);G.textAlign='left'}}
// 息苦しさとめまい：酸素を使わずに空気がうすい所にいると、画面のふちが暗くなる。めまいが起きると、画面が二重になってゆれる
let DZ=null,DZc=null;
function drawDizzy(){const D=S.dizzy,h=LV.dizzyT?Math.min(1,(S.hyp||0)/LV.dizzyT):0;if((!D&&h<.05)||S.dead)return;
  const k=D?Math.max(0,Math.min(1,D.t/.6,(D.dur-D.t)/1)):0;G.setTransform(1,0,0,1,0,0);const W0=cv.width,H0=cv.height;
  if(k>0){if(!DZ||DZ.width!==W0>>1){DZ=document.createElement('canvas');DZ.width=W0>>1;DZ.height=H0>>1;DZc=DZ.getContext('2d')}
    DZc.drawImage(cv,0,0,DZ.width,DZ.height);const t=D.t,dx=Math.sin(t*2.1)*16*k,dy=Math.cos(t*1.6)*9*k,r=Math.sin(t*1.3)*.03*k;
    G.save();G.globalAlpha=.45*k;G.translate(W0/2+dx,H0/2+dy);G.rotate(r);G.drawImage(DZ,-W0/2,-H0/2,W0,H0);G.restore();G.globalAlpha=1;
    G.fillStyle=`rgba(80,30,110,${.14*k})`;G.fillRect(0,0,W0,H0)}
  const a=Math.max(h*.5,k*.75)*(.85+.15*Math.sin(T*3));const gr=G.createRadialGradient(W0/2,H0/2,H0*.22,W0/2,H0/2,H0*.78);gr.addColorStop(0,'rgba(12,0,24,0)');gr.addColorStop(1,`rgba(12,0,24,${a})`);G.fillStyle=gr;G.fillRect(0,0,W0,H0);
  G.setTransform(KS,0,0,KS,0,0)}
let LANEOFF=0;   // 吊り橋の列（奥・手前）で、体を少し上下にずらしてかく
function W(){if(BK.on){const s=BK.s;G.setTransform(s,0,0,s,-BK.on.x0*s,-BK.on.y0*s);return}G.setTransform(Z*KS,0,0,Z*KS,-cam.x*Z*KS,(LANEOFF-cam.y)*Z*KS)}
// 突風の線（画面を横切る白い筋）
function drawGust(){const B=S.burst;if(!B)return;const k=Math.sin(Math.min(1,B.t/B.dur)*Math.PI),s=Math.sign(B.s);G.setTransform(KS,0,0,KS,0,0);G.lineCap='round';
  for(let i=0;i<22;i++){const ph=(T*1.6+i*.37)%1,y=((i*97.3)%1)*LH*.9+LH*.05,x=s>0?ph*(LW+300)-150:LW+150-ph*(LW+300),len=60+((i*53)%90);
    G.strokeStyle=`rgba(255,255,255,${(.18+.25*((i*31)%7)/7)*k})`;G.lineWidth=1.5+((i*17)%3);G.beginPath();G.moveTo(x,y);G.lineTo(x-s*len,y+Math.sin(i)*3);G.stroke()}G.lineCap='butt'}
function draw(){G=g;G.setTransform(1,0,0,1,0,0);sndTick();if(!C||!S){drawIdle();return}
  const shx=S.shake>0?(Math.random()-.5)*S.shake*10:0,shy=S.shake>0?(Math.random()-.5)*S.shake*10:0;cam.x+=shx/Z;cam.y+=shy/Z;
  drawBg();preFx();G.setTransform(KS,0,0,KS,0,0);drawStatic();drawHuts();drawLure();drawRemains();drawHolds(0);drawRope();drawRiverBack();LANEOFF=bridgeLaneOff();drawChar();drawDirt();drawCargo();LANEOFF=0;drawRiverFront();drawFx();if(S.mode==='climb')drawHolds(1);drawWeather();drawGust();drawDark();postFx();drawDizzy();drawBubbles();drawScreenSnow();drawHud();drawLureHud();drawRiverHud();drawBag();
  if(S.flash>0){G.setTransform(KS,0,0,KS,0,0);G.fillStyle=`rgba(255,255,240,${S.flash*.8})`;G.fillRect(0,0,LW,LH)}cam.x-=shx/Z;cam.y-=shy/Z}
