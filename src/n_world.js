/* ===== ノイズ（simplex-noise。読みこめないときは中の値ノイズ） ===== */
let N2=null,N4=null;
function initNoise(){
  if(window.SimplexNoise){try{const sn=new window.SimplexNoise('yama');N2=(x,y)=>sn.noise2D(x,y);N4=(x,y,z,w)=>sn.noise4D(x,y,z,w);return}catch(e){}}
  const P=new Uint8Array(512),r=rng('yama');for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));const t=P[i];P[i]=P[j];P[j]=t}for(let i=0;i<256;i++)P[i+256]=P[i];
  const sm=t=>t*t*(3-2*t);
  N2=(x,y,per)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=sm(xf),v=sm(yf);const m=per?(q=>((q%per)+per)%per):(q=>q);
    const h=(a,b)=>P[P[m(a)&255]+(m(b)&255)]/127.5-1;const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
  N4=null;
}
function fbm(x,y,o){o=o||4;let s=0,a=1,f=1,n=0;for(let i=0;i<o;i++){s+=a*N2(x*f+i*17.3,y*f);n+=a;a*=.5;f*=2}return s/n}
// つなぎ目のないもよう（u,v は 0〜1）
function tileFbm(u,v,scale,o,off){o=o||4;off=off||0;let s=0,a=1,f=1,n=0;
  for(let i=0;i<o;i++){let val;
    if(N4){const A=u*6.2832,B=v*6.2832,r=scale*f/6.2832;val=N4(Math.cos(A)*r+off+i*7,Math.sin(A)*r,Math.cos(B)*r,Math.sin(B)*r)}
    else{const per=Math.round(scale*f);val=N2(u*per+off,v*per,per)}
    s+=a*val;n+=a;a*=.5;f*=2}return s/n}

/* ===== 斜面の質感（はじめに1回だけ作る） ===== */
const TEX={};
function makeTextures(){
  const S0=256;
  const mk=(name,fn)=>{const c=document.createElement('canvas');c.width=c.height=S0;const x=c.getContext('2d');const im=x.createImageData(S0,S0),d=im.data;
    for(let j=0;j<S0;j++)for(let i=0;i<S0;i++){const u=i/S0,v=j/S0,o=(j*S0+i)*4;const c3=fn(u,v,i,j);d[o]=c3[0];d[o+1]=c3[1];d[o+2]=c3[2];d[o+3]=255}
    x.putImageData(im,0,0);TEX[name]={c,p:g.createPattern(c,'repeat')}};
  const cl=v=>Math.max(0,Math.min(255,v));
  mk('grass',(u,v)=>{const n=tileFbm(u,v,6,4,1),m=tileFbm(u,v,24,2,5);const k=1+n*.22+m*.08;return[cl(120*k),cl(152*k),cl(84*k)]});
  mk('brush',(u,v)=>{const n=tileFbm(u,v,5,4,2),m=tileFbm(u,v,30,2,9);const k=1+n*.28+m*.12;const leaf=m>.35?18:0;return[cl(70*k+leaf),cl(98*k+leaf*.5),cl(56*k)]});
  mk('rock',(u,v)=>{const n=tileFbm(u,v,4,5,3),w=tileFbm(u,v,10,3,11);
    const band=Math.sin((v*9+u*2.0+n*1.6)*6.2832);const crack=Math.abs(tileFbm(u,v,7,3,21))<.03?-38:0;
    const k=1+n*.18+band*.07+w*.06;const g0=134*k+crack;return[cl(g0+4),cl(g0),cl(g0-8)]});
  mk('scree',(u,v)=>{const n=tileFbm(u,v,5,3,4),st=tileFbm(u,v,28,2,13);const stone=st>.22?(st>.42?26:-30):0;const k=1+n*.15;
    return[cl(162*k+stone),cl(152*k+stone),cl(138*k+stone)]});
  mk('snow',(u,v)=>{const n=tileFbm(u,v,4,4,6),m=tileFbm(u,v,18,2,15);const k=n*14+m*5;return[cl(234+k),cl(240+k),cl(248+k*.6)]});
  mk('ash',(u,v)=>{const n=tileFbm(u,v,5,4,7),st=tileFbm(u,v,32,2,17);const red=st>.4?30:0;const k=1+n*.25;return[cl(84*k+red),cl(76*k+red*.3),cl(70*k)]});
  // 雲（なみの形）
  TEX.clouds=[0,1,2].map(k=>{const W=360,H=150,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),d=im.data;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const nx=(i-W/2)/(W/2),ny=(j-H*.6)/(H*.55);const fall=Math.max(0,1-nx*nx-ny*ny*1.3);
      const n=fbm(i*.018+k*40,j*.022+k*9,4)*.5+.5;const a=Math.max(0,Math.min(1,(n*fall-.18)*2.4));const o=(j*W+i)*4;d[o]=d[o+1]=d[o+2]=255;d[o+3]=a*230}
    x.putImageData(im,0,0);return c});
  // 噴煙
  TEX.plume=(()=>{const W=220,H=300,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H),d=im.data;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){const t=1-j/H,wid=.18+t*.8,nx=(i-W/2)/(W/2*wid);const fall=Math.max(0,1-nx*nx)*(j>H*.04?1:0);
      const n=fbm(i*.03,j*.03+5,4)*.5+.5;const a=Math.max(0,Math.min(1,(n*fall-.15)*2));const o=(j*W+i)*4;const gr=95+n*60;d[o]=gr;d[o+1]=gr-6;d[o+2]=gr-10;d[o+3]=a*235}
    x.putImageData(im,0,0);return c})();
}

/* ===== 山をつくる：稜線ぞいのトレイルと、手前の斜面 ===== */
// 山の形（トレイルの起伏・崖・急斜面・倒木・ひび・大きなできごとの場所）は、単元IDとレベルから毎回同じに作る。
function buildMountain(unitId,lvNum){
  const rnd=rng(unitId+'#'+lvNum),C=TUNE.C,LV=TUNE.level[lvNum]||TUNE.level[3];
  const defs=LV.zones.map(id=>Object.assign({id},TUNE.zone[id]));
  const sum=defs.reduce((a,z)=>a+z.len,0),sc=TUNE.totalLen/sum;
  const wxv=(kind,id)=>((LV.wx[kind]||{})[id])||0;
  let x=0;const zs=defs.map(z=>{const len=Math.round(z.len*sc);const o=Object.assign(z,{a:x,b:x+len,len});x+=len;
    o.thin=(LV.thin||[]).includes(z.id);o.rain=wxv('rain',z.id);o.snowfall=wxv('snow',z.id);o.storm=wxv('storm',z.id);o.ashfall=wxv('ash',z.id);
    if(z.id==='forest'&&o.rain>0)o.hint='樹林帯です。雨で沢が増水しています。倒れた木は、左足（D）と右足（K）を順に押してまたぎます。';
    o.exposed=['ridge','top','crater'].includes(z.id);
    if(z.id==='ridge'&&o.storm>0)o.hint='稜線です。雷雲が近づいています。「風が来ます」と出たら、↓を押し続けて身をかがめます。';
    return o});
  const Z=id=>zs.find(z=>z.id===id);
  const cliffs=[],steeps=[],slabs=[],obs=[],deco=[],peaks=[],bigs=[];
  const ices=[];
  const busy=(p,w)=>cliffs.some(c=>Math.abs(c.x-p)<w)||steeps.concat(slabs,ices).some(q=>p>q.a-w-200&&p<q.b+w);
  // 崖（岩場）：F＝左手、J＝右手。岩のある側の手を出す
  const rk=Z('rock');
  for(let k=0;k<LV.cliffs;k++){const p=rk.a+rk.len*(.22+.5*k/Math.max(1,LV.cliffs-1||1))+rnd()*120;
    const h=Math.round(LV.cliffH[0]+rnd()*(LV.cliffH[1]-LV.cliffH[0])),n=Math.ceil(h/TUNE.hold);
    const holds=[];let side=rnd()<.5?'L':'R';
    for(let i=0;i<n;i++){if(i>0)side=rnd()<LV.same?side:(side==='L'?'R':'L');holds.push({side,loose:i>0&&i<n-1&&rnd()<LV.loose})}
    const rope=lvNum>=2&&k===LV.cliffs-1&&LV.rope;
    if(rope){const rh=Math.round(TUNE.ropeH[0]+rnd()*(TUNE.ropeH[1]-TUNE.ropeH[0]));cliffs.push({x:Math.round(p),h:rh,holds:[],rope:true,done:false})}
    else cliffs.push({x:Math.round(p),h:n*TUNE.hold,holds,done:false})}
  // 凍った斜面（アイゼンをつけて歩く）
  if(LV.ice&&Z('snow')){const z=Z('snow');const a=z.a+z.len*.5+rnd()*60;ices.push({a,b:a+300,sign:a-200})}
  // 手と足を組み合わせて登る岩（レベル4・5）
  for(let k=0;k<LV.slab;k++){const a=rk.a+rk.len*.62+rnd()*100;if(busy(a,200))continue;const len=182,n=Math.ceil(len/TUNE.slabStep);
    const seq=[];let pr=rnd()<.5?0:1;for(let i=0;i<n;i++){if(i>0)pr=rnd()<.25?(2+Math.floor(rnd()*2)):(pr===0?1:0);seq.push(pr)}   // 0:左手＋左足 1:右手＋右足 2:左手＋右足 3:右手＋左足
    slabs.push({a,b:a+n*TUNE.slabStep,seq})}
  // 急な斜面：D＝左足、K＝右足 を交互に
  LV.steep.forEach(id=>{const z=Z(id);if(!z)return;[.22,.7].forEach(f=>{const a=z.a+z.len*f+rnd()*80;const len=260+rnd()*80;if(!busy(a,150)&&!busy(a+len,150))steeps.push({a,b:a+len,snow:id==='snow'})})});
  // 岩の段（手と足で乗りこえる）・下りの段・倒木・ひび・クレバス。山頂に近いほど、レベルが高いほど多く高い
  const RG=LV.rugged;
  const PAT=[['LH','RF','RH','LF'],['RH','LF','LH','RF'],['LH','LF','RH','RF'],['RH','RF','LH','LF']];
  function step(p,top,sum){const h=Math.round(RG.h[0]+rnd()*(RG.h[1]-RG.h[0])*(sum?1:top?.8:.6));const n=Math.min(4,Math.max(2,RG.seq-(top?0:1)));
    const pat=PAT[Math.floor(rnd()*4)];return{x:p,w:12,type:'step',h,seq:pat.slice(0,n)}}
  zs.forEach(z=>{let p=z.a+(z.id==='forest'?300:220);const top=['ridge','top','crater'].includes(z.id),sum=z.id==='top'||z.id==='crater';
    const gapMin=sum?150:top?220:300,gapR=sum?160:240;
    while(p<z.b-160){p+=(gapMin+rnd()*gapR)/RG.n;if(p>z.b-120)break;if(busy(p,100)||obs.some(o=>Math.abs(o.x-p)<90))continue;
      const r=rnd();
      if(z.id==='forest'){obs.push({x:p,w:30,type:'log',seq:rnd()<.5?['LF','RF']:['RF','LF'],h:0})}
      else if(z.id==='snow'){if(RG.crev&&r<.45&&obs.filter(o=>o.type==='crev').length<RG.crev*2)obs.push({x:p,w:44+rnd()*26,type:'crev'});else if(r<.75)obs.push(step(p,top,sum))}
      else if((z.id==='scree'||z.id==='ash')&&r<.4){obs.push({x:p,w:44,type:'crack'})}
      else if(r<(sum?.82:.68)){obs.push(step(p,top,sum))}
      else{obs.push({x:p,w:10,type:'down',h:Math.round(18+rnd()*(sum?26:16))})}}
    if(z.id==='top'&&RG.crev>2){const p2=z.a+z.len*.35;if(!busy(p2,80)&&!obs.some(o=>Math.abs(o.x-p2)<80))obs.push({x:p2,w:50,type:'crev'})}
  });
  obs.sort((p,q)=>p.x-q.x);
  // 稜線の高さ：のぼりの急さを足していく（崖・岩の段では一気に上がり、下りの段では下がる）。けわしい所ほど、上り下りをくり返すジグザグにする
  const len=x+300,n=Math.ceil(len/C)+1,Rg=new Float32Array(n),zi=new Uint8Array(n);
  let y=0,k=0;const ph1=rnd()*6,ph2=rnd()*6;const cs=cliffs.slice().sort((p,q)=>p.x-q.x);let ci=0,oi=0;
  for(let i=0;i<n;i++){const px=i*C;while(k<zs.length-1&&px>=zs[k].b)k++;zi[i]=k;
    const z=zs[k],nz=zs[Math.min(k+1,zs.length-1)],t=Math.max(0,(px-(z.b-300))/300);
    let r=z.rise*(1-t)+nz.rise*t;
    const zz=(z.exposed?1:z.id==='forest'?.4:.7);
    if(ices.some(q=>px>=q.a-40&&px<q.b))r=.12;else if(steeps.some(q=>px>=q.a&&px<q.b))r=.62;else if(slabs.some(q=>px>=q.a&&px<q.b))r=.5;
    else r+=zz*(.2*Math.sin(px/230+ph1)+.12*Math.sin(px/83+ph2));
    if(cs.some(c=>Math.abs(px-c.x)<60)||obs.some(o=>(o.type==='crev'||o.type==='crack'||o.type==='log')&&px>o.x-30&&px<o.x+o.w+30))r=Math.min(r,.05);
    y-=Math.max(-.3,r)*C;
    while(ci<cs.length&&px>=cs[ci].x){y-=cs[ci].h;ci++}
    while(oi<obs.length&&px>=obs[oi].x){const o=obs[oi];if(o.type==='step')y-=o.h;if(o.type==='down')y+=o.h;oi++}
    Rg[i]=y}
  for(let p=0;p<len;p+=20+rnd()*24){const z=zs[zi[Math.min(n-1,Math.floor(p/C))]];deco.push({x:p,d:16+rnd()*rnd()*440,s:.6+rnd()*.8,t:z.off,v:rnd()})}
  zs.filter(z=>z.id==='rock'||z.id==='scree'||z.id==='ash').forEach(z=>{for(let p=z.a;p<z.b;p+=180+rnd()*260)peaks.push({x:p,h:70+rnd()*150,w:40+rnd()*60,dark:z.id==='ash'})});
  zs.filter(z=>z.id==='snow'||z.id==='ridge').forEach(z=>{for(let p=z.a-200;p<z.b;p+=420+rnd()*380)peaks.push({x:p,h:120+rnd()*170,w:110+rnd()*120,snow:1})});
  // 大きなできごと（地図に仕掛ける。ここではかならず問題が出る）
  LV.big.forEach(type=>{const z=Z(TUNE.bigZone[type]);if(!z)return;let p=0,tries=0;
    do{p=z.a+z.len*(.4+rnd()*.4)}while(busy(p,160)&&tries++<30);bigs.push({x:p,type,done:false})});
  bigs.sort((p,q)=>p.x-q.x);
  const streams=bigs.filter(e=>e.type==='flood').map(e=>({x:e.x+10}));
  // 道具の看板（使う場所の手前。リュックから出しておく）
  const signs=[];cliffs.filter(c=>c.rope).forEach(c=>signs.push({x:c.x-260,t:['この先 ロープの崖','リュック（I）からロープ']}));
  ices.forEach(q=>signs.push({x:q.sign,t:['この先 凍った斜面','リュック（I）からアイゼン']}));
  const tz=zs.find(z=>z.thin);if(tz)signs.push({x:tz.a-220,t:['この先 空気がうすい','リュック（I）から酸素ボンベ']});
  const top=zs[zs.length-1];
  return{C,n,len,R:Rg,zi,zs,cliffs,steeps,slabs,ices,signs,obs,deco,peaks,bigs,streams,summit:top.a+260,lv:lvNum,LV};
}
const M=()=>S.mt;
function idx(x){return Math.max(0,Math.min(M().n-1,Math.floor(x/M().C)))}
function ridgeY(x){const m=M(),f=x/m.C,i=Math.max(0,Math.min(m.n-2,Math.floor(f))),t=Math.max(0,Math.min(1,f-i));return m.R[i]*(1-t)+m.R[i+1]*t}
function zoneAt(x){return M().zs[M().zi[idx(x)]]}
function inSec(list,x){return list.find(q=>x>=q.a&&x<q.b)||null}
function cliffAhead(x0,x1){return M().cliffs.find(c=>c.x>x0&&c.x<=x1)||null}

/* ===== 亡きがら（お守り）を置く：滑落した地点の、手前の斜面 ===== */
// 亡きがらは、滑落した登山者の姿を灰色にして、斜面に横たえる（姿は gameMarks の avatarSvg。ないときは代わりの姿）
function grayAvatar(svg,done){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=100;c.height=120;const x=c.getContext('2d');x.drawImage(im,0,0,100,120);
    try{const d=x.getImageData(0,0,100,120),p=d.data;for(let i=0;i<p.length;i+=4){const v=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.8+30;p[i]=p[i+1]=p[i+2]=v}x.putImageData(d,0,0)}
    catch(e){const c2=document.createElement('canvas');c2.width=100;c2.height=120;const y=c2.getContext('2d');y.filter='grayscale(1) brightness(.85)';y.drawImage(c,0,0);done(c2);return}
    done(c)};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="100" height="120">${svg}</svg>`)}
function placeRemains(marks){
  const list=[];
  const dOf=(id,i)=>{let h=0;for(const c of String(id||i))h=(h*31+c.charCodeAt(0))>>>0;return 70+(h%70)};
  marks.forEach((m,i)=>{let x=Math.max(120,Math.min(M().summit-200,Number(m.x)||0));list.forEach(r=>{if(Math.abs(r.x-x)<40)x+=46});
    const r={x,d:dOf(m.id,i),mark:m,taken:false,img:null};list.push(r);grayAvatar(m.avatarSvg||avatarFromNums(m.avatar||{}),c=>r.img=c)});
  const need=Math.max(0,(R.charms||0)-list.length);
  const ev=M().zs.filter(z=>['rock','scree','snow','ridge','ash'].includes(z.id));
  for(let i=0;i<need;i++){const z=ev[(i*2+1)%ev.length];const x=z.a+z.len*(.3+.4*((i*.37)%1));
    const r={x,d:80+i*17%50,mark:{id:null,icon:-1,phraseId:null,hazard:''},taken:false,img:null};list.push(r);grayAvatar(avatarFromNums({wear:i,pack:i,hat:i}),c=>r.img=c)}
  return list;
}
