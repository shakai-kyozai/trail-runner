/* ===== 世界の山の計算（画面のことは入れない。node だけでも動く） =====
   標高の表（engine/wdem.js）と山の表（engine/wdata.js）から、地形・登山道・太陽・気温・風・雨・計画の見通しを計算する。
   座標：gx・gy＝標高の表のマス（右が東、下が南）。方角は北を0度として時計回り。時刻は太陽の時刻（正午に太陽がいちばん高い）。 */
const WC={},WCH=(()=>{const a=[];for(let c=35;c<127;c++)if(c!==92&&c!==96)a.push(String.fromCharCode(c));return a})(),WCI={};WCH.forEach((c,i)=>WCI[c]=i);
const wM=k=>WMT.find(m=>m.k===k),wMix=(a,b,f)=>a+(b-a)*f,wCl=(v,a,b)=>v<a?a:v>b?b:v,WD8=['北','北東','東','南東','南','南西','西','北西'],wDir8=d=>WD8[Math.round((((d%360)+360)%360)/45)%8];
// 標高の表を開く。H＝高さ（m）、sx・sy＝かたむき（m/m。東・南へ下がると＋）、tp＝尾根（＋）か谷（−）か、cw＝1マスの長さ（m）
function wLoad(k){if(WC[k])return WC[k];const D=WDEM[k],m=wM(k),NX=WNX,NY=WNY,n=NX*NY,q=new Int32Array(n),H=new Float32Array(n),B=WCH.length,M=B>>1,d=D.d;let i=0,p=0;
  for(let j=0;j<NY;j++)for(let t=0;t<NX;t++,p++){let v;const c=d[i++];if(c==='!'){v=WCI[d[i]]*B*B+WCI[d[i+1]]*B+WCI[d[i+2]]-300000;i+=3}else v=WCI[c]-M;
    q[p]=v+(t?q[p-1]:0)+(j?q[p-NX]:0)-(t&&j?q[p-NX-1]:0);H[p]=q[p]*D.u+D.m}
  const G={k,H,nx:NX,ny:NY,D,cw:(D.e-D.w)*111320*Math.cos((D.n+D.s)/2*Math.PI/180)/NX,sh:{}};
  // 山頂はマスの平均でつぶれているので、本当の標高まで持ち上げる
  {const t=wXY(G,m.nodes.top.la,m.nodes.top.lo),ad=m.h-wHt(G,t.x,t.y);if(ad>0)for(let y=Math.max(0,Math.floor(t.y)-5);y<=Math.min(NY-1,t.y+6);y++)for(let x=Math.max(0,Math.floor(t.x)-5);x<=Math.min(NX-1,t.x+6);x++){const r2=(x-t.x)*(x-t.x)+(y-t.y)*(y-t.y);H[y*NX+x]+=ad*Math.exp(-r2/3.2)}}
  const sx=G.sx=new Float32Array(n),sy=G.sy=new Float32Array(n);let mn=1e9,mx=-1e9;
  for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const a=y*NX,l=Math.max(0,x-1),r=Math.min(NX-1,x+1),u=Math.max(0,y-1)*NX,b=Math.min(NY-1,y+1)*NX,v=H[a+x];sx[a+x]=(H[a+l]-H[a+r])/((r-l)*G.cw);sy[a+x]=(H[u+x]-H[b+x])/((b-u)/NX*G.cw);if(v<mn)mn=v;if(v>mx)mx=v}
  G.mn=mn;G.mx=mx;const bl=wBlur(H,NX,NY,4),tp=G.tp=new Float32Array(n),rs=G.cw*.16*4;for(let a=0;a<n;a++)tp[a]=wCl((H[a]-bl[a])/rs,-1.5,1.5);G.big=wBlur(wBlur(H,NX,NY,7),NX,NY,7);
  return WC[k]=G}
function wBlur(A,NX,NY,r){const T=new Float32Array(A.length),O=new Float32Array(A.length);for(let y=0;y<NY;y++){let s=0;const o=y*NX;for(let x=-r;x<=r;x++)s+=A[o+wCl(x,0,NX-1)];for(let x=0;x<NX;x++){T[o+x]=s/(2*r+1);s+=A[o+Math.min(NX-1,x+r+1)]-A[o+Math.max(0,x-r)]}}
  for(let x=0;x<NX;x++){let s=0;for(let y=-r;y<=r;y++)s+=T[wCl(y,0,NY-1)*NX+x];for(let y=0;y<NY;y++){O[y*NX+x]=s/(2*r+1);s+=T[Math.min(NY-1,y+r+1)*NX+x]-T[Math.max(0,y-r)*NX+x]}}return O}
function wXY(G,la,lo){const D=G.D;return{x:(lo-D.w)/(D.e-D.w)*WNX-.5,y:(D.n-la)/(D.n-D.s)*WNY-.5}}
function wSamp(G,A,x,y){x=wCl(x,0,WNX-1.001);y=wCl(y,0,WNY-1.001);const i=x|0,j=y|0,u=x-i,v=y-j,a=j*WNX+i;return(A[a]*(1-u)+A[a+1]*u)*(1-v)+(A[a+WNX]*(1-u)+A[a+WNX+1]*u)*v}
const wHt=(G,x,y)=>wSamp(G,G.H,x,y);
// 斜面の角度（度）と、斜面の向いている方角（度）
function wSlope(G,x,y){const a=wSamp(G,G.sx,x,y),b=wSamp(G,G.sy,x,y);return{deg:Math.atan(Math.sqrt(a*a+b*b))*180/Math.PI,asp:(Math.atan2(a,-b)*180/Math.PI+360)%360,a,b}}
/* ---- 登山道：点と点の間を、標高の表の上の通りやすい所でつなぐ ---- */
// w＝道のくせ（v＝谷ぞい、r＝尾根ぞい、なし＝まっすぐ気味）
function wPath(G,A,B,w){const NX=WNX,NY=WNY,n=NX*NY,sx=Math.round(A.x),sy=Math.round(A.y),ex=Math.round(B.x),ey=Math.round(B.y),g=new Float32Array(n).fill(1e18),pr=new Int32Array(n).fill(-1),dn=new Uint8Array(n),H=G.H,tp=G.tp,cw=G.cw;
  const N=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]].map(d=>[d[0],d[1],Math.sqrt(d[0]*d[0]+d[1]*d[1])]);
  const hp=[],hs=[];const push=(i,f)=>{let c=hp.length;hp.push(i);hs.push(f);while(c>0){const p=(c-1)>>1;if(hs[p]<=hs[c])break;const a=hp[p],b=hs[p];hp[p]=hp[c];hs[p]=hs[c];hp[c]=a;hs[c]=b;c=p}},pop=()=>{const r=hp[0],a=hp.pop(),b=hs.pop();if(hp.length){hp[0]=a;hs[0]=b;let c=0;for(;;){let l=2*c+1;if(l>=hp.length)break;if(l+1<hp.length&&hs[l+1]<hs[l])l++;if(hs[c]<=hs[l])break;const x=hp[l],y=hs[l];hp[l]=hp[c];hs[l]=hs[c];hp[c]=x;hs[c]=y;c=l}}return r};
  const s=sy*NX+sx,e=ey*NX+ex,he=i=>{const dx=i%NX-ex,dy=((i/NX)|0)-ey;return Math.sqrt(dx*dx+dy*dy)};g[s]=0;push(s,he(s));
  while(hp.length){const i=pop();if(dn[i])continue;dn[i]=1;if(i===e)break;const x=i%NX,y=(i/NX)|0;
    for(const d of N){const X=x+d[0],Y=y+d[1];if(X<1||Y<1||X>=NX-1||Y>=NY-1)continue;const j=Y*NX+X;if(dn[j])continue;const dh=(H[j]-H[i])/(d[2]*cw),t=tp[j],bad=w==='v'?Math.max(0,t+.35)*2.6:w==='r'?Math.max(0,.45-t)*2.6:Math.abs(t)*.25,c=d[2]*(1+5*dh*dh*(1+Math.abs(dh)))*(1+bad),v=g[i]+c;
      if(v<g[j]-1e-9){g[j]=v;pr[j]=i;push(j,v+he(j))}}}
  let P=[],i=e;while(i>=0&&P.length<4000){P.push([i%NX,(i/NX)|0]);if(i===s)break;i=pr[i]}P.reverse();P[0]=[A.x,A.y];P[P.length-1]=[B.x,B.y];
  for(let k=0;k<2;k++){const o=[P[0]];for(let a=1;a<P.length;a++){const p=P[a-1],q=P[a];o.push([p[0]*.75+q[0]*.25,p[1]*.75+q[1]*.25],[p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75])}o.push(P[P.length-1]);P=o}
  return P}
/* 区間（点 a → 点 b）の、道にそった記録。pts＝[gx, gy, 標高, はじめからの道のり（m）]（同じ長さおきに LEGN+1 個） */
const LEGN=24;
function wLeg(m,a,b){const G=wLoad(m.k),id=a+'>'+b,L=G.legs||(G.legs={});if(L[id])return L[id];const E=m.edges.find(e=>e[0]===a&&e[1]===b);if(!E)return null;const A=m.nodes[a],B=m.nodes[b],o=E[3]||{};
  const pa=wXY(G,A.la,A.lo),pb=wXY(G,B.la,B.lo);let P;if(o.via){P=[];let q=pa;for(const v of [...o.via.map(c=>wXY(G,c[0],c[1])),pb]){const s=wPath(G,q,v,o.w);P=P.concat(P.length?s.slice(1):s);q=v}}else P=wPath(G,pa,pb,o.w);
  const ds=[0];for(let i=1;i<P.length;i++)ds.push(ds[i-1]+Math.sqrt((P[i][0]-P[i-1][0])**2+(P[i][1]-P[i-1][1])**2));const len=ds[ds.length-1],pts=[];let j=1;
  for(let i=0;i<=LEGN;i++){const s=len*i/LEGN;while(j<P.length-1&&ds[j]<s)j++;const f=(s-ds[j-1])/((ds[j]-ds[j-1])||1),x=wMix(P[j-1][0],P[j][0],f),y=wMix(P[j-1][1],P[j][1],f);pts.push([x,y,wHt(G,x,y),s*G.cw])}
  // 点の標高は資料の数に合わせる（間は、ずれをならして足す）
  const e0=A.h-pts[0][2],e1=B.h-pts[LEGN][2];for(let i=0;i<=LEGN;i++)pts[i][2]+=wMix(e0,e1,i/LEGN);
  let up=0,dw=0;for(let i=3;i<=LEGN;i+=3){const d=pts[i][2]-pts[i-3][2];if(d>0)up+=d;else dw-=d}up=Math.max(up,B.h-A.h);
  const km=(o.km||len*G.cw/1000*1.2);   // 道は曲がっているので、地図の上の長さの1.2倍にする（資料の長さがあれば、それを使う）
  const hr=(km/4.2+up/330+dw/900)*(o.t||1)*(1+Math.max(0,(A.h+B.h)/2-3000)/4500);
  return L[id]={id,a,b,A,B,k:E[2],o,line:P,pts,km,up,dw,hr}}
// 登山口から山頂までの道すじを、全部かぞえ上げる。1つの道すじ＝点の名前の列
function wRoutes(m){if(m._r)return m._r;const R=[];for(const g in m.nodes){if(m.nodes[g].t!=='gate')continue;const go=(n,p)=>{if(n==='top'){R.push(p);return}if(p.length>14)return;for(const e of m.edges)if(e[0]===n&&!p.includes(e[1]))go(e[1],[...p,e[1]])};go(g,[g])}
  m._r=R.map(p=>{const g=m.nodes[p[0]],ls=[];for(let i=1;i<p.length;i++)ls.push(wLeg(m,p[i-1],p[i]));const nm=[g.r];for(const l of ls)if(l.o.n&&!nm.includes(l.o.n))nm.push(l.o.n);
    return{p,key:p.join('-'),name:nm.join('・'),legs:ls,km:ls.reduce((a,l)=>a+l.km,0),up:ls.reduce((a,l)=>a+l.up,0),hr:ls.reduce((a,l)=>a+l.hr,0),lv:Math.max(...ls.map(l=>l.o.lv||g.lv||1),g.lv||1)}});return m._r}
// 道の斜面が向いている方角（度）。かたむきのある所の平均
function wFace(m,R){if(R.face!=null)return R.face;const G=wLoad(m.k);let a=0,b=0;for(const L of R.legs)for(let i=1;i<=LEGN;i++){const p=L.pts[i],w=L.hr;a+=wSamp(G,G.big&&G.bx||(G.bx=wGrad(G.big,G.cw,0)),p[0],p[1])*w;b+=wSamp(G,G.by||(G.by=wGrad(G.big,G.cw,1)),p[0],p[1])*w}return R.face=(Math.atan2(a,-b)*180/Math.PI+360)%360}
function wGrad(A,cw,v){const O=new Float32Array(A.length);for(let y=0;y<WNY;y++)for(let x=0;x<WNX;x++){const l=v?Math.max(0,y-1)*WNX+x:y*WNX+Math.max(0,x-1),r=v?Math.min(WNY-1,y+1)*WNX+x:y*WNX+Math.min(WNX-1,x+1);O[y*WNX+x]=(A[l]-A[r])/(2*cw)}return O}
// 道の番号（作戦の番号に入れる）。山の表の道の順番で決まる
const wRtNo=(m,key)=>Math.max(0,wRoutes(m).findIndex(r=>r.key===key));
/* 作戦の番号：w1.山.月.天気の日.出発（15分きざみ）.道の番号.天気の種.山の形の種　（40文字まで。みんなで登るときは、これを送れば同じ山・同じ天気になる） */
const wSeed=P=>['w1',P.k,P.mon,P.day,Math.round(P.st*4),wRtNo(wM(P.k),P.rt),P.sd,P.rn].join('.');
function wParse(s){const a=String(s||'').split('.');if(a[0]!=='w1'||a.length<8)return null;const m=wM(a[1]);if(!m)return null;const R=wRoutes(m)[+a[5]]||wStd(m);return{k:a[1],mon:wCl(+a[2]|0,0,11),day:wCl(+a[3]|0,0,2),st:wCl(+a[4]/4,0,23.75),rt:R.key,sd:a[6],rn:a[7]}}
const wRoute=(m,key)=>wRoutes(m).find(r=>r.key===key)||null;
/* ---- 太陽 ---- */
const wDecl=mon=>-23.44*Math.cos(2*Math.PI*(mon*30.4+25)/365)*Math.PI/180;
function wSun(la,mon,h){const f=la*Math.PI/180,d=wDecl(mon),t=(h-12)*15*Math.PI/180,sa=Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(t),alt=Math.asin(wCl(sa,-1,1)),az=Math.atan2(Math.sin(t),Math.cos(t)*Math.sin(f)-Math.tan(d)*Math.cos(f))+Math.PI;
  return{alt,az,x:Math.sin(az)*Math.cos(alt),y:-Math.cos(az)*Math.cos(alt),z:Math.sin(alt)}}   // x＝東、y＝南が＋
// 日の出と日の入り（時）。日がしずまないときは [0,24]、のぼらないときは [12,12]
function wRise(la,mon){const f=la*Math.PI/180,c=(Math.sin(-.0145)-Math.sin(f)*Math.sin(wDecl(mon)))/(Math.cos(f)*Math.cos(wDecl(mon)));if(c<=-1)return[0,24];if(c>=1)return[12,12];const h=Math.acos(c)*12/Math.PI;return[12-h,12+h]}
// その地点に日が当たっているか（0＝かげ、1＝正面から当たる）。山のかげも見る
function wLit(G,x,y,s){if(s.z<=.01)return 0;const a=wSamp(G,G.sx,x,y),b=wSamp(G,G.sy,x,y),n=1/Math.sqrt(1+a*a+b*b),d=(a*s.x+b*s.y+s.z)*n;if(d<=0)return 0;
  const hl=Math.sqrt(s.x*s.x+s.y*s.y)||1e-6,dx=s.x/hl,dy=s.y/hl,tz=s.z/hl*G.cw,h0=wHt(G,x,y)+G.cw*.08;for(let k=1.5;k<70;k*=1.13){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>=WNX-1||Y>=WNY-1)break;const h=h0+tz*k;if(h>G.mx)break;if(wHt(G,X,Y)>h)return 0}return d}
/* ---- 気温・雪 ---- */
// 月の平均気温（℃）。ふもとの町と山頂（資料があれば）の間を、高さでつなぐ。山頂の資料がないときは 100m で 0.6℃ 下げる（山の表の lap で変えられる）
function wTemp(m,mon,z){const c=m.clim;if(m.top){const f=(z-c.z)/(m.h-c.z);return wMix(c.t[mon],m.top[mon],f)}return c.t[mon]-(z-c.z)*(m.lap||.006)}
// 1日の中の変化（午後2時ごろがいちばん高い）
const wDay=(m,z,h)=>(m.dry?7:4.5)*(1-.5*wCl(z/6000,0,1))*Math.cos((h-14)/12*Math.PI);
// 雪がつもっている高さ（m）：山の表に snow があればその数。なければ、この3か月の気温で、雪がとけずに残る高さ
function wSnow(m,mon){if(m.snow)return m.snow[mon];const s=m._s||(m._s=[]);if(s[mon]!=null)return s[mon];const t=z=>.5*wTemp(m,mon,z)+.32*wTemp(m,(mon+11)%12,z)+.18*wTemp(m,(mon+10)%12,z);let lo=0,hi=9000;if(t(hi)>0)return s[mon]=9999;if(t(lo)<0)return s[mon]=0;for(let i=0;i<24;i++){const c=(lo+hi)/2;if(t(c)>0)lo=c;else hi=c}return s[mon]=Math.round(hi/50)*50}
// 斜面の向きが r＝［はじめ, おわり］（度、時計まわり）の中か。a・b は wSlope と同じ（東・南へ下るかたむき）。氷河の残る向き（山の表の gasp）をしらべるのに使う
const wGasp=(r,a,b)=>{if(!r)return true;const d=(Math.atan2(a,-b)*180/Math.PI+360)%360;return r[0]<=r[1]?d>=r[0]&&d<=r[1]:d>=r[0]||d<=r[1]};
const wZero=(m,mon,dT)=>{let lo=-2000,hi=9500;for(let i=0;i<24;i++){const c=(lo+hi)/2;if(wTemp(m,mon,c)+(dT||0)>0)lo=c;else hi=c}return Math.round(hi/50)*50};
/* ---- 風：風上に高い山があると弱く（風下）、尾根と高い所で強い ---- */
// 16の方角ごとに、風のあたり方（倍率）の表をつくっておく。d＝風がふいてくる方角
function wShel(G,d){const q=Math.round((((d%360)+360)%360)/22.5)%16;if(G.sh[q])return G.sh[q];const a=q*22.5*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),O=new Float32Array(WNX*WNY),R=new Float32Array(WNX*WNY),H=G.H,cw=G.cw,big=G.big;
  for(let y=0;y<WNY;y++)for(let x=0;x<WNX;x++){const i=y*WNX+x,h=H[i];let mx=-9;for(let k=1.5;k<22;k*=1.4){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>WNX-1||Y>WNY-1)break;const s=(H[(Y|0)*WNX+(X|0)]-h)/(k*cw);if(s>mx)mx=s}
    // mx＝風上を見上げる角度（かたむき）。高いほど風下のかげ
    O[i]=wCl(1.02-1.55*Math.max(0,mx-.02),.3,1.05)*(1+.28*wCl(G.tp[i],-1,1.2));
    // 雨のかげ：大きな地形で、しめった風がのぼる所は雨が多く、おりる所は少ない
    const l=6,X1=wCl(Math.round(x+dx*l),0,WNX-1),Y1=wCl(Math.round(y+dy*l),0,WNY-1),X2=wCl(Math.round(x-dx*l),0,WNX-1),Y2=wCl(Math.round(y-dy*l),0,WNY-1),up=(big[Y2*WNX+X2]-big[Y1*WNX+X1])/(2*l*cw);let bk=0;for(let k=4;k<44;k*=1.35){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>WNX-1||Y>WNY-1)break;const s=big[(Y|0)*WNX+(X|0)]-big[i];if(s>bk)bk=s}
    R[i]=wCl(.85+up*3.4-bk/(G.mx-G.mn)*1.7,.12,1.6)}
  return G.sh[q]={w:O,r:R}}
/* ---- 3日ぶんの天気の候補 ---- */
// k＝天気の型。w＝12の時刻（2時間おき）の風の強さ（山頂の平均の何倍か）、r＝雨・雪の強さ（0〜1）、c＝雲の多さ、side＝1 なら雨は風上の斜面だけ
const WXT={
 high:{n:'高気圧におおわれる',ic:'sun',t:'一日中よく晴れて、風は弱いです。',w:[.5,.5,.5,.5,.5,.5,.6,.7,.7,.6,.5,.5],r:[0,0,0,0,0,0,0,0,0,0,0,0],c:[.1,.1,.1,.1,.1,.15,.3,.45,.45,.3,.2,.1],dT:2},
 thun:{n:'大気の状態が不安定',ic:'thun',t:'朝は晴れます。昼すぎから雲がわき、尾根では雷に注意が必要です。',w:[.4,.4,.4,.5,.5,.6,.8,1.1,1.2,.8,.5,.4],r:[0,0,0,0,0,0,.25,.75,.8,.35,0,0],c:[.1,.1,.1,.15,.25,.5,.8,1,1,.7,.4,.2],dT:3,th:[13,18]},
 come:{n:'低気圧が近づく',ic:'come',t:'朝のうちは晴れますが、昼ごろから風が強まり、午後は本降りになります。',w:[.5,.5,.6,.7,.9,1.1,1.3,1.5,1.6,1.6,1.5,1.4],r:[0,0,0,0,0,.15,.4,.7,.85,.9,.9,.8],c:[.2,.2,.3,.4,.6,.8,1,1,1,1,1,1],dT:1,turn:-60},
 pass:{n:'低気圧が通りすぎた',ic:'pass',t:'朝まで雨や雪が残ります。昼までに晴れますが、強い風がふき続けます。',w:[1.5,1.6,1.7,1.7,1.6,1.5,1.4,1.3,1.1,1,.9,.8],r:[.9,.9,.8,.6,.35,.1,0,0,0,0,0,0],c:[1,1,1,1,.8,.5,.3,.2,.2,.1,.1,.1],dT:-3},
 front:{n:'前線がとどまる',ic:'rain',t:'一日中、雨や雪がふったりやんだりします。風はあまり強くありません。',w:[.7,.7,.7,.7,.8,.8,.8,.8,.8,.7,.7,.7],r:[.4,.5,.55,.5,.4,.45,.55,.6,.5,.45,.5,.5],c:[1,1,1,1,1,1,1,1,1,1,1,1],dT:-1},
 side:{n:'しめった風が山に当たる',ic:'side',t:'風上の斜面では、一日中 雨や雪と霧になります。山の反対がわは晴れます。',w:[.8,.8,.8,.9,.9,1,1,1.1,1.1,1,.9,.9],r:[.5,.5,.5,.55,.6,.65,.7,.7,.7,.65,.6,.55],c:[.5,.5,.5,.5,.5,.55,.6,.6,.6,.6,.5,.5],dT:0,side:1},
 jet:{n:'強い風がふきつける',ic:'wind',t:'空は晴れますが、高い所ほど、立っていられないほどの風がふきます。',w:[1.3,1.4,1.5,1.5,1.5,1.4,1.5,1.6,1.6,1.5,1.4,1.3],r:[0,0,0,0,0,0,0,0,0,0,0,0],c:[.1,.1,.1,.1,.1,.2,.2,.2,.2,.1,.1,.1],dT:-2}};
const w12=(a,h)=>{h=((h%24)+24)%24/2;const i=h|0,f=h-i;return a[i%12]*(1-f)+a[(i+1)%12]*f};
// 月の雨の多さと風から、出やすい天気の型を決めて、ちがう型を3日ぶん選ぶ（同じ種 sd なら、いつも同じ）
function wDays(m,mon,sd){const r=rng(hashStr(m.k+'|'+mon+'|'+sd)),P=wCl((m.clim.p[mon]*(m.wetK||1)+15)/260,.04,1.3),W=m.wind[mon],Q=wCl(W[1]/22,.15,1.6),th=(m.thun||[])[mon]||0,out=[];
  const pool={high:1.3+(P<.25?1.6:0)-P*.5,thun:th*2.2,come:.35+P*.9,pass:.35+P*.8,front:P>.35?P*1.3:0,side:(m.side?1:.35)*(.45+P),jet:Q*1.5-.25};
  for(let i=0;i<3;i++){let t=0;for(const k in pool)t+=Math.max(0,pool[k]);let v=r()*t,k0='high';for(const k in pool){v-=Math.max(0,pool[k]);if(v<=0){k0=k;break}}pool[k0]=0;
    const X=WXT[k0],wet=k0==='side'||k0==='come'||k0==='front',wd=((wet&&m.moist?m.moist[mon]:W[0])+(r()-.5)*(wet?44:64)+720)%360;out.push({i,k:k0,n:X.n,ic:X.ic,t:X.t,wd:Math.round(wd/22.5)*22.5%360,ws:W[1]*(.8+r()*.45),dT:X.dT+(r()-.5)*3,X})}
  // 3日とも荒れた日にはしない（読めば登れる日を、かならず1日は入れる）
  if(!out.some(d=>['high','thun','side','come'].includes(d.k))){const X=WXT.side,i=Math.floor(r()*3);out[i]=Object.assign(out[i],{k:'side',n:X.n,ic:X.ic,t:X.t,dT:X.dT,X})}
  return out}
// d.off＝天気の変わる時刻の、予報からのずれ（時間）。予報（作戦の机）では 0、登っている間の本当の天気では env.js が決めたずれ
const dO=(d,h)=>h+(d.off||0),wWd=(d,h)=>(d.wd+(d.X.turn?d.X.turn*wCl((dO(d,h)-6)/12,0,1):0)+360)%360,wWs=(d,h)=>d.ws*w12(d.X.w,dO(d,h));
// 作戦 P の日の天気（P.off があれば、くわしい天気を聞いたあと＝ずれを直した予報）
const wDayOf=(m,P)=>{const d=wDays(m,P.mon,P.sd||'')[P.day||0];return P.off?Object.assign({},d,{off:P.off}):d};
/* ---- ある場所・ある時刻の天気 ---- 戻り値：T 気温・wind 風（m/s）・rain 雨や雪の強さ（0〜1）・snow 雪か・sun 日の当たり方・soft 岩や雪のゆるみ方（日が当たってから、4時間ほどかけてゆるむ。午後は、日かげでも気温が高いとゆるむ）・fog 霧・thun 雷のおそれ・feel 体に感じる寒さ（℃） */
function wAt(m,G,d,mon,h,x,y,z){const wd=wWd(d,h),F=wShel(G,wd),s=wSun(m.lat,mon,h),ho=dO(d,h),c=w12(d.X.c,ho),lit=wLit(G,x,y,s)*(1-c*.85),sf0=lit*.1+(wLit(G,x,y,wSun(m.lat,mon,h-2))*.3+wLit(G,x,y,wSun(m.lat,mon,h-4))*.6)*(1-c*.85),ex=wSamp(G,F.w,x,y),rf=wSamp(G,F.r,x,y),zf=wCl(.25+.75*Math.pow(wCl((z-m.clim.z)/(m.h-m.clim.z),0,1),.8),.2,1);
  const wind=wWs(d,h)*zf*ex;let rain=w12(d.X.r,ho)*(d.X.side?wCl((rf-.62)*1.5,0,1.25):wCl(.55+.5*rf,.3,1.2))*wCl(.5+m.clim.p[mon]*(m.wetK||1)/160,.45,1.15);if(rain<.06)rain=0;rain=wCl(rain,0,1);
  const T=wTemp(m,mon,z)+d.dT+wDay(m,z,h)+lit*4,thun=d.X.th&&ho>d.X.th[0]&&ho<d.X.th[1]&&z>m.h*.45?wCl((.35+.65*wCl(wSamp(G,G.tp,x,y)+.3,0,1)),0,1):0;
  const v=Math.max(1.3,wind),feel=13.12+.6215*T-11.37*Math.pow(v*3.6,.16)+.3965*T*Math.pow(v*3.6,.16);   // 風が強いほど寒く感じる温度（風冷え）
  // 午後は、日かげの斜面でも、気温が 0℃ より高いと、こおっていた岩や雪がゆるむ
  const dh=((h%24)+24)%24,soft=Math.max(sf0,wCl((T+2)/8,0,1)*wCl((dh-10)/3,0,1)*wCl((20-dh)/3,0,1)*.65);
  return{T,wind,wd,rain,snow:rain>0&&T<1.2,sun:lit,soft,cloud:c,fog:d.X.side&&rain>.25||rain>.75?wCl(rain,0,1):0,thun,feel:Math.min(T,feel)-(rain>0&&T>=1.2?5*rain:0),sx:s}}
/* ---- 計画の見通し ----
   P＝{k 山, mon 月（0〜11）, day 天気の候補の番号, sd 種, st 出発の時刻, rt 道すじ（点の名前を「-」でつないだもの）}
   1日より長くかかる山は、1日ぶんにちぢめる（cp＝ちぢめる割合）。at＝区間ごと・点ごとの見通し */
const wCp=r=>Math.min(1,8.5/r.hr);
// 道 R の、ちぢめる割合。標準の道と同じ割合にして、それでも11時間半（山の表に cap があれば、その時間）をこえる長い道は、その時間にちぢめる
const wCpR=(m,R)=>Math.min(wCp(wStd(m)),(m.cap||11.5)/R.hr);
function wPlan(P){const m=wM(P.k),G=wLoad(P.k),R=wRoute(m,P.rt)||wRoutes(m)[0],d=wDayOf(m,P),sn=wSnow(m,P.mon),cp=wCpR(m,R),A=[];let h=P.st,s=0,mW=0,mT=99,mF=99,wet=0,nR=0,tot=0;
  const [sr,ss]=wRise(m.lat,P.mon);
  R.legs.forEach((L,li)=>{const hs=L.hr*cp;for(let i=0;i<=LEGN;i++){if(i===0&&li)continue;const p=L.pts[i],t=h+hs*i/LEGN,w=wAt(m,G,d,P.mon,t,p[0],p[1],p[2]),sl=wSlope(G,p[0],p[1]),ice=p[2]>sn||(p[2]>m.glac&&/[nigh]/.test(L.k)),
      // 落石：日が当たって、こおった岩がゆるむとき（0℃をこえるころ）に多い
      rock=/[rwWsbky]/.test(L.k)&&!(/[ng]/.test(L.k)&&ice)?wCl((sl.deg-22)/24,0,1)*(.3+.7*wCl(w.soft*1.6,0,1)*wCl(1-Math.abs(w.T-2)/9,.15,1)+(w.rain>.4?.3:0)):0,
      ava=ice&&sl.deg>24?wCl((sl.deg-22)/16,0,1)*(.2+.5*wCl(w.soft*1.4,0,1)*wCl((w.T+12)/12,0,1)+.6*w.rain+(wSnowed(d,t)?.35:0)):0,thin=wCl((p[2]-2800)/5200,0,1);
      A.push({li,i,s:s+L.km*i/LEGN,h:t,x:p[0],y:p[1],z:p[2],w,deg:sl.deg,asp:sl.asp,ice,rock:wCl(rock,0,1),ava:wCl(ava,0,1),thin});tot++;mW=Math.max(mW,w.wind);mT=Math.min(mT,w.T);mF=Math.min(mF,w.feel);if(w.rain>.12)wet++}
    h+=hs;s+=L.km});
  const dark=A.filter(a=>a.h<sr||a.h>ss).length/tot;
  return{m,G,R,d,A,sr,ss,sn,cp,eta:h,km:s,mW,mT,mF,wet:wet/tot,dark,rock:wTop(A,'rock'),ava:wTop(A,'ava'),thun:Math.max(...A.map(a=>a.w.thun)),thin:Math.max(...A.map(a=>a.thin)),ice:A.filter(a=>a.ice).length/tot,rest:ss-h}}
const wSnowed=(d,h)=>{let a=0;for(let i=1;i<6;i++)a+=w12(d.X.r,dO(d,h)-i*2);return a>1.3};
function wTop(A,k){const v=A.map(a=>a[k]).sort((a,b)=>b-a);let s=0;const n=Math.max(1,Math.round(v.length*.12));for(let i=0;i<n;i++)s+=v[i];return s/n}
/* 見通しのまとめ：危険の種類ごとに、強さ（0〜3）と、強い所の番号（A の何番目か）。s＝強さ1・2・3 になる数（ゲームの数） */
const WHZ=[{k:'wind',n:'強い風',ic:'wind',f:a=>a.w.wind,s:[9,14,20],ly:'wind'},{k:'cold',n:'寒さ',ic:'temp',f:a=>-a.w.feel,s:[8,18,30],ly:'temp'},{k:'rain',n:'雨・雪',ic:'rain',f:a=>a.w.rain,s:[.15,.4,.7],ly:'rain'},{k:'rock',n:'落石',ic:'rockf',f:a=>a.rock,s:[.24,.42,.62],ly:'sun'},
 {k:'ava',n:'雪崩',ic:'ava',f:a=>a.ava,s:[.26,.44,.64],ly:'sun'},{k:'thun',n:'雷',ic:'bolt',f:a=>a.w.thun,s:[.15,.45,.75],ly:'rain'},{k:'dark',n:'暗さ',ic:'moon',f:(a,Q)=>a.h<Q.sr-.4||a.h>Q.ss+.3?1:0,s:[.02,.2,.5],mean:1},{k:'thin',n:'うすい空気',ic:'lung',f:a=>a.thin,s:[.1,.35,.62]}];
function wHaz(Q){if(Q.hz)return Q.hz;return Q.hz=WHZ.map(z=>{const v=Q.A.map(a=>z.f(a,Q)),o=v.slice().sort((a,b)=>b-a),n=Math.max(1,Math.round(o.length*.1)),t=z.mean?v.reduce((a,b)=>a+b,0)/v.length:o.slice(0,n).reduce((a,b)=>a+b,0)/n,lv=t>=z.s[2]?3:t>=z.s[1]?2:t>=z.s[0]?1:0,at=[];v.forEach((q,i)=>{if(z.mean?q>0:q>=z.s[lv>1?1:0])at.push(i)});return{k:z.k,n:z.n,ic:z.ic,ly:z.ly,v:lv,t,at}})}
// 作戦全体の危なさ（小さいほど安全）。日の入りまでに着けない作戦は、とても大きくなる
// 暗さ：岩と氷のむずかしい道（レベル4・5）では、雪がかたくしまった夜明け前に出発するのがふつうなので、軽く数える。ふつうの登山道では、夜どおし歩く登山をすすめないので、そのまま数える
const wRisk=Q=>wHaz(Q).reduce((a,h)=>a+(h.k==='thin'?0:h.v*h.v*(h.k==='thun'||h.k==='ava'?1.2:h.k==='dark'&&Q.R.lv>3?.3:1)),0)+(Q.rest<0?20-Q.rest*4:Q.rest<wDown(Q)?1+(wDown(Q)-Q.rest)*1.5:0);
// 下りにかかる時間のめやす（登りの半分、長くて5時間）。山頂に着いたあと、明るいうちに下りる時間も残しておく
const wDown=Q=>Math.min(5,(Q.eta-Q.A[0].h)*.5);
// 標準の道（「おまかせ」で使う道。山の表の std）
const wStd=m=>wRoute(m,m.std)||wRoutes(m)[0];
/* レベル（1〜5）：道のむずかしさ＋季節のきびしさ（山の表の season：2・1＝そのまま、0＝＋1、-1＝＋2） */
function wLevel(m,rt,mon){const R=wRoute(m,rt)||wStd(m),se=m.season[mon];return wCl(R.lv+(se===0?1:se===-1?2:0),1,5)}
if(typeof module!=='undefined'&&module.exports)module.exports={wLoad,wRoutes,wPlan,wDays,wSnow,wTemp,wRise,wSun,wLevel,wHaz,wRisk,wSeed,wParse,wM,wStd};
