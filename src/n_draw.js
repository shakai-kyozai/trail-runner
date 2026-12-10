/* ===== 天気 ===== */
function wxTick(dt,z){
  const s=S,w=s.wx,k=Math.min(1,dt*.8);
  w.rain+=((z.rain||0)-w.rain)*k;w.snow+=((z.snowfall||0)-w.snow)*k;w.ash+=((z.ashfall||0)-w.ash)*k;w.storm+=((z.storm||0)-w.storm)*k;
  if(w.storm>.5){s.boltT-=dt;if(s.boltT<=0){s.flash=.85;s.bolt={x:VW*(.15+Math.random()*.7),t:.28,seed:Math.random()};s.boltT=3+Math.random()*5}}
  else if(s.boltT<=0){s.flash=.85;s.bolt={x:VW*.6,t:.28,seed:Math.random()};s.boltT=5}
  if(s.flash>0)s.flash=Math.max(0,s.flash-dt*3);if(s.bolt){s.bolt.t-=dt;if(s.bolt.t<=0)s.bolt=null}
}
const PART=[];for(let i=0;i<260;i++)PART.push({x:Math.random()*VW,y:Math.random()*VH,v:.6+Math.random()*.8,r:Math.random()});
function drawWeather(dt){
  const s=S,w=s.wx,wind=s.gusts.length?3:1;
  if(w.rain>.03){const n=Math.floor(220*w.rain);g.strokeStyle='rgba(200,215,230,.55)';g.lineWidth=1.2;g.beginPath();
    for(let i=0;i<n;i++){const p=PART[i];p.y+=dt*900*p.v;p.x-=dt*120*p.v;if(p.y>VH){p.y-=VH+20;p.x=Math.random()*(VW+200)}if(p.x<-20)p.x+=VW+40;g.moveTo(p.x,p.y);g.lineTo(p.x-5,p.y+16)}g.stroke()}
  if(w.snow>.03){const n=Math.floor(240*w.snow);g.fillStyle='rgba(255,255,255,.9)';
    for(let i=0;i<n;i++){const p=PART[(i+40)%PART.length];p.y+=dt*70*p.v;p.x-=dt*(40+60*wind)*p.v+Math.sin(s.t*2+p.r*9)*.4;if(p.y>VH){p.y=-6;p.x=Math.random()*(VW+200)}if(p.x<-10)p.x+=VW+20;g.beginPath();g.arc(p.x,p.y,1.2+p.r*1.8,0,7);g.fill()}}
  if(w.ash>.03){const n=Math.floor(200*w.ash);g.fillStyle='rgba(70,64,60,.7)';
    for(let i=0;i<n;i++){const p=PART[(i+90)%PART.length];p.y+=dt*45*p.v;p.x-=dt*25*p.v;if(p.y>VH){p.y=-6;p.x=Math.random()*(VW+100)}if(p.x<-10)p.x+=VW+20;g.fillRect(p.x,p.y,1.6+p.r*1.6,1.6+p.r)}}
  // 暗さ（雨・嵐・火山灰・日ぐれ）
  const left=Math.max(0,s.limit-s.t),dusk=s.death==='dusk'?Math.min(1,.5+s.fallT*.25):Math.max(0,Math.min(1,(45-left)/45))*.5;
  const dark=Math.max(w.rain*.18,w.storm*.32,w.ash*.25);
  if(dark>.01){g.fillStyle=`rgba(40,48,60,${dark})`;g.fillRect(0,0,VW,VH)}
  if(dusk>.01){g.fillStyle=`rgba(70,40,60,${dusk*.55})`;g.fillRect(0,0,VW,VH);g.fillStyle=`rgba(255,140,60,${dusk*.12})`;g.fillRect(0,0,VW,VH*.5)}
  if(s.flash>0){g.fillStyle=`rgba(255,255,250,${s.flash*.75})`;g.fillRect(0,0,VW,VH)}
}

/* ===== 描画 ===== */
function drawBackdrop(){const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,'#7fb0d6');gr.addColorStop(1,'#d9e8f0');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  g.fillStyle='#b5c9d6';g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=40)g.lineTo(x,330-90*Math.sin(x/170)-40*Math.sin(x/53));g.lineTo(VW,VH);g.fill()}
let cam={x:0,y:0},lastDraw=0;
function drawTree(x,y,s,v){
  const h=34*s,w=12*s;g.fillStyle='#4a3424';g.fillRect(x-1.5*s,y-4*s,3*s,6*s);
  for(let k=0;k<3;k++){const yy=y-4*s-k*h*.27,ww=w*(1-k*.22);g.fillStyle=v<.5?'#2f5232':'#3a6238';g.beginPath();g.moveTo(x,yy-h*.42);g.lineTo(x-ww,yy);g.lineTo(x+ww,yy);g.fill();
    g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(x,yy-h*.42);g.lineTo(x+ww,yy);g.lineTo(x+ww*.3,yy);g.fill()}
}
function drawDeco(d,x,y){
  const s=d.s;
  if(d.t==='brush'){if(d.v<.75)drawTree(x,y,s,d.v);else{g.fillStyle='#3d5a30';g.beginPath();g.ellipse(x,y,10*s,6*s,0,0,7);g.fill()}}
  else if(d.t==='rock'){if(d.v<.35){g.fillStyle='#6b665e';g.beginPath();g.moveTo(x-16*s,y+2);g.lineTo(x-10*s,y-12*s);g.lineTo(x+4*s,y-15*s);g.lineTo(x+16*s,y+2);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x-10*s,y-12*s);g.lineTo(x+4*s,y-15*s);g.lineTo(x,y-6*s);g.fill()}}
  else if(d.t==='scree'){if(d.v<.5){g.fillStyle='#7d7469';for(let j=0;j<3;j++){g.beginPath();g.ellipse(x+j*6-6,y+(j%2)*3,3.5*s,2.2*s,0,0,7);g.fill()}}}
  else if(d.t==='snow'){if(d.v<.3){g.strokeStyle='rgba(120,150,180,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-16*s,y);g.quadraticCurveTo(x,y-4*s,x+16*s,y+2);g.stroke()}if(d.v<.1){g.fillStyle='#6f7984';g.beginPath();g.moveTo(x-9*s,y+3);g.lineTo(x-2*s,y-7*s);g.lineTo(x+8*s,y+3);g.fill()}}
  else if(d.t==='ash'){if(d.v<.3){g.fillStyle='#3e3733';g.beginPath();g.ellipse(x,y,7*s,4*s,0,0,7);g.fill()}}
  else{if(d.v<.6){g.strokeStyle='#58753a';g.lineWidth=1.5;g.beginPath();for(let j=-1;j<=1;j++){g.moveTo(x+j*3,y);g.lineTo(x+j*5,y-7*s)}g.stroke()}}
}
// 背景（稜線よりうしろ）。画像（bg/far.webp など）がリポジトリにあれば画像を使い、なければノイズで描く
const BG={imgs:{},tried:false};
// 写真の背景（Midjourney で作り、空を透明にしたもの）。sky＝画面いっぱいの空、far・mid・near＝遠くから順の山なみ、volcano＝レベル5の遠景
// np〜＝トレイルドライバーのネパールの絵。npfar＝ヒマラヤの山なみ（遠い山）、npterr＝段々畑（樹林帯）、nphigh＝高地の村と仏塔（岩場・ガレ場）、npgorge＝谷と吊り橋（深い川の近く）
const BGL={npfar:{sc:1.2,y:.29,k:.02,pf:.03},npterr:{sc:1.12,y:.45,k:.05,pf:.1},nphigh:{sc:1.12,y:.44,k:.05,pf:.1},npgorge:{sc:1.15,y:.46,k:.05,pf:.1},far:{sc:.62,y:.30,k:.02,pf:.03},mid:{sc:.72,y:.42,k:.04,pf:.07},near:{sc:.85,y:.5,k:.08,pf:.13},volcano:{sc:.66,y:.33,k:.02,pf:.03}};
function loadBg(){if(BG.tried)return;BG.tried=true;const emb=window.__yamaBG||{},base=window.__yamaBase;
  ['sky','far','mid','near','volcano','npfar','npterr','nphigh','npgorge'].forEach(n=>{const src=emb[n]||(base?base+'bg/'+n+'.webp':null);if(!src)return;const im=new Image();if(!emb[n])im.crossOrigin='anonymous';
    im.onload=()=>{const L=BGL[n];if(!L){BG.imgs[n]=im;return}const w=Math.round(im.width*L.sc),h=Math.round(im.height*L.sc),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);BG.imgs[n]=c};
    im.src=src})}
function farLayers(cx,cy,alt){
  const s=S,lv=M().lv,LV=M().LV;loadBg();
  const dim=1-(s.wx.storm*.25+s.wx.rain*.1+s.wx.ash*.15);
  if(BG.imgs.sky)g.drawImage(BG.imgs.sky,0,0,VW,VH);
  if(BG.imgs.far&&BG.imgs.mid){
    (LV.erupt&&BG.imgs.volcano?['volcano','mid','near']:['far','mid','near']).forEach(n=>{const c=BG.imgs[n];if(!c)return;const L=BGL[n],info=(BGINFO[n]||{sky:150});
      const y=VH*L.y-info.sky*L.sc-cy*L.k,ox=-(((cx*L.pf)%c.width)+c.width)%c.width;
      for(let x=ox;x<VW;x+=c.width)g.drawImage(c,x,y);
      if(y+c.height<VH){g.drawImage(c,0,c.height-2,c.width,2,0,y+c.height,VW,VH-y-c.height)}});
    if(LV.erupt&&!BG.imgs.volcano){/* 噴煙は下の描き方で */}
  }
  else{
  // 遠い山なみ（3段）：遠いほど青白く、上の方ほどかすむ。高い段は、とがった峰だけ雪をかぶる
  const L=[{pf:.03,base:225,amp:130,col:[178,194,210],snow:lv>=3||alt>.4,sl:.62},{pf:.07,base:285,amp:105,col:[146,164,180],snow:lv>=4||alt>.75,sl:.7},{pf:.13,base:345,amp:80,col:[116,134,148],snow:false,sl:0}];
  L.forEach((l,i)=>{const pts=[];for(let x=-12;x<=VW+12;x+=6){const wx=x+cx*l.pf;const n=1-Math.abs(fbm(wx*.0021+i*31,i*7,5));pts.push([x,l.base-l.amp*Math.max(0,n*1.4-.35)-cy*.02*(i+1)])}
    const c=l.col.map(v=>Math.round(v*dim));const top=l.base-l.amp*1.05-cy*.02*(i+1);
    const gr=g.createLinearGradient(0,top,0,l.base+60);gr.addColorStop(0,`rgb(${c.map(v=>Math.round(v*.92))})`);gr.addColorStop(1,`rgb(${c.map(v=>Math.min(255,Math.round(v*1.08+10)))})`);
    g.fillStyle=gr;g.beginPath();g.moveTo(-12,VH+10);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(VW+12,VH+10);g.closePath();g.fill();
    if(l.snow){const line=l.base-l.amp*l.sl-cy*.02*(i+1);g.save();g.clip();
      const sg=g.createLinearGradient(0,line-40,0,line+12);sg.addColorStop(0,'rgba(250,252,255,.95)');sg.addColorStop(1,'rgba(250,252,255,0)');g.fillStyle=sg;g.fillRect(0,top-60,VW,line+12-(top-60));g.restore()}
    if(i===0&&LV.erupt){
      const vx=VW*.72,vy=l.base-l.amp*1.35-cy*.02;
      g.fillStyle=`rgb(${c.map(v=>v-30)})`;g.beginPath();g.moveTo(vx-230,l.base+40);g.lineTo(vx-30,vy);g.lineTo(vx+30,vy);g.lineTo(vx+230,l.base+40);g.fill();
      const t=s.t;for(let k=0;k<3;k++){const ph=(t*.05+k/3)%1;const sc=.6+ph*1.2;g.globalAlpha=(1-ph)*.85;g.drawImage(TEX.plume,vx-110*sc+ph*60,vy-290*sc,220*sc,300*sc)}g.globalAlpha=1;
      g.fillStyle=`rgba(255,120,40,${.35+.25*Math.sin(t*5)})`;g.beginPath();g.ellipse(vx,vy+2,26,6,0,0,7);g.fill()}
  });}
  // 雲
  TEX.clouds.forEach((c,k)=>{const x=((k*420-cx*.03-s.t*(6+k*3))%(VW+500)+VW+500)%(VW+500)-360,y=60+k*45-cy*.02;
    g.globalAlpha=.75-s.wx.storm*.2;if(s.wx.storm>.3||s.wx.rain>.3){g.filter='brightness(0.7)'}g.drawImage(c,x,y);g.filter='none';g.globalAlpha=1});
  if(s.bolt){const b=s.bolt,r=rng(String(b.seed));g.strokeStyle='rgba(255,255,230,.95)';g.lineWidth=2.5;g.beginPath();let x=b.x,y=0;g.moveTo(x,y);while(y<260){x+=(r()-.5)*40;y+=20+r()*20;g.lineTo(x,y)}g.stroke()}
}
function drawSlope(cx,cy){
  const mt=M(),xa=cx-20,xb=cx+VW+20;
  mt.zs.forEach((z,k)=>{if(z.b+120<xa||z.a-120>xb)return;
    const t=TEX[z.off];const last=k===mt.zs.length-1;const x0=Math.max(xa,k?z.a-60:-4000),x1=Math.min(xb,last?xb+4000:z.b+120);
    g.beginPath();
    // 左の境はぎざぎざ（前の地帯にくいこむ）
    const edge=dy=>k?z.a+N2(z.a*.01,dy*.012)*55:xa-60;
    g.moveTo(Math.max(xa-40,edge(0))-cx,ridgeY(edge(0))-cy);
    for(let wx=Math.max(x0,edge(0));wx<=x1;wx+=8)g.lineTo(wx-cx,ridgeY(wx)-cy);
    g.lineTo(x1-cx,VH+40);
    for(let dy=VH+60;dy>=0;dy-=20){const ex=edge(dy);g.lineTo(Math.max(xa-40,ex)-cx,ridgeY(Math.max(xa,ex))-cy+dy)}
    g.closePath();
    if(t){t.p.setTransform(new DOMMatrix().translate(-cx%256-256,-cy%256-256));g.fillStyle=t.p}else g.fillStyle='#888';
    g.fill();
    if(z.rain>.3){g.fillStyle=`rgba(30,45,60,${z.rain*.14})`;g.fill()}
  });
  // 斜面の陰（下ほど暗く）と、稜線のふち
  const ry=ridgeY(S.x)-cy,sh=g.createLinearGradient(0,ry,0,ry+460);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(15,25,35,.42)');
  g.fillStyle=sh;g.beginPath();g.moveTo(-10,VH+20);for(let wx=xa;wx<=xb+8;wx+=8)g.lineTo(wx-cx,ridgeY(wx)-cy);g.lineTo(VW+10,VH+20);g.fill();
  g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=2;g.beginPath();for(let wx=xa;wx<=xb;wx+=8){const y=ridgeY(wx)-cy-3;wx===xa?g.moveTo(wx-cx,y):g.lineTo(wx-cx,y)}g.stroke();
}
function draw(){
  const s=S,mt=M(),now=performance.now(),dt=Math.min(.05,(now-(lastDraw||now))/1000);lastDraw=now;
  const ty=(s.state==='quiz'||s.state==='note'||(s.state==='event'&&s.ev&&s.ev.phase!=='res'))?.74:.5;
  if(s.state!=='fall'){cam.x+=((s.x-VW*.36)-cam.x)*.15;cam.y+=((s.y-VH*ty)-cam.y)*.1}
  else if(s.death==='burst'||s.death==='dusk'||s.death==='strike'&&s.fallT<.6){cam.x+=((s.x-VW*.36)-cam.x)*.05;cam.y+=((s.y-VH*.5)-cam.y)*.05}
  const cx=cam.x,cy=cam.y,alt=Math.min(1,s.x/mt.summit);
  // 空
  const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,`hsl(208,${50+alt*15-s.wx.storm*30}%,${60-alt*16-s.wx.storm*14}%)`);gr.addColorStop(1,'#e3edf3');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  farLayers(cx,cy,alt);
  // 稜線の向こう側の木
  for(const d of mt.deco){if(d.t!=='brush'||d.v>.5)continue;const x=d.x-cx;if(x<-30||x>VW+30)continue;drawTree(x,ridgeY(d.x)-cy+3,d.s*.9,.2)}
  drawSlope(cx,cy);
  // 沢
  for(const st of mt.streams){const x=st.x-cx;if(x<-80||x>VW+80)continue;const y=ridgeY(st.x)-cy;
    const lvl=s.water&&Math.abs(s.water.x-st.x)<80?s.water.level:0;const w=14+lvl*26;
    g.fillStyle=lvl>.3?'#7a6a52':'#5d87a6';g.beginPath();g.moveTo(x-w,y-2);g.lineTo(x+w,y-2);g.lineTo(x+w*.7+8,VH+10);g.lineTo(x-w*.7-8,VH+10);g.fill();
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;for(let j=0;j<6;j++){const yy=y+((s.t*120+j*60)%360);g.beginPath();g.moveTo(x-6,yy);g.lineTo(x+4,yy+14);g.stroke()}
    g.fillStyle='#6b665e';g.beginPath();g.ellipse(x+w+18,y-4,14,8,0,0,7);g.fill()}
  // 斜面のかざり
  for(const d of mt.deco){const x=d.x-cx;if(x<-30||x>VW+30)continue;const y=ridgeY(d.x)+d.d-cy;if(y>VH+30)continue;drawDeco(d,x,y)}
  // 血のあと・亡きがら・標識
  for(const d of s.splats){g.fillStyle=d.c;g.beginPath();g.ellipse(d.x-cx,ridgeY(d.x)+d.d-cy,d.r*1.6,d.r*.55,0,0,7);g.fill()}
  for(const r of s.rem){const x=r.x-cx;if(x<-60||x>VW+60)continue;const y=ridgeY(r.x)+r.d-cy;
    if(R.blood&&r.mark.id){g.fillStyle='rgba(120,10,16,.55)';g.beginPath();g.ellipse(x+4,y+1,22,4,0,0,7);g.fill()}
    g.fillStyle='#4a4f55';g.fillRect(x-4,y-46,3,46);
    g.fillStyle='#fbfaf6';g.strokeStyle='#333';g.lineWidth=1.5;g.fillRect(x-17,y-66,34,24);g.strokeRect(x-17,y-66,34,24);
    if(r.mark.icon>=0&&ICONIMG[r.mark.icon].complete)g.drawImage(ICONIMG[r.mark.icon],x-11,y-65,22,22);else{g.fillStyle='#333';g.font='bold 14px "BIZ UDPGothic",sans-serif';g.textAlign='center';g.fillText('？',x,y-48)}
    if(r.img){g.save();g.translate(x+22,y-8);g.rotate(-1.45);g.drawImage(r.img,-TUNE.playerW/2,-TUNE.playerH/2,TUNE.playerW,TUNE.playerH);g.restore()}
    if(!r.taken){const b=Math.sin(now/300)*3;g.fillStyle='#f2c230';g.strokeStyle='#7a5a00';g.beginPath();g.arc(x+26,y-30+b,7,0,7);g.fill();g.stroke()}
  }
  // トレイル
  const i0=Math.floor((cx-40)/mt.C),i1=Math.ceil((cx+VW+40)/mt.C);
  g.lineCap='round';g.lineJoin='round';
  g.beginPath();for(let i=i0;i<=i1;i+=2){const wx=i*mt.C;const y=ridgeY(wx)-cy+2;i===i0?g.moveTo(wx-cx,y):g.lineTo(wx-cx,y)}
  const zz=zoneAt(s.x);g.strokeStyle='rgba(50,38,26,.55)';g.lineWidth=9;g.stroke();g.strokeStyle=zz.off==='snow'?'#d9d4c8':zz.off==='ash'?'#8b7d70':zz.rain>.3?'#a58457':'#c9a46c';g.lineWidth=5;g.stroke();
  // 崖（岩の壁）と、つかむ岩
  for(const c of mt.cliffs){const x=c.x-cx;if(x<-120||x>VW+120)continue;const yb=ridgeY(c.x-10)-cy,yt=ridgeY(c.x+14)-cy;
    g.save();g.beginPath();g.moveTo(x-78,yb+10);g.lineTo(x-72,yt+14);g.lineTo(x-40,yt-6);g.lineTo(x+10,yt-10);g.lineTo(x+40,yt);g.lineTo(x+44,yb+10);g.closePath();
    TEX.rock.p.setTransform(new DOMMatrix().translate(-cx%256-256,-cy%256-256));g.fillStyle=TEX.rock.p;g.fill();
    const fg=g.createLinearGradient(x-78,0,x+44,0);fg.addColorStop(0,'rgba(255,255,255,.12)');fg.addColorStop(.6,'rgba(30,25,20,.28)');fg.addColorStop(1,'rgba(20,15,10,.5)');g.fillStyle=fg;g.fill();
    g.strokeStyle='rgba(30,25,20,.75)';g.lineWidth=2.5;g.stroke();
    g.strokeStyle='rgba(20,15,10,.35)';g.lineWidth=1.5;for(let j=0;j<4;j++){const xx=x-60+j*28;g.beginPath();g.moveTo(xx,yb);for(let yy=yb;yy>yt+10;yy-=18)g.lineTo(xx+N2(xx*.1,yy*.05)*6,yy);g.stroke()}
    g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-72,yt-4,112,3);g.restore();
    if(c.rope){const tx=x-10,ty=yt-30;g.fillStyle='#444';g.beginPath();g.arc(tx,ty,5,0,7);g.fill();
      const r=S.rp&&S.rp.c===c?S.rp:null;
      if(c.done||(r&&(r.phase==='climb'||r.phase==='rise'))){const hy=r&&r.phase==='rise'?ty+(yb-ty)*(1-Math.min(1,r.rt/.6)):yb;const cl=r&&r.phase==='climb'&&S.state!=='fall';const px=cl?S.x-cx:tx,py=cl?S.y-cy-52:hy;
        g.strokeStyle='#c8541e';g.lineWidth=3;g.beginPath();g.moveTo(tx,ty);g.lineTo(px,py);if(cl){g.quadraticCurveTo(px,py+30,px+(tx-px)*.5,yb+4)}g.stroke()}
      if(r&&r.phase==='throw'){g.strokeStyle='rgba(200,84,30,.8)';g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();g.moveTo(tx,ty);g.lineTo(tx,yb-60);g.stroke();g.setLineDash([])}
      continue}
    const cl=S.mode==='cliff'&&S.cl&&S.cl.c===c?S.cl:null;
    c.holds.forEach((h,i)=>{const hx=x-10+(h.side==='L'?-17:17),hy=yb-i*TUNE.hold-60;if(hy<yt-70)return;
      const next=cl&&cl.i===i,used=c.done||(cl&&i<cl.i);
      if(next){g.fillStyle='rgba(255,230,120,.55)';g.beginPath();g.arc(hx,hy,12+Math.sin(S.t*10)*2,0,7);g.fill()}
      g.fillStyle=h.loose?'#9a5a48':used?'#5b5650':'#8a847b';g.beginPath();g.ellipse(hx,hy,7,5,0,0,7);g.fill();
      if(h.loose){g.strokeStyle='#3b2a22';g.lineWidth=1;g.beginPath();g.moveTo(hx-5,hy-1);g.lineTo(hx+1,hy+2);g.lineTo(hx+5,hy-2);g.stroke()}
      if(cl&&cl.i-1===i&&h.loose){const f=Math.min(1,cl.holdT/1.1);g.strokeStyle='#c0392b';g.lineWidth=3;g.beginPath();g.arc(hx,hy,11,-Math.PI/2,-Math.PI/2+f*6.283);g.stroke()}});
  }
  // 急な斜面・なめらかな岩の目じるし
  for(const q of mt.steeps){const xa=q.a-cx,xb=q.b-cx;if(xb<-40||xa>VW+40)continue;g.strokeStyle='rgba(60,45,30,.6)';g.lineWidth=2;
    for(let wx=q.a+10;wx<q.b;wx+=TUNE.step){const y=ridgeY(wx)-cy;g.beginPath();g.moveTo(wx-cx-5,y+1);g.lineTo(wx-cx+5,y-3);g.stroke()}}
  for(const q of mt.ices){const xa=q.a-cx,xb=q.b-cx;if(xb<-60||xa>VW+260)continue;
    g.fillStyle='rgba(170,215,240,.75)';g.beginPath();g.moveTo(xa,ridgeY(q.a)-cy-1);for(let wx=q.a;wx<=q.b;wx+=8)g.lineTo(wx-cx,ridgeY(wx)-cy-1);
    for(let wx=q.b;wx>=q.a;wx-=8)g.lineTo(wx-cx,ridgeY(wx)-cy+40+N2(wx*.02,1)*10);g.fill();g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();
    for(let wx=q.a+20;wx<q.b;wx+=60){g.moveTo(wx-cx,ridgeY(wx)-cy+8);g.lineTo(wx-cx+18,ridgeY(wx+18)-cy+5)}g.stroke();
  }
  for(const sg of mt.signs){const sx=sg.x-cx;if(sx<-90||sx>VW+90)continue;const sy=ridgeY(sg.x)-cy;g.fillStyle='#5b4632';g.fillRect(sx-2,sy-44,4,44);
    g.fillStyle='#fbfaf6';g.strokeStyle='#333';g.lineWidth=1.5;g.fillRect(sx-62,sy-78,124,36);g.strokeRect(sx-62,sy-78,124,36);
    g.fillStyle='#222';g.font='bold 12px "BIZ UDPGothic",sans-serif';g.textAlign='center';g.fillText(sg.t[0],sx,sy-63);g.font='11px "BIZ UDPGothic",sans-serif';g.fillText(sg.t[1],sx,sy-49)}
  for(const q of mt.slabs){const xa=q.a-cx,xb=q.b-cx;if(xb<-40||xa>VW+40)continue;g.fillStyle='rgba(150,140,128,.9)';g.beginPath();g.moveTo(xa,ridgeY(q.a)-cy+2);
    for(let wx=q.a;wx<=q.b;wx+=8)g.lineTo(wx-cx,ridgeY(wx)-cy-5);g.lineTo(xb,ridgeY(q.b)-cy+14);g.lineTo(xa,ridgeY(q.a)-cy+14);g.fill()}
  // 岩の段・倒木・下りの段・ひび・クレバス
  for(const o of mt.obs){const x=o.x-cx;if(x<-80||x>VW+80)continue;
    if(o.type==='log'){const y=ridgeY(o.x+o.w/2)-cy;g.save();g.translate(x+o.w/2,y-7);g.rotate(-.06);g.fillStyle='#6b4a2c';g.beginPath();g.roundRect(-o.w,-7,o.w*2,14,6);g.fill();g.fillStyle='#caa478';g.beginPath();g.ellipse(o.w,0,4,7,0,0,7);g.fill();g.strokeStyle='rgba(40,25,15,.5)';g.lineWidth=1;g.beginPath();g.moveTo(-o.w+4,-2);g.lineTo(o.w-6,-3);g.stroke();g.restore()}
    else if(o.type==='step'){const yb=ridgeY(o.x-6)-cy,yt=ridgeY(o.x+8)-cy;   // 岩の段：手前に大きな岩を置く
      g.fillStyle='#6f6a62';g.beginPath();g.moveTo(x-26,yb+3);g.lineTo(x-20,yt+6);g.lineTo(x-8,yt-4);g.lineTo(x+12,yt-2);g.lineTo(x+22,yt+4);g.lineTo(x+24,yb+4);g.closePath();g.fill();
      g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x-20,yt+6);g.lineTo(x-8,yt-4);g.lineTo(x-2,yt+8);g.lineTo(x-14,(yt+yb)/2);g.fill();
      g.strokeStyle='rgba(30,25,20,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-4,yt+4);g.lineTo(x-8,(yt+yb)/2);g.lineTo(x-2,yb);g.stroke()}
    else if(o.type==='down'){const y=ridgeY(o.x+6)-cy;g.fillStyle='#77726a';g.beginPath();g.moveTo(x-14,y-o.h-2);g.lineTo(x+2,y-o.h);g.lineTo(x+8,y+2);g.lineTo(x-14,y+4);g.fill()}
    else if(o.type==='crack'){const y=ridgeY(o.x+o.w/2)-cy;g.strokeStyle='#3b342c';g.lineWidth=2;g.beginPath();g.moveTo(x,y+1);g.lineTo(x+10,y+5);g.lineTo(x+18,y);g.lineTo(x+28,y+6);g.lineTo(x+o.w,y+1);g.moveTo(x+14,y+2);g.lineTo(x+12,y+10);g.stroke()}
    else if(o.type==='crev'){const ya=ridgeY(o.x)-cy,yb=ridgeY(o.x+o.w)-cy;   // クレバス：雪のさけ目と、うすい雪の橋
      g.fillStyle='#1d3346';g.beginPath();g.moveTo(x,ya+2);g.lineTo(x+o.w,yb+2);g.lineTo(x+o.w*.7,yb+160);g.lineTo(x+o.w*.3,ya+160);g.fill();
      const gr=g.createLinearGradient(0,ya,0,ya+160);gr.addColorStop(0,'rgba(120,180,220,.8)');gr.addColorStop(1,'rgba(10,20,40,0)');g.fillStyle=gr;g.fillRect(x+4,Math.min(ya,yb)+4,o.w-8,150);
      const br=S.bridgeT&&s.x>o.x&&s.x<o.x+o.w?S.bridgeT/1.2:0;g.fillStyle=`rgba(245,249,252,${.95-br*.4})`;g.beginPath();g.moveTo(x-4,ya-2);g.lineTo(x+o.w+4,yb-2);g.lineTo(x+o.w+4,yb+5);g.quadraticCurveTo(x+o.w/2,(ya+yb)/2+12+br*8,x-4,ya+5);g.fill()}
  }
  // 落ちてくる石の影と石
  for(const f of s.falling){const x=f.tx-cx,y=ridgeY(f.tx)-cy;if(x<-40||x>VW+40)continue;const k=Math.min(1,f.t/f.dur);
    if(!f.land){g.fillStyle=`rgba(20,15,10,${.15+.4*k})`;g.beginPath();g.ellipse(x,y+1,6+16*k,3+3*k,0,0,7);g.fill();
      if(k>.55){const ry=y-300*(1-(k-.55)/.45)**1.2;g.save();g.translate(x,ry);g.rotate(s.t*8);if(f.hot){g.fillStyle='rgba(255,120,40,.4)';g.beginPath();g.arc(0,0,f.r*1.8,0,7);g.fill()}
        g.fillStyle=f.hot?'#3a2a24':'#6d675f';g.beginPath();g.moveTo(-f.r,0);g.lineTo(-f.r*.4,-f.r);g.lineTo(f.r*.7,-f.r*.7);g.lineTo(f.r,f.r*.3);g.lineTo(0,f.r);g.fill();g.restore()}}
    else{const tt=s.t-f.land;g.fillStyle=f.hot?'#3a2a24':'#6d675f';g.beginPath();g.arc(x-tt*40,y+tt*120,f.r*.8,0,7);g.fill();g.fillStyle=`rgba(150,135,115,${Math.max(0,.6-tt*.5)})`;g.beginPath();g.arc(x,y-4,10+tt*30,0,7);g.fill()}}
  // 雪崩
  if(s.aval){const k=s.aval.t,fx=s.x+380-k*420-cx,base=ridgeY(s.x)-cy;g.fillStyle='rgba(246,249,252,.95)';g.beginPath();g.moveTo(VW+40,base-260);
    for(let j=0;j<=12;j++){const yy=base-260+j*40,xx=fx+N2(j*.7,k*3)*30+j*10;g.lineTo(xx,yy)}g.lineTo(VW+40,base+260);g.fill();
    g.fillStyle='rgba(255,255,255,.6)';for(let j=0;j<14;j++){g.beginPath();g.arc(fx+N2(j,k*4)*40,base-200+j*30,10+Math.abs(N2(j*2,k))*18,0,7);g.fill()}}
  // 風
  for(const gu of s.gusts){const a=Math.min(1,gu.t/.3)*Math.min(1,(gu.dur-gu.t)/.3);g.strokeStyle=`rgba(255,255,255,${.75*a})`;g.lineWidth=gu.big?3:2;
    for(let j=0;j<(gu.big?9:5);j++){const o=((gu.t*700+j*97)%(VW+300));const yy=ridgeY(s.x)-cy-90+j*16;g.beginPath();g.moveTo(VW-o+40,yy);g.lineTo(VW-o-60,yy+4);g.stroke()}}
  // くずれる足場の小石
  if(s.ev&&s.ev.type==='crumble'&&s.state!=='fall'){const e=s.ev,x0=e.x0-cx,y0=ridgeY(e.x0)-cy;g.fillStyle='#6f675d';
    for(let j=0;j<7;j++){const f=((e.t*.8+j*.13)%1);g.beginPath();g.ellipse(x0-14+j*5,y0+4+f*70,2.5+j%3,2,0,0,7);g.fill()}
    g.strokeStyle='#3b342c';g.lineWidth=2;g.beginPath();g.moveTo(x0-22,y0+1);g.lineTo(x0-6,y0+8);g.lineTo(x0+6,y0+1);g.lineTo(x0+20,y0+7);g.stroke()}
  // 落雷の前ぶれ：近くの岩に落ちる
  if(s.ev&&s.ev.type==='lightning'&&s.ev.phase==='pre'&&s.ev.t<.25){const x=s.x-cx+120,y=ridgeY(s.x+120)-cy;g.strokeStyle='#fffbe0';g.lineWidth=4;g.beginPath();let yy=-10,xx=x+30;g.moveTo(xx,yy);while(yy<y){xx+=(Math.random()-.5)*30;yy+=24;g.lineTo(xx,Math.min(yy,y))}g.stroke()}
  // 登山者
  if(s.state!=='fall'&&!(s.state==='done'&&s.fellBy)){
    if(s.mode==='cliff'||(s.mode==='scr'&&s.sc&&s.sc.o.type==='step')||s.mode==='rope'&&s.rp&&s.rp.phase==='climb'||(s.ev&&['handslip','loose','swing'].includes(s.ev.type)&&s.state!=='fall'))drawBack(s,s.x-cx,s.y-cy);
    else if(s.hide>0){ // 稜線の反対側に体を半分かくし、上半身だけを出す
      g.save();g.beginPath();g.moveTo(s.x-cx-80,-10);g.lineTo(s.x-cx+80,-10);for(let wx=s.x+80;wx>=s.x-80;wx-=8)g.lineTo(wx-cx,ridgeY(wx)-cy-2);g.closePath();g.clip();
      drawClimber(s,s.x-cx,s.y-cy+TUNE.playerH*.38*s.hide);g.restore()}
    else drawClimber(s,s.x-cx,s.y-cy);
    if(s.axe){const x=s.x-cx+16,y=s.y-cy-24;g.strokeStyle='#555';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y+26);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(x+6,y+24);g.lineTo(x+22,y+28);g.stroke()}
  }
  // 滑落：はじけ飛ぶ以外は、姿のまま動かす
  if(s.state==='fall'||(s.state==='done'&&s.fellBy)){
    if(s.death&&s.death!=='burst'&&s.body){const b=s.body;g.save();g.globalAlpha=b.alpha;g.translate(b.x-cx,b.y-cy-TUNE.playerH*.5);g.rotate(b.a);g.scale(b.sc,b.sc);
      if(s.death==='strike'&&s.fallT<.6)g.filter='brightness(0.35)';
      if(s.death==='dusk'){g.translate(0,TUNE.playerH*.5);drawClimber(s,0,0)}else if(avatarImg)g.drawImage(avatarImg,-TUNE.playerW/2,-TUNE.playerH/2,TUNE.playerW,TUNE.playerH);
      g.filter='none';g.restore()}
  }
  if(s.water&&(s.state==='fall'&&s.death==='swept')){const b=s.body;g.fillStyle='rgba(120,100,70,.55)';g.beginPath();g.ellipse(b.x-cx,b.y-cy,34,12,0,0,7);g.fill()}
  for(const d of s.dust){g.fillStyle=d.c+Math.max(0,d.life/d.max*.8)+')';g.beginPath();g.arc(d.x-cx,d.y-cy,d.r,0,7);g.fill()}
  // 落石・噴石
  for(const r of s.rocks){if(r.px==null)continue;g.save();g.translate(r.px-cx,r.py-cy);g.rotate(r.a);
    if(r.hot){g.fillStyle='rgba(255,120,40,.35)';g.beginPath();g.arc(0,0,r.r*1.8,0,7);g.fill()}
    g.fillStyle=r.hot?'#3a2a24':'#6d675f';g.beginPath();g.moveTo(-r.r,0);g.lineTo(-r.r*.4,-r.r);g.lineTo(r.r*.7,-r.r*.7);g.lineTo(r.r,r.r*.3);g.lineTo(0,r.r);g.closePath();g.fill();
    if(r.hot){g.strokeStyle='#ff8a3a';g.lineWidth=1.5;g.stroke()}g.restore()}
  // はじけたパーツ
  if(s.parts.length){const RIM={0:[0,.5,.55],1:[0,-.5,.5],2:[.5,0,.35],3:[-.5,0,.35],4:[0,-.5,.5]};
    for(const p of s.parts){g.save();g.translate(p.x-cx,p.y-cy);g.rotate(p.a);g.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);
      if(R.blood&&RIM[p.k]){const [ox,oy,rw]=RIM[p.k];g.fillStyle='#a3101a';g.beginPath();
        if(ox)g.ellipse(ox*p.w,0,2.2,p.h*rw,0,0,7);else g.ellipse(0,oy*p.h,p.w*rw,2.2,0,0,7);g.fill()}
      g.restore()}}
  for(const d of s.drops){if(d.dead)continue;g.fillStyle=d.c;g.globalAlpha=d.blood?1:Math.max(0,d.life/1.4);g.beginPath();g.arc(d.x-cx,d.y-cy,d.r,0,7);g.fill();g.globalAlpha=1}
  // 頂上
  {const x=mt.summit-cx,y=ridgeY(mt.summit)-cy;g.fillStyle='#333';g.fillRect(x,y-90,4,90);g.fillStyle='#d23';g.fillRect(x+4,y-90,40,26);g.font='bold 16px "BIZ UDPGothic",sans-serif';g.fillStyle='#222';g.textAlign='center';g.fillText('頂上',x+24,y-98)}
  drawPrompt(s,s.x-cx,s.y-cy);
  drawWeather(dt);
  if(s.breath>20){const v=g.createRadialGradient(VW/2,VH/2,VH*.25,VW/2,VH/2,VH*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(10,10,20,${(s.breath-20)/80*.75})`);g.fillStyle=v;g.fillRect(0,0,VW,VH)}
  drawHud();
  drawMarkBubbles(s,cx,cy);
  if(s.bag)drawBag(s);
}
function drawHud(){
  const s=S,left=Math.max(0,s.limit-s.t),z=zoneAt(s.x);
  g.fillStyle='#fbfaf6e6';g.fillRect(10,10,470,88);g.strokeStyle='#333';g.lineWidth=1.5;g.strokeRect(10,10,470,88);
  {const st=s.stam/TUNE.st.max;g.fillStyle='#222';g.font='13px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillText('スタミナ',22,90);g.fillStyle='#ddd';g.fillRect(80,79,260,12);g.fillStyle=st>.3?'#2f7a4b':st>0?'#c8541e':'#b3261e';g.fillRect(80,79,260*st,12);g.strokeStyle='#333';g.lineWidth=1;g.strokeRect(80,79,260,12);
   g.fillStyle=s.dashing?'#c8541e':'#666';g.fillText(s.stam<=0?'へとへと':s.dashing?'ダッシュ中':'',350,90)}
  g.font='bold 20px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillStyle=left<30?'#b3261e':'#222';
  g.fillText(`のこり ${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,22,37);
  g.fillStyle='#222';g.fillText(z.name,160,37);
  g.font='14px "BIZ UDPGothic",sans-serif';g.fillStyle='#444';g.fillText(`レベル${M().lv}`,310,36);
  g.font='13px "BIZ UDPGothic",sans-serif';g.fillStyle='#444';g.fillText(`リュック（I）　手：${s.eq.rope?'ロープ':'なし'}　足：${s.eq.cramp?'アイゼン':'くつ'}　酸素：${s.eq.oxy?'マスク ':''}${Math.round(s.oxy)}％`,22,68);
  if(s.breath>1){g.fillStyle='#ddd';g.fillRect(372,20,96,10);g.fillStyle=s.breath>70?'#b3261e':'#c8541e';g.fillRect(372,20,96*s.breath/100,10);g.strokeStyle='#333';g.lineWidth=1;g.strokeRect(372,20,96,10);g.fillStyle='#222';g.font='11px "BIZ UDPGothic",sans-serif';g.fillText('息苦しさ',372,44)}
  if(s.charm){g.fillStyle='#f2c230';g.strokeStyle='#7a5a00';g.beginPath();g.arc(385,30,9,0,7);g.fill();g.stroke();g.fillStyle='#222';g.font='15px "BIZ UDPGothic",sans-serif';g.fillText('お守り',399,36)}
  if(s.d>0&&s.state==='run'){const t=TUNE.terrain[z.off];
    g.fillStyle='#fbfaf6e6';g.fillRect(10,102,470,30);g.strokeRect(10,102,470,30);g.fillStyle='#222';g.font='16px "BIZ UDPGothic",sans-serif';g.fillText(`トレイルの外：${t.name}（速さ ${Math.round(t.mul*10)}割）　↑でトレイルにもどる`,20,123)}
  const hx=VW-26,top=70,bot=VH-70,mt=M();g.fillStyle='#fbfaf6cc';g.fillRect(hx-8,top-6,16,bot-top+12);g.strokeStyle='#333';g.strokeRect(hx-8,top-6,16,bot-top+12);
  mt.zs.forEach(z=>{const yy=bot-(z.a/mt.summit)*(bot-top);g.fillStyle='#555';g.fillRect(hx-6,yy-1,12,2)});
  const py=bot-(Math.min(s.x,mt.summit)/mt.summit)*(bot-top);g.fillStyle='#222';g.beginPath();g.arc(hx,py,6,0,7);g.fill();
}

/* ===== うしろ向きの姿（崖を登るとき）。ソーシャルトレイルから背面の部品が届くまでは、正面の絵の色を使って描く ===== */
let BACK=null;
function makeBack(){
  if(!avatarImg)return;const x=avatarImg.getContext('2d');
  const at=(u,v)=>{try{const d=x.getImageData(u*2,v*2,1,1).data;return d[3]<40?null:`rgb(${d[0]},${d[1]},${d[2]})`}catch(e){return null}};
  BACK={hat:at(50,10)||'#555',jacket:at(40,80)||'#c33',pack:at(24,64)||at(76,64)||'#7a5230',skin:at(50,50)||'#f0c8a8',pants:at(42,104)||'#3b4650',boot:at(40,113)||'#5a3b25',hair:'#3a2a20'};
}
function drawBack(s,x,y){
  if(rigBack(s,x,y))return;
  if(!BACK)makeBack();const B=BACK||{};const sc=TUNE.playerH/120;
  const cl=s.cl,up=cl?cl.hand:null,an=cl?cl.anim:0;
  g.save();g.translate(x,y);g.scale(sc,sc);g.translate(-50,-120);
  const lUp=up==='LH',rUp=up==='RH';
  // 脚
  g.fillStyle=B.pants;g.fillRect(37,96-(rUp?6:0),11,14);g.fillRect(52,96-(lUp?6:0),11,14);
  g.fillStyle=B.boot;g.fillRect(34,109-(rUp?6:0),16,7);g.fillRect(50,109-(lUp?6:0),16,7);
  // 胴とザック
  g.fillStyle=B.jacket;g.beginPath();g.roundRect(27,58,46,44,8);g.fill();
  g.fillStyle=B.pack;g.beginPath();g.roundRect(31,54,38,40,7);g.fill();g.fillStyle='rgba(0,0,0,.18)';g.fillRect(31,54,38,8);
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();g.moveTo(36,66);g.lineTo(64,66);g.stroke();
  // うで（上げている手が、いまつかんでいる岩）
  const arm=(sx,up,dir)=>{const ex=up?sx+dir*8:sx+dir*10,ey=up?20-an*6:84;g.strokeStyle=B.jacket;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(sx,64);g.lineTo(ex,ey);g.stroke();
    g.fillStyle=B.skin;g.beginPath();g.arc(ex,ey,5.5,0,7);g.fill()};
  if(cl){arm(30,!rUp,-1);arm(70,!lUp,1);if(!up){arm(30,true,-1);arm(70,false,1)}}else{arm(30,true,-1);arm(70,true,1)}
  // 頭（うしろから見た髪と帽子）
  g.fillStyle=B.hair;g.beginPath();g.arc(50,38,22,0,7);g.fill();
  g.fillStyle=B.hat;g.beginPath();g.moveTo(25,37);g.quadraticCurveTo(25,7,50,7);g.quadraticCurveTo(75,7,75,37);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=1.4;g.stroke();
  g.restore();
}
function drawPrompt(s,x,y){
  if(s.state!=='run')return;
  const nm={LH:'左手（F）',RH:'右手（J）',LF:'左足（D）',RF:'右足（K）',IT:'道具を使う（E）',BAG:'リュック（I）'};
  let keys=null,need=[],title='';
  if(s.mode==='rope'&&s.rp){const r=s.rp;
    if(r.phase==='throw'||r.phase==='miss'){
      if(!s.eq.rope){title='① リュック（I）を開いて、1 でロープを出す';keys=['BAG']}
      else{const gx=VW/2,gy=VH-112;g.fillStyle='rgba(251,250,246,.9)';g.beginPath();g.arc(gx,gy,58,Math.PI,2*Math.PI);g.fill();
        g.strokeStyle='#bbb';g.lineWidth=10;g.beginPath();g.arc(gx,gy,48,-Math.PI/2-1.1,-Math.PI/2+1.1);g.stroke();
        g.strokeStyle='#2f7a4b';g.beginPath();g.arc(gx,gy,48,-Math.PI/2+.3-.17,-Math.PI/2+.3+.17);g.stroke();
        if(r.phase==='throw'){const a2=-Math.PI/2+r.ang;g.strokeStyle='#c8541e';g.lineWidth=4;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx+Math.cos(a2)*56,gy+Math.sin(a2)*56);g.stroke()}
        keys=['IT'];title='② 矢印が緑に来たときに E でロープを投げる'}}
    else if(r.phase==='climb'){keys=['LH','RH'];title='③ 左手（F）と右手（J）を交互に押して登る　④ 揺れたら ← → で、印を緑の中にもどす';
      const gx=VW/2,gy=VH-100;g.fillStyle='rgba(251,250,246,.93)';g.beginPath();g.roundRect(gx-140,gy-22,280,30,6);g.fill();
      g.fillStyle='rgba(47,122,75,.55)';const gw=240*.42/.78;g.fillRect(gx-gw/2,gy-14,gw,14);g.strokeStyle='#333';g.lineWidth=1;g.strokeRect(gx-120,gy-14,240,14);
      g.fillStyle='#c8541e';g.fillRect(gx+r.th/.78*120-3,gy-18,6,22);g.fillStyle='#222';g.font='11px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillText('揺れ',gx-136,gy-3)}}
  else if(s.mode==='scr'&&s.sc){const sc=s.sc,seq=sc.o.seq,bw=112,gap=8,W=seq.length*bw+(seq.length-1)*gap,x0=VW/2-W/2,y0=VH-66;
    const tt=sc.o.type==='log'?'出ている足の順に押して、またぐ':'出ている手と足の順に押して、岩を乗りこえる'+(zoneAt(sc.o.x).exposed?'（まちがえると滑落の危険）':'');
    g.font='14px "BIZ UDPGothic",sans-serif';g.textAlign='center';g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=3;g.fillStyle='#fff';g.strokeText(tt,VW/2,y0-8);g.fillText(tt,VW/2,y0-8);
    seq.forEach((k,i)=>{const bx=x0+i*(bw+gap),done=i<sc.i,cur=i===sc.i;g.fillStyle=done?'#cfd8cf':cur?'#fff2c8':'rgba(251,250,246,.93)';g.strokeStyle=cur?'#c8541e':'#333';g.lineWidth=cur?3:1.5;
      g.beginPath();g.roundRect(bx,y0,bw,44,8);g.fill();g.stroke();g.fillStyle=done?'#777':'#222';g.font='bold 16px "BIZ UDPGothic",sans-serif';g.fillText(`${'①②③④'[i]} ${nm[k]}`,bx+bw/2,y0+28)});
    return}
  else if(s.mode==='rest'){title=`休けい中（あと ${Math.ceil(s.restT)} 秒）`}
  else if(s.mode==='equip'){title=(s.eq[s.eqItem.id]?s.eqItem.name+'をしまっています':s.eqItem.name+'を出しています')}
  else if(s.mode==='cliff'&&s.cl){keys=['LH','RH'];title='岩のある側の手を出す'}
  else if(s.mode==='steep'&&s.st){keys=['LF','RF'];title='左右の足を交互に'}
  else if(s.mode==='slab'&&s.sb){keys=['LH','RH','LF','RF'];need=PAIRS[s.sb.q.seq[Math.min(s.sb.i,s.sb.q.seq.length-1)]];title='光っている手と足を同時に';
    const t=`${nm[need[0]]}＋${nm[need[1]]}`;g.font='bold 22px "BIZ UDPGothic",sans-serif';const w=g.measureText(t).width+24;g.fillStyle='#fff8dc';g.strokeStyle='#333';g.lineWidth=2;
    g.beginPath();g.roundRect(x-w/2,y-118,w,34,8);g.fill();g.stroke();g.fillStyle='#222';g.textAlign='center';g.fillText(t,x,y-94)}
  if(!keys&&title){g.font='bold 18px "BIZ UDPGothic",sans-serif';const w=g.measureText(title).width+30;g.fillStyle='rgba(251,250,246,.93)';g.strokeStyle='#333';g.lineWidth=1.5;g.beginPath();g.roundRect(VW/2-w/2,VH-58,w,38,8);g.fill();g.stroke();g.fillStyle='#222';g.textAlign='center';g.fillText(title,VW/2,VH-33);return}
  if(keys){const bw=(keys[0]==='IT'||keys[0]==='BAG')?170:118,gap=10,W=keys.length*bw+(keys.length-1)*gap,x0=VW/2-W/2,y0=VH-66;
    g.font='14px "BIZ UDPGothic",sans-serif';g.fillStyle='#fff';g.textAlign='center';g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=3;g.strokeText(title,VW/2,y0-8);g.fillText(title,VW/2,y0-8);
    keys.forEach((k,i)=>{const bx=x0+i*(bw+gap),lit=s.keyFlash&&s.t-(s.keyFlash[k]||-9)<.25,nd=need.includes(k);
      g.fillStyle=lit?'#f2c230':nd?'#fff2c8':'rgba(251,250,246,.93)';g.strokeStyle=nd?'#c8541e':'#333';g.lineWidth=nd?3:1.5;
      g.beginPath();g.roundRect(bx,y0,bw,44,8);g.fill();g.stroke();g.fillStyle='#222';g.font='bold 18px "BIZ UDPGothic",sans-serif';g.fillText(nm[k],bx+bw/2,y0+29)});
    return}
  let t='';
  if(s.gust&&s.gust.t<s.gust.warn+s.gust.dur){t=s.gust.t<s.gust.warn?'風が来ます　↓でかがむ':'↓を押し続ける'}
  if(!t)return;
  g.font='bold 18px "BIZ UDPGothic",sans-serif';const w=g.measureText(t).width+30;g.fillStyle='rgba(251,250,246,.93)';g.strokeStyle='#333';g.lineWidth=1.5;
  g.beginPath();g.roundRect(VW/2-w/2,VH-58,w,38,8);g.fill();g.stroke();g.fillStyle='#222';g.textAlign='center';g.fillText(t,VW/2,VH-33);
}

/* ===== リュック（I） ===== */
function drawBag(s){
  const x0=VW-360,y0=110,w=320,h=60+TUNE.items.length*46;
  g.fillStyle='rgba(251,250,246,.97)';g.strokeStyle='#333';g.lineWidth=2;g.beginPath();g.roundRect(x0,y0,w,h,10);g.fill();g.stroke();
  g.fillStyle='#222';g.textAlign='left';g.font='bold 17px "BIZ UDPGothic",sans-serif';g.fillText('リュック　（I で閉じる）',x0+16,y0+28);
  g.font='12px "BIZ UDPGothic",sans-serif';g.fillStyle='#555';g.fillText('開いている間は進めません。番号のキーで出す・しまう。',x0+16,y0+47);
  TUNE.items.forEach((it,i)=>{const y=y0+58+i*46,on=s.eq[it.id];g.fillStyle=on?'#fff2c8':'#fff';g.strokeStyle=on?'#c8541e':'#999';g.lineWidth=on?2.5:1;g.beginPath();g.roundRect(x0+12,y,w-24,38,7);g.fill();g.stroke();
    g.fillStyle='#222';g.font='bold 16px "BIZ UDPGothic",sans-serif';g.fillText(`${i+1}　${it.name}`,x0+24,y+25);g.font='13px "BIZ UDPGothic",sans-serif';
    g.textAlign='right';g.fillText(it.id==='food'?(s.food>0?it.slot:'食べた'):on?'しまう':it.slot+(it.id==='oxy'?`（${Math.round(s.oxy)}％）`:''),x0+w-24,y+25);g.textAlign='left'});
}

/* ===== ほかの登山者が残した標識の文（いつもいちばん手前に出す） ===== */
function drawMarkBubbles(s,cx,cy){
  const placed=[];g.font='14px "BIZ UDPGothic",sans-serif';g.textAlign='center';
  for(const r of s.rem){if(!r.mark.phraseId)continue;const x=r.x-cx;if(x<-80||x>VW+80)continue;
    const t=phrase(r.mark.phraseId);if(!t)continue;const w=g.measureText(t).width+44,h=26;
    let bx=Math.max(w/2+6,Math.min(VW-w/2-40,x)),by=Math.max(96,Math.min(VH-70,ridgeY(r.x)+r.d-cy-84));
    for(const p of placed){if(Math.abs(p.x-bx)<(p.w+w)/2+4&&Math.abs(p.y-by)<h+4)by=p.y-h-6}
    placed.push({x:bx,y:by,w});
    const sy=ridgeY(r.x)+r.d-cy-66;
    g.strokeStyle='rgba(40,40,40,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by+h/2);g.lineTo(x,Math.max(by+h/2,sy));g.stroke();
    g.fillStyle='rgba(251,250,246,.97)';g.strokeStyle='#333';g.lineWidth=1.5;g.beginPath();g.roundRect(bx-w/2,by-h/2,w,h,7);g.fill();g.stroke();
    if(r.mark.icon>=0&&ICONIMG[r.mark.icon]&&ICONIMG[r.mark.icon].complete)g.drawImage(ICONIMG[r.mark.icon],bx-w/2+5,by-9,18,18);
    g.fillStyle='#222';g.fillText(t,bx+10,by+5)}
}
