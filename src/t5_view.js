/* ===== 山の見える絵：標高の表から、本物の山の形を、ある方角から見た絵にする =====
   mtView(k, o)＝絵（canvas）を返す（1回かいたらおぼえておく）。o＝｛w,h 大きさ, az 見る方角（度。180＝南を向いて見る＝北から見た山）, mon 月（雪の線）,
     el カメラの高さ（ふもと0〜山頂1）, d 山頂までの距離（山の高さの何倍か）, at [gx,gy,z]＝その地点から山頂を見る, sky 空もかく（1 昼・2 朝夕・3 夜）, hr 時刻, fog もやのこさ, fine 1＝こまかくたどる（大きくかくとき。時間は2倍）｝
   画風：平らな色を4段でぬり分け、山の形のふちに黒い線を入れる */
const VWC={},VWN=[],VWH={};
function vwNoise(x,y){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},a=u*u*(3-2*u),b=v*v*(3-2*v);return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b}
// 山はだの色（山の表の pal で変えられる）。f＝森、m＝草原、r＝岩、s＝砂・ガレ、n＝雪、g＝氷河
const VWP={f:[92,128,84],m:[150,166,98],r:[146,128,108],s:[192,171,140],n:[247,251,254],g:[208,228,239]};
// こまかい標高の表：3倍の細かさにして、急な所ほど岩のでこぼこを足す（rug＝でこぼこの強さ、spire＝［とがった頂上の高さ, 半径］）
function vwFine(k){return vwRun(vwFineG(k))}
// 少しずつ進める計算（function*）を、最後まで進めて答えを返す　vwLater＝1回に約9ミリ秒ずつ進める（画面とボタンが止まらない。はじめの画面で使う）
const vwRun=g=>{let r;do r=g.next();while(!r.done);return r.value};
function vwLater(g,f){const t=performance.now();let r;try{do r=g.next();while(!r.done&&performance.now()-t<9)}catch(e){console.warn(e);return}r.done?f(r.value):setTimeout(()=>vwLater(g,f),0)}
function*vwFineG(k){if(VWH[k])return VWH[k];const G=wLoad(k),m=wM(k),q=3,W=(WNX-1)*q+1,H=(WNY-1)*q+1,Z=mapFine(G,{x:0,y:0,w:WNX-1,h:WNY-1},W,H),rug=m.rug==null?1:m.rug,cw=G.cw/q,O=new Float32Array(W*H),rg=v=>1-Math.abs(v*2-1);
  for(let j=0;j<H;j++){if(!(j&7))yield;for(let i=0;i<W;i++){const x=i/q,y=j/q,a=wSamp(G,G.sx,x,y),b=wSamp(G,G.sy,x,y),s=Math.sqrt(a*a+b*b),n=(rg(vwNoise(x*.62,y*.62))-.5)*.62+(rg(vwNoise(x*1.5+31,y*1.5+9))-.5)*.3;O[j*W+i]=Z[j*W+i]+n*G.cw*.62*rug*Math.min(1,s*1.25+.05)}}
  if(m.spire){const t=wXY(G,m.nodes.top.la,m.nodes.top.lo),[D,R0]=m.spire,n=Math.ceil(R0*4/cw);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const X=Math.round(t.x*q)+i,Y=Math.round(t.y*q)+j,r=Math.hypot(X-t.x*q,Y-t.y*q)*cw;if(X>=0&&Y>=0&&X<W&&Y<H)O[Y*W+X]+=D*(Math.max(0,1-r/R0)-Math.exp(-r*r/(R0*R0*3.2)))}}
  const gx=new Float32Array(W*H),gy=new Float32Array(W*H);for(let j=0;j<H;j++){if(!(j&31))yield;for(let i=0;i<W;i++){const l=Math.max(0,i-1),r=Math.min(W-1,i+1),u=Math.max(0,j-1),b=Math.min(H-1,j+1);gx[j*W+i]=(O[j*W+l]-O[j*W+r])/((r-l)*cw);gy[j*W+i]=(O[u*W+i]-O[b*W+i])/((b-u)*cw)}}
  return VWH[k]={q,W,H,Z:O,gx,gy}}
const mtView=(k,o)=>vwRun(mtViewG(k,o));
function*mtViewG(k,o){o=o||{};const m=wM(k),w=Math.round(o.w||640),h=Math.round(o.h||360),hr=o.hr==null?9:o.hr,key=[k,w,h,Math.round(o.az==null?m.va||0:o.az),o.mon,o.el,o.d,o.ex,o.fov,o.back,o.at?o.at.map(v=>Math.round(v*4)).join('_'):'',o.sky,o.fog,o.fine,o.sy,o.fc].join();if(VWC[key])return VWC[key];
  const G=wLoad(k),N=yield*vwFineG(k),t=wXY(G,m.nodes.top.la,m.nodes.top.lo),base=G.mn+(m.h-G.mn)*.06,H=m.h-base;let az=(o.az==null?m.va||0:o.az)*Math.PI/180,px,py,pz,dist;const ex=o.ex||m.vx||1.25,fov=o.fov||.8,foc=w/2/Math.tan(fov/2),gz=(x,y)=>wHt(G,wCl(x,0,WNX-1),wCl(y,0,WNY-1));
  if(o.at){px=o.at[0];py=o.at[1];dist=Math.hypot(t.x-px,t.y-py)*G.cw;if(dist>G.cw*2)az=Math.atan2(t.x-px,-(t.y-py));if(o.back){px-=Math.sin(az)*o.back/G.cw;py+=Math.cos(az)*o.back/G.cw;dist+=o.back}pz=Math.max(gz(px,py),o.at[2]||0)+(o.up||H*.05)}
  else{dist=H*(o.d||m.vd||3.4);px=t.x-Math.sin(az)*dist/G.cw;py=t.y+Math.cos(az)*dist/G.cw;pz=Math.max(base+H*(o.el==null?m.ve||.4:o.el),gz(px,py)+H*.12)}
  // 山頂が画面の上から sy の所に来るように、地平線の高さを決める
  const hz=h*(o.sy==null?.13:o.sy)+(m.h-pz)*ex/dist*foc,c=mpCv(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),D=im.data,pal=Object.assign({},VWP,m.pal||{}),sn=o.mon==null?m.glac:wSnow(m,o.mon),si=Math.sin(az),co=Math.cos(az);
  const sb0=H*.006,n9=o.fine?1800:900,st1=o.fine?1.003:1.006,st2=o.fine?.035:.07,la=az-1.95,lx=Math.sin(la)*.66,ly=-Math.cos(la)*.66,lz=.75,fog=o.fog==null?.5:o.fog,fc=o.fc||[200,221,233],far=Math.hypot(WNX,WNY)*G.cw,top=new Float32Array(w).fill(h),E=[],q=N.q,W=N.W,HH=N.H,bot=new Float32Array(w).fill(h);
  for(let i=0;i<w;i++){if(!(i&15))yield;const a=(i-w/2)/foc,dx=si+co*a,dy=-co+si*a,Ei=[];E.push(Ei);let yt=h,zl=-1,s=o.at?G.cw*.5:dist*(m.v0||.3),first=1,n0=-9,lt0=0,sm0=0,zz0=0;
    for(let n=0;n<n9&&s<dist+far;n++,s=s*st1+G.cw*st2){const X=px+dx*s/G.cw,Y=py+dy*s/G.cw;if(X<0||Y<0||X>WNX-1||Y>WNY-1){if(!first)break;continue}const fx=Math.min(W-1.01,X*q),fy=Math.min(HH-1.01,Y*q),u=fx|0,v=fy|0,e0=v*W+u,uu=fx-u,vv=fy-v,bl=A=>(A[e0]*(1-uu)+A[e0+1]*uu)*(1-vv)+(A[e0+W]*(1-uu)+A[e0+W+1]*uu)*vv,z=bl(N.Z),y=hz-(z-pz)*ex/s*foc;if(first){first=0;bot[i]=Math.min(h,y)}if(y>=yt)continue;
      const gx=bl(N.gx)*ex,gy=bl(N.gy)*ex,nn=1/Math.sqrt(1+gx*gx+gy*gy),lt=(gx*lx+gy*ly+lz)*nn,sm=Math.sqrt(gx*gx+gy*gy)/ex,zz=z+(vwNoise(X*.5,Y*.5)-.5)*H*.07,f=wCl((s-dist*.5)/(dist*2.4),0,1)*fog,y0=Math.max(0,Math.ceil(y)),y1=Math.min(h-1,Math.ceil(yt)-1);
      // 1つ前の点が見えていれば、そのあいだの明るさ・かたむき・高さを、画素ごとにならして塗り分ける（色のさかいが、段々にならない）
      const gf=wGasp(m.gasp,gx,gy),li=n-n0===1&&yt>y,dl=li?lt0-lt:0,ds=li?sm0-sm:0,dz=li?zz0-zz:0;n0=n;for(let p=y0;p<=y1;p++){const t=li?wCl((p-y)/(yt-y),0,1):0,L=lt+dl*t,M=sm+ds*t,Zp=zz+dz*t,b=.66+.17*wCl((L-.34)*50+.5,0,1)+.17*wCl((L-.62)*50+.5,0,1)+.09*wCl((L-.86)*50+.5,0,1);
        const cl=gf&&Zp>m.glac&&M<.8?pal.g:Zp<m.tree*.88&&M<1.6?pal.f:Zp<m.tree&&M<1.1?pal.m:M>.8?pal.r:pal.s,k=wCl((Zp-sn)/sb0+.5,0,1)*wCl((1.5-M)*20+.5,0,1),cd=b<1?Math.min(1,(1-b)/.17)*(cl===pal.g?1:k):0;   // cd＝雪と氷のかげは、青くする
        const r=(cl[0]+(pal.n[0]-cl[0])*k)*b*(1+.02*cd),g1=(cl[1]+(pal.n[1]-cl[1])*k)*b*(1+.09*cd),b1=(cl[2]+(pal.n[2]-cl[2])*k)*Math.min(Math.max(b,1.02),b*(1+.2*cd)),e=(p*w+i)*4;D[e]=r+(fc[0]-r)*f;D[e+1]=g1+(fc[1]-g1)*f;D[e+2]=b1+(fc[2]-b1)*f;D[e+3]=255}
      lt0=lt;sm0=sm;zz0=zz;
      if(zl>0&&yt<bot[i]-2&&s-zl>G.cw*1.6+s*.04&&yt<h)Ei.push([yt,zl,f]);yt=y;zl=s}
    top[i]=yt;Ei.push([yt,zl,0,1])}
  // 手前の切れ目は、もやにとけこませる
  const lim=h*.2,sb=new Float32Array(w);{const rr=Math.max(2,Math.round(w*.07)),mn=new Float32Array(w);for(let i=0;i<w;i++){let v=h+lim;for(let q=Math.max(0,i-rr);q<=Math.min(w-1,i+rr);q++)v=Math.min(v,bot[q]>=h?h+lim:bot[q]);mn[i]=v}for(let i=0;i<w;i++){let v=0,n=0;for(let q=i-rr;q<=i+rr;q++){v+=mn[wCl(q,0,w-1)];n++}sb[i]=v/n}for(let i=0;i<w;i++){const b=sb[i];for(let p=Math.max(0,Math.floor(b-lim));p<h;p++){const e=(p*w+i)*4;if(!D[e+3])continue;const f=wCl((p-b+lim)/lim,0,1);D[e]+=(220-D[e])*f;D[e+1]+=(233-D[e+1])*f;D[e+2]+=(238-D[e+2])*f}}}
  g.putImageData(im,0,0);
  // 山の形のふちの線：となりの列どうしで、奥行きの近いふちをつなぐ
  g.lineJoin='round';g.lineCap='round';const th=Math.max(1.1,w/420),lk=new Map(),ln=new Map();for(let i=0;i<w-1;i++)for(const e of E[i]){if(e[0]>=h-1)continue;let b=null,bd=5+w/160;for(const e2 of E[i+1]){const d=Math.abs(e2[0]-e[0]);if(d<bd&&Math.abs(e2[1]-e[1])<e[1]*.3){bd=d;b=e2}}if(b)lk.set(e,b)}
  // つながりの長さを数えて、短い切れはしの線は、かかない。もやの中の線は、もやといっしょにうすくする
  for(let i=w-1;i>=0;i--)for(const e of E[i])ln.set(e,lk.has(e)?1+(ln.get(lk.get(e))||0):0);for(let i=0;i<w-1;i++)for(const e of E[i]){const b=lk.get(e);if(b)ln.set(b,Math.max(ln.get(b)||0,ln.get(e)))}
  const mins=w/26;for(let i=0;i<w-1;i++)for(const e of E[i]){const b=lk.get(e);if(!b)continue;const sky=e[3]&&b[3];if(!sky&&ln.get(e)<mins)continue;const mf=1-wCl((e[0]-sb[i]+lim)/lim,0,1);if(mf<.04)continue;g.strokeStyle=sky?`rgba(29,35,40,${mf})`:`rgba(29,35,40,${.78*(1-e[2]*.9)*mf})`;g.lineWidth=sky?th*1.5:th;g.beginPath();g.moveTo(i,e[0]);g.lineTo(i+1.2,b[0]);g.stroke()}
  // 下のほうは、もやにとける
  if(o.mist!==0){const gr=g.createLinearGradient(0,h*.62,0,h);gr.addColorStop(0,'rgba(220,233,238,0)');gr.addColorStop(1,`rgba(220,233,238,${o.mist==null?.85:o.mist})`);g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}
  let R=c;if(o.sky){R=mpCv(w,h);const x=R.getContext('2d'),l=x.createLinearGradient(0,0,0,h),sk=o.sky===3?['#0e1830','#22375c','#4a6485']:o.sky===2?['#3b4f7d','#d9907c','#f6d5a2']:['#5fa3cf','#a9d3e8','#e4eff0'];l.addColorStop(0,sk[0]);l.addColorStop(.6,sk[1]);l.addColorStop(1,sk[2]);x.fillStyle=l;x.fillRect(0,0,w,h);x.drawImage(c,0,0)}
  R.sumX=w/2;R.sumY=hz-(m.h-pz)*ex/dist*foc;R.topY=top;VWC[key]=R;VWN.push(key);while(VWN.length>22)delete VWC[VWN.shift()];return R}
// 見ばえのよいカメラの置き場所をさがす：手前の斜面で山がかくれない、はなれぐあい・高さ・向き（az から24度まで）をえらぶ。戻り値は mtView の {az,d,el}
const VWQ={};function vwBest(k,az,as,sy){const K=[k,Math.round(az),as.toFixed(2),sy].join();if(VWQ[K])return VWQ[K];const m=wM(k),G=wLoad(k),t=wXY(G,m.nodes.top.la,m.nodes.top.lo),base=G.mn+(m.h-G.mn)*.06,H=m.h-base,ex=m.vx||1.25,w=44,h=w/as,foc=w/2/Math.tan(.4),far=Math.hypot(WNX,WNY)*G.cw,gz=(x,y)=>wHt(G,wCl(x,0,WNX-1),wCl(y,0,WNY-1));let best=null;
  const go=(da,f,el)=>{const a0=(az+da)*Math.PI/180,si=Math.sin(a0),co=Math.cos(a0),dist=H*(m.vd||3.4)*f,px=t.x-si*dist/G.cw,py=t.y+co*dist/G.cw,pz=Math.max(base+H*el,gz(px,py)+H*.12),hz=h*sy+(m.h-pz)*ex/dist*foc,yS=h*sy;let cut=0,over=0,hid=0;
    for(let i=0;i<w;i++){const a=(i-w/2)/foc,dx=si+co*a,dy=-co+si*a;let yt=h,s=dist*.3,fi=1;for(let n=0;n<260&&s<dist*2.2+far*.2;n++,s=s*1.022+G.cw*.2){const X=px+dx*s/G.cw,Y=py+dy*s/G.cw;if(X<0||Y<0||X>WNX-1||Y>WNY-1){if(!fi)break;continue}const y=hz-(wHt(G,X,Y)-pz)*ex/s*foc;if(fi){fi=0;cut+=Math.max(0,h*.93-y)}if(y<yt)yt=y}over+=Math.max(0,yS-1-yt);if(Math.abs(i-w/2)<1)hid+=Math.max(0,yS-yt)}
    const v=cut/(w*h)*3+over/(w*h)*9+hid/h*4+Math.abs(da)*.004+Math.abs(Math.log(f))*.16+Math.max(0,el-.32)*.3;if(!best||v<best.v)best={v,az:az+da,d:(m.vd||3.4)*f,el}};
  for(const da of [0,12,-12,24,-24]){for(const f of [1,.78,1.28,.6,1.6])for(const el of [.32,.52,.74,.95])go(da,f,el);if(best.v<.16)break}return VWQ[K]=best}
// 登山口から見た方角（度）：登山口→山頂の向き
function vwFace(m,rt){const G=wLoad(m.k),R=wRoute(m,rt)||wStd(m),a=wXY(G,m.nodes[R.p[0]].la,m.nodes[R.p[0]].lo),t=wXY(G,m.nodes.top.la,m.nodes.top.lo);return(Math.atan2(t.x-a.x,-(t.y-a.y))*180/Math.PI+360)%360}
