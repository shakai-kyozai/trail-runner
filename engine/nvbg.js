/* ===== 世界の山の遠景と空 =====
   本物の標高の表（engine/wdem.js）から、道の上のそれぞれの場所で、まわり360度の山なみがどう見えるかを計算してかく（たての高さは NBV 倍に強めている）。
   空の色・太陽と月の場所・雲の量と速さ・霧は、いまの時刻と天気（engine/env.js の NV）で変わる。風向きや天気の変わり目は、雲を見ればわかる。
   絵は、登山口・山小屋・目印・山頂ごとに一度だけかいておき、進むにつれて重ねて入れかえる。 */
const NBW=2400,NBH=480,NBY=262,NBV=1.7,NBM=236;   // 1周360度の横長の絵の大きさ。NBY＝目の高さの位置、NBM＝山の高さの上限
const NB={k:'',P:[],sk:null,skk:'',cl:null,az:null,lt:null};
const nbF=a=>NBM*Math.tanh(a*NBW/6.2832*NBV/NBM);   // 見上げる角度 → 絵の上の高さ
const nbMix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),nbC=(a,k)=>k==null?`rgb(${a.join()})`:`rgba(${a.join()},${k})`,nbH=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
// (gx,gy)＝見る場所（標高の表のマス）、z＝目の高さ（m）
function nbPano(E,gx,gy,z){const c=document.createElement('canvas');c.width=NBW;c.height=NBH;const x=c.getContext('2d'),G0=E.G,cw=G0.cw/1000,N=NBW/6,B=11,m=E.m,sn=E.Q.sn,hz=[205,221,231];
  const P=m.pal||{r:[140,128,112],m:[132,150,96]},rock=P.r,mead=vgMead(P.m||[132,150,96],E),wood=vgFar(E),rnd=(m.veg||[]).reduce((a,q)=>a+(/broad|decid|birch|gum/.test(q[0])?q[1]:0),0),snow=[240,246,250];
  // 近い所（1km より手前）は、足もとの山はだにかくれるのでかかない
  const d0=1,D=[];for(let d=Math.max(WNX,WNY)*cw;d>d0;d/=1.055)D.push(d);D.push(d0);const bn=D.length/B,A=[];for(let b=0;b<B;b++)A.push({a:new Float32Array(N).fill(-9),h:new Float32Array(N),d:new Float32Array(N),s:new Float32Array(N),g:new Uint8Array(N)});
  for(let i=0;i<N;i++){const az=i/N*6.2832,dx=Math.sin(az)/cw,dy=-Math.cos(az)/cw,lx=-Math.cos(az),ly=-Math.sin(az);   // (lx,ly)＝画面の左から来る光
    for(let k=0;k<D.length;k++){const d=D[k],X=gx+dx*d,Y=gy+dy*d;if(X<1||Y<1||X>WNX-2||Y>WNY-2)continue;const h=wHt(G0,X,Y),a=(h-z)/1000/d-d/12742,b=Math.min(B-1,(k/bn)|0),o=A[b];if(a>o.a[i]){const p=wSamp(G0,G0.sx,X,Y),r=wSamp(G0,G0.sy,X,Y);o.a[i]=a;o.h[i]=h;o.d[i]=d;o.s[i]=p*lx+r*ly;o.g[i]=h>m.glac&&p*p+r*r<.385&&wGasp(m.gasp,p,r)?1:0}}}
  // いちばん遠く：標高の表の外の、低い山なみ（かすんだ線）
  x.lineJoin='round';{const r=rng(hashStr(m.k+'far'));x.fillStyle=nbC(nbMix(hz,[150,178,198],.45));x.beginPath();x.moveTo(0,NBH);const f=Array.from({length:7},()=>[2+Math.floor(r()*17),r()*7,r()]);for(let X=0;X<=NBW;X+=8){let v=0;for(const q of f)v+=Math.sin(X/NBW*6.2832*q[0]+q[1])*q[2];x.lineTo(X,NBY-nbF(-Math.min(.3,z/1000/90))-9-v*4.5)}x.lineTo(NBW,NBH);x.fill()}
  const w=NBW/N,jag=(i,b)=>(hh(i*1.7+b*31)-.5);
  A.forEach((o,b)=>{const ys=[],M=N+1;let any=0;for(let i=0;i<M;i++){const k=i%N,on=o.a[k]>-8;if(on)any=1;ys.push(on?NBY-nbF(o.a[k])+jag(k,b)*(1.4+b*.35):null)}if(!any)return;   // 最後の1つは、はじめと同じ（絵のつぎ目を合わせる）
    const f=b/(B-1),hk=wCl(.74-.74*f,0,.8),line=1+f*1.2,hs=q=>o.h[q%N],ds=q=>o.d[q%N],ss=q=>o.s[q%N];
    // 続いている所ごとにぬる
    let i=0;while(i<M){while(i<M&&ys[i]==null)i++;if(i>=M)break;let j=i;while(j<M&&ys[j]!=null)j++;if(j-i<4){i=j;continue}
      // 標高の表のはしで切れる山は、はしへ向かってだんだん低くする（がけのように切れて見えないように）
      if(!(i===0&&j===M))for(let q=i;q<j;q++){const e=wCl(Math.min(i?q-i:99,j<M?j-1-q:99)/46,0,1),lo=NBY+170;if(e<1&&ys[q]<lo)ys[q]=lo+(ys[q]-lo)*e*e*(3-2*e)}
      const X=q=>q*w,path=()=>{x.beginPath();x.moveTo(X(i),NBH);for(let q=i;q<j;q++)x.lineTo(X(q),ys[q]);x.lineTo(X(j-1),NBH);x.closePath()};
      // 尾根の線から下へ、つづいた面をぬる。dep(q)＝下へのびる長さ（0 以下＝ぬらない）
      const strip=(dep,wv)=>{x.beginPath();let a=-1;for(let q=i;q<=j;q++){const v=q<j?dep(q):0;if(v>0){if(a<0)a=q}else if(a>=0){const e=q-1;x.moveTo(X(a)-w*.8,ys[a]-3);for(let r=a;r<=e;r++)x.lineTo(X(r),ys[r]-3);x.lineTo(X(e)+w*.8,ys[e]-3);for(let r=e;r>=a;r--)x.lineTo(X(r)+(r%N?(hh(r*2.3+b)-.5)*w*wv:0),ys[r]+dep(r)*Math.min(1,a>0?(r-a+.6)/2.5:1,e<N?(e-r+.6)/2.5:1));x.closePath();a=-1}}x.fill()};
      let mh=0;for(let q=i;q<j;q++)mh+=hs(q);mh/=j-i;const base=mh<m.tree&&m.tree<9000||m.tree>=9000?wood:mh<(m.tree||m.mead==null?m.tree+(m.h-m.tree)*.35:m.mead)?mead:rock;
      path();x.fillStyle=nbC(nbMix(nbMix(base,rock,mh>m.tree?.45:.1),hz,hk));x.fill();x.save();path();x.clip();
      // 岩の色：森林限界より上　雪：雪の線より上
      for(const [lim,col] of [[m.tree<9000?m.tree||m.mead||0:1e5,m.tree?nbMix(mead,rock,.6):rock],[sn,snow]]){if(lim>=8800)continue;x.fillStyle=nbC(nbMix(col,hz,hk*(col===snow?.55:1)));strip(q=>hs(q)<=lim?0:Math.min(NBH,NBY-nbF((lim-z)/1000/ds(q)-ds(q)/12742)-ys[q]+jag(q%N,b+7)*(12+20*f)-1),.9)}
      // 氷河：雪の線より下でも、ゆるい斜面に残っている氷
      if(m.glac<sn){x.fillStyle=nbC(nbMix([206,226,238],hz,hk*.55));strip(q=>o.g[q%N]&&hs(q)<=sn?(10+16*f)*(.6+hh((q%N)*2.9+b)*.7):0,.9)}
      // 光の当たらない面：左から光がさしているとして、右を向いた面を暗くする
      x.fillStyle=nbC(nbMix([38,56,74],hz,hk*.8),.24+.1*f);strip(q=>ss(q)>-.12?0:(18+36*f)*Math.min(1.6,-ss(q)*1.7)*(.7+hh((q%N)*5.1+b)*.62),.9);
      x.fillStyle=nbC([255,255,255],.13);strip(q=>ss(q)<.3?0:4+hh((q%N)*3.3+b)*10*(1+f),.5);
      // 尾根からおりる、岩のすじ
      x.strokeStyle=nbC(nbMix([44,60,76],hz,hk*.9),.4);x.lineWidth=.9+f*.5;x.beginPath();for(let q=i+2;q<j-2;q++){if(ys[q]>ys[q-1]||ys[q]>ys[q+1]||ys[q]>ys[q-2]-.6&&ys[q]>ys[q+2]-.6||hs(q)<m.tree&&m.tree<9000)continue;let X0=X(q),Y=ys[q];x.moveTo(X0,Y);const n=2+Math.floor(hh(q*1.9+b)*3);for(let t=0;t<n;t++){X0+=(hh(q*3.1+t*7+b)-.36)*(9+8*f);Y+=(6+hh(q*2.7+t*5)*8)*(1+f*.8);x.lineTo(X0,Y)}}x.stroke();
      // 近い森の木
      if(b>=B-4)for(let q=i;q<j;q++)for(let t=0;t<2+b-B+4;t++){const hx=hh(q*7.7+t*13+b),dy=4+hh(q*3.1+t*29+b)*(24+40*f);if(hs(q)-dy*6<m.tree&&hs(q)<Math.min(m.tree+20,sn+400)&&hh(q+t*3.7)<.8){const s=4+f*6*(.6+hx),X0=X(q)+hx*w,Y=ys[q]+dy;x.fillStyle=nbC(nbMix(wood.map(v=>v*(hx<.5?.78:1.12)),hz,hk));x.beginPath();if(hh(q*1.3+t*5.7+b)<rnd)x.arc(X0,Y-s*.5,s*.62,0,7);else{x.moveTo(X0,Y-s*1.5);x.lineTo(X0+s*.5,Y);x.lineTo(X0-s*.5,Y)}x.fill()}}
      x.restore();x.strokeStyle=nbC(nbMix([44,60,76],hz,hk*.95),.85);x.lineWidth=line;x.beginPath();for(let q=i;q<j;q++)q===i?x.moveTo(X(q),ys[q]):x.lineTo(X(q),ys[q]);x.stroke();i=j}
    // 谷のもや
    const g=x.createLinearGradient(0,NBY-20,0,NBH);g.addColorStop(0,nbC(hz,0));g.addColorStop(1,nbC(hz,.34));x.fillStyle=g;x.fillRect(0,0,NBW,NBH)});
  return c}
// 道の上の場所（登山口・区間の終わり）ごとに、絵を用意する
function nbBuild(){const E=NV,k=E.seed;if(NB.k===k)return;NB.k=k;NB.P=[];NB.az=null;NB.skk='';const L=E.R.legs;L.forEach((l,i)=>{const a=l.pts[0],b=l.pts[LEGN];if(!i)NB.P.push({x:a[0],y:a[1],z:a[2]+4});NB.P.push({x:b[0],y:b[1],z:b[2]+4})});
  NB.cl=[];const r=rng(hashStr(k+'cl'));for(let i=0;i<4;i++){const c=document.createElement('canvas');c.width=300;c.height=120;const x=c.getContext('2d'),n=5+i,b=[];x.translate(0,18);for(let j=0;j<n;j++)b.push([42+j*216/(n-1),58-Math.sin((j+.5)/n*Math.PI)*(18+r()*14),18+Math.sin((j+.5)/n*Math.PI)*19]);
    const sh=(dy,col)=>{x.fillStyle=col;x.beginPath();b.forEach(q=>{x.moveTo(q[0]+q[2],q[1]+dy);x.arc(q[0],q[1]+dy,q[2],0,7)});x.roundRect(26,52+dy,248,24,12);x.fill()};sh(5,'#a9c4d6');sh(0,'#ffffff');NB.cl.push(c)}}
const nbImg=i=>{const p=NB.P[Math.max(0,Math.min(NB.P.length-1,i))];if(!p.c)p.c=nbPano(NV,p.x,p.y,p.z);return p.c};
// 空の色（太陽の高さ・雲の量・標高で決まる）
function nbSky(E){const u=E.alt==null?40:E.alt,cl=E.cloud,k=[u.toFixed(1),cl.toFixed(2),(E.z/400|0),E.snow.toFixed(1)].join();if(k===NB.skk)return NB.sk;NB.skk=k;const c=NB.sk||(NB.sk=document.createElement('canvas'));c.width=4;c.height=256;const x=c.getContext('2d');
  const day=['#4f97c9','#86bfdf','#c3e0ec','#f0f3e4'].map(nbH),dusk=['#40548f','#8f7ea6','#eda277','#fbd79a'].map(nbH),nig=['#0a1330','#16234a','#25365f','#3a4b70'].map(nbH),hi=['#2461a8','#6ba9d6','#b7d9ea','#eef3ea'].map(nbH);
  const a=wCl((u-1)/12,0,1),b=wCl((u+9)/9,0,1),hk=wCl((E.z-3500)/4500,0,1),gr=u>0?[176,190,200]:[52,62,82],ck=wCl((cl-.35)/.65,0,1)*.86;
  const S4=[0,1,2,3].map(i=>{let q=nbMix(nig[i],dusk[i],b);q=nbMix(q,nbMix(day[i],hi[i],hk),a);return nbMix(q,nbMix(gr,[236,240,243],E.snow*.6),ck)});
  const g=x.createLinearGradient(0,0,0,256);[0,.36,.68,1].forEach((p,i)=>g.addColorStop(p,nbC(S4[i])));x.fillStyle=g;x.fillRect(0,0,4,256);NB.lo=S4[3];return c}
function nvBg(){const E=NV,W0=cv.width,H0=cv.height,hy=LH*.5;nbBuild();G.setTransform(1,0,0,1,0,0);G.imageSmoothingEnabled=true;G.drawImage(nbSky(E),0,0,4,256,0,0,W0,H0*.62);G.fillStyle=nbC(NB.lo);G.fillRect(0,H0*.62-1,W0,H0*.38+2);
  G.setTransform(KS,0,0,KS,0,0);const q=E.q||nvAt(0);
  // 見ている向き：進む向きの左横。道が曲がると、景色もゆっくりまわる
  const L=q.g.L.pts,hd=Math.atan2(L[LEGN][0]-L[0][0],-(L[LEGN][1]-L[0][1])),tg=hd-Math.PI/2;if(NB.az==null)NB.az=tg;let dz=tg-NB.az;while(dz>Math.PI)dz-=6.2832;while(dz<-Math.PI)dz+=6.2832;NB.az+=dz*.006;
  const px=az=>{let d=az-NB.az;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return LW/2+d/6.2832*NBW-cam.x*Z*.02%NBW};
  const dn=E.dark,u=E.alt==null?40:E.alt,cl=E.cloud;
  // 星・月・太陽
  if(dn>.3&&cl<.8){const a=(dn-.3)/.7*(1-cl);for(let i=0;i<70;i++){const X=hh(i*3.7)*LW,Y=hh(i*9.1)*hy*.95,s=1+hh(i*5.3)*1.4;G.fillStyle=`rgba(255,250,230,${a*(.45+.45*Math.sin(T*1.7+i))})`;G.fillRect(X,Y,s,s)}
    const mx=LW*.78,my=96;G.globalAlpha=a;G.fillStyle='rgba(230,236,255,.14)';G.beginPath();G.arc(mx,my,44,0,7);G.fill();G.fillStyle='#f3f0dc';G.beginPath();G.arc(mx,my,19,0,7);G.fill();G.fillStyle='#d8d3b8';G.beginPath();G.arc(mx-6,my-4,4,0,7);G.arc(mx+5,my+6,3,0,7);G.fill();G.globalAlpha=1}
  if(u>-4&&cl<.92){const s=wSun(E.m.lat,E.P.mon,E.h),X=px(s.az),Y=hy-nbF(Math.max(-.02,s.alt)*.55),a=1-wCl((cl-.4)/.5,0,1);if(X>-90&&X<LW+90)for(const [r,k] of [[70,.14],[48,.24],[31,1]]){G.fillStyle=k===1?(u<12?`rgba(255,214,150,${a})`:`rgba(255,248,220,${a})`):`rgba(255,240,196,${k*a})`;G.beginPath();G.arc(X,Y,r,0,7);G.fill()}}
  // 高い雲：うすいすじ雲は、天気がくずれる前ぶれ　かさ雲・レンズ雲は、上空の強い風のしるし
  const ty=E.d.k,wv=E.wdir*(.4+E.wind*.35),dk=u<-2?.45:1;
  if((ty==='come'||ty==='front')&&cl<.95){G.strokeStyle=`rgba(255,255,255,${.5*dk})`;G.lineCap='round';for(let i=0;i<9;i++){const X=((i*211+T*wv*1.4)%(LW+500)+LW+500)%(LW+500)-250,Y=40+hh(i*7.3)*130;G.lineWidth=2+hh(i)*3;G.beginPath();G.moveTo(X,Y);G.bezierCurveTo(X+60,Y-14,X+130,Y-10,X+190+hh(i*2)*60,Y-30);G.stroke()}G.lineCap='butt'}
  if((ty==='jet'||E.wind>13)&&cl<.9){for(let i=0;i<3;i++){const X=LW*(.2+i*.31)+Math.sin(T*.05+i)*14,Y=110+i*34,w=120+hh(i*3)*70;for(const [dy,k,c] of [[0,1,'#ffffff'],[7,.8,'#dbe7ef']]){G.fillStyle=c;G.globalAlpha=.82*dk;G.beginPath();G.ellipse(X,Y+dy,w*k,11*k,-.04,0,7);G.fill()}G.globalAlpha=1}}
  // わた雲：量は雲の多さ、動く速さは風の強さ、向きは風の向き
  const cloud=(i,X0,y,s,al,v)=>{const w=300*s,p=((X0+T*v)%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=al;G.drawImage(NB.cl[i%4],p,y,w,120*s);G.globalAlpha=1};
  const nc=Math.round(1+cl*9);for(let i=0;i<nc;i++)cloud(i,i*347,28+(i*83)%200,.7+(i%3)*.4,.9*dk,wv*(1+.3*(i%3))*2.2);
  // 山なみ：いまいる区間の、手前と先の絵を重ねて入れかえる
  const li=q.g.li,f=q.f,t=wCl((f-.25)/.5,0,1),e=t*t*(3-2*t),lay=(c,a)=>{if(a<=.01)return;const w=Math.round(NBW*KS),o=((Math.round((NB.az/6.2832*NBW-LW/2+cam.x*Z*.045)*KS))%w+w)%w;G.globalAlpha=a;G.setTransform(1,0,0,1,0,0);for(let X=-o;X<LW*KS;X+=w)G.drawImage(c,X,Math.round((hy-NBY)*KS),w,Math.round(NBH*KS));G.setTransform(KS,0,0,KS,0,0);G.globalAlpha=1};
  const a=nbImg(li),b=e>.01?nbImg(li+1):null;lay(a,1);if(b)lay(b,e);{const hz=nbMix([205,221,231],[120,150,140],.12),y1=hy+NBH-NBY-1,h1=130,l=G.createLinearGradient(0,y1-h1,0,y1);l.addColorStop(0,nbC(hz,0));l.addColorStop(.6,nbC(hz,.72));l.addColorStop(1,nbC(hz));G.fillStyle=l;G.fillRect(0,y1-h1,LW,h1+1);G.fillStyle=nbC(hz);G.fillRect(0,y1,LW,LH)}
  // 雷雲・本降りの雲：空の上のほうを、暗い雲がおおう
  if(cl>.7){const k=(cl-.7)/.3,g=G.createLinearGradient(0,0,0,hy*.9);g.addColorStop(0,`rgba(96,108,120,${.62*k})`);g.addColorStop(1,'rgba(120,132,142,0)');G.fillStyle=g;G.fillRect(0,0,LW,hy)}
  // 雲海：高い所では、足の下に雲が広がる
  const up=wCl((E.z-2300)/900,0,1)*wCl(.35+cl*.6+(E.h<10?.25:0),0,1);if(up>.05&&E.fog<.5){const y0=LH*.9-wCl((E.z-2300)/3500,0,1)*150;for(let r=0;r<3;r++)for(let i=0;i<7;i++){const w=430,p=((i*w*.78+r*170-cam.x*Z*(.05+r*.03)+T*wv*(1+r*.4))%(LW+w*2)+LW+w*2)%(LW+w*2)-w;G.globalAlpha=up*(.7+r*.1);G.drawImage(NB.cl[(i+r)%4],p,y0+r*42+Math.sin(i*2.1+r)*9-20,w,w*.41)}G.globalAlpha=up;G.fillStyle='#f4f8fa';G.fillRect(0,y0+3*42+72,LW,LH);G.globalAlpha=1}
  // 時刻と天気の色を、遠景ぜんたいにかける
  const dus=wCl(1-Math.abs(u-1)/10,0,1)*(1-cl*.8);if(dus>.02){G.fillStyle=`rgba(244,150,92,${.24*dus})`;G.fillRect(0,0,LW,LH)}if(dn>.02){G.fillStyle=`rgba(9,16,42,${.7*dn})`;G.fillRect(0,0,LW,LH)}
  if(cl>.4&&dn<.5){G.fillStyle=`rgba(126,138,148,${.3*(cl-.4)/.6})`;G.fillRect(0,0,LW,LH)}if(E.fog>.03||E.snow>.2){G.fillStyle=`rgba(226,233,237,${Math.min(.93,E.fog*.9+wCl(E.snow-.2,0,1)*.9)})`;G.fillRect(0,0,LW,LH)}}
/* ---- 手前（山はだ・登山者）にかける光：夕方・夜・霧 ---- */
function nvLight(){const E=NV,dn=E.dark,u=E.alt==null?40:E.alt,b=CH.base.position,sx=(b.x-cam.x)*Z,sy=(b.y-30-cam.y)*Z,lamp=S.eq&&S.eq.lamp;G.setTransform(KS,0,0,KS,0,0);
  const fg=Math.max(E.fog,wCl(E.snow-.35,0,1)*.9);if(fg>.04){const r=G.createRadialGradient(sx,sy,120,sx,sy,620);r.addColorStop(0,'rgba(230,236,240,0)');r.addColorStop(1,`rgba(230,236,240,${.85*fg})`);G.fillStyle=r;G.fillRect(0,0,LW,LH)}
  const dus=wCl(1-Math.abs(u-1)/10,0,1)*(1-E.cloud*.8);if(dus>.02){G.fillStyle=`rgba(240,130,70,${.15*dus})`;G.fillRect(0,0,LW,LH)}
  if(dn<.03)return;const a=.74*dn,r1=lamp?170:46,r2=lamp?470:230,g=G.createRadialGradient(sx+(lamp?S.face*70:0),sy,r1,sx+(lamp?S.face*70:0),sy,r2);g.addColorStop(0,`rgba(7,11,32,${lamp?0:.25*dn})`);g.addColorStop(1,`rgba(7,11,32,${a})`);G.fillStyle=g;G.fillRect(0,0,LW,LH);
  if(lamp){G.globalCompositeOperation='lighter';const lx=sx+S.face*16,lg=G.createRadialGradient(lx,sy-6,10,lx+S.face*170,sy+10,300);lg.addColorStop(0,`rgba(255,236,180,${.3*dn})`);lg.addColorStop(1,'rgba(255,236,180,0)');G.fillStyle=lg;G.beginPath();G.moveTo(lx,sy-8);G.lineTo(lx+S.face*430,sy-140);G.lineTo(lx+S.face*430,sy+170);G.closePath();G.fill();G.globalCompositeOperation='source-over'}
  else if(dn>.45&&!S.toldDark){S.toldDark=1;toast(S.carry&&!S.carry.lamp?'暗くて足もとが見えません。ヘッドランプを持っていないので、段差とすき間に気をつけて進みます。':'暗くて足もとが見えません。6 キーでヘッドランプをつけます。',3)}}
