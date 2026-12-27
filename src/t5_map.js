/* ===== 紙の地形図（作戦の机・キャンプ・登っている間に開く地図・結果の画面で使う共通の部品） =====
   mapBox(k)＝地図に入れるはんい（標高の表のマス）　mapBase＝紙・等高線・川・氷河・かげ（1回かいておぼえる）　mapDraw＝地図の全体をかく
   重ねる物（ly）：'top' 地形・'sun' 日なた・'wind' 風・'temp' 気温と雪・'rain' 雨と雪 */
const MPC={},MPN=[],MPX={ink:'#3a2f22',line:'#9a7444',idx:'#6d4a26',riv:'#3f7fa6',pap:'#efe5ca',red:'#c8321f',ok:'#2f7d46'};
const mpKeep=(k,v)=>{MPC[k]=v;MPN.push(k);while(MPN.length>26){const o=MPN.shift();if(MPN.indexOf(o)<0)delete MPC[o]}return v};
// 地図のはんい：地点が全部入る大きさ（縦横の比 as）
function mapBox(m,as){const G=wLoad(m.k);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const n in m.nodes){const p=wXY(G,m.nodes[n].la,m.nodes[n].lo);a=Math.min(a,p.x);b=Math.min(b,p.y);c=Math.max(c,p.x);d=Math.max(d,p.y)}
  const mg=Math.max(9,(c-a)*.13);a-=mg;c+=mg;b-=mg*.95;d+=mg*.95;let w=c-a,h=d-b;if(w/h<as){const e=h*as-w;a-=e/2;c+=e/2}else{const e=w/as-h;b-=e/2;d+=e/2}w=c-a;h=d-b;const k=Math.min(1,(WNX-1)/w,(WNY-1)/h),mx=(a+c)/2,my=(b+d)/2-h*.03;w*=k;h*=k;
  a=wCl(mx-w/2,0,WNX-1-w);b=wCl(my-h/2,0,WNY-1-h);return{x:a,y:b,w,h}}
// その山の地点が全部入る、いちばん横長の比（標高の表のはんいをこえない）
function mapAs(m){const G=wLoad(m.k);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const n in m.nodes){const p=wXY(G,m.nodes[n].la,m.nodes[n].lo);a=Math.min(a,p.x);b=Math.min(b,p.y);c=Math.max(c,p.x);d=Math.max(d,p.y)}const mg=Math.max(9,(c-a)*.13);return(WNX-1)/Math.min(WNY-1,d-b+mg*1.9)}
// 細かい表（3次の補間）。view の中を nx×ny に分ける
function mapFine(G,V,nx,ny){const O=new Float32Array(nx*ny),H=G.H,cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))),X=[],Y=[];for(let i=0;i<nx;i++)X.push(V.x+V.w*i/(nx-1));for(let j=0;j<ny;j++)Y.push(V.y+V.h*j/(ny-1));
  const cx=v=>v<0?0:v>WNX-1?WNX-1:v,cy=v=>v<0?0:v>WNY-1?WNY-1:v,T=new Float32Array(4);
  for(let j=0;j<ny;j++){const y0=Math.floor(Y[j]),v=Y[j]-y0;for(let i=0;i<nx;i++){const x0=Math.floor(X[i]),u=X[i]-x0,a=cx(x0-1),b=cx(x0),c=cx(x0+1),d=cx(x0+2);for(let q=0;q<4;q++){const r=cy(y0-1+q)*WNX;T[q]=cr(H[r+a],H[r+b],H[r+c],H[r+d],u)}O[j*nx+i]=cr(T[0],T[1],T[2],T[3],v)}}return O}
const mpStep=r=>[10,20,50,100,200,500].find(s=>r/s<=30)||500;
const mpCv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* 川：高い所から順に、いちばん急に下がるとなりのマスへ水を流して、集まった量をかぞえる */
function mapFlow(G){if(G.flow)return G.flow;const n=WNX*WNY,H=G.H,id=new Uint32Array(n),ac=new Float32Array(n).fill(1),to=new Int32Array(n).fill(-1);for(let i=0;i<n;i++)id[i]=i;const o=Array.from(id).sort((a,b)=>H[b]-H[a]);
  for(const i of o){const x=i%WNX,y=(i/WNX)|0;let b=-1,bs=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=WNX||Y>=WNY)continue;const j=Y*WNX+X,s=(H[i]-H[j])/(dx&&dy?1.414:1);if(s>bs){bs=s;b=j}}
    if(b<0){for(let r=2;r<7&&b<0;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=WNX||Y>=WNY)continue;const j=Y*WNX+X;if(H[j]<H[i]&&(b<0||H[j]<H[b]))b=j}}
    if(b>=0){to[i]=b;ac[b]+=ac[i]}}return G.flow={ac,to}}
function mapBase(m,V,w,h,mon,q){const key=['b',m.k,w|0,h|0,mon,q||1,V.x.toFixed(1),V.w.toFixed(1)].join();if(MPC[key])return MPC[key];const G=wLoad(m.k),c=mpCv(w*(q||1),h*(q||1)),g=c.getContext('2d');g.scale(q||1,q||1);
  // 色とかげ：高さの帯の色に、北西からの光のかげを3段でつける
  const sn=mon==null?9999:wSnow(m,mon),nx=Math.min(520,Math.round(w*.7)),ny=Math.round(nx*V.h/V.w),F=mapFine(G,V,nx,ny),im=new ImageData(nx,ny),D=im.data,cw=G.cw*V.w/(nx-1),wob=(i,j)=>Math.sin(i*.31+Math.sin(j*.17)*2)*18+Math.sin(j*.23+i*.05)*14;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*nx+i,z=F[a],l=F[j*nx+Math.max(0,i-1)],r=F[j*nx+Math.min(nx-1,i+1)],u=F[Math.max(0,j-1)*nx+i],b=F[Math.min(ny-1,j+1)*nx+i],gx=(l-r)/(2*cw),gy=(u-b)/(2*cw),k=1.35,nn=1/Math.sqrt(1+(gx*gx+gy*gy)*k*k),lt=(-gx*k*.58-gy*k*.58+.57)*nn,sl=Math.sqrt(gx*gx+gy*gy);
    const s=lt>.72?1.05:lt>.5?1:lt>.27?.9:lt>.05?.8:.7,zz=z+wob(i,j)*(G.mx-G.mn)/1700,gl=zz>m.glac&&sl<.62&&wGasp(m.gasp,gx,gy);let C=zz>sn?(sl>1.15?[205,203,200]:[246,248,248]):gl?[218,232,239]:zz<m.tree*.8?[190,204,154]:zz<m.tree?[207,212,166]:sl>1.05?[206,189,160]:[231,217,184];
    D[a*4]=C[0]*s;D[a*4+1]=C[1]*s;D[a*4+2]=C[2]*(s<1?s*1.03:s);D[a*4+3]=255}
  const t=mpCv(nx,ny);t.getContext('2d').putImageData(im,0,0);g.imageSmoothingQuality='high';g.drawImage(t,0,0,w,h);
  // 川（平らな所でまっすぐにならないように、マスごとに少しずらしてかく）
  if(m.riv!==0){const {ac,to}=mapFlow(G),jg=i=>{const v=Math.sin(i*12.9898)*43758.5453;return(v-Math.floor(v)-.5)*.9},X=i=>((i%WNX)+jg(i)-V.x)/V.w*w,Y=i=>(((i/WNX)|0)+jg(i+7919)-V.y)/V.h*h,lim=G.cw>200?46:G.cw>120?60:80;g.strokeStyle=MPX.riv;g.lineCap='round';g.lineJoin='round';
    for(let i=0;i<ac.length;i++){if(ac[i]<lim||to[i]<0||G.H[i]>Math.min(sn,m.glac))continue;const j=to[i],k=to[j]<0?j:to[j],x0=(X(i)+X(j))/2,y0=(Y(i)+Y(j))/2,x1=(X(j)+X(k))/2,y1=(Y(j)+Y(k))/2;if(Math.max(x0,x1)<-9||Math.min(x0,x1)>w+9||Math.max(y0,y1)<-9||Math.min(y0,y1)>h+9)continue;g.lineWidth=Math.min(3.4,.7+Math.sqrt(ac[i]/lim)*.42);g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(X(j),Y(j),x1,y1);g.stroke()}}
  // 等高線（氷河の上は青）
  const st=mpStep(G.mx-G.mn),N2=Math.min(300,Math.round(V.w*2)),M2=Math.round(N2*V.h/V.w),E=mapFine(G,V,N2,M2),kx=w/(N2-1),ky=h/(M2-1),P=[new Path2D(),new Path2D(),new Path2D(),new Path2D()];
  for(let j=0;j<M2-1;j++)for(let i=0;i<N2-1;i++){const a=E[j*N2+i],b=E[j*N2+i+1],d=E[(j+1)*N2+i+1],e=E[(j+1)*N2+i],lo=Math.min(a,b,d,e),hi=Math.max(a,b,d,e);for(let L=Math.ceil(lo/st)*st;L<=hi;L+=st){const p=[];const f=(u,v,x0,y0,x1,y1)=>{if((u<L)!==(v<L)){const t=(L-u)/(v-u);p.push((i+x0+(x1-x0)*t)*kx,(j+y0+(y1-y0)*t)*ky)}};
      f(a,b,0,0,1,0);f(b,d,1,0,1,1);f(d,e,1,1,0,1);f(e,a,0,1,0,0);if(p.length<4)continue;const q0=P[(L%(st*5)===0?1:0)+(L>(m.gasp?sn:Math.min(sn,m.glac))?2:0)];q0.moveTo(p[0],p[1]);q0.lineTo(p[2],p[3]);if(p.length>=8){q0.moveTo(p[4],p[5]);q0.lineTo(p[6],p[7])}}}
  g.lineCap='round';g.globalAlpha=.62;g.strokeStyle=MPX.line;g.lineWidth=.75;g.stroke(P[0]);g.strokeStyle='#6f9bb5';g.stroke(P[2]);g.globalAlpha=.95;g.strokeStyle=MPX.idx;g.lineWidth=1.5;g.stroke(P[1]);g.strokeStyle='#3f7898';g.stroke(P[3]);g.globalAlpha=1;
  // 太い等高線の数字
  {const fs=Math.max(9,Math.min(12,w/62));g.font=`${fs}px "BIZ UDPGothic",sans-serif`;g.textAlign='center';g.textBaseline='middle';const U=[];for(let c0=1;c0<8;c0++){const i=Math.round(N2*c0/8+(c0%2?7:-5));for(let j=2;j<M2-2;j++){const a=E[j*N2+i],b=E[(j+1)*N2+i],L=Math.round((a+b)/2/(st*5))*st*5;if((a<L)===(b<L))continue;const x=i*kx,y=(j+(L-a)/(b-a))*ky;if(x<24||x>w-24||y<12||y>h-12||U.some(o=>Math.abs(o[0]-x)<w*.1&&Math.abs(o[1]-y)<h*.09))continue;
      const e=E[j*N2+i+2]-E[j*N2+i-2],an=Math.atan2(-(b-a)*0+-(e)/4*kx/ky*0,1);U.push([x,y]);g.save();g.translate(x,y);g.lineWidth=3.2;g.strokeStyle='rgba(239,229,202,.92)';g.strokeText(L,0,0);g.fillStyle=L>(m.gasp?sn:Math.min(sn,m.glac))?'#2f6684':MPX.idx;g.fillText(L,0,0);g.restore()}}}
  // 紙の感じ：ふちのよごれと、折り目
  g.globalCompositeOperation='multiply';const gr=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.4,w/2,h/2,Math.max(w,h)*.68);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(214,196,158,1)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(const f of [1/4,1/2,3/4]){const l=g.createLinearGradient(w*f-7,0,w*f+7,0);l.addColorStop(0,'rgba(255,255,255,1)');l.addColorStop(.5,'rgba(205,188,152,1)');l.addColorStop(.52,'rgba(250,246,236,1)');l.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=l;g.fillRect(w*f-7,0,14,h)}
  {const l=g.createLinearGradient(0,h/2-7,0,h/2+7);l.addColorStop(0,'rgba(255,255,255,1)');l.addColorStop(.5,'rgba(205,188,152,1)');l.addColorStop(.52,'rgba(250,246,236,1)');l.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=l;g.fillRect(0,h/2-7,w,14)}g.globalCompositeOperation='source-over';
  return mpKeep(key,c)}
/* 日なた：太陽の向きのかげを、地図に重ねる絵（時刻は15分きざみでおぼえる） */
function mapSun(m,V,mon,hr){const h4=Math.round(hr*4)/4,key=['s',m.k,mon,h4,V.x.toFixed(1),V.w.toFixed(1)].join();if(MPC[key])return MPC[key];const G=wLoad(m.k),s=wSun(m.lat,mon,h4),nx=Math.round(V.w*1.6),ny=Math.round(V.h*1.6),c=mpCv(nx,ny),im=new ImageData(nx,ny),D=im.data,lo=s.z<.34?1-wCl(s.z/.34,0,1):0;let A=new Float32Array(nx*ny);
  if(s.z>0)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)A[j*nx+i]=wLit(G,V.x+V.w*i/(nx-1),V.y+V.h*j/(ny-1),s);A=mpSoft(mpSoft(A,nx,ny),nx,ny);   // かげのふちを、なめらかにする
  for(let i=0;i<nx*ny;i++){const a=i*4,f=s.z<=0?0:wCl(A[i]*4.5,0,1),k=wCl(A[i]*1.25,0,1);D[a]=22+233*f;D[a+1]=34+(171-70*lo)*f;D[a+2]=70+(20-40*lo)*f;D[a+3]=(s.z<=0?168:140)*(1-f)+(26+92*k)*f}
  c.getContext('2d').putImageData(im,0,0);return mpKeep(key,c)}
// となりのマスとならす（重ねる図のふちを、なめらかにする）
function mpSoft(A,nx,ny){const O=new Float32Array(A.length);for(let j=0;j<ny;j++){const u=Math.max(0,j-1)*nx,b=Math.min(ny-1,j+1)*nx,o=j*nx;for(let i=0;i<nx;i++){const l=Math.max(0,i-1),r=Math.min(nx-1,i+1);O[o+i]=(A[u+l]+A[u+r]+A[b+l]+A[b+r]+2*(A[u+i]+A[b+i]+A[o+l]+A[o+r])+4*A[o+i])/16}}return O}
/* 気温と雪：気温の帯の色と、0℃の線 */
function mapTemp(m,V,mon,hr,dT){const key=['t',m.k,mon,Math.round(hr),Math.round(dT*2),V.x.toFixed(1)].join();if(MPC[key])return MPC[key];const G=wLoad(m.k),nx=Math.round(V.w*1.6),ny=Math.round(V.h*1.6),c=mpCv(nx,ny),im=new ImageData(nx,ny),D=im.data,Q=[[20,214,84,48],[10,232,156,62],[0,240,214,120],[-10,150,196,220],[-20,92,140,200],[-99,86,86,170]];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const z=wHt(G,V.x+V.w*i/(nx-1),V.y+V.h*j/(ny-1)),T=wTemp(m,mon,z)+dT+wDay(m,z,hr),q=Q.find(o=>T>=o[0]),a=(j*nx+i)*4;D[a]=q[1];D[a+1]=q[2];D[a+2]=q[3];D[a+3]=104}
  c.getContext('2d').putImageData(im,0,0);return mpKeep(key,c)}
/* 雨と雪：いまの時刻に、どの斜面にふっているか（ななめの線のこさ） */
function mapRain(m,V,P,d,hr){const key=['r',m.k,P.mon,P.day,P.sd,P.off||0,Math.round(hr*2),V.x.toFixed(1)].join();if(MPC[key])return MPC[key];const G=wLoad(m.k),nx=Math.round(V.w*1.6),ny=Math.round(V.h*1.6),c=mpCv(nx,ny),im=new ImageData(nx,ny),D=im.data;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=V.x+V.w*i/(nx-1),y=V.y+V.h*j/(ny-1),z=wHt(G,x,y),w=wAt(m,G,d,P.mon,hr,x,y,z),a=(j*nx+i)*4;if(w.rain>0){if(w.snow){D[a]=214;D[a+1]=226;D[a+2]=246}else{D[a]=46;D[a+1]=96;D[a+2]=176}D[a+3]=50+150*w.rain}else{D[a]=255;D[a+1]=232;D[a+2]=150;D[a+3]=w.cloud<.5?46:0}}
  c.getContext('2d').putImageData(im,0,0);return mpKeep(key,c)}
/* 風の流れる線（毎こま動く）。A＝線の記録の入れ物 */
function mapWind(g,m,V,w,h,d,hr,A,dt){const G=wLoad(m.k),wd=wWd(d,hr),F=wShel(G,wd).w,ws=wWs(d,hr),a=wd*Math.PI/180,ux=-Math.sin(a),uy=Math.cos(a);
  // 風のあたり方（弱い所を青、強い所を赤でぬる）
  const key=['w',m.k,Math.round(wd/22.5),V.x.toFixed(1),Math.round(ws/2)].join();let c=MPC[key];if(!c){const nx=Math.round(V.w*1.6),ny=Math.round(V.h*1.6),im=new ImageData(nx,ny),D=im.data;c=mpCv(nx,ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=V.x+V.w*i/(nx-1),y=V.y+V.h*j/(ny-1),z=wHt(G,x,y),v=ws*wCl(.25+.75*Math.pow(wCl((z-m.clim.z)/(m.h-m.clim.z),0,1),.8),.2,1)*wSamp(G,F,x,y),o=(j*nx+i)*4,q=v>25?[176,32,60,150]:v>17?[214,72,44,125]:v>11?[232,140,48,100]:v>6?[238,205,110,70]:[70,150,130,78];D[o]=q[0];D[o+1]=q[1];D[o+2]=q[2];D[o+3]=q[3]}c.getContext('2d').putImageData(im,0,0);mpKeep(key,c)}
  g.drawImage(c,0,0,w,h);if(!A.p||A.k!==m.k){A.k=m.k;A.p=Array.from({length:130},()=>({x:Math.random(),y:Math.random(),t:Math.random()*2}))}
  g.lineCap='round';for(const p of A.p){const gx=V.x+p.x*V.w,gy=V.y+p.y*V.h,f=wSamp(G,F,gx,gy),sx=wSamp(G,G.sx,gx,gy),sy=wSamp(G,G.sy,gx,gy),v=ws*f,k=.35,px=ux+sx*k,py=uy+sy*k,l=(6+v*1.5)*(w/700);p.t-=dt;const al=Math.min(1,p.t*2)*.8;if(al>0){g.strokeStyle=`rgba(38,44,58,${al*.75})`;g.lineWidth=1.1+Math.min(1.6,v/16);const X=p.x*w,Y=p.y*h;g.beginPath();g.moveTo(X-px*l,Y-py*l);g.lineTo(X,Y);g.stroke()}
    p.x+=px*v*dt*.0065;p.y+=py*v*dt*.0065*w/h;if(p.t<=0||p.x<0||p.y<0||p.x>1||p.y>1){p.x=Math.random();p.y=Math.random();p.t=1+Math.random()*1.4}}}
/* 地点のしるし */
function mapNode(g,x,y,t,on,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineWidth=2;g.strokeStyle='#22180d';const f=c=>{g.fillStyle=c;g.fill();g.stroke()};g.beginPath();
  if(t==='gate'){g.arc(0,0,7.5,0,7);f(on?'#fff':'#e9dfc6');g.beginPath();g.arc(0,0,3,0,7);g.fillStyle=on?MPX.red:'#6b5a40';g.fill()}
  else if(t==='hut'){g.moveTo(-8,1);g.lineTo(0,-8);g.lineTo(8,1);g.lineTo(6,1);g.lineTo(6,7);g.lineTo(-6,7);g.lineTo(-6,1);g.closePath();f(on?'#d9552f':'#a98f6a')}
  else if(t==='camp'){g.moveTo(-9,6);g.lineTo(0,-8);g.lineTo(9,6);g.closePath();f(on?'#e8a02c':'#b9a47c');g.beginPath();g.moveTo(-2.5,6);g.lineTo(0,-1);g.lineTo(2.5,6);g.closePath();g.fillStyle='#22180d';g.fill()}
  else if(t==='top'){g.moveTo(-9,7);g.lineTo(0,-10);g.lineTo(9,7);g.closePath();f(MPX.red);g.beginPath();g.moveTo(-3.6,-3.2);g.lineTo(0,-10);g.lineTo(3.6,-3.2);g.lineTo(1.2,-4.6);g.lineTo(0,-2.6);g.lineTo(-1.4,-4.6);g.closePath();g.fillStyle='#fff';g.fill()}
  else{g.arc(0,0,4,0,7);f(on?'#fff':'#c9b994')}g.restore()}
function mapTag(g,x,y,s,o){o=o||{};const fs=o.fs||12;g.font=`${o.b?'bold ':''}${fs}px "BIZ UDPGothic",sans-serif`;g.textAlign=o.al||'left';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fs*.34;g.strokeStyle=o.hl||'rgba(247,240,220,.95)';g.strokeText(s,x,y);g.fillStyle=o.c||MPX.ink;g.fillText(s,x,y)}
/* 地図をかく。R＝｛x,y,w,h｝、o＝｛P 計画, ly 重ねる物, hr 時刻, rt えらんだ道, hov 指している道, at いまの場所（[gx,gy]）, tr 歩いたあと, A 風の入れ物, dt｝ */
function mapDraw(g,m,R,o){const G=wLoad(m.k),V=o.V||mapBox(m,R.w/R.h),P=o.P||{},q=o.q||1,hr=o.hr==null?9:o.hr,w=R.w,h=R.h,X=x=>(x-V.x)/V.w*w,Y=y=>(y-V.y)/V.h*h;g.save();g.translate(R.x,R.y);g.beginPath();g.rect(0,0,w,h);g.clip();
  g.drawImage(mapBase(m,V,w,h,P.mon,q),0,0,w,h);const d=P.mon!=null?wDayOf(m,P):null;
  if(o.ly==='sun')g.drawImage(mapSun(m,V,P.mon,hr),0,0,w,h);else if(o.ly==='temp')g.drawImage(mapTemp(m,V,P.mon,hr,d.dT),0,0,w,h);else if(o.ly==='rain')g.drawImage(mapRain(m,V,P,d,hr),0,0,w,h);else if(o.ly==='wind')mapWind(g,m,V,w,h,d,hr,o.A||(o.A={}),o.dt||0);
  // 道：えらんでいない道は茶色の点線、えらんだ道は赤えんぴつ
  const sel=o.rt?wRoute(m,o.rt):null,on={};if(sel)for(const L of sel.legs)on[L.id]=1;const hv=o.hov?wRoute(m,o.hov):null,ho={};if(hv)for(const L of hv.legs)ho[L.id]=1;const nodeOn={};if(sel)for(const n of sel.p)nodeOn[n]=1;
  const line=L=>{g.beginPath();L.line.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])))};g.lineJoin='round';g.lineCap='round';
  for(const e of m.edges){const L=wLeg(m,e[0],e[1]);if(on[L.id])continue;line(L);g.strokeStyle='rgba(247,240,220,.85)';g.lineWidth=5;g.stroke();g.setLineDash([7,5]);g.strokeStyle=ho[L.id]?'#a04a1c':'#5d4a30';g.lineWidth=ho[L.id]?3:2;g.stroke();g.setLineDash([])}
  if(sel)for(const L of sel.legs){line(L);g.strokeStyle='rgba(255,250,236,.95)';g.lineWidth=7.5;g.stroke();g.strokeStyle=MPX.red;g.lineWidth=3.8;g.stroke()}
  if(o.tr&&o.tr.length>1){g.beginPath();o.tr.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.strokeStyle='#1d5f8f';g.lineWidth=4.4;g.stroke()}
  // 名前：えらんだ道の地点と山頂。重ならないように、右・左・上・下をためす
  const kmw=V.w*G.cw/1000,ku=[.5,1,2,5,10].find(k=>k/kmw>.12)||10,kl=ku/kmw*w,kx=Object.values(m.nodes).some(N=>{const p=wXY(G,N.la,N.lo);return X(p.x)<kl+76&&Y(p.y)>h-46})?w-kl-58:14;
  const U=o.nk?[]:[[kx-6,h-31,kl+52,26],[w-44,10,40,56]],lab=[];if(o.rz)U.push(...o.rz);for(const n in m.nodes){const N=m.nodes[n],p=wXY(G,N.la,N.lo),x=X(p.x),y=Y(p.y),onn=nodeOn[n]||n==='top'||N.t==='gate';mapNode(g,x,y,N.t,onn,(onn?1.15:.8)*(o.ns||1));U.push([x-9,y-9,18,18]);lab.push([n,N,x,y,onn])}
  const fs=o.fs||12.5;lab.sort((a,b)=>(b[0]==='top')-(a[0]==='top')||(b[4]?1:0)-(a[4]?1:0));for(const [n,N,x,y,onn] of lab){if(!onn&&!o.all)continue;const s=N.n+(o.nh?'':' '+N.h+'m'),b=nodeOn[n]||n==='top';g.font=`${b?'bold ':''}${fs}px "BIZ UDPGothic",sans-serif`;const tw=g.measureText(s).width;let ok=null;
    for(const [dx,dy,al] of [[12,0,'left'],[-12,0,'right'],[0,-17,'center'],[0,18,'center'],[12,-13,'left'],[-12,-13,'right'],[12,13,'left'],[-12,13,'right']]){const bx=x+dx-(al==='left'?0:al==='right'?tw:tw/2),by=y+dy-fs*.6;if(bx<4||bx+tw>w-4||by<3||by+fs*1.2>h-3||U.some(u=>bx<u[0]+u[2]&&bx+tw>u[0]&&by<u[1]+u[3]&&by+fs*1.2>u[1]))continue;ok=[x+dx,y+dy,al,bx,by];break}
    if(!ok)continue;U.push([ok[3],ok[4],tw,fs*1.2,b?1.2:.7]);mapTag(g,ok[0],ok[1],s,{fs,al:ok[2],b,c:b?'#7c1d10':MPX.ink})}
  if(o.at){const x=X(o.at[0]),y=Y(o.at[1]),t=(o.T||0)%1.6/1.6;g.strokeStyle=`rgba(24,88,140,${1-t})`;g.lineWidth=3;g.beginPath();g.arc(x,y,7+t*18,0,7);g.stroke();g.fillStyle='#1d5f8f';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.arc(x,y,6.5,0,7);g.fill();g.stroke()}
  // ちぢめ方と方位
  if(!o.nk){const u=ku,l=kl,bx=kx,by=h-16;g.fillStyle='rgba(247,240,220,.86)';g.fillRect(bx-6,by-15,l+52,24);g.fillStyle=MPX.ink;g.fillRect(bx,by,l,3);g.fillRect(bx,by-5,2,8);g.fillRect(bx+l-2,by-5,2,8);mapTag(g,bx+l+7,by-1,u+'km',{fs:11.5});
    g.save();g.translate(w-24,30);g.fillStyle='rgba(247,240,220,.86)';g.beginPath();g.arc(0,0,18,0,7);g.fill();g.fillStyle=MPX.red;g.beginPath();g.moveTo(0,-14);g.lineTo(5,3);g.lineTo(0,0);g.lineTo(-5,3);g.closePath();g.fill();g.fillStyle=MPX.ink;g.beginPath();g.moveTo(0,0);g.lineTo(5,3);g.lineTo(0,13);g.lineTo(-5,3);g.closePath();g.fill();g.restore();mapTag(g,w-24,56,'北',{fs:12,al:'center',b:1})}
  g.restore();return{V,U,X:x=>R.x+X(x),Y:y=>R.y+Y(y),inv:(px,py)=>[V.x+(px-R.x)/w*V.w,V.y+(py-R.y)/h*V.h]}}
