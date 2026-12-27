/* ===== 山の「描画」：バトルシップコマンダーの艦内の絵と同じ、黒いふちの線と平らな色で山をかく =====
   写真の山は、設定の「山の絵」で「写真」をえらぶともどせる（LOOK.v＝'flat'・'photo'）。
   色は下の表 FP（地帯ごと）を書きかえる。動かない物は draw.js の下書き（bakeTile）に一度だけかくので、細かくかいても重くならない。 */
const LOOK={v:'flat'};try{const v=localStorage.getItem('tr_look');if(v==='photo'||v==='flat')LOOK.v=v}catch(e){}
function setLook(v){LOOK.v=v;try{localStorage.setItem('tr_look',v)}catch(e){}FBG.key='';loadAssets.done=0;if(C)buildScenery();else loadAssets()}
const isFlat=()=>LOOK.v==='flat'||!!NV;   // 世界の山は、いつも「描画」の絵
const FI='#1d2328',FIA=a=>`rgba(24,29,34,${a})`;   // ふちの線の色
// m＝山はだ、s＝山はだの影、l＝山はだの明るい所、top＝道の上の面、cap＝道のふちの草・雪、capd＝その影、soil・soil2＝道の下の土・岩とその影、stone＝土の中の石
const FP={forest:{m:'#7f9668',s:'#6c8357',l:'#93a97a',top:'#d3ab74',cap:'#7fae4e',capd:'#5b8636',soil:'#8a6645',soil2:'#6b4c32',stone:'#a5815c'},
  rock:{m:'#a99a84',s:'#94846d',l:'#bdaf99',top:'#f0dcb0',cap:'#cdb489',capd:'#9d8763',soil:'#8d7961',soil2:'#6d5b48',stone:'#a8947a'},
  scree:{m:'#b7b0a4',s:'#a39b8e',l:'#c9c3b8',top:'#efe6d4',cap:'#c9bfae',capd:'#9f9585',soil:'#7d7469',soil2:'#5d564e',stone:'#a0978a'},
  snow:{m:'#d3e0ea',s:'#b4c8d8',l:'#eaf2f8',top:'#ffffff',cap:'#f6fbff',capd:'#b7d0e3',soil:'#8794a1',soil2:'#66727f',stone:'#a5b2be'},
  ridge:{m:'#b3a593',s:'#9d8f7d',l:'#c6bbac',top:'#efe2c8',cap:'#bdb09d',capd:'#968a78',soil:'#837869',soil2:'#625a4f',stone:'#a09483'},
  meadow:{m:'#a3aa6c',s:'#8d9459',l:'#b7bd80',top:'#d9bd86',cap:'#a4b558',capd:'#7c8c3e',soil:'#86694a',soil2:'#674f37',stone:'#a08a68'},
  sand:{m:'#9b7a69',s:'#866655',l:'#b08f7d',top:'#c9a08a',cap:'#a67f6c',capd:'#7c5b4b',soil:'#7a5a4b',soil2:'#573f34',stone:'#94715f'},
  glac:{m:'#d6e6f1',s:'#b0cde0',l:'#eef6fb',top:'#ffffff',cap:'#f2f9fd',capd:'#a9cfe6',soil:'#8fbdd9',soil2:'#5c93b9',stone:'#b9d9ea'}};
/* 山ごとの山はだの色：山の表の pal（r 岩・s 砂れき・m 草原の色）から、岩場・ガレ場・草原・火山の砂の色をつくる */
const FP0=JSON.parse(JSON.stringify(FP));
function flPal(){for(const k in FP0)Object.assign(FP[k],FP0[k]);if(!NV)return;flPal2(NV.m.pal);vgPal()}
function flPal2(P){if(!P)return;const c=(a,f,w)=>'#'+a.map(v=>Math.round(wCl(v*f+(w||0),0,255)).toString(16).padStart(2,'0')).join('');
  const set=(k,a,o)=>{if(!a)return;Object.assign(FP[k],{m:c(a,.92,14),s:c(a,.8,8),l:c(a,1.03,24),soil:c(a,.66,4),soil2:c(a,.47,2),stone:c(a,.86,12),cap:c(a,1,18),capd:c(a,.76,4),top:c(a,.55,128)},o||{})};
  set('rock',P.r);set('ridge',P.r);if(P.s){set('scree',P.s);set('sand',P.s,{top:c(P.s,.8,60)})}if(P.m)set('meadow',P.m,{soil:FP0.meadow.soil,soil2:FP0.meadow.soil2,top:c(P.m,.5,120)})}
const fpz=(p,y)=>C.cuts?p.zk:fz(y);   // 道の見た目の地帯（世界の山では、道のようすで決まっている）
const fz=y=>{const z=zoneAt(y);return z==='ridge'&&C.snow?'snow':z},fsn=y=>fz(y)==='snow';
const fPoly=(a,f,s,w)=>{G.beginPath();a.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();if(f){G.fillStyle=f;G.fill()}if(s){G.strokeStyle=s;G.lineWidth=w||1.4;G.stroke()}};
const h2=(a,b)=>hh(a*1.713+b*7.391+.37);
/* ---- 遠くの景色：遠・中・近の3枚と、空・雲（一度だけかいて、横へずらしてならべる） ---- */
const FBG={key:'',L:[],sky:null,cl:[]};
const FBGC=[{pf:.035,ky:.05,y:.56,c:['#b3c9d8','#9db7ca','#f4f8fb','#dbe7ef'],amp:150,n:9},{pf:.075,ky:.085,y:.70,c:['#8fae b0','#7a9a9f','#e9f1f4','#c9dbe2'],amp:120,n:8},{pf:.14,ky:.13,y:.86,c:['#6d9079','#597c67','#86a78d','#4b6c58'],amp:80,n:7}];
FBGC[1].c[0]='#8faeb4';
function fbgBuild(){const gray=LV.sky||0,key=[C.seed,KS.toFixed(3),gray,LV.blizzard|0].join();if(FBG.key===key)return;FBG.key=key;FBG.L=[];const k=KS,mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const x=c.getContext('2d');x.scale(k,k);x.lineJoin='round';return[c,x]};
  const mix=(c,q,t)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),a=p(c),b=p(q);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join()})`},gz=c=>mix(c,LV.blizzard?'#dfe6ec':'#7f8d98',LV.blizzard?.55:Math.min(.7,gray*1.35));
  {const [c,x]=mk(8,LH+400),g2=x.createLinearGradient(0,0,0,LH);[['#5fa3cf',0],['#8cc2df',.35],['#c4e0ea',.68],['#eef3e6',1]].forEach(q=>g2.addColorStop(q[1],gz(q[0])));x.fillStyle=g2;x.fillRect(0,0,8,LH+400);FBG.sky=c}
  const r=rng(hashStr(String(C.seed)+'bg'));
  FBGC.forEach((B,i)=>{const w=1700,h=620,[c,x]=mk(w,h),base=300,pk=[];for(let j=0;j<B.n;j++)pk.push([(j+.5+(r()-.5)*.6)*w/B.n,B.amp*(.55+r()*.75)]);
    // 山の形：高い峰をならべ、間をぎざぎざの尾根でつなぐ（左右のはしは同じ高さ）
    const top=[[0,base]];pk.forEach((p,j)=>{const nx=pk[j+1]?(p[0]+pk[j+1][0])/2:w,L=top[top.length-1];const seg=(a,b,n)=>{for(let q=1;q<=n;q++){const f=q/n;top.push([a[0]+(b[0]-a[0])*f+(q<n?(r()-.5)*10:0),a[1]+(b[1]-a[1])*f+(q<n?(r()-.5)*16:0)])}};seg(L,[p[0],base-p[1]],4);seg([p[0],base-p[1]],[nx,base-(pk[j+1]?12+r()*30:0)],4)});
    const fill=()=>{x.beginPath();x.moveTo(0,h);top.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(w,h);x.closePath()};x.fillStyle=gz(B.c[0]);fill();x.fill();x.save();fill();x.clip();
    pk.forEach(p=>{const px=p[0],py=base-p[1],H=p[1];   // 峰ごとに、右の面の影と雪
      x.fillStyle=gz(B.c[1]);x.beginPath();x.moveTo(px,py);x.lineTo(px+H*.16,py+H*.34);x.lineTo(px+H*.02,py+H*.52);x.lineTo(px+H*.3,py+H*.86);x.lineTo(px+H*.16,py+H*1.5);x.lineTo(px+H*1.7,py+H*1.5);x.lineTo(px+H*1.5,py+H*1.05);x.closePath();x.fill();
      if(i<2){const q=H*.42;x.fillStyle=gz(B.c[2]);x.beginPath();x.moveTo(px,py-6);x.lineTo(px-q*1.05,py+q*.82);x.lineTo(px-q*.62,py+q*.7);x.lineTo(px-q*.42,py+q*1.05);x.lineTo(px-q*.14,py+q*.72);x.lineTo(px+q*.12,py+q*1.12);x.lineTo(px+q*.4,py+q*.74);x.lineTo(px+q*.7,py+q*.98);x.lineTo(px+q*1.05,py+q*.78);x.closePath();x.fill();
        x.fillStyle=gz(B.c[3]);x.beginPath();x.moveTo(px,py-6);x.lineTo(px+q*.1,py+q*.5);x.lineTo(px+q*.12,py+q*1.12);x.lineTo(px+q*.4,py+q*.74);x.lineTo(px+q*.7,py+q*.98);x.lineTo(px+q*1.05,py+q*.78);x.closePath();x.fill()}});
    if(i===2)for(let j=0;j<150;j++){const X=j*w/150+(r()-.5)*8,q=top.findIndex(t=>t[0]>X),a=top[Math.max(0,q-1)],b=top[Math.max(1,q)]||a,y0=a[1]+(b[1]-a[1])*((X-a[0])/((b[0]-a[0])||1))+8+r()*150,s=16+r()*12;x.fillStyle=gz(r()<.5?B.c[3]:B.c[1]);x.beginPath();x.moveTo(X,y0-s);x.lineTo(X+s*.36,y0);x.lineTo(X-s*.36,y0);x.closePath();x.fill()}
    x.restore();x.strokeStyle=gz(['#7f9eb4','#5c7f88','#3f5d4b'][i]);x.lineWidth=[1.4,1.8,2.2][i];x.beginPath();top.forEach((q,j)=>j?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
    // 下のほうは、もやでうすくする
    const m=x.createLinearGradient(0,base+10,0,h);m.addColorStop(0,'rgba(226,238,240,0)');m.addColorStop(1,`rgba(226,238,240,${i<2?.75:.35})`);x.globalCompositeOperation='source-atop';x.fillStyle=m;x.fillRect(0,0,w,h);FBG.L.push({c,w,h,base,B})});
  FBG.cl=[];for(let i=0;i<3;i++){const [c,x]=mk(260,90),n=5+i,b=[];for(let j=0;j<n;j++)b.push([36+j*188/(n-1),54-Math.sin((j+.5)/n*Math.PI)*(16+r()*12),17+Math.sin((j+.5)/n*Math.PI)*17]);
    const sh=(dy,col)=>{x.fillStyle=col;x.beginPath();b.forEach(q=>{x.moveTo(q[0]+q[2],q[1]+dy);x.arc(q[0],q[1]+dy,q[2],0,7)});x.roundRect(22,48+dy,216,22,11);x.fill()};sh(4,gz('#a9c8da'));sh(0,gz('#ffffff'));FBG.cl.push(c)}}
function flatBg(){if(NV){nvBg();return}fbgBuild();G.setTransform(1,0,0,1,0,0);const alt=Math.max(0,-(cam.y+200)),W0=cv.width,H0=cv.height,up=Math.min(1,alt/Math.max(1,C.H));G.drawImage(FBG.sky,0,0,FBG.sky.width,H0,0,0,W0,H0);
  // 日がかたむくと、空が夕焼けの色になる（のこり時間のめやす）
  const lf=S?(S.limit-S.t)/S.limit:1;if(lf<.45&&!LV.blizzard){const a=Math.min(1,(.45-lf)/.35),sg=G.createLinearGradient(0,0,0,H0);sg.addColorStop(0,`rgba(74,64,120,${.42*a})`);sg.addColorStop(.55,`rgba(240,140,90,${.6*a})`);sg.addColorStop(1,`rgba(255,206,130,${.65*a})`);G.fillStyle=sg;G.fillRect(0,0,W0,H0)}
  G.setTransform(KS,0,0,KS,0,0);if((LV.sky||0)<.35&&!LV.blizzard){const d=bClamp(1-lf,0,1),sx=LW*(.8-d*.1),sy=90+d*d*240;for(const [r,a] of [[64,.16],[46,.25],[32,1]]){G.fillStyle=a===1?(lf<.4?'#ffd9a0':'#fff6d6'):`rgba(255,244,204,${a})`;G.beginPath();G.arc(sx,sy,r,0,7);G.fill()}}
  const cloud=(i,y,sp,s,al)=>{const c=FBG.cl[i%3],w=260*s,p=((i*347+T*sp-cam.x*Z*.03)%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=al;G.drawImage(c,p,y,w,90*s);G.globalAlpha=1};
  for(let i=0;i<4;i++)cloud(i,60+(i*83)%190+up*60,3+i*1.3,.8+(i%3)*.35,.85);
  FBG.L.forEach((L,i)=>{const y=LH*L.B.y-L.base+alt*L.B.ky*Z*.62,sx=cam.x*Z*L.B.pf,k0=Math.floor(sx/L.w);for(let k=k0,x=k0*L.w-sx;x<LW;k++,x+=L.w)G.drawImage(L.c,x,y,L.w+.6,L.h);if(y+L.h<LH){G.fillStyle=LV.blizzard?'#dbe3ea':'#d3e2e6';G.fillRect(0,y+L.h-1,LW,LH-y-L.h+2)}});
  // 雲海：高く登るほど、足の下に雲が広がる
  if(up>.16){const a=Math.min(1,(up-.16)/.2),y0=LH*(1.16-.42*up);for(let r=0;r<3;r++)for(let i=0;i<7;i++){const w=430,p=((i*w*.78+r*170-cam.x*Z*(.05+r*.035)+T*(4+r*3))%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=a*(.75+r*.1);G.drawImage(FBG.cl[(i+r)%3],p,y0+r*46+Math.sin(i*2.1+r)*10,w,w*.36)}G.fillStyle=`rgba(255,255,255,${a*.92})`;G.globalAlpha=1;G.fillRect(0,y0+3*46+70,LW,LH)}}

/* ---- 山はだ ---- */
function envPath(){G.beginPath();G.moveTo(ENV[0][0],1000);for(const e of ENV)G.lineTo(e[0],e[1]);G.lineTo(ENV[ENV.length-1][0],1000);G.closePath()}
function flatMass(){W();const V=VIEW(),x0=V.x0-140,x1=V.x1+140,y0=V.y0-140,y1=V.y1+160,sf=GEN[C.lv].snowFrom,H=C.H;G.lineJoin='round';G.lineCap='round';
  G.save();envPath();G.clip();G.fillStyle=FP[C.cuts?C.cuts[0][1]:'forest'].m;G.fillRect(x0,y0,x1-x0,y1-y0);
  // 地帯のさかい目：ぎざぎざの線でぬりかえる
  const cuts=C.cuts?C.cuts.slice(1).map(c=>[-c[0]/H,c[1]]):[[.2,'rock'],[Math.min(.42,sf),'scree'],[sf,'snow'],[.9,C.snow?'snow':'ridge']].filter((c,i,a)=>c[0]<1.2&&(c[1]!=='scree'||sf>.42));
  for(const [f,z] of cuts){const yb=-f*H;if(yb<y0-60)continue;const sn=z==='snow'||z==='glac',lin=X=>{const u=X/118,i=Math.floor(u),t=u-i,e=t*t*(3-2*t);return yb+((h2(i,f*99)*(1-e)+h2(i+1,f*99)*e)-.5)*(sn?120:62)};if(!NV){G.beginPath();G.moveTo(x0,y0-10);G.lineTo(x0,yb);for(let i=Math.floor(x0/26);i<=Math.ceil(x1/26);i++)G.lineTo(i*26,yb+(h2(i,f*99)-.5)*(z==='snow'?74:46)+Math.sin(i*.4)*12)}
    // 世界の山：谷すじにそって下へのびる、ゆるやかな曲線（雪は、谷に長くのこる）
    else{G.beginPath();G.moveTo(x0,y0-10);G.lineTo(x0,lin(x0));for(let i=Math.floor(x0/21);i<=Math.ceil(x1/21);i++)G.lineTo(i*21,lin(i*21)+(h2(i+3,f*77)-.5)*(sn?15:19))}
    G.lineTo(x1,y0-10);G.closePath();G.fillStyle=FP[z].m;G.fill();G.strokeStyle=FIA(sn?.28:.16);G.lineWidth=1.6;G.stroke();
    if(NV)for(let i=Math.floor(x0/74);i<=Math.ceil(x1/74);i++){const a=h2(i+11,f*55),b=h2(i+29,f*31);if(a>.72)continue;const X=i*74+b*40,Y=lin(X)+(sn?26+a*170:16+a*90),r=(sn?17:12)+b*24;if(sn){G.fillStyle=FP[z].m;G.strokeStyle=FIA(.22);G.lineWidth=1.3;G.beginPath();G.moveTo(X-r,Y+3);G.quadraticCurveTo(X-r*.5,Y-r*.34,X+r*.1,Y-r*.22);G.quadraticCurveTo(X+r*.7,Y-r*.4,X+r,Y);G.quadraticCurveTo(X+r*.2,Y+r*.3,X-r,Y+3);G.fill();G.stroke()}else fPoly([[X-r,Y+4],[X-r*.5,Y-r*.3],[X+r*.2,Y-r*.42],[X+r*.8,Y-r*.1],[X+r,Y+5]],FP[z].m,FIA(.14),1.2)}}
  // 岩の面・草むら・雪の吹きだまり
  const cw=78,ch=58;for(let j=Math.floor(y0/ch);j<=Math.ceil(y1/ch);j++)for(let i=Math.floor(x0/cw);i<=Math.ceil(x1/cw);i++){const a=h2(i,j),b=h2(i+40,j+9),x=i*cw+a*50,y=j*ch+b*36,q=y<700||C.cuts?fz(y):'forest',P=FP[q],s=.7+h2(i+7,j+3)*.8;if(a>.86)continue;
    if(q==='forest'||q==='meadow'){if(b<.45){G.fillStyle=P.s;G.beginPath();G.ellipse(x,y,26*s,8*s,0,Math.PI,0);G.fill()}else{G.strokeStyle=b<.75?P.l:P.s;G.lineWidth=1.8;G.beginPath();for(let k=-1;k<=1;k++){G.moveTo(x+k*3.4,y);G.lineTo(x+k*5.4,y-7*s+Math.abs(k)*2)}G.stroke()}}
    else if(q==='snow'){G.fillStyle=b<.6?P.s:P.l;G.beginPath();G.moveTo(x-30*s,y);G.quadraticCurveTo(x-4*s,y-13*s,x+30*s,y-3*s);G.quadraticCurveTo(x+2*s,y-3*s,x-30*s,y);G.fill();if(b>.82)fPoly([[x,y+16],[x+7*s,y+4],[x+17*s,y+9],[x+22*s,y+18]],'#93a0ac',FIA(.4),1.2)}
    else{const w=25*s,hh2=21*s,L=[[x,y],[x+w*.55,y-hh2*.35],[x+w,y+hh2*.2],[x+w*.72,y+hh2]];fPoly([[x,y],[x+w,y+hh2*.2],[x+w*.72,y+hh2],[x+w*.1,y+hh2*.72]],b<.55?P.s:P.l);G.strokeStyle=FIA(.17);G.lineWidth=1.3;G.beginPath();G.moveTo(L[0][0],L[0][1]);G.lineTo(L[2][0],L[2][1]);G.lineTo(L[3][0],L[3][1]);if(a<.4){G.moveTo(L[2][0],L[2][1]);G.lineTo(L[2][0]+w*.4,L[2][1]-hh2*.2)}G.stroke()}}
  if(NV&&NV.m.veg){const mw=46,mh2=40;for(let j=Math.floor((y0-20)/mh2);j<=Math.ceil((y1+60)/mh2);j++)for(let i=Math.floor((x0-40)/mw);i<=Math.ceil((x1+40)/mw);i++){const a=h2(i+3,j*3+1),b=h2(i+51,j+17),x=(i+(j%2?.5:0))*mw+(a-.5)*30,y=j*mh2+(b-.5)*22;if(a>.93||fz(y-8)!=='forest'&&!(NV.Q.sn<NV.m.tree&&nvAltY(C,y)<NV.m.tree))continue;vgMass(x,y,.66+b*.42,Math.floor(h2(i+9,j+5)*997))}}
  // 遠くの木・岩（色をうすくして、道の物より目立たなくする）
  for(const t of TREES)if(t.x>x0&&t.x<x1&&t.y>y0&&t.y<y1)flTree(t.x,t.y,46*t.s,t.v,1);
  for(const d of BACKD)if(d.x>x0&&d.x<x1&&d.y>y0&&d.y<y1){if(d.k==='prop_haimatsu'||d.k==='prop_flora')flBush(d.x,d.y,d.h*1.5,d.v,1);else if(d.k==='prop_sene')VGT.sene(d.x,d.y,d.h*1.5,d.v,1);else flRock(d.x,d.y,d.h*1.5,d.v,fsn(d.y),1)}
  G.restore();
  // 稜線：明るいふちと、黒い線
  G.save();envPath();G.clip();G.lineWidth=11;for(let i=1;i<ENV.length;i++){const e=ENV[i];if(e[0]<x0||e[0]>x1)continue;G.strokeStyle=FP[fz(e[1]+4)].l;G.beginPath();G.moveTo(ENV[i-1][0],ENV[i-1][1]);G.lineTo(e[0],e[1]);G.stroke()}G.restore();
  G.strokeStyle=FI;G.lineWidth=2;G.beginPath();ENV.forEach((e,i)=>i?G.lineTo(e[0],e[1]):G.moveTo(e[0],e[1]));G.stroke();
  for(const gp of C.gaps){const pa=C.plats.find(p=>Math.abs(X1(p)-gp.a)<2),pb=C.plats.find(p=>Math.abs(X0(p)-gp.b)<2);if(pa&&pb)flGap(gp,surf(pa,gp.a),surf(pb,gp.b))}}
// 岩壁：たての割れ目がある岩。一枚岩（ロープ）は、なめらかな灰色の板
function flWall(w){const V=VIEW(),a=Math.min(w.bx,w.ex)-24,b=Math.max(w.bx,w.ex)+46;if(b<V.x0-20||a>V.x1+20||w.by<V.y0-20||w.top>V.y1+20)return;const sd=w.seed%97,H=w.by-w.top,sn=w.snowy,c=w.rope?['#a3a9ae','#8c9298','#bcc2c6']:w.ice&&NV?['#a9d3ea','#84b8d6','#d3edf9']:sn?['#9aa3ad','#808a95','#b5bec7']:['#a08c74','#85725c','#b8a58c'];
  const L=[],R2=[];for(let y=w.by+4;y>w.top;y-=w.rope?60:20)L.push([a+(h2(y,sd)-.5)*(w.rope?3:11),y]);L.push([a+3,w.top]);for(let y=w.top;y<w.by;y+=w.rope?60:20)R2.push([b+(h2(y,sd+5)-.5)*(w.rope?3:11),y]);R2.push([b,w.by+4]);
  const P=L.concat(R2);G.fillStyle=FIA(.16);G.save();G.translate(9,7);fPoly(P,FIA(.16));G.restore();fPoly(P,c[0]);G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.clip();
  if(w.rope){G.fillStyle=c[2];for(let i=0;i<3;i++){const y=w.top+H*(.12+i*.32);fPoly([[a,y+46],[b,y-10],[b,y+9],[a,y+65]],c[2])}G.fillStyle=c[1];G.fillRect(b-11,w.top,16,H+6);G.strokeStyle=FIA(.3);G.lineWidth=1.2;for(let i=0;i<4;i++){const y=w.top+H*(.2+i*.22),x=a+14+h2(i,sd)*(b-a-50);G.beginPath();G.moveTo(x,y);G.lineTo(x+22,y+4);G.lineTo(x+30,y+13);G.stroke()}}
  else{const n=Math.max(3,Math.round((b-a)/24));for(let i=0;i<n;i++){const x=a+(i+.15)*(b-a)/n,wd=(b-a)/n;for(let y=w.top-10,k=0;y<w.by;k++){const hh1=30+h2(i*9+k,sd)*46,t=h2(i+k*13,sd+2);if(t<.62)fPoly([[x+wd*.2,y+4],[x+wd*.95,y],[x+wd*(.8+.2*t),y+hh1*.8],[x+wd*.35,y+hh1]],t<.32?c[1]:c[2]);y+=hh1}
      G.strokeStyle=FIA(.42);G.lineWidth=1.5;G.beginPath();for(let y=w.top;y<=w.by+10;y+=17){const xx=x+(h2(y,i+sd)-.5)*9;y===w.top?G.moveTo(xx,y):G.lineTo(xx,y);if(h2(y,i*3+sd)>.72){G.lineTo(xx+wd*.45,y+5);G.moveTo(xx,y)}}G.stroke()}}
  G.restore();fPoly(P,null,FI,2);
  // 上のふち
  if(sn){G.fillStyle='#f8fcff';G.strokeStyle=FI;G.lineWidth=1.6;G.beginPath();G.moveTo(a-3,w.top+3);G.quadraticCurveTo(a-5,w.top-6,a+6,w.top-6);G.lineTo(b-4,w.top-6);G.quadraticCurveTo(b+5,w.top-5,b+3,w.top+4);for(let x=b-6;x>a;x-=13)G.quadraticCurveTo(x+7,w.top+4+h2(x,sd)*9,x,w.top+3);G.closePath();G.fill();G.stroke()}}
/* ---- 物（木・草・岩・ケルン・旗・氷） ---- far＝1 は奥の物（色がうすく、線が細い） */
function flPine(x,y,h,v,far){const w=h*.52,a=(hh(v)-.5)*h*.05,c=far?['#5f7d58','#6e8c62',FIA(.45)]:['#3f7048','#5a8f58',FI],sn=C.cuts?snY(y-40):C.snow&&y<-C.H*GEN[C.lv].snowFrom+60;G.lineWidth=far?1.2:1.8;if(!far){G.fillStyle=FIA(.18);G.beginPath();G.ellipse(x,y+1,w*.4,2.4,0,0,7);G.fill()}
  G.fillStyle=far?'#6a5540':'#75522f';G.strokeStyle=c[2];G.beginPath();G.rect(x-h*.035,y-h*.17,h*.07,h*.18);G.fill();G.stroke();
  for(let i=0;i<3;i++){const y0=y-h*(.12+i*.25),ww=w*(.5-i*.115),hh1=h*(.42-i*.03);G.beginPath();G.moveTo(x+a*(i+1)*.5,y0-hh1);G.lineTo(x+ww,y0);G.quadraticCurveTo(x+ww*.5,y0-h*.035,x+ww*.25,y0+h*.012);G.quadraticCurveTo(x,y0-h*.03,x-ww*.3,y0+h*.012);G.quadraticCurveTo(x-ww*.6,y0-h*.03,x-ww,y0);G.closePath();G.fillStyle=c[0];G.fill();G.save();G.clip();G.fillStyle=c[1];G.beginPath();G.moveTo(x-ww*1.1,y0+3);G.lineTo(x+a,y0-hh1*1.05);G.lineTo(x-ww*.05,y0+3);G.fill();if(sn){G.fillStyle='#f4f9fd';G.beginPath();G.moveTo(x+a*(i+1)*.5,y0-hh1-2);G.lineTo(x+ww*.5,y0-hh1*.42);G.lineTo(x+ww*.1,y0-hh1*.55);G.lineTo(x-ww*.22,y0-hh1*.32);G.lineTo(x-ww*.62,y0-hh1*.4);G.fill()}G.restore();G.stroke()}}
function flBush(x,y,h,v,far){const n=3+(v%3),w=h*1.5;G.strokeStyle=far?FIA(.4):FI;G.lineWidth=far?1.1:1.6;const b=[];for(let i=0;i<n;i++)b.push([x+(i-(n-1)/2)*w/n,y-h*(.3+Math.sin((i+.5)/n*Math.PI)*.28),h*(.26+Math.sin((i+.5)/n*Math.PI)*.16)]);
  G.beginPath();b.forEach(q=>{G.moveTo(q[0]+q[2],q[1]);G.arc(q[0],q[1],q[2],0,7)});G.rect(b[0][0],y-h*.32,b[n-1][0]-b[0][0],h*.32);G.save();G.lineWidth*=2;G.stroke();G.restore();G.fillStyle=far?'#6f8a5c':'#4e7d47';G.fill();G.fillStyle=far?'#7f9a69':'#6b9c57';G.beginPath();b.forEach(q=>{G.moveTo(q[0],q[1]-q[2]*.25);G.arc(q[0]-q[2]*.22,q[1]-q[2]*.3,q[2]*.55,0,7)});G.fill();
  if(!far&&v%4===0){for(let i=0;i<4;i++){G.fillStyle=v%8?'#e25d4b':'#fff3b0';G.beginPath();G.arc(x+(hh(v+i)-.5)*w*.8,y-h*(.2+hh(v+i*3)*.4),1.7,0,7);G.fill()}}}
function flFlower(x,y,h,v){const c=['#f2c53d','#ffffff','#b98ad6','#ee7d9a'][v%4];for(let i=0;i<3;i++){const X=x+(i-1)*6+(hh(v+i)-.5)*4,t=h*(.6+hh(v*3+i)*.4);G.strokeStyle='#4b7a35';G.lineWidth=1.5;G.beginPath();G.moveTo(X,y);G.quadraticCurveTo(X+2,y-t*.5,X+(i-1)*2,y-t);G.moveTo(X,y-1);G.lineTo(X-3,y-t*.4);G.stroke();G.fillStyle=c;G.strokeStyle=FI;G.lineWidth=.9;G.beginPath();for(let k=0;k<5;k++){const a=k*1.257;G.moveTo(X+(i-1)*2+Math.cos(a)*2+1.6,y-t+Math.sin(a)*2);G.arc(X+(i-1)*2+Math.cos(a)*2,y-t+Math.sin(a)*2,1.6,0,7)}G.stroke();G.fill();G.fillStyle='#e8963a';G.beginPath();G.arc(X+(i-1)*2,y-t,1.1,0,7);G.fill()}}
function flRock(x,y,h,v,sn,far){const w=h*(1.25+hh(v)*.5),q=i=>hh(v*7+i),P=[[x-w*.5,y],[x-w*(.46-.1*q(1)),y-h*(.4+.2*q(2))],[x-w*.2*q(3),y-h*(.86+.14*q(4))],[x+w*(.18+.12*q(5)),y-h*(.8+.1*q(6))],[x+w*.46,y-h*(.36+.2*q(7))],[x+w*.52,y]],warm=!sn&&fz(y)==='rock',c=warm?['#a08d74','#7f6e58','#bfae95']:['#99a0a6','#7b8389','#bac1c6'];
  if(!far){G.fillStyle=FIA(.18);G.beginPath();G.ellipse(x+2,y+1,w*.58,2.6,0,0,7);G.fill()}G.globalAlpha=far?.8:1;fPoly(P,c[0]);fPoly([P[2],P[3],P[4],P[5],[x+w*.12,y],[x+w*.05,y-h*.45]],c[1]);fPoly([P[1],P[2],[x+w*.05,y-h*.45],[x-w*.22,y-h*.32]],c[2]);
  if(sn){G.fillStyle='#f8fcff';G.beginPath();G.moveTo(P[1][0]+1,P[1][1]+3);G.lineTo(P[2][0],P[2][1]-1);G.lineTo(P[3][0],P[3][1]-1);G.lineTo(P[4][0]-1,P[4][1]+2);G.quadraticCurveTo(x+w*.2,y-h*.5,x+w*.08,y-h*.56);G.quadraticCurveTo(x-w*.12,y-h*.3,P[1][0]+1,P[1][1]+3);G.fill()}
  fPoly(P,null,far?FIA(.45):FI,far?1.1:1.8);G.globalAlpha=1}
function flCairn(x,y,h,v){const n=4;let yy=y;for(let i=0;i<n;i++){const w=h*(.95-i*.2),t=h*(.3-i*.03),dx=(hh(v+i)-.5)*3;G.fillStyle=['#a49a8c','#8d8375','#b5ab9c','#9a8f80'][(i+v)%4];G.strokeStyle=FI;G.lineWidth=1.6;G.beginPath();G.roundRect(x-w/2+dx,yy-t,w,t,t*.45);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.25)';G.fillRect(x-w*.3+dx,yy-t+1.8,w*.4,1.6);yy-=t-.6}}
function flPole(x,y,h,v){G.strokeStyle=FI;G.lineWidth=4.4;G.beginPath();G.moveTo(x,y);G.lineTo(x,y-h);G.stroke();G.strokeStyle='#d9a441';G.lineWidth=2.2;G.stroke();for(let i=0;i<3;i++){G.fillStyle='#c8432b';G.fillRect(x-1.1,y-h+3+i*11,2.2,5)}G.fillStyle='#e8792f';G.strokeStyle=FI;G.lineWidth=1.5;G.beginPath();G.moveTo(x+1,y-h+1);G.quadraticCurveTo(x+9,y-h-2,x+18,y-h+3);G.lineTo(x+13,y-h+7);G.lineTo(x+18,y-h+12);G.quadraticCurveTo(x+8,y-h+8,x+1,y-h+11);G.closePath();G.fill();G.stroke()}
function flIce(x,y,h,v){for(let i=0;i<3;i++){const X=x+(i-1)*h*.42,t=h*(i===1?1.15:.7),w=h*.27,k=(hh(v+i)-.5)*3;fPoly([[X-w,y],[X-w*.6,y-t*.6],[X+k,y-t],[X+w*.7,y-t*.55],[X+w,y]],'#bfe2f3',FI,1.5);fPoly([[X+k,y-t],[X+w*.7,y-t*.55],[X+w,y],[X+w*.1,y]],'#8fc3df');G.strokeStyle='#fff';G.lineWidth=1.3;G.beginPath();G.moveTo(X-w*.4,y-t*.5);G.lineTo(X-w*.5,y-t*.15);G.stroke()}}
// 倒木（とびこえる物）：当たりの大きさ LOG（横60・高さ20）にそろえる
function flLog(L,y,an,v){G.save();G.translate(L,y-9);G.rotate(an);if(v%2)G.scale(-1,1);G.fillStyle=FIA(.22);G.beginPath();G.ellipse(0,11,33,3,0,0,7);G.fill();
  fPoly([[8,-8],[15,-19],[19,-18],[15,-7]],'#7d5836',FI,1.6);G.fillStyle='#8a6240';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(-31,-10,60,20,8);G.fill();G.stroke();G.save();G.clip();G.fillStyle='#6d4a2d';G.fillRect(-31,3,62,8);G.fillStyle='#a47a50';G.fillRect(-26,-7.5,44,3);G.strokeStyle=FIA(.35);G.lineWidth=1.2;G.beginPath();for(const [a,b,c] of [[-22,-1,17],[-2,1,14],[-14,5,22]]){G.moveTo(a,b);G.lineTo(a+c,b+.6)}G.stroke();G.fillStyle='#7fae4e';G.beginPath();G.moveTo(-24,-11);G.quadraticCurveTo(-18,-3,-12,-7);G.quadraticCurveTo(-6,-2,-1,-11);G.fill();G.restore();
  G.fillStyle='#e0bb84';G.beginPath();G.ellipse(27.5,0,5.4,9.6,0,0,7);G.fill();G.stroke();G.strokeStyle='#a87844';G.lineWidth=1.2;for(const r of [.68,.36]){G.beginPath();G.ellipse(27.5,0,5.4*r,9.6*r,0,0,7);G.stroke()}G.restore()}
/* ---- 穴・クレバス ---- */
function flGap(gp,ya,yb){const V=VIEW();if(gp.b<V.x0-40||gp.a>V.x1+40)return;const crev=gp.kind==='crev',w=gp.b-gp.a,D=crev?150:125,sd=gp.a*.37,c=crev?['#79aed2','#3d7aa8','#1d4a72','#0f2a45']:['#6e5f4e','#4a3f34','#2d2620','#181411'],N=7,top=Math.min(ya,yb);
  const side=(k)=>{const L=[],R2=[];for(let i=0;i<=N;i++){const f=i/N*k,t=w*.4*Math.pow(f,.8);L.push([gp.a+t+(i?(h2(i,sd)-.5)*10:0),ya+f*D]);R2.push([gp.b-t+(i?(h2(i,sd+5)-.5)*10:0),yb+f*D])}return L.concat(R2.reverse())};
  const P=side(1);G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.fillStyle=c[0];G.fill();G.clip();[[.16,c[1]],[.38,c[2]],[.66,c[3]]].forEach(([f,q],k)=>{const y=top+D*f;G.fillStyle=q;G.beginPath();G.moveTo(gp.a-20,top+D+30);G.lineTo(gp.a-20,y);for(let i=0;i<=5;i++)G.lineTo(gp.a+w*i/5,y+(h2(i+k*7,sd)-.5)*18);G.lineTo(gp.b+20,y);G.lineTo(gp.b+20,top+D+30);G.closePath();G.fill()});
  G.strokeStyle=crev?'rgba(235,247,255,.55)':'rgba(240,226,200,.28)';G.lineWidth=1.4;for(let i=0;i<4;i++){const y=top+12+i*15;G.beginPath();G.moveTo(gp.a,y);G.lineTo(gp.a+w*.22,y+5);G.moveTo(gp.b,y+6);G.lineTo(gp.b-w*.2,y+12);G.stroke()}G.restore();
  G.strokeStyle=FI;G.lineWidth=2;const n=P.length/2;G.beginPath();for(let i=0;i<n;i++)i?G.lineTo(P[i][0],P[i][1]):G.moveTo(P[i][0],P[i][1]);G.stroke();G.beginPath();for(let i=n;i<P.length;i++)i>n?G.lineTo(P[i][0],P[i][1]):G.moveTo(P[i][0],P[i][1]);G.stroke()}
/* ---- 道 ---- */
function flGround(p){const x0=X0(p),x1=X1(p),V=VIEW();if(x1<V.x0-60||x0>V.x1+60)return;const ym=surf(p,(x0+x1)/2),z=fpz(p,ym),P=FP[z],snow=z==='snow'||z==='glac',grass=z==='forest'||z==='meadow',sd=x0*.13;
  // 下の道にかからない厚さ。はしは細くする
  const thick=x=>{let m=999;for(const q of C.plats){if(q===p||x<X0(q)||x>X1(q))continue;const d=surf(q,x)-surf(p,x);if(d>4&&d<m)m=d}const e=Math.min(x-x0,x1-x),t=Math.min(1,e/34),k=.3+.7*t*t*(3-2*t);return Math.max(5,Math.min((30+hh(Math.floor(x/21)*3.1)*17)*k,m-12))};
  const top=[],bot=[];for(const q of p.pts)if(q[0]>=x0&&q[0]<=x1)top.push([q[0],q[1]]);const xs=[];for(let x=x0;x<x1;x+=11)xs.push(x);xs.push(x1);for(const x of xs)bot.push([x,surf(p,x)+thick(x)+(x>x0&&x<x1?(hh(x*.7)-.5)*6:0)]);
  const all=top.concat(bot.slice().reverse()),pathA=()=>{G.beginPath();all.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath()};
  G.save();G.translate(6,11);pathA();G.fillStyle=FIA(.17);G.fill();G.restore();
  pathA();G.fillStyle=P.soil;G.fill();G.save();pathA();G.clip();
  // 下がわの影・土の中の石
  G.fillStyle=P.soil2;G.beginPath();bot.forEach((q,i)=>{const y=q[1]-8-hh(q[0]*.31)*7;i?G.lineTo(q[0],y):G.moveTo(q[0],y)});for(let i=bot.length-1;i>=0;i--)G.lineTo(bot[i][0],bot[i][1]+4);G.closePath();G.fill();
  for(let x=x0+8;x<x1-8;x+=17+hh(x)*22){const t=thick(x);if(t<20)continue;const y=surf(p,x)+13+hh(x+3)*(t-22),r=3+hh(x+9)*3.6;G.fillStyle=hh(x+1)<.6?P.stone:P.soil2;G.strokeStyle=FIA(.38);G.lineWidth=1.1;G.beginPath();G.moveTo(x-r*1.3,y+r*.5);G.lineTo(x-r*.8,y-r*.7);G.lineTo(x+r*.6,y-r*.8);G.lineTo(x+r*1.3,y+r*.2);G.lineTo(x+r*.5,y+r*.8);G.closePath();G.fill();G.stroke()}
  // 道のふち（草・雪・岩の板）：下のはしは波形
  const cap=(dy,col,am)=>{G.beginPath();xs.forEach((x,i)=>{const y=surf(p,x)-6;i?G.lineTo(x,y):G.moveTo(x,y)});for(const q of top)void 0;for(let i=xs.length-1;i>0;i--){const x=xs[i],xp=xs[i-1],y=surf(p,x)+dy,ym2=surf(p,(x+xp)/2)+dy+am*(.5+hh(x*1.7));G.lineTo(x,y);G.quadraticCurveTo((x+xp)/2,ym2*1+0,xp,surf(p,xp)+dy)}G.closePath();G.fillStyle=col;G.fill()};
  if(snow){cap(8,P.capd,9);cap(5.4,P.cap,6)}else if(grass){cap(7.6,P.capd,8);cap(5.2,P.cap,5)}else{cap(6.4,P.capd,3);cap(4.4,P.cap,2)}G.restore();
  pathA();G.strokeStyle=FI;G.lineWidth=1.9;G.stroke();
  // 歩く面：明るい帯。足をのせる所が一目でわかるように、いちばん明るくする
  G.lineCap='round';G.strokeStyle=P.top;G.lineWidth=4.6;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]+2.7):G.moveTo(q[0],q[1]+2.7));G.stroke();G.strokeStyle=FI;G.lineWidth=1.9;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke();
  // 草の葉・小石
  if(grass){for(let x=x0+6;x<x1-4;x+=7+hh(x)*21){const y=surf(p,x)+.5,h=3+hh(x+2)*4;G.strokeStyle=hh(x+7)<.5?P.cap:P.capd;G.lineWidth=1.7;G.beginPath();G.moveTo(x-2,y);G.lineTo(x-3.4,y-h*.8);G.moveTo(x,y);G.lineTo(x+.4,y-h);G.moveTo(x+2,y);G.lineTo(x+3.6,y-h*.7);G.stroke()}}
  else if(!snow)for(let x=x0+10;x<x1-8;x+=22+hh(x)*46){const y=surf(p,x);G.fillStyle=P.stone;G.strokeStyle=FI;G.lineWidth=1.1;G.beginPath();G.ellipse(x,y,2.4+hh(x+1)*2,1.8,0,Math.PI,0);G.closePath();G.fill();G.stroke()}
  G.lineCap='butt'}
function flDeco(d){const x=d.x,y=d.y+1,h=d.h;({prop_pine:()=>flTree(x,y+3,h*1.05,d.v),prop_sene:()=>VGT.sene(x,y+3,h,d.v),prop_haimatsu:()=>flBush(x,y,h*1.05,d.v),prop_flora:()=>flFlower(x,y,h*1.1,d.v),prop_boulder:()=>flRock(x,y,h*1.15,d.v,false),prop_boulder_snow:()=>flRock(x,y,h*1.2,d.v,true),prop_cairn:()=>flCairn(x,y,h,d.v),prop_pole:()=>flPole(x,y,h,d.v),prop_ice:()=>flIce(x,y,h,d.v)}[d.k]||(()=>{}))()}
function flatTrails(){W();const V=VIEW(),vx0=V.x0-140,vx1=V.x1+140,vy0=V.y0-60,vy1=V.y1+160;G.lineJoin='round';if(NV)for(const p of C.plats)alTrail0(p);for(const d of DECO)if(d.x>vx0&&d.x<vx1&&d.y>vy0&&d.y<vy1)flDeco(d);
  for(const p of C.plats.slice().sort((a,b)=>Math.min(...a.pts.map(q=>q[1]))-Math.min(...b.pts.map(q=>q[1]))))if(!p.bridge&&!p.cr&&X1(p)>vx0&&X0(p)<vx1)flGround(p);
  for(const w of C.walls){flWall(w);if(NV){alWall(w);alFoot(w)}}if(NV)for(const p of C.plats)alTrail1(p);
  for(const p of C.plats){if(p.bridge||p.cr||X1(p)<vx0||X0(p)>vx1)continue;
    // ガレ場（足もとがくずれる所）：とがった小石を敷きつめる
    for(const s of p.scree||[])for(let x=s[0];x<s[1];x+=6.5){const y=surf(p,x)+2.5,r=2.6+hh(x)*2.6,q=hh(x*3);fPoly([[x-r,y+1.6],[x-r*.5,y-r*(.7+q*.5)],[x+r*.5,y-r*.8],[x+r,y+1.6]],q<.4?'#8b847a':q<.7?'#aaa398':'#c1bab0',FI,1.1)}
    // 凍った所：水色の板。すべる所だとわかるように、光のすじを入れる
    for(const s of p.ice||[]){for(const [w,c] of [[11,FI],[7.6,'#9fd3ee'],[3.4,'#dff3fc']]){G.strokeStyle=c;G.lineWidth=w;G.lineCap='round';G.beginPath();for(let x=s[0];x<=s[1];x+=4){const y=surf(p,x)+(c==='#dff3fc'?1:2.8);x===s[0]?G.moveTo(x,y):G.lineTo(x,y)}G.stroke()}G.strokeStyle='#fff';G.lineWidth=1.8;G.beginPath();for(let x=s[0]+8;x<s[1]-6;x+=19){G.moveTo(x,surf(p,x)+4.4);G.lineTo(x+7,surf(p,x+7)+.6)}G.stroke();G.lineCap='butt'}
    for(const L of p.logs||[])flLog(L,surf(p,L),Math.atan2(surf(p,L+5)-surf(p,L-5),10),Math.round(L)+C.vseed)}
  for(const o of C.posts||[])flRock(o.x,o.y+14,34,Math.round(o.x)+C.vseed,fsn(o.y));
  flSummit();G.lineJoin='miter'}
// 山頂：石づみの上に、道しるべと旗
function flSummit(){const p=PL[C.summitPlat],x=C.summit+20,y=surf(p,x),V=VIEW();if(x<V.x0-120||x>V.x1+120)return;flCairn(x,y,34,3);G.strokeStyle=FI;G.lineWidth=7;G.beginPath();G.moveTo(x,y-24);G.lineTo(x,y-84);G.stroke();G.strokeStyle='#8a6240';G.lineWidth=4;G.beginPath();G.moveTo(x,y-24);G.lineTo(x,y-83);G.stroke();
  G.fillStyle='#e9d9b4';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(x-27,y-70,54,21,3);G.fill();G.stroke();G.strokeStyle='#b99a6a';G.lineWidth=1;G.beginPath();G.moveTo(x-23,y-65);G.lineTo(x+20,y-65.6);G.moveTo(x-20,y-53);G.lineTo(x+23,y-53.4);G.stroke();G.fillStyle=FI;G.font='bold 13px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山 頂',x,y-55);G.textAlign='left'}
function flSumFlag(){const p=PL[C.summitPlat],x=C.summit+20,y=surf(p,x)-84,w=Math.sin(T*5)*2,s=1+Math.min(1.6,Math.abs(WIND.v))*.4,d=WIND.v<-.12?-1:1;G.fillStyle='#d8452e';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.moveTo(x,y-14);G.quadraticCurveTo(x+d*10*s,y-18+w,x+d*24*s,y-11+w);G.lineTo(x+d*23*s,y+1-w);G.quadraticCurveTo(x+d*11*s,y-4-w,x,y);G.closePath();G.fill();G.stroke();G.strokeStyle=FI;G.lineWidth=3.4;G.beginPath();G.moveTo(x,y+4);G.lineTo(x,y-17);G.stroke()}
/* ---- 山小屋 ---- */
// 世界の山の、山小屋・キャンプの名前の札（名前と標高）
function flName(h,x,y){const s=h.n,z=Math.round(h.h).toLocaleString()+' m';G.font='bold 12px "BIZ UDPGothic",sans-serif';const w=Math.max(G.measureText(s).width,54)+18;G.fillStyle='#efe2c2';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.roundRect(x-w/2,y-31,w,31,3);G.fill();G.stroke();G.fillStyle=FI;G.textAlign='center';G.fillText(s,x,y-18);G.font='bold 10.5px "BIZ UDPGothic",sans-serif';G.fillStyle='#8c3a10';G.fillText(z,x,y-5.5);G.textAlign='left'}
// キャンプ：だいだい色のテント。中の灯りがすけて見える
function flTent(h){const p=PL[h.p],V=VIEW(),x=h.x;if(!p||x<V.x0-130||x>V.x1+130)return;const gy=q=>surf(p,q),y=gy(x)+1,sn=fsn(y),nt=NV?NV.dark:0;G.lineJoin='round';G.lineCap='round';
  // うしろの小さなテントと、名前の札
  {const q=x+66,b=gy(q)+1;fPoly([[q-34,b],[q-22,b-21],[q-2,b-29],[q+18,b-20],[q+31,b]],'#4f86a8',FI,2);fPoly([[q-2,b-29],[q+18,b-20],[q+31,b],[q+6,b]],'rgba(20,34,46,.24)');G.strokeStyle='rgba(255,255,255,.5)';G.lineWidth=1.6;G.beginPath();G.moveTo(q-24,b-17);G.quadraticCurveTo(q-14,b-26,q-4,b-27);G.stroke()}
  {const q=x-82;G.strokeStyle=FI;G.lineWidth=5;G.beginPath();G.moveTo(q,gy(q)+2);G.lineTo(q,gy(q)-34);G.stroke();G.strokeStyle='#8a6240';G.lineWidth=2.6;G.stroke();flName(h,q,gy(q)-30)}
  // 張り綱
  G.strokeStyle='#f0e2c0';G.lineWidth=1.3;G.beginPath();G.moveTo(x-34,y-40);G.lineTo(x-66,gy(x-66));G.moveTo(x+34,y-40);G.lineTo(x+64,gy(x+64));G.stroke();
  const P=[[x-54,y],[x-46,y-26],[x-24,y-49],[x,y-56],[x+24,y-49],[x+46,y-26],[x+54,y]];fPoly(P,'#e8792f',FI,2.4);fPoly([[x,y-56],[x+24,y-49],[x+46,y-26],[x+54,y],[x+18,y]],'rgba(110,34,8,.26)');fPoly([[x-46,y-26],[x-24,y-49],[x-8,y-54],[x-20,y-30],[x-26,y]],'rgba(255,214,150,.34)');
  // 骨と入り口
  G.strokeStyle='#7c2f10';G.lineWidth=1.8;G.beginPath();G.moveTo(x-50,y);G.quadraticCurveTo(x-34,y-54,x+22,y-50);G.moveTo(x+50,y);G.quadraticCurveTo(x+34,y-54,x-22,y-50);G.stroke();
  G.fillStyle='#ffdf8a';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.moveTo(x-17,y);G.quadraticCurveTo(x-17,y-36,x,y-40);G.quadraticCurveTo(x+17,y-36,x+17,y);G.closePath();G.fill();G.stroke();fPoly([[x-17,y],[x-15,y-22],[x-7,y-35],[x-1,y-39],[x-6,y-18],[x-9,y]],'#c9571b',FI,1.6);
  G.fillStyle=`rgba(255,223,138,${.2+.3*nt})`;G.beginPath();G.arc(x+3,y-16,30+14*nt,0,7);G.fill();if(sn){G.fillStyle='#fbfdff';G.strokeStyle=FI;G.lineWidth=1.4;G.beginPath();G.moveTo(x-34,y-41);G.quadraticCurveTo(x-20,y-55,x,y-58);G.quadraticCurveTo(x+18,y-55,x+30,y-45);G.quadraticCurveTo(x+12,y-49,x,y-49);G.quadraticCurveTo(x-18,y-48,x-34,y-41);G.closePath();G.fill();G.stroke()}G.lineCap='butt'}
function flHut(h){if(NV&&h.kind==='camp'){flTent(h);return}const p=PL[h.p];if(!p)return;const V=VIEW(),x=h.x;if(x<V.x0-110||x>V.x1+110)return;const y=Math.max(surf(p,x-46),surf(p,x+46),surf(p,x))+2,d=h.d,sn=fsn(y),on=!h.done||!!NV;G.lineJoin='round';
  // 石の土台
  G.beginPath();G.moveTo(x-58,surf(p,x-58));for(let q=x-58;q<=x+58;q+=8)G.lineTo(q,surf(p,q));G.lineTo(x+58,y+5);G.lineTo(x-58,y+5);G.closePath();G.fillStyle='#8c8578';G.fill();G.strokeStyle=FI;G.lineWidth=1.8;G.stroke();
  G.save();G.translate(x,y);if(d<0)G.scale(-1,1);G.fillStyle=FI;G.beginPath();G.rect(-51,-57,102,58);G.fill();G.fillStyle='#a5764a';G.fillRect(-49,-55,98,54);G.fillStyle='#8a5f39';for(let i=0;i<6;i++)G.fillRect(-49,-48+i*9,98,2);G.fillStyle='#6f4a2b';G.fillRect(-49,-55,98,7);for(const q of [-49,43]){G.fillStyle='#7b5432';G.fillRect(q,-55,6,54)}
  // 屋根・えんとつ
  G.fillStyle='#6b6f74';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.rect(20,-97,11,24);G.fill();G.stroke();fPoly([[-64,-51],[0,-93],[64,-51],[58,-43],[0,-81],[-58,-43]],sn?'#f6fbff':'#b8402e',FI,2.2);fPoly([[-49,-55],[0,-84],[49,-55]],'#c08c58',FI,1.8);if(!sn){G.strokeStyle='rgba(255,255,255,.3)';G.lineWidth=2;G.beginPath();G.moveTo(-57,-51);G.lineTo(0,-88);G.stroke()}
  // 入り口・窓・灯り
  G.fillStyle='#4c3220';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(-34,-36,24,36,[4,4,0,0]);G.fill();G.stroke();G.fillStyle='#7a5232';G.fillRect(-31,-33,18,30);G.strokeStyle='#4c3220';G.lineWidth=1.4;G.beginPath();G.moveTo(-22,-33);G.lineTo(-22,-3);G.stroke();G.fillStyle='#f0c860';G.beginPath();G.arc(-15,-17,1.8,0,7);G.fill();
  G.fillStyle=on?'#ffdf8a':'#4e5a66';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(6,-36,30,20,2);G.fill();G.stroke();G.strokeStyle='#5d3f26';G.lineWidth=2.4;G.beginPath();G.moveTo(21,-35);G.lineTo(21,-17);G.moveTo(7,-26);G.lineTo(35,-26);G.stroke();if(on){G.fillStyle='rgba(255,223,138,.24)';G.beginPath();G.arc(21,-26,30,0,7);G.fill()}
  G.restore();if(NV){G.strokeStyle=FI;G.lineWidth=5;G.beginPath();for(const q of [-20,20]){G.moveTo(x+q,y-66);G.lineTo(x+q,y-78)}G.stroke();G.strokeStyle='#8a6240';G.lineWidth=2.6;G.stroke();flName(h,x,y-72)}else{G.fillStyle='#efe2c2';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.roundRect(x-23,y-75,46,16,3);G.fill();G.stroke();G.fillStyle=FI;G.font='bold 12px "BIZ UDPGothic",sans-serif';G.textAlign='center';G.fillText('山小屋',x,y-62.6);G.textAlign='left'}
  if(on)for(let i=0;i<3;i++){const u=(T*.35+i/3)%1;G.fillStyle=`rgba(236,240,242,${.65*(1-u)})`;G.beginPath();G.arc(x+d*26+u*14*(WIND.v<0?-1:1),y-100-u*34,4+u*7,0,7);G.fill()}}
function flBoard(b,on){const p=PL[b.p];if(!p)return;const x=b.x,y=surf(p,x);for(const q of [-14,14]){G.strokeStyle=FI;G.lineWidth=5;G.beginPath();G.moveTo(x+q,y+1);G.lineTo(x+q,y-42);G.stroke();G.strokeStyle='#8a6240';G.lineWidth=2.6;G.stroke()}G.fillStyle=on?'#fff6dc':'#e9d9b4';G.strokeStyle=FI;G.lineWidth=2;G.beginPath();G.roundRect(x-23,y-50,46,27,3);G.fill();G.stroke();G.strokeStyle='#8a7a5c';G.lineWidth=1.6;G.beginPath();for(let i=0;i<3;i++){G.moveTo(x-17,y-43+i*6);G.lineTo(x+(i===2?5:17),y-43+i*6)}G.stroke();fPoly([[x-27,y-50],[x,y-60],[x+27,y-50],[x+24,y-47],[x,y-55],[x-24,y-47]],'#4f7a4c',FI,1.6);if(on){const k=Math.sin(T*5)*2;fPoly([[x-6,y-72+k],[x+6,y-72+k],[x,y-64+k]],'#ffc83d',FI,1.6)}}
/* ---- 岩壁の手がかり・ロープ ---- */
function flHold(h,hot){const v=hashStr(h.id)%50,w=7.4+hh(v)*1.6,t=5+hh(v+3)*1.2,P=[[h.x-w,h.y+1],[h.x-w*.6,h.y-t*.8],[h.x+w*.35,h.y-t],[h.x+w,h.y-t*.1],[h.x+w*.5,h.y+t*.8],[h.x-w*.5,h.y+t*.75]];fPoly(P.map(q=>[q[0]+1,q[1]+2.4]),FIA(.25));
  fPoly(P,h.wet?'#7f93a6':h.loose?'#b9a07e':hot?'#ffe7a6':'#dccbab');fPoly([P[3],P[4],P[5],[h.x-w*.1,h.y+.6]],h.wet?'#64788b':h.loose?'#96805f':'#b09d7c');fPoly(P,null,hot?'#b4690e':FI,hot?2:1.5);
  if(h.wet){G.fillStyle='#d6ecfb';G.beginPath();G.ellipse(h.x-1.6,h.y-2.6,2.4,1.1,-.3,0,7);G.fill();G.fillStyle='#8fc3e6';G.beginPath();G.moveTo(h.x+2,h.y+4);G.quadraticCurveTo(h.x+4.4,h.y+8.4,h.x+2,h.y+9);G.quadraticCurveTo(h.x-.4,h.y+8.4,h.x+2,h.y+4);G.fill()}
  if(h.snow){G.fillStyle='#fbfdff';G.strokeStyle=FI;G.lineWidth=1;G.beginPath();G.ellipse(h.x,h.y-t*.75,w*.8,2.6,0,0,7);G.fill();G.stroke()}
  if(h.loose){G.strokeStyle='#40301f';G.lineWidth=1.4;G.beginPath();G.moveTo(h.x-3.6,h.y-3.4);G.lineTo(h.x-.6,h.y-.4);G.lineTo(h.x-2,h.y+3.4);G.moveTo(h.x-.6,h.y-.4);G.lineTo(h.x+4,h.y-1.8);G.stroke()}}
// ロープ：黒いふち＋だいだい色＋よりの線
function flRope(pts,w,c){G.lineCap='round';G.lineJoin='round';const go=()=>{G.beginPath();pts.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke()};G.strokeStyle=FI;G.lineWidth=w+2.2;go();G.strokeStyle=c?c[0]:'#e8792f';G.lineWidth=w;go();G.strokeStyle=c?c[1]:'#ffc795';G.lineWidth=w*.42;G.setLineDash([2.4,4]);go();G.setLineDash([]);G.lineCap='butt'}
function flPuff(f){const a=Math.min(1,f.life*1.6),r=f.r*(f.sm?1:.9);G.globalAlpha=a;G.fillStyle=f.snow?'#fbfdff':'#e3d6bd';G.strokeStyle=f.snow?'rgba(110,150,185,.8)':'rgba(96,80,58,.8)';G.lineWidth=1.2;G.beginPath();G.arc(f.x,f.y,r,0,7);G.fill();G.stroke();G.fillStyle=f.snow?'rgba(178,206,226,.7)':'rgba(190,172,140,.7)';G.beginPath();G.arc(f.x+r*.22,f.y+r*.28,r*.56,0,7);G.fill();G.globalAlpha=1}
function flStone(v,col){fPoly(v,col||'#8d8479');const c=v.reduce((a,q)=>[a[0]+q[0]/v.length,a[1]+q[1]/v.length],[0,0]);fPoly([v[0],v[1],v[2]||v[1],c],'rgba(255,255,255,.22)');fPoly(v,null,FI,1.8)}
/* ---- 落とし物（水筒・手袋・地図・帽子・方位磁針・双眼鏡）。大きさは 24×24 ほど。(x,y)＝まん中 ---- */
function flLost(k,x,y,s){G.save();G.translate(x,y);G.scale(s||1,s||1);G.lineJoin='round';G.lineCap='round';G.strokeStyle=FI;G.lineWidth=1.9;const B=(c,fn)=>{G.fillStyle=c;G.beginPath();fn();G.fill();G.stroke()};
  if(k==='bottle'){G.rotate(-.35);B('#3f86c4',()=>G.roundRect(-5.5,-6,11,17,4));G.fillStyle='rgba(255,255,255,.45)';G.fillRect(-3.4,-3,2.4,11);B('#e9eef2',()=>G.roundRect(-3.4,-11,6.8,5,1.5));G.strokeStyle='#e8792f';G.lineWidth=2.2;G.beginPath();G.arc(0,-9,6.5,-.4,1.3);G.stroke()}
  else if(k==='glove'){G.rotate(.2);B('#d9583b',()=>{G.moveTo(-6,10);G.lineTo(-6,-1);G.quadraticCurveTo(-7,-10,-3.6,-10);G.quadraticCurveTo(-1.6,-10,-1.4,-6);G.quadraticCurveTo(-.6,-12,2,-11.4);G.quadraticCurveTo(4.4,-10.6,4,-5);G.quadraticCurveTo(6,-8.6,7.6,-6.6);G.quadraticCurveTo(8.6,-5,6,1);G.lineTo(6,10);G.closePath()});B('#f2e3c4',()=>G.roundRect(-7,6.5,14,5.5,2))}
  else if(k==='map'){for(const [i,c] of [[-1,'#f3e6c4'],[0,'#e4d2a4'],[1,'#f3e6c4']])B(c,()=>{G.moveTo(i*8-4,i?-7:-9);G.lineTo(i*8+4,i?-9:-7);G.lineTo(i*8+4,i?7:9);G.lineTo(i*8-4,i?9:7);G.closePath()});G.strokeStyle='#5b8636';G.lineWidth=1.6;G.beginPath();G.moveTo(-9,3);G.quadraticCurveTo(-3,-6,3,2);G.stroke();G.strokeStyle='#d8452e';G.beginPath();G.moveTo(5.5,-3.5);G.lineTo(9.5,.5);G.moveTo(9.5,-3.5);G.lineTo(5.5,.5);G.stroke()}
  else if(k==='cap'){B('#3f7048',()=>{G.moveTo(-10,5);G.quadraticCurveTo(-10,-9,1,-9);G.quadraticCurveTo(10,-8,10,5);G.closePath()});B('#2d5435',()=>{G.moveTo(-10,5);G.quadraticCurveTo(0,1,14,6);G.quadraticCurveTo(15,9,10,9);G.quadraticCurveTo(0,6,-10,8);G.closePath()});B('#e8792f',()=>G.arc(0,-1,2.6,0,7))}
  else if(k==='compass'){B('#d9a441',()=>G.arc(0,1,10,0,7));B('#fbf6e6',()=>G.arc(0,1,7.2,0,7));B('#d9a441',()=>G.arc(0,-10.6,2.4,0,7));G.lineWidth=1.2;B('#d8452e',()=>{G.moveTo(3.6,-4.4);G.lineTo(1.6,2.2);G.lineTo(-1.6,-.2);G.closePath()});B('#e9eef2',()=>{G.moveTo(-3.6,6.4);G.lineTo(1.6,2.2);G.lineTo(-1.6,-.2);G.closePath()})}
  else{B('#3b444c',()=>G.roundRect(-10.5,-3,9.5,13,3));B('#3b444c',()=>G.roundRect(1,-3,9.5,13,3));B('#56626c',()=>G.roundRect(-8.5,-10,6.4,8,2));B('#56626c',()=>G.roundRect(2.1,-10,6.4,8,2));B('#e8792f',()=>G.roundRect(-2.4,-2,4.8,5,1.5));G.lineWidth=1.3;B('#9fd3ee',()=>G.ellipse(-5.8,8.4,3.4,1.8,0,0,7));B('#9fd3ee',()=>G.ellipse(5.8,8.4,3.4,1.8,0,0,7))}
  G.restore()}
const lostIcon=(L,x,y)=>flLost(L.k,x,y,.62);
/* ---- 崩れる足場 ---- */
function flCrumb(c,p,k){const x0=X0(p),x1=X1(p),y=p.pts[0][1],m=(x0+x1)/2,w=x1-x0;
  fPoly([[x0-.5,y-1],[x1+.5,y-1],[x1-1.5,y+8],[m+w*.12+hh(x0)*3,y+13],[x0+w*.25,y+10],[x0+1.5,y+7]],c.snow?'#cfe3f1':'#a88f6e',FI,1.8);G.fillStyle=c.snow?'#fbfdff':'#e2cfa8';G.fillRect(x0+.6,y-.2,w-1.2,3.4);
  G.strokeStyle=c.snow?'#5f93bb':'#4b3723';G.lineWidth=1.4+k*1.2;G.beginPath();const mx=x0+w*(.35+hh(x0+3)*.3);G.moveTo(mx,y);G.lineTo(mx+3,y+4);G.lineTo(mx-1,y+10);G.moveTo(mx+3,y+4);G.lineTo(mx+7,y+6);if(p.crT!=null){G.moveTo(mx-7,y);G.lineTo(mx-5,y+5);G.lineTo(mx-9,y+8)}G.stroke()}
/* ---- 川 ---- */
function flGorge(r,bot){const top=r.y,mid=(r.a+r.b)/2,N=9,P=[],j=(k,s)=>(h2(k,s)-.5)*9;P.push([r.a-2,top]);for(let k=1;k<=N;k++){const f=k/N;P.push([mid-gorgeHW(r,f)+j(k,r.a),top+(bot-top)*f])}for(let k=N;k>=1;k--){const f=k/N;P.push([mid+gorgeHW(r,f)+j(k,r.b),top+(bot-top)*f])}P.push([r.b+2,top]);
  fPoly(P,'#7a6752');G.save();G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.closePath();G.clip();[[.22,'#63523f'],[.5,'#4b3e30'],[.78,'#372d23']].forEach(([f,c],q)=>{G.fillStyle=c;G.beginPath();const y=top+(bot-top)*f;G.moveTo(r.a-10,bot+9);G.lineTo(r.a-10,y);for(let i=0;i<=8;i++)G.lineTo(r.a+(r.b-r.a)*i/8,y+(h2(i+q*9,r.a)-.5)*20);G.lineTo(r.b+10,bot+9);G.closePath();G.fill()});G.restore();
  G.strokeStyle=FI;G.lineWidth=2;G.beginPath();P.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke()}
function flPosts(r){for(const [px,s] of [[r.a-8,-1],[r.b+8,1]]){const y=r.y,t=y-RIV.trav.y;G.strokeStyle=FI;G.lineWidth=2;G.fillStyle='#8a6240';G.save();G.translate(px-s*3,y+2);G.beginPath();G.roundRect(-4,-RIV.trav.y-12,8,RIV.trav.y+13,2.5);G.fill();G.stroke();G.fillStyle='#a47a50';G.fillRect(-2.4,-RIV.trav.y-8,2,RIV.trav.y+6);G.fillStyle='#6d4a2d';G.beginPath();G.roundRect(-6,-RIV.trav.y-15,12,5,2);G.fill();G.stroke();G.restore();
    G.strokeStyle=FI;G.lineWidth=5.6;G.beginPath();G.moveTo(px-s*8,t);G.lineTo(px+s*2,t);G.stroke();G.strokeStyle='#e8792f';G.lineWidth=3.2;G.stroke();G.strokeStyle=FIA(.8);G.lineWidth=1.6;G.beginPath();G.moveTo(px-s*6,t+2);G.lineTo(px-s*22,y+1);G.stroke()}}
function flWater(r,tt){const w=r.W;if(!w)return;const n=w.n,X=i=>r.a+i*WDX,top=i=>-(w.gd[i]+w.h[i])*WPX,bed=i=>-w.gd[i]*WPX,mud=LV.rain>=1,col=mud?['rgba(172,146,100,.88)','rgba(138,112,74,.92)','#e9dcb8']:['rgba(112,186,220,.8)','rgba(58,134,182,.88)','#f3fbff'];
  const run=[];let st=-1;for(let i=0;i<=n;i++){const on=i<n&&w.h[i]*WPX>.8;if(on&&st<0)st=i;if(!on&&st>=0){run.push([st,i-1]);st=-1}}
  for(const [a,b] of run){const wav=i=>top(i)+Math.sin(i*.8+tt*3)*1*Math.min(1,w.h[i]*3),line=(f)=>{for(let i=a;i<=b;i++)i===a?G.moveTo(X(i),wav(i)+f):G.lineTo(X(i),Math.min(bed(i)+1,wav(i)+f))},shape=f=>{G.beginPath();line(f);for(let i=b;i>=a;i--)G.lineTo(X(i),bed(i)+2);G.closePath()};
    G.fillStyle=col[0];shape(0);G.fill();G.fillStyle=col[1];shape(8+Math.sin(tt*2)*1);G.fill();
    let tb=0;for(let i=a;i<=b;i++)tb=Math.max(tb,w.tb[i]);if(tb>.05){for(let i=a;i<b;i++){const t=(w.tb[i]+w.tb[i+1])/2;if(t<.05)continue;G.fillStyle=`rgba(${mud?'96,68,38':'166,124,72'},${Math.min(.85,t)})`;G.beginPath();G.moveTo(X(i),wav(i));G.lineTo(X(i+1)+.5,wav(i+1));G.lineTo(X(i+1)+.5,bed(i+1));G.lineTo(X(i),bed(i));G.fill()}}
    // 流れの線と、水面の線
    G.strokeStyle='rgba(255,255,255,.6)';G.lineWidth=1.8;G.lineCap='round';for(let k=0;k<Math.max(2,(b-a)*WDX/46);k++){const ph=(tt*.5+k*.31)%1,i=a+Math.floor(((k*.618+ph*.35)%1)*(b-a)),d=4+hh(k)*Math.max(2,w.h[i]*WPX-8);if(w.h[i]*WPX<7)continue;G.globalAlpha=Math.sin(ph*Math.PI);G.beginPath();G.moveTo(X(i),wav(i)+d);G.lineTo(X(i)+9+hh(k+2)*9,wav(i)+d);G.stroke()}G.globalAlpha=1;
    G.strokeStyle=FI;G.lineWidth=3.6;G.beginPath();line(0);G.stroke();G.strokeStyle=col[2];G.lineWidth=2;G.beginPath();line(1.4);G.stroke();G.lineCap='butt';
    for(let i=a;i<=b;i++){const v=Math.abs(w.q[i])/(w.h[i]+.05);if(v>1.1&&(i+Math.floor(tt*9))%3===0){G.fillStyle='#fff';G.strokeStyle=FIA(.5);G.lineWidth=.9;G.beginPath();G.arc(X(i),wav(i)-1,1.6+hh(i+Math.floor(tt*9))*2,0,7);G.fill();G.stroke()}}}
  if(r.rising){const px=r.kind==='ford'?r.a+6:r.a+18,y0=r.kind==='ford'?r.y:r.wy-6,H=r.kind==='ford'?r.D+8:42;G.fillStyle='#fff';G.strokeStyle=FI;G.lineWidth=1.8;G.beginPath();G.rect(px-3,y0-8,6,H);G.fill();G.stroke();for(let k=0;k*8<H-4;k++){G.fillStyle=k%2?'#d8322a':'#1e1f22';G.fillRect(px-2,y0-6+k*8,4,4)}}}
