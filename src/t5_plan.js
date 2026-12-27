/* ===== 作戦の画面：世界地図（山と月をえらぶ）→ 作戦の机（地形図を読んで、日・道・出発の時刻をえらぶ）→ 持ち物の準備 =====
   planOpen(単元の山)＝世界地図　deskOpen()＝作戦の机　PLN.P＝えらんでいる作戦（engine/world.js の計算に渡す形。k 山・mon 月・day 天気の日・st 出発・rt 道・sd 天気の種・rn 山の形の種）
   絵は後ろの大きな canvas（#cv）に、ボタンと文は #ui に出す。机・紙の地図・手帳・腕時計など、山に登る人が使う物の形で見せる */
Object.assign(ICP,{rockf:'M12 10l5 1.500 2 4.500-4 4-6-1-2-5zM9.500 3v4M14.500 3v4.500M19 4.500v4',ava:'M3 5v15h18zM12.500 8.500a2 2 0 104 0 2 2 0 10-4 0M17.500 13a1.500 1.500 0 103 0 1.500 1.500 0 10-3 0M10 4v1M20 9v1',temp:'M10 5a2 2 0 014 0v9.500a4 4 0 11-4 0zM12 9v8M17 6h3M17 10h2',moon:'M19.500 14.500A8.200 8.200 0 119.500 4.500a6.600 6.600 0 0010 10z',
  lung:'M12 4v9M12 9c-1.500 0-2 1.500-2.600 2.500C8.500 13 5 13 4.500 17.500c-.3 2.300 1.300 3.200 3.300 2.700C10 19.500 10.500 18 10.500 16M12 9c1.500 0 2 1.500 2.600 2.500.9 1.500 4.400 1.500 4.900 6 .3 2.300-1.300 3.200-3.300 2.700-2.200-.7-2.700-2.200-2.700-4.200',compass:'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM15.800 8.200l-2.200 5.400-5.400 2.200 2.200-5.400z',tent:'M12 5L3 19.500h18zM12 11l-3.500 8.500M12 11l3.500 8.500M12 5l-1.500-1.500M12 5l1.500-1.500',
  cal:'M4.500 6h15v14h-15zM4.500 10.500h15M8.500 3.500v4M15.500 3.500v4',route:'M5.500 19.500c6 0 2-6.500 7-7s2-6 5.500-7.500M5.500 19.500a1.600 1.600 0 100-.1M18.500 3v4.500M18.500 3.200l3 1.300-3 1.300',eye:'M2.500 12s3.500-6 9.500-6 9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6zM12 9.300a2.700 2.700 0 100 5.400 2.700 2.700 0 000-5.400z',ht:'M12 20V5M6.500 10.500L12 5l5.500 5.500M4 20h16'});
const PLN={u:null,P:null,mode:'',ly:'top',hr:9,step:0,hov:null,gd:0,T:0,raf:0,dirty:1,A:{},pt:null,sel:null};
const ICQ={};
// 絵記号を canvas にかく。(x,y)＝まん中、s＝大きさ
function icC(g,k,x,y,s,col,lw){if(!ICP[k])return;const p=ICQ[k]||(ICQ[k]=new Path2D(ICP[k]));g.save();g.translate(x-s/2,y-s/2);g.scale(s/24,s/24);g.strokeStyle=col;g.lineWidth=lw||2.2;g.lineCap='round';g.lineJoin='round';g.stroke(p);g.restore()}
const pnH=h=>{const d=h>=24?'翌日 ':'';h=((h%24)+24)%24;const q=Math.round(h*60);return`${d}${Math.floor(q/60)%24}:${String(q%60).padStart(2,'0')}`},pnHr=h=>{const q=Math.round(h*4)*15;return q%60?`${Math.floor(q/60)}時間${q%60}分`:`${q/60}時間`},pnN=v=>altS(Math.round(v));
/* ---- 遊べる組み合わせ：先生がレベルを決めているとき（rules.chooseLevel が false）は、そのレベルになる山・道・月だけ ---- */
const pnRec=()=>Math.max(1,Math.min(5,Math.round(Number(PLN.u&&PLN.u.level)||3)));
const pnOk=(m,rt,mon)=>m.season[mon]>-9&&(!!R.chooseLevel||wLevel(m,rt,mon)===pnRec());
const pnRts=(m,mon)=>wRoutes(m).filter(r=>pnOk(m,r.key,mon));
const pnLvs=(m,mon)=>{const a=wRoutes(m).map(r=>wLevel(m,r.key,mon));return[Math.min(...a),Math.max(...a)]};
const PSE={2:['登る季節です','#3f8a4a'],1:['注意がいる月です','#d6a01c'],0:['登る季節ではありません（レベル＋1）','#d5692c'],'-1':['命にかかわるほど、きびしい月です（レベル＋2）','#b0301f'],'-9':['この月は登れません','#8b8577']};
const pnSd=()=>((Date.now()/864e5|0)%1296).toString(36)+((LOGB&&LOGB.n||0)%36).toString(36);
function pnQ(){const P=PLN.P,k=[P.k,P.mon,P.day,P.sd,P.st,P.rt].join();if(PLN.qk!==k){PLN.qk=k;PLN.Q=wPlan(P)}return PLN.Q}
/* ---- 後ろの絵を動かす ---- */
function pnStart(mode){PLN.mode=mode;PLN.dirty=1;cancelAnimationFrame(HOME.raf);HOME.raf=0;cancelAnimationFrame(PLN.raf);let l=0;const f=now=>{if(S||PLN.mode!==mode){return}PLN.raf=requestAnimationFrame(f);if(now-l<33)return;const dt=Math.min(.1,l?(now-l)/1000:.03);l=now;PLN.T+=dt;figTick(now);const an=mode==='desk'?PLN.ly==='wind'||PLN.T-(PLN.lt||0)>.1:mode==='world'&&PLN.T-(PLN.lt||0)>.05;if(PLN.dirty||an){const d=PLN.T-(PLN.lt||0);PLN.lt=PLN.T;PLN.dirty=0;try{pnDraw(Math.min(.1,d))}catch(e){console.warn(e)}}};PLN.raf=requestAnimationFrame(f);pnDraw(0)}
function pnStop(){PLN.mode='';cancelAnimationFrame(PLN.raf)}
const pnDirty=()=>{PLN.dirty=1};
function pnDraw(dt){G=g;g.setTransform(KS,0,0,KS,0,0);g.globalAlpha=1;g.drawImage(dkBase(),0,0,LW,LH);if(PLN.mode==='world')wmDraw(dt);else if(PLN.mode==='desk')dsDraw(dt)}
// 窓の大きさが変わったとき（src/t4_stage.js の stageFit から）
function pnFit(){if(!PLN.mode)return false;const w=LW+'x'+Math.round(KS*100);if(PLN.fit!==w){PLN.fit=w;if(PLN.mode==='world')planPaint();else if(PLN.mode==='desk')deskPaint()}pnDirty();pnDraw(0);return true}
/* ---- 木の机 ---- */
const PNC={};
function pnC(key,w,h,f){const k=key+'|'+LW+'|'+KS.toFixed(2);if(PNC[key]&&PNC[key].k===k)return PNC[key];const c=mpCv(w*KS,h*KS),x=c.getContext('2d');x.scale(KS,KS);f(x);c.k=k;return PNC[key]=c}
function dkBase(){return pnC('desk',LW,LH,x=>{const r=rng(77);x.fillStyle='#5e412b';x.fillRect(0,0,LW,LH);const P=[0,128,262,388,530,652,LH];x.lineCap='round';
  for(let i=0;i<P.length-1;i++){const y0=P[i],y1=P[i+1];x.fillStyle=['#6a4a31','#5f422b','#6f4e34','#634530','#69492f','#5c402a'][i];x.fillRect(0,y0,LW,y1-y0);
    for(let j=0;j<16;j++){const y=y0+6+r()*(y1-y0-12),a=r()*14-7,b=r()*14-7,x0=r()*LW*.8-60,w=200+r()*LW*.6;x.strokeStyle=r()<.5?'rgba(38,24,14,.3)':'rgba(146,106,72,.22)';x.lineWidth=.8+r()*1.8;x.beginPath();x.moveTo(x0,y);x.bezierCurveTo(x0+w*.3,y+a,x0+w*.6,y+b,x0+w,y+a*.4);x.stroke()}
    if(r()<.8){const X=60+r()*(LW-120),Y=(y0+y1)/2+r()*30-15;for(let q=0;q<4;q++){x.strokeStyle='rgba(34,20,12,.42)';x.lineWidth=1.4;x.beginPath();x.ellipse(X,Y,6+q*7,3+q*3.4,0,0,7);x.stroke()}}
    x.fillStyle='rgba(22,13,8,.75)';x.fillRect(0,y1-2.4,LW,2.4);x.fillStyle='rgba(170,126,88,.25)';x.fillRect(0,y1,LW,1.4)}
  // ランプの明かり
  const l=x.createRadialGradient(LW*.3,-60,60,LW*.42,LH*.4,LW*.8);l.addColorStop(0,'rgba(255,214,140,.36)');l.addColorStop(.45,'rgba(255,190,110,.08)');l.addColorStop(1,'rgba(10,6,4,.62)');x.fillStyle=l;x.fillRect(0,0,LW,LH);
  // 机のすみの物：巻いたロープと、えんぴつ
  dkRope(x,LW-30,LH-16,96)})}
function dkRope(x,cx,cy,r){x.save();x.translate(cx,cy);for(let i=0;i<6;i++){const a=r-i*9;x.strokeStyle='#241509';x.lineWidth=10;x.beginPath();x.ellipse(i%2*3,0,a,a*.86,.1*i,0,7);x.stroke();x.strokeStyle=i%2?'#d9722c':'#e98a3e';x.lineWidth=6.5;x.beginPath();x.ellipse(i%2*3,0,a,a*.86,.1*i,0,7);x.stroke();x.strokeStyle='rgba(90,36,8,.55)';x.lineWidth=1.4;for(let t=0;t<6.28;t+=.17){const c=Math.cos(t),s=Math.sin(t);x.beginPath();x.moveTo(i%2*3+c*(a-3),s*(a-3)*.86);x.lineTo(i%2*3+Math.cos(t+.07)*(a+3),Math.sin(t+.07)*(a+3)*.86);x.stroke()}}x.restore()}
// 紙（かげ・ふち・すみのピン）
function dkSheet(x,X,Y,w,h,o){o=o||{};x.save();x.fillStyle='rgba(12,7,4,.5)';x.beginPath();x.roundRect(X+4,Y+8,w,h,4);x.fill();x.fillStyle=o.c||'#f2e9d0';x.strokeStyle='#22170e';x.lineWidth=2.4;x.beginPath();x.roundRect(X,Y,w,h,4);x.fill();x.stroke();x.restore()}
function dkPin(x,X,Y,c){x.save();x.fillStyle='rgba(12,7,4,.45)';x.beginPath();x.ellipse(X+4,Y+6,7,4,.5,0,7);x.fill();x.fillStyle=c||'#c8321f';x.strokeStyle='#22120b';x.lineWidth=1.8;x.beginPath();x.arc(X,Y,7,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(X-2.2,Y-2.4,2.2,0,7);x.fill();x.restore()}
/* ================= 世界地図 ================= */
const WMV={lo0:-24,la0:-85,la1:79,ky:1.16};
// 造山帯（高くけわしい山が集まる所）：[経度, 緯度] をつないだ線。東経180度より東は 360 を足した数
const PBELT=[{n:'環太平洋造山帯',c:'198,74,40',lb:[[206,57.5,0],[285,-58,0]],L:[[[292,-55],[287,-48],[289,-38],[290,-30],[291,-21],[285,-12],[281,-3],[283,5],[277,9],[270,15],[262,18],[255,23],[250,31],[245,38],[240,45],[235,52],[226,59],[215,61.5],[207,61.5],[199,56],[189,52.5],[180,51.5],[171,53],[163,56],[158,52],[151,46],[144.500,43],[141,39.500],[138,36],[134,34],[131,32],[128,27],[123,24],[121,21],[121,17],[123.500,12],[126,7],[128,1],[132,-2],[138,-4],[146,-6],[152,-6],[158,-9],[165,-14],[168.500,-19],[172,-26],[177,-34],[177,-39],[171,-43],[167,-46]]]},
 {n:'アルプス・ヒマラヤ造山帯',c:'110,72,158',lb:[[27,28.500,0]],L:[[[-8,32],[-2,34.500],[5,36],[10,37],[14,38.500],[13.500,42.500],[9.500,44.500],[7.500,46],[12,47],[17,45],[20,42],[23,39],[28,38.500],[34,38],[40,39.500],[45,38],[49,34],[54,30],[60,28],[66,30],[70,34.500],[75,36],[79,32],[84,29],[88,28],[94,29],[97,26],[94.500,20],[93.500,13],[96,4],[101,-2],[105,-6],[112,-8],[120,-8.500],[127,-8]],[[37,44.500],[42.500,43.300],[48,41]]]}];
const WMLB=[['太平洋',205,8,15],['大西洋',321,36,12],['インド洋',78,-22,13],['ユーラシア大陸',92,54,12],['アフリカ大陸',19,14,11],['オーストラリア大陸',133,-21.500,9.500],['北アメリカ大陸',266,55,11],['南アメリカ大陸',307,-6,9.500],['南極大陸',100,-76,12]];
// 山のピンの名前の向き：r 右・l 左・t 上・b 下
const WMPL={denali:'l',aconc:'l',vinson:'l',kosci:'l',aoraki:'r',everest:'b',kili:'r',matter:'t',elbrus:'t',takao:'r',fuji:'b',yari:'t'},WMJP=['yari','fuji','takao'],JPB={lo0:136.300,lo1:140.900,la0:34.450,la1:37.250};
function wmPaths(){if(PLN.wp)return PLN.wp;const F=new Path2D(),St=new Path2D();for(const s of WLAND){const a=s.split(',');let x=+a[0],y=+a[1],px=x,py=y;F.moveTo(x/10,-y/10);St.moveTo(x/10,-y/10);for(let i=2;i<a.length;i+=2){x+=+a[i];y+=+a[i+1];F.lineTo(x/10,-y/10);const edge=Math.abs(x)>=1798&&Math.abs(px)>=1798||y<=-880||py<=-880;edge?St.moveTo(x/10,-y/10):St.lineTo(x/10,-y/10);px=x;py=y}F.closePath()}return PLN.wp={F,St}}
function wmLay(){const side=LW<1200?330:Math.min(420,LW*.29),aw=LW-side-54,k=Math.min((aw-30)/360,(LH-72-150-26)/((WMV.la1-WMV.la0)*WMV.ky)),w=k*360,h=k*(WMV.la1-WMV.la0)*WMV.ky,x=20+(aw-w)/2,y=86;return{side,k,x,y,w,h,X:lo=>x+(((lo-WMV.lo0)%360+360)%360)*k,Y:la=>y+(WMV.la1-la)*WMV.ky*k,cx:LW-side-16}}
function wmBase(L){return pnC('world',L.w,L.h,x=>{const k=L.k,ky=k*WMV.ky,P=wmPaths();x.fillStyle='#bcd6da';x.fillRect(0,0,L.w,L.h);
  // 海の横線
  x.strokeStyle='rgba(74,124,140,.16)';x.lineWidth=1;for(let y=3;y<L.h;y+=5){x.beginPath();x.moveTo(0,y);x.lineTo(L.w,y);x.stroke()}
  const each=f=>{for(const o of [0,360]){x.save();x.translate((o-WMV.lo0)*k,WMV.la1*ky);x.scale(k,ky);f();x.restore()}};
  each(()=>{x.strokeStyle='rgba(74,124,140,.32)';x.lineWidth=3.4;x.lineJoin='round';x.stroke(P.St)});each(()=>{x.fillStyle='#ebdfb9';x.fill(P.F)});
  // 緯線・経線
  x.lineWidth=.8;x.strokeStyle='rgba(74,58,38,.3)';for(let lo=0;lo<360;lo+=30){const X=(((lo-WMV.lo0)%360+360)%360)*k;x.beginPath();x.moveTo(X,0);x.lineTo(X,L.h);x.stroke()}for(let la=-60;la<=60;la+=30){if(!la)continue;const Y=(WMV.la1-la)*ky;x.beginPath();x.moveTo(0,Y);x.lineTo(L.w,Y);x.stroke()}
  x.strokeStyle='rgba(178,60,34,.75)';x.lineWidth=1.3;{const Y=WMV.la1*ky;x.beginPath();x.moveTo(0,Y);x.lineTo(L.w,Y);x.stroke()}x.setLineDash([5,5]);x.lineWidth=1;for(const la of [23.44,-23.44]){const Y=(WMV.la1-la)*ky;x.beginPath();x.moveTo(0,Y);x.lineTo(L.w,Y);x.stroke()}x.setLineDash([]);
  // 造山帯：帯と、山のしるし
  const bx=q=>[(((q[0]-WMV.lo0)%360+360)%360)*k,(WMV.la1-q[1])*ky],r=rng(5);for(const B of PBELT)for(const l of B.L){const A=l.map(bx);x.lineCap='round';x.lineJoin='round';x.strokeStyle=`rgba(${B.c},.26)`;x.lineWidth=k*7;x.beginPath();A.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
    let d=0;for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],n=Math.hypot(b[0]-a[0],b[1]-a[1]);while(d<n){const X=a[0]+(b[0]-a[0])*d/n+(r()-.5)*k*3,Y=a[1]+(b[1]-a[1])*d/n+(r()-.5)*k*2.5,s=k*(1.7+r()*1);x.fillStyle='#f6eed6';x.strokeStyle='rgba(58,40,24,.8)';x.lineWidth=1;x.beginPath();x.moveTo(X-s,Y+s*.8);x.lineTo(X,Y-s*.9);x.lineTo(X+s,Y+s*.8);x.fill();x.stroke();x.fillStyle='rgba(58,40,24,.34)';x.beginPath();x.moveTo(X,Y-s*.9);x.lineTo(X+s,Y+s*.8);x.lineTo(X+s*.1,Y+s*.8);x.fill();d+=k*4.2}d-=n}}
  each(()=>{x.strokeStyle='#4a3a26';x.lineWidth=1.25/k;x.lineJoin='round';x.stroke(P.St)});
  // 名前
  for(const [t,lo,la,fs] of WMLB){const [X,Y]=bx([lo,la]);x.font=UIF(fs*Math.min(1.2,k/2.3),0);x.textAlign='center';x.textBaseline='middle';try{x.letterSpacing='2px'}catch(e){}x.fillStyle='rgba(62,52,38,.62)';x.fillText(t,X,Y);try{x.letterSpacing='0px'}catch(e){}}
  for(const B of PBELT)for(const [lo,la] of B.lb){const [X,Y]=bx([lo,la]);mapTag(x,X,Y,B.n,{fs:Math.max(10.5,11.5*Math.min(1.2,k/2.3)),al:'center',b:1,c:`rgb(${B.c})`})}
  for(const [t,la] of [['60°N',60],['30°N',30],['赤道 0°',0],['30°S',-30],['60°S',-60]])mapTag(x,5,(WMV.la1-la)*ky-6,t,{fs:10,hl:'rgba(188,214,218,.8)'});for(const [t,la] of [['北回帰線',23.44],['南回帰線',-23.44]])mapTag(x,L.w-5,(WMV.la1-la)*ky-6,t,{fs:9.5,al:'right',hl:'rgba(188,214,218,.8)',c:'#8a3a22'});
  // 折り目とふちのよごれ
  x.globalCompositeOperation='multiply';const gr=x.createRadialGradient(L.w/2,L.h/2,L.h*.5,L.w/2,L.h/2,L.w*.62);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#d8c59c');x.fillStyle=gr;x.fillRect(0,0,L.w,L.h);for(const f of [1/4,1/2,3/4]){const l=x.createLinearGradient(L.w*f-7,0,L.w*f+7,0);l.addColorStop(0,'#fff');l.addColorStop(.5,'#d2c3a0');l.addColorStop(.52,'#fdfaf2');l.addColorStop(1,'#fff');x.fillStyle=l;x.fillRect(L.w*f-7,0,14,L.h)}x.globalCompositeOperation='source-over'})}
// 日本の拡大図（太平洋の上に置く）
function wmJp(L){const w=Math.max(96,L.k*56),h=w*(JPB.la1-JPB.la0)*1.22/(JPB.lo1-JPB.lo0),x=L.X(181),y=L.Y(41);return{x,y,w,h,X:lo=>x+(lo-JPB.lo0)/(JPB.lo1-JPB.lo0)*w,Y:la=>y+(JPB.la1-la)/(JPB.la1-JPB.la0)*h}}
const wmAt=(m,L)=>{if(WMJP.includes(m.k)){const J=wmJp(L);return[J.X(m.lon),J.Y(m.lat)]}return[L.X(m.lon),L.Y(m.lat)]};
function wmDraw(dt){const L=wmLay(),P=PLN.P,J=wmJp(L),mon=P.mon;dkSheet(g,L.x-12,L.y-12,L.w+24,L.h+24);g.drawImage(wmBase(L),L.x,L.y,L.w,L.h);g.save();g.beginPath();g.rect(L.x,L.y,L.w,L.h);g.clip();
  // 太陽が真上にくる緯度
  const la=wDecl(mon)*180/Math.PI,ty=L.Y(la);PLN.sunY=PLN.sunY==null?ty:PLN.sunY+(ty-PLN.sunY)*Math.min(1,dt*6);const sy=PLN.sunY,gr=g.createLinearGradient(0,sy-L.k*26,0,sy+L.k*26);gr.addColorStop(0,'rgba(255,205,70,0)');gr.addColorStop(.5,'rgba(255,205,70,.42)');gr.addColorStop(1,'rgba(255,205,70,0)');g.fillStyle=gr;g.fillRect(L.x,sy-L.k*26,L.w,L.k*52);
  const sx=L.x+L.w-26;g.fillStyle='#f2b632';g.strokeStyle='#5a3a10';g.lineWidth=1.8;g.beginPath();g.arc(sx,sy,8.5,0,7);g.fill();g.stroke();for(let i=0;i<8;i++){const a=i*.785+PLN.T*.2;g.beginPath();g.moveTo(sx+Math.cos(a)*11,sy+Math.sin(a)*11);g.lineTo(sx+Math.cos(a)*15,sy+Math.sin(a)*15);g.stroke()}mapTag(g,sx-19,sy+(sy>L.Y(0)?13:-13),`${mon+1}月に太陽が真上にくる所`,{fs:10.5,al:'right',c:'#6d4408',b:1});
  // 日本の拡大図
  {const a=[L.X(137),L.Y(37.500)],b=[L.X(141),L.Y(34)];g.strokeStyle='rgba(42,30,18,.75)';g.lineWidth=1.2;g.strokeRect(a[0],a[1],b[0]-a[0],b[1]-a[1]);g.beginPath();g.moveTo(b[0],a[1]);g.lineTo(J.x,J.y);g.moveTo(b[0],b[1]);g.lineTo(J.x,J.y+J.h);g.stroke();
   g.save();g.beginPath();g.rect(J.x,J.y,J.w,J.h);g.fillStyle='#bcd6da';g.fill();g.clip();const kx=J.w/(JPB.lo1-JPB.lo0),ky=J.h/(JPB.la1-JPB.la0),W=wmPaths();g.translate(J.x-JPB.lo0*kx,J.y+JPB.la1*ky);g.scale(kx,ky);g.fillStyle='#ebdfb9';g.fill(W.F);g.strokeStyle='#4a3a26';g.lineWidth=1.3/kx;g.stroke(W.St);g.restore();g.strokeStyle='#22170e';g.lineWidth=2.2;g.strokeRect(J.x,J.y,J.w,J.h);mapTag(g,J.x+J.w-4,J.y+J.h-9,'日本の拡大図',{fs:9.5,al:'right',c:'#5a4a34'})}
  // 山のピン
  const fs=Math.max(11,Math.min(13.5,L.k*5.2)),L2=WMT.slice().sort((a,b)=>(a.k===P.k)-(b.k===P.k)||b.lat-a.lat);for(const m of L2){const [x,y]=wmAt(m,L),ok=pnRts(m,mon).length>0,se=ok?m.season[mon]:-9,on=m.k===P.k,hv=PLN.hov===m.k,s=(on?1.35:hv?1.2:1)*Math.min(1.15,L.k/2.2),by=on?Math.abs(Math.sin(PLN.T*2.6))*4:0;
    g.save();g.translate(x,y);g.fillStyle='rgba(20,12,6,.35)';g.beginPath();g.ellipse(2,1,6*s,2.6*s,0,0,7);g.fill();g.translate(0,-by);g.scale(s,s);g.lineJoin='round';g.strokeStyle='#22120b';g.lineWidth=1.8;g.fillStyle=PSE[se][1];g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-3,-7,-8.500,-9,-8.500,-15);g.arc(0,-15,8.500,Math.PI,0);g.bezierCurveTo(8.500,-9,3,-7,0,0);g.fill();g.stroke();
    g.fillStyle='#fff';g.beginPath();if(se>-9){g.moveTo(-4.600,-11.500);g.lineTo(0,-19.500);g.lineTo(4.600,-11.500);g.closePath()}else{g.rect(-4,-16,8,2.600)}g.fill();g.restore();
    const d=WMPL[m.k]||'r',o={fs:on?fs+1.500:fs,b:on||hv,al:d==='l'?'right':d==='r'?'left':'center',c:on?'#8c1f10':se===-9?'#6f6a5c':MPX.ink};mapTag(g,x+(d==='l'?-11*s:d==='r'?11*s:0),y+(d==='t'?-31*s:d==='b'?10:-13*s),m.name,o)}
  g.restore();for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])dkPin(g,L.x-3+a*(L.w+6),L.y-3+b*(L.h+6),'#3f6fa0');
  // 右の写真のうしろ
  dkSheet(g,L.cx,76,L.side,LH-76-16,{c:'#fbf5e4'})}
// 雨温図（棒＝降水量、赤い線＝ふもとの町の気温、青い線＝山頂の気温）
function climG(x,X,Y,w,h,m,mon,o){o=o||{};const c=m.clim,top=[...Array(12)].map((_,i)=>wTemp(m,i,m.h)),t0=Math.floor(Math.min(...top,...c.t)/10)*10,t1=Math.ceil(Math.max(...c.t,...top,5)/10)*10,pm=Math.max(50,Math.ceil(Math.max(...c.p)/50)*50),pl=X+34,pr=X+w-34,pt=Y+16,pb=Y+h-18,tx=i=>pl+(pr-pl)*(i+.5)/12,ty=v=>pb-(v-t0)/(t1-t0)*(pb-pt),py=v=>pb-v/pm*(pb-pt)*.86,cw=(pr-pl)/12;x.save();x.lineJoin='round';x.lineCap='round';x.textBaseline='middle';
  if(mon!=null){x.fillStyle='rgba(232,121,47,.22)';x.fillRect(pl+cw*mon,pt-4,cw,pb-pt+4+17)}
  const st=(t1-t0)>50?20:10;for(let v=t0;v<=t1;v+=st){x.strokeStyle=v===0?'rgba(40,34,24,.62)':'rgba(40,34,24,.16)';x.lineWidth=v===0?1.3:1;x.beginPath();x.moveTo(pl,ty(v));x.lineTo(pr,ty(v));x.stroke();x.font=UIF(10.500,0);x.textAlign='right';x.fillStyle='#8c2f1c';x.fillText(v,pl-5,ty(v))}
  for(let i=0;i<12;i++){x.fillStyle=i===mon?'#3f7fb0':'#8db7d2';x.fillRect(tx(i)-cw*.32,py(c.p[i]),cw*.64,pb-py(c.p[i]));x.font=UIF(10.500,i===mon?1:0);x.textAlign='center';x.fillStyle=i===mon?'#8c3a10':'#4a4230';x.fillText(i+1,tx(i),pb+10)}
  x.textAlign='left';x.fillStyle='#2f6c98';x.font=UIF(10.500,0);for(const v of [0,pm/2,pm])x.fillText(v,pr+5,py(v));
  const ln=(A,col,ds)=>{x.strokeStyle=col;x.lineWidth=2.4;x.setLineDash(ds||[]);x.beginPath();A.forEach((v,i)=>i?x.lineTo(tx(i),ty(v)):x.moveTo(tx(i),ty(v)));x.stroke();x.setLineDash([]);x.fillStyle=col;A.forEach((v,i)=>{x.beginPath();x.arc(tx(i),ty(v),i===mon?4:2,0,7);x.fill()})};ln(top,'#3b5fa8',[5,4]);ln(c.t,'#c8321f');
  x.font=UIF(10.500,0);x.textAlign='left';x.fillStyle='#8c2f1c';x.fillText('気温 ℃',X,Y+5);x.textAlign='right';x.fillStyle='#2f6c98';x.fillText('降水量 mm',X+w,Y+5);x.restore()}
/* 世界地図の画面 */
function planOpen(u){PLN.u=u;const mon=new Date().getMonth(),L=PLN.P;let k=L&&L.k;if(!k||!pnRts(wM(k),L.mon).length){const rec=pnRec(),C1=WMT.map(m=>{const a=pnRts(m,mon);if(!a.length)return null;const v=pnLvs(m,mon);return{m,s:(m.season[mon]===2?0:m.season[mon]===1?2:5)+Math.max(0,v[0]-rec,rec-v[1])*2}}).filter(Boolean).sort((a,b)=>a.s-b.s);k=C1.length?C1[0].m.k:'fuji'}
  PLN.P={k,mon:L&&L.k?L.mon:mon,day:0,st:6,rt:'',sd:pnSd(),rn:''};PLN.sunY=null;if(!pnRts(wM(k),PLN.P.mon).length){for(let i=1;i<12;i++){const q=(mon+i)%12;if(pnRts(wM(k),q).length){PLN.P.mon=q;break}}}pnStart('world');planPaint();PLN.fit=LW+'x'+Math.round(KS*100)}
function planPaint(){const L=wmLay(),P=PLN.P,fc=document.activeElement&&document.activeElement.dataset||{},keep=fc.mt?`[data-mt="${fc.mt}"]`:fc.mo!=null?`[data-mo="${fc.mo}"]`:null;PLN.hov=null;
  const pin=m=>{const [x,y]=wmAt(m,L),d=WMPL[m.k]||'r',w=m.name.length*13+22,ok=pnRts(m,P.mon).length;return `<button class="wpin" data-mt="${m.k}" style="left:${x-(d==='l'?w-8:d==='r'?10:w/2)}px;top:${y-(d==='t'?44:30)}px;width:${w}px;height:${d==='b'||d==='t'?48:36}px" aria-pressed="${m.k===P.k}" aria-label="${m.name}　${m.h}m　${PSE[ok?m.season[P.mon]:-9][0]}"></button>`};
  const cnt=i=>WMT.filter(m=>m.season[i]===2&&pnRts(m,i).length).length;
  ui.innerHTML=`<div class="scr plan">${topBar('登る山をえらぶ',{back:'bk',backT:'単元をえらぶ',sub:`<b>${esc(PLN.u.name)}</b>の問題が出ます`})}
    ${WMT.map(pin).join('')}
    <div class="mos" style="left:${L.x-12}px;width:${L.w+24}px;top:${L.y+L.h+22}px"><span class="mol">${uic('cal',20)}登る月</span>${[...Array(12)].map((_,i)=>`<button data-mo="${i}" class="${i===P.mon?'on':''}" aria-pressed="${i===P.mon}" aria-label="${i+1}月　登る季節の山 ${cnt(i)}">${i+1}<small>月</small><i>${'●'.repeat(Math.min(8,cnt(i)))}</i></button>`).join('')}</div>
    <div class="wlg" style="left:${L.x-12}px;width:${L.w+24}px;top:${L.y+L.h+84}px">${[2,1,0,-1,-9].map(s=>`<span><i style="background:${PSE[s][1]}"></i>${['きびしい','登る季節ではない','注意','登る季節'][s+1]||'登れない'}</span>`).join('')}<span class="sp"></span><span>${uic('compass',18)}ピンをおすと、山のようすが出ます。月をかえると、登れる山が変わります。</span></div>
    <aside class="mcd" style="left:${L.cx}px;width:${L.side}px"></aside></div>`;
  wireTop();$('#bk').onclick=()=>{pnStop();showSelect()};
  ui.querySelectorAll('[data-mt]').forEach(b=>{b.onclick=()=>{if(P.k===b.dataset.mt){const w=$('#wmgo');if(w&&!w.disabled&&document.activeElement===b)w.focus({preventScroll:true});return}P.k=b.dataset.mt;P.rt='';ui.querySelectorAll('[data-mt]').forEach(q=>q.setAttribute('aria-pressed',q===b));planCard();pnDirty()};b.onmouseenter=()=>{PLN.hov=b.dataset.mt;pnDirty()};b.onmouseleave=()=>{PLN.hov=null;pnDirty()}});
  ui.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{P.mon=+b.dataset.mo;planPaint();pnDirty()});planCard();if(keep){const e=ui.querySelector(keep);if(e)e.focus({preventScroll:true})}}
// 右の山のカード
function planCard(){const P=PLN.P,m=wM(P.k),el=ui.querySelector('.mcd');if(!el)return;const L=wmLay(),rs=pnRts(m,P.mon),se=rs.length?m.season[P.mon]:-9,lv=pnLvs(m,P.mon),W1=L.side-28,lg=typeof logOf==='function'?logOf(m.k):null,why=m.season[P.mon]===-9?'この月は、天気がきびしすぎて登れません。':`この単元の山は、先生がレベル${pnRec()}に決めています。この月の${m.name}には、そのレベルの道がありません。`;
  el.innerHTML=`<canvas id="mph" style="width:${W1}px;height:${Math.round(W1*.45)}px"></canvas><div class="mct"><h2>${m.name}</h2><b>${pnN(m.h)}<small> m</small></b></div><p class="mca">${uic('pin',16)||''}${m.area}<br>${m.belt}</p>
    <canvas id="clg" style="width:${W1}px;height:122px" role="img" aria-label="${m.clim.n}の雨温図"></canvas><p class="mcn">${m.clim.n}（${pnN(m.clim.z)}m）の雨温図${m.clim.est?'・気温は見積もり':''}　<i class="ld"></i>山頂の気温</p>
    <p class="mcf">${m.f[(P.mon+m.k.length)%m.f.length]}</p>
    <div class="mcs"><span style="background:${PSE[se][1]}">${P.mon+1}月：${rs.length?PSE[se][0]:'登れません'}</span>${rs.length?`<em>レベル ${R.chooseLevel?(lv[0]===lv[1]?lv[0]:lv[0]+'〜'+lv[1]):pnRec()}・道 ${rs.length}本${lg&&lg.top?`・登頂 ${lg.top}回`:''}</em>`:''}</div>
    ${rs.length?`<button class="b main" id="wmgo" data-af>${uic('route')}この山の作戦を立てる</button><button class="b" id="wmq" data-tip="標準の道を、朝6時に出発します。天気や日当たりは考えません。">${uic('play')}おまかせで登る</button>`:`<p class="note sm">${why}</p>`}`;
  const d=Math.max(1,KS*1.0),c=$('#mph');c.width=W1*d;c.height=Math.round(W1*.45)*d;setTimeout(()=>{if(!c.isConnected)return;const v=mtView(m.k,{w:c.width,h:c.height,mon:P.mon,sky:1});c.getContext('2d').drawImage(v,0,0)},20);
  const q=$('#clg');q.width=W1*d*1.3;q.height=122*d*1.3;const x=q.getContext('2d');x.scale(d*1.3,d*1.3);climG(x,0,2,W1,120,m,P.mon);
  const go=$('#wmgo');if(go)go.onclick=deskOpen;const w=$('#wmq');if(w)w.onclick=()=>{pnQuick();prepSolo(PLN.u,null,Object.assign({},PLN.P))}}
// おまかせ：標準の道、ふつうの日（3日のうち、危なさがまん中の日）、朝6時
function pnQuick(){const P=PLN.P,m=wM(P.k),rs=pnRts(m,P.mon),s=wStd(m);P.rt=(rs.find(r=>r.key===s.key)||rs[0]).key;P.st=6;P.day=[0,1,2].map(d=>({d,v:wRisk(wPlan(Object.assign({},P,{day:d})))})).sort((a,b)=>a.v-b.v)[1].d;P.auto=1}
/* ================= 作戦の机 ================= */
const DLY=[['top','地形','mt'],['sun','日なた','sun'],['wind','風','wind'],['temp','気温と雪','temp'],['rain','雨と雲','rain']],DSN=['いつ','どこから','何時に'];
// 地図の横はばは山の形に合わせ、のこりの場所（sd）に、登山口から見た山の絵と、読み取りのメモを置く
const dsLay=()=>{const nw=LW<1200?338:Math.min(420,Math.round(LW*.295)),w=LW-nw-46,th=206,y=106,h=LH-y-th-28,mw=Math.round(Math.min(w-(LW<1200?196:232),h*mapAs(wM(PLN.P.k))));return{nw,nx:LW-nw-14,map:{x:16,y,w:mw,h},sd:{x:16+mw+20,y:y-26,w:w-mw-20,h:h+26},tm:{x:16,y:LH-th-10,w,h:th}}};
function deskOpen(){const P=PLN.P,m=wM(P.k),rs=pnRts(m,P.mon);if(!rs.length)return;if(!rs.some(r=>r.key===P.rt))P.rt=(rs.find(r=>r.key===m.std)||rs[0]).key;P.auto=0;PLN.step=0;PLN.ly='temp';PLN.hr=P.st;PLN.pt=null;PLN.hov=null;PLN.gd=!(LOGB&&LOGB.n);pnStart('desk');deskPaint();PLN.fit=LW+'x'+Math.round(KS*100)}
function deskPaint(){const P=PLN.P,m=wM(P.k),D=dsLay();
  ui.innerHTML=`<div class="scr plan desk">${topBar('作戦を立てる',{back:'bk',backT:'世界地図',sub:`<b>${m.name}</b>　${pnN(m.h)}m　${m.area}`})}
    <div class="lyt" style="left:${D.map.x+8}px;top:${D.map.y-34}px" role="tablist" aria-label="地図に重ねる物">${DLY.map(([k,t,i])=>`<button data-ly="${k}" role="tab">${uic(i,18)}${t}</button>`).join('')}</div>
    <div class="hit" id="mphit" style="left:${D.map.x}px;top:${D.map.y}px;width:${D.map.w}px;height:${D.map.h}px"></div><div class="lgd" id="lgd" style="left:${D.map.x+D.map.w/2}px;top:${D.map.y+D.map.h-33}px"></div>
    <div class="hit tm" id="tmhit" style="left:${D.tm.x}px;top:${D.tm.y}px;width:${D.tm.w}px;height:${D.tm.h}px"></div>
    <section class="nbk" style="left:${D.nx}px;width:${D.nw}px"><nav class="stp" role="tablist">${DSN.map((t,i)=>`<button data-st="${i}" role="tab"><b>${i+1}</b>${t}</button>`).join('')}</nav><div class="nbb" id="nbb"></div><footer><button class="b main" id="plgo" data-af></button></footer></section></div>`;
  wireTop();$('#bk').onclick=()=>{pnStart('world');planPaint();PLN.fit=LW+'x'+Math.round(KS*100)};ui.querySelectorAll('[data-ly]').forEach(b=>b.onclick=()=>dsLy(b.dataset.ly));ui.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>dsStep(+b.dataset.st));$('#plgo').onclick=()=>PLN.step<2?dsStep(PLN.step+1,1):prepSolo(PLN.u,null,Object.assign({},PLN.P));
  dsHits();dsStep(PLN.step)}
function dsLy(k){PLN.ly=k;ui.querySelectorAll('[data-ly]').forEach(b=>{b.classList.toggle('on',b.dataset.ly===k);b.setAttribute('aria-selected',b.dataset.ly===k)});dsLgd();pnDirty()}
function dsLgd(){const e=$('#lgd');if(!e)return;const m=wM(PLN.P.k),h=pnH(PLN.hr),G1=wLoad(m.k);e.innerHTML={top:`等高線は ${mpStep(G1.mx-G1.mn)}m おき。せまい所ほど急な斜面`,sun:`<b>${h}</b>　明るい所＝日なた　青い所＝山のかげ`,wind:`<b>${h}</b>　赤い所＝強い風　緑の所＝弱い風（風下）`,temp:`<b>${h}</b>　白い所＝雪　青い所＝0℃より低い`,rain:`<b>${h}</b>　青い所＝雨　白い所＝雪　黄色＝晴れ`}[PLN.ly]}
function dsStep(i,foc){PLN.step=i;ui.querySelectorAll('[data-st]').forEach(b=>{const n=+b.dataset.st;b.classList.toggle('on',n===i);b.setAttribute('aria-selected',n===i)});if(foc||!PLN.ly)PLN.ly=['temp','top','sun'][i];if(i===2&&foc)PLN.hr=PLN.P.st;dsLy(PLN.ly);
  $('#plgo').innerHTML=[`次へ：どこから登るか`,`次へ：何時に出発するか`,`${uic('pack')}この作戦で支度をする`][i];dsBook();if(foc){const a=$('#plgo');a.focus({preventScroll:true})}}
// 手帳の中身
function dsBook(){const el=$('#nbb');if(!el)return;const P=PLN.P,m=wM(P.k),D=dsLay(),W1=D.nw-62,ds=wDays(m,P.mon,P.sd),fd=document.activeElement&&document.activeElement.dataset||{},keep=['mo','dy','rt','dt','gd'].map(k=>fd[k]!=null?`[data-${k}="${fd[k]}"]`:'').find(Boolean),sc=el.scrollTop;
  if(PLN.step===0){el.innerHTML=`<p class="lead">月と日をえらびます。月で気温と雪の線が、日で天気が変わります。</p><canvas id="clg" style="width:${W1}px;height:120px" role="img" aria-label="雨温図"></canvas><div class="mo2">${[...Array(12)].map((_,i)=>`<button data-mo="${i}" class="${i===P.mon?'on':''}" ${pnRts(m,i).length?'':'disabled'} aria-label="${i+1}月　${PSE[m.season[i]][0]}" style="--c:${PSE[pnRts(m,i).length?m.season[i]:-9][1]}">${i+1}</button>`).join('')}</div><p class="sne"><b style="background:${PSE[m.season[P.mon]][1]}">${P.mon+1}月</b>${PSE[m.season[P.mon]][0]}　雪の線 ${wSnow(m,P.mon)>m.h?'なし':pnN(wSnow(m,P.mon))+'m'}</p>
     <h3>登る日の天気（3日のうちから）</h3>${ds.map((d,i)=>`<button class="dcd${i===P.day?' on':''}" data-dy="${i}" aria-pressed="${i===P.day}"><span class="dic ${d.ic}">${uic({sun:'sun',thun:'bolt',come:'rain',pass:'wind',rain:'rain',side:'cloud',wind:'wind'}[d.ic],30)}</span><span><b>${i+1}日目　${d.n}</b><small>${d.t}</small><em>${uic('wind',16)}山頂の風　${wDir8(d.wd)}から ${Math.round(d.ws*w12(d.X.w,10))}m/s</em></span></button>`).join('')}`;
   const q=$('#clg'),d=KS*1.3;q.width=W1*d;q.height=120*d;const x=q.getContext('2d');x.scale(d,d);climG(x,0,2,W1,118,m,P.mon);
   el.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{P.mon=+b.dataset.mo;const rs=pnRts(m,P.mon);if(!rs.some(r=>r.key===P.rt))P.rt=rs[0].key;dsBook();dsLgd();pnDirty()});el.querySelectorAll('[data-dy]').forEach(b=>b.onclick=()=>{P.day=+b.dataset.dy;dsBook();dsLgd();pnDirty()})}
  else if(PLN.step===1){const rs=pnRts(m,P.mon),cp=wCp(wStd(m));el.innerHTML=`<p class="lead">地形図の道をえらびます。登山口の高さ・斜面の向き・道のようすがちがいます。</p>${rs.map(r=>{const g0=m.nodes[r.p[0]],on=r.key===P.rt,fa=wFace(m,r),lv=wLevel(m,r.key,P.mon),hu=r.p.filter(n=>m.nodes[n].t==='hut').length,ca=r.p.filter(n=>m.nodes[n].t==='camp').length;return `<button class="rtc${on?' on':''}" data-rt="${r.key}" aria-pressed="${on}"><span class="rt1"><b>${r.name}</b>${pips(lv)}</span><span class="rt2"><span>${uic('ht',15)}${pnN(g0.h)}m から ＋${pnN(r.up)}m</span><span>${uic('clock',15)}${pnHr(r.hr*cp)}</span><span><svg class="cps" viewBox="0 0 24 24" style="transform:rotate(${fa}deg)"><path d="M12 2l5 12-5-3-5 3z"/></svg>${wDir8(fa)}向き</span>${hu?`<span>${uic('house',15)}${hu}</span>`:''}${ca?`<span>${uic('tent',15)}${ca}</span>`:''}</span>${on?`<small class="rtd">${g0.d||''}</small><span class="rtk">${rtKinds(r)}</span>`:''}</button>`}).join('')}`;
   el.querySelectorAll('[data-rt]').forEach(b=>{b.onclick=()=>{P.rt=b.dataset.rt;dsBook();pnDirty()};b.onmouseenter=()=>{PLN.hov=b.dataset.rt;pnDirty()};b.onmouseleave=()=>{PLN.hov=null;pnDirty()}})}
  else{const Q=pnQ(),hz=wHaz(Q),rr=Q.rest;el.innerHTML=`<p class="lead">出発の時刻をえらびます。日が当たる斜面・風・雷は、時刻で変わります。</p><div class="wch"><canvas id="wcc" style="width:176px;height:176px"></canvas><div class="dtb"><small>出発</small><b>${pnH(P.st)}</b><span><button class="b s" data-dt="-1" aria-label="30分早く">−30分</button><button class="b s" data-dt="1" aria-label="30分おそく">＋30分</button></span></div></div>
     <dl class="eta"><div><dt>${uic('sun',18)}日の出・日の入り</dt><dd>${Q.sr===0&&Q.ss===24?'日がしずみません':Q.sr===Q.ss?'日がのぼりません':pnH(Q.sr)+'・'+pnH(Q.ss)}</dd></div><div class="${rr<0?'ng':rr<1?'wa':''}"><dt>${uic('flag',18)}山頂に着く見こみ</dt><dd>${pnH(Q.eta)}</dd></div><div class="${rr<0?'ng':rr<1?'wa':''}"><dt>${uic('clock',18)}日の入りまでの余り</dt><dd>${rr<0?'まにあいません':pnHr(rr)}</dd></div></dl>
     <div class="tip3">${uic('book',20)}<span><b>先輩の登山者のことば</b>${pnTip(Q)}</span></div>
     <button class="gdb${PLN.gd?' on':''}" data-gd="1" aria-pressed="${!!PLN.gd}">${uic('user',20)}<span><b>ガイドに見通しを聞く</b><small>${PLN.gd?'危ない所を、下の図に印で出しています。':'危ない所を、下の図に印で出してくれます。'}</small></span></button>${PLN.gd?`<div class="hzs">${hz.filter(h=>h.v).map(h=>`<span class="h${h.v}">${uic(h.ic,18)}${h.n}<i>${'●'.repeat(h.v)}${'○'.repeat(3-h.v)}</i></span>`).join('')||'<span>大きな危険は見つかりません</span>'}</div>`:''}`;
   const c=$('#wcc'),d=KS*1.4;c.width=c.height=176*d;const x=c.getContext('2d');x.scale(d,d);wchDraw(x,88,88,80,{h:P.st,sr:Q.sr,ss:Q.ss,a:P.st,b:Q.eta,big:1});
   el.querySelectorAll('[data-dt]').forEach(b=>b.onclick=()=>dsSt(P.st+.5*b.dataset.dt));el.querySelector('[data-gd]').onclick=()=>{PLN.gd=PLN.gd?0:1;dsBook();pnDirty()}}
  if(keep){const e=el.querySelector(keep);if(e)e.focus({preventScroll:true})}el.scrollTop=sc}
function dsSt(v,q){const P=PLN.P;v=wCl(Math.round(v*4)/4,0,20);if(v===P.st)return;P.st=v;PLN.hr=v;if(PLN.step===2)dsBook();dsLgd();pnDirty()}
// 道のようす（道の字 → 名前）
const RKN={f:'樹林',m:'草原',v:'谷',z:'つづら折り',s:'ガレ場',a:'火山の砂',r:'岩場',w:'岩壁',W:'大岩壁',k:'くさり・はしご',b:'一枚岩',n:'雪',i:'氷',g:'氷河',h:'氷の滝',y:'やせ尾根',x:'川'};
function rtKinds(r){const c={};for(const L of r.legs)for(const q of L.k)if(RKN[q])c[q]=(c[q]||0)+L.hr/L.k.length;return Object.keys(c).sort((a,b)=>'WhibwkgynrxsazvmfW'.indexOf(a)-'WhibwkgynrxsazvmfW'.indexOf(b)).map(q=>`<i class="k${'wWbhiyg'.includes(q)?' h':''}">${RKN[q]}</i>`).join('')}
// いちばん大きい危険について、どの図を見ればよいかを教える（答えは言わない）
const PNTIP={rock:'こおっていた岩は、日が当たってゆるむと落ちてきます。「日なた」の図で、岩場に日が当たる時刻を見てください。',ava:'ふったばかりの雪や、日が当たってゆるんだ雪は、急な斜面でなだれになります。「日なた」の図を見て、雪の斜面を早いうちに通ります。',thun:'夏の午後は、尾根に雷が落ちます。昼までに山頂に着けるように、早く出発します。',wind:'風は、ふいてくる側の斜面と尾根で強く、反対側で弱くなります。「風」の図で、緑の所を通る道をさがします。',cold:'気温は、100m 登るごとに約0.6℃下がります。風が強いと、もっと寒く感じます。「気温と雪」の図を見てください。',
  dark:'暗い間は足もとが見えません。日の出のころに出発するか、ヘッドランプを持ちます。',rain:'しめった風が山に当たると、風上の斜面で雨や雪がふります。山の反対側は晴れることがあります。「雨と雲」の図を見てください。',thin:'高い所ほど空気がうすく、つかれやすくなります。途中の山小屋やキャンプで休むと、体がなれます。',rest:'日の入りまでに山頂に着かないと、それ以上登れません。出発を早くするか、近い登山口をえらびます。',ok:'大きな危険の少ない作戦です。それでも、山の天気は予報どおりとはかぎりません。'};
function pnTip(Q){if(Q.rest<1)return PNTIP.rest;const h=wHaz(Q).filter(q=>q.v>=2&&q.k!=='thin').sort((a,b)=>b.v-a.v)[0]||wHaz(Q).filter(q=>q.v>=2)[0];return PNTIP[h?h.k:'ok']}
// 計画の時刻 h に、道のどこにいるか
function pnAt(Q,h){const A=Q.A;if(h<=A[0].h)return A[0];for(let i=1;i<A.length;i++)if(A[i].h>=h){const a=A[i-1],b=A[i],f=(h-a.h)/((b.h-a.h)||1);return Object.assign({},f<.5?a:b,{h,x:wMix(a.x,b.x,f),y:wMix(a.y,b.y,f),z:wMix(a.z,b.z,f)})}return A[A.length-1]}
function dsDraw(dt){const D=dsLay(),P=PLN.P,m=wM(P.k),Q=pnQ(),M=D.map,at=pnAt(Q,PLN.hr);dkSheet(g,M.x-8,M.y-8,M.w+16,M.h+16);PLN.mv=mapDraw(g,m,M,{P,ly:PLN.ly,hr:PLN.hr,rt:P.rt,hov:PLN.hov,at:[at.x,at.y],T:PLN.T,A:PLN.A,dt,q:KS,fs:LW<1200?11.500:12.500});
  if(PLN.gd)dsMapHz(Q);for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])dkPin(g,M.x-1+a*(M.w+2),M.y-1+b*(M.h+2),'#c8321f');dsSide(D.sd,Q);dsTime(D.tm,Q)}
// ガイドの印（地図の上）
function dsMapHz(Q){const v=PLN.mv;for(const h of wHaz(Q)){if(!h.v||h.k==='thin'||h.k==='cold'||h.k==='dark')continue;const i=h.at[h.at.length>>1],a=Q.A[i];if(!a)continue;hzStamp(g,h,v.X(a.x)+(h.k==='wind'?-22:h.k==='rain'?22:0),v.Y(a.y)+(h.k==='rock'?-22:h.k==='ava'?22:h.k==='thun'?-22:0),12)}}
function hzStamp(g,h,x,y,r){g.save();g.fillStyle=['#7d8a5a','#e2b33a','#e27a2c','#b8301c'][h.v];g.strokeStyle='#22120b';g.lineWidth=1.6;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.restore();icC(g,h.ic,x,y,r*1.450,h.v===1?'#22180d':'#fff',2.3)}
// 右の物：えらんだ登山口から見た山の絵と、読み取りのメモ（地図をさしている所か、道の上の、いま見ている時刻の所）
function dsSide(D,Q){const P=PLN.P,m=Q.m,v=PLN.mv,G1=Q.G,g0=m.nodes[Q.R.p[0]],pw=Math.min(D.w-8,330),ph=Math.round(pw*.56),nt=wSun(m.lat,P.mon,PLN.hr),sky=nt.z<-.03?3:nt.z<.16?2:1,az=vwFace(m,P.rt),k=[m.k,P.rt,P.mon,sky,pw].join();
  if(PLN.vk!==k){PLN.vk=k;PLN.vq=mtView(m.k,{w:Math.round(pw*KS),h:Math.round(ph*KS),az,mon:P.mon,sky,el:.32})}
  g.save();g.translate(D.x+D.w/2,D.y+ph/2+10);g.rotate(-.018);g.fillStyle='rgba(12,7,4,.5)';g.fillRect(-pw/2-3,-ph/2-1,pw+14,ph+36);g.fillStyle='#fdfaf0';g.strokeStyle='#22170e';g.lineWidth=2;g.beginPath();g.rect(-pw/2-6,-ph/2-7,pw+12,ph+36);g.fill();g.stroke();g.drawImage(PLN.vq,-pw/2,-ph/2,pw,ph);if(sky===3){g.fillStyle='rgba(12,20,48,.5)';g.fillRect(-pw/2,-ph/2,pw,ph)}g.strokeRect(-pw/2,-ph/2,pw,ph);g.fillStyle='#4a3a26';g.font=UIF(12.500);g.textAlign='center';g.textBaseline='middle';g.fillText(`${g0.r}（${wDir8(az+180)}側）から見た山`,0,ph/2+15);
  g.fillStyle='rgba(238,226,170,.82)';g.rotate(-.05);g.fillRect(-34,-ph/2-17,68,19);g.restore();
  // メモ
  const on=!!PLN.pt,q=pnAt(Q,PLN.hr);let gx=q.x,gy=q.y,z=q.z;if(on){[gx,gy]=v.inv(PLN.pt[0],PLN.pt[1]);gx=wCl(gx,0,WNX-1);gy=wCl(gy,0,WNY-1);z=wHt(G1,gx,gy)}const s=wSlope(G1,gx,gy),w=wAt(m,G1,Q.d,P.mon,PLN.hr,gx,gy,z),y0=D.y+ph+52,h=D.y+D.h-y0,L=[['mt','標高',pnN(z)+' m'],['compass','斜面',s.deg<6?'ほぼ平ら':`${wDir8(s.asp)}向き ${Math.round(s.deg)}°`],['sun','日ざし',w.sx.z<=0?'夜':w.cloud>.85?'くもり':w.sun>.05?'日なた':'かげ'],['temp','気温',Math.round(w.T)+' ℃'],['wind','風',`${wDir8(w.wd)}から ${Math.round(w.wind)} m/s`],['rain','雨・雪',w.rain>.1?(w.snow?'雪':'雨')+(w.rain>.55?'（強い）':''):'なし']],hi={top:1,sun:2,wind:4,temp:3,rain:5}[PLN.ly],rh=Math.min(27,(h-34)/6);
  g.save();g.fillStyle='rgba(12,7,4,.5)';g.fillRect(D.x+4,y0+5,D.w-6,h-2);g.fillStyle='#fff3b8';g.strokeStyle='#22170e';g.lineWidth=2;g.beginPath();g.rect(D.x,y0,D.w-6,h-2);g.fill();g.stroke();g.fillStyle='#e8d98e';g.fillRect(D.x+1,y0+1,D.w-8,24);g.textBaseline='middle';g.textAlign='left';g.font=UIF(13);g.fillStyle='#6b2414';g.fillText(`${pnH(PLN.hr)}　${on?'指している所':PLN.hr<P.st?'出発の前':PLN.hr>Q.eta?'山頂':'道の上のここ'}`,D.x+10,y0+13);
  L.forEach((r,i)=>{const y=y0+30+rh*(i+.5);if(i===hi){g.fillStyle='rgba(232,121,47,.26)';g.fillRect(D.x+3,y-rh/2,D.w-12,rh)}icC(g,r[0],D.x+17,y,17,'#7a5a2a',2.2);g.font=UIF(12.500,0);g.fillStyle='#5a4a30';g.textAlign='left';g.fillText(r[1],D.x+31,y);g.font=UIF(14);g.fillStyle='#2c2214';g.textAlign='right';g.fillText(r[2],D.x+D.w-14,y)});g.restore();
  if(on){const [px,py]=PLN.pt;g.strokeStyle='#1c140d';g.lineWidth=3;g.beginPath();g.arc(px,py,7,0,7);g.moveTo(px-13,py);g.lineTo(px-4,py);g.moveTo(px+4,py);g.lineTo(px+13,py);g.moveTo(px,py-13);g.lineTo(px,py-4);g.moveTo(px,py+4);g.lineTo(px,py+13);g.stroke();g.strokeStyle='#ffe9a8';g.lineWidth=1.200;g.stroke()}}
/* 時間の図：横＝1日の時刻、たて＝標高。登る人の高さの変わり方に、昼と夜・天気・風を重ねる */
const TKC={f:'#7f9a58',m:'#a9b765',v:'#8aa060',z:'#b39a68',s:'#c2a679',a:'#8f6a58',r:'#a58d72',w:'#8d7660',W:'#6f5c4c',k:'#9a8268',b:'#8d8378',n:'#f4f8fb',i:'#bfe0f0',g:'#cfe6f0',h:'#a9d4ea',y:'#a08a76',x:'#86aeb8'};
const tmX=R0=>({x0:R0.x+48,w:R0.w-48-20});
function dsTime(R0,Q){const P=PLN.P,m=wM(P.k),{x0,w}=tmX(R0),X=h=>x0+w*h/24,top=R0.y+74,bot=R0.y+R0.h-24,d=Q.d;dkSheet(g,R0.x-4,R0.y-4,R0.w+8,R0.h+8,{c:'#f8f1dd'});g.save();g.beginPath();g.rect(R0.x,R0.y,R0.w,R0.h);g.clip();g.textBaseline='middle';
  // 夜と昼
  const nt=(a,b)=>{if(b<=a)return;g.fillStyle='rgba(38,52,88,.3)';g.fillRect(X(a),R0.y+24,X(b)-X(a),bot-R0.y-24)};if(Q.sr<Q.ss){nt(0,Q.sr);nt(Q.ss,24)}else if(Q.sr===12)nt(0,24);
  // 方眼
  for(let h=0;h<=24;h++){g.strokeStyle=h%3?'rgba(90,70,44,.12)':'rgba(90,70,44,.34)';g.lineWidth=1;g.beginPath();g.moveTo(X(h),R0.y+24);g.lineTo(X(h),bot);g.stroke();if(h%3===0){g.font=UIF(12,0);g.textAlign='center';g.fillStyle='#4a3b26';g.fillText(h+'時',X(h),bot+12)}}
  // 天気と風（3時間おき）
  g.textAlign='right';g.font=UIF(11,0);g.fillStyle='#5a4a32';g.fillText('天気',x0-7,R0.y+36);g.fillText('風 m/s',x0-7,R0.y+55);for(let h=1.5;h<24;h+=3){const r=w12(d.X.r,h),c=w12(d.X.c,h),th=d.X.th&&h>=d.X.th[0]-1&&h<=d.X.th[1],nk=h<Q.sr||h>Q.ss,sn=wTemp(m,P.mon,m.h)+d.dT<1,k=th?'bolt':r>.12?(sn?'snow':'rain'):c>.55?'cloud':nk?'moon':'sun',col={bolt:'#a86a00',snow:'#5b7fa0',rain:'#2f6ea3',cloud:'#6b6f70',moon:'#3c4c7c',sun:'#cf7a12'}[k];icC(g,k,X(h),R0.y+37,20,col,2.4);const v=wWs(d,h),a=wWd(d,h)*Math.PI/180+Math.PI;g.save();g.translate(X(h)-13,R0.y+55);g.rotate(a);g.strokeStyle=v>14?'#b8301c':v>9?'#c8701c':'#4f7a5a';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(0,6);g.lineTo(0,-6);g.moveTo(-3.500,-2);g.lineTo(0,-6);g.lineTo(3.500,-2);g.stroke();g.restore();g.textAlign='left';g.font=UIF(11,v>14?1:0);g.fillStyle=v>14?'#a02a18':'#4a3b26';g.fillText(Math.round(v),X(h)-1,R0.y+55)}
  if(d.X.side){g.textAlign='right';g.font=UIF(10.500);g.fillStyle='#2f6ea3';g.fillText(`雨と雪は ${wDir8(d.wd)}側の斜面`,R0.x+R0.w-12,R0.y+13)}
  // 高さの線
  const A=Q.A,z0=Math.min(...A.map(a=>a.z)),zr=m.h-z0,Y=z=>bot-4-(z-z0+zr*.06)/(zr*1.16)*(bot-top-8);for(const [z,t,c] of [[m.h,'山頂 '+pnN(m.h)+'m','#8c1f10'],[Q.sn,'雪の線','#3f7898'],[m.tree,'森林限界','#4f7038']]){if(z<z0||z>m.h)continue;const y=Y(z);g.setLineDash([5,4]);g.strokeStyle=c;g.globalAlpha=.7;g.lineWidth=1.2;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w,y);g.stroke();g.setLineDash([]);g.globalAlpha=1;mapTag(g,x0+w-4,y-7,t,{fs:10.500,al:'right',c,hl:'rgba(248,241,221,.9)'})}
  g.save();g.beginPath();g.moveTo(X(A[0].h),bot);A.forEach(a=>g.lineTo(X(a.h),Y(a.z)));g.lineTo(X(A[A.length-1].h),bot);g.closePath();g.save();g.clip();let ai=0;for(const L of Q.R.legs){const n=L.k.length;for(let q=0;q<n;q++){const i0=ai+Math.floor(LEGN*q/n),i1=ai+Math.floor(LEGN*(q+1)/n),a=A[Math.min(i0,A.length-1)],b=A[Math.min(i1,A.length-1)];g.fillStyle=a.ice&&b.ice&&!'ghiwW'.includes(L.k[q])?TKC.n:TKC[L.k[q]]||'#a08a76';g.fillRect(X(a.h)-.5,top-20,X(b.h)-X(a.h)+1,bot-top+20)}ai+=LEGN}g.restore();g.restore();
  g.strokeStyle='#c8321f';g.lineWidth=3.4;g.lineJoin='round';g.beginPath();A.forEach((a,i)=>i?g.lineTo(X(a.h),Y(a.z)):g.moveTo(X(a.h),Y(a.z)));g.stroke();
  // 小屋・山頂
  let hh=P.st;mapNode(g,X(A[0].h),Y(A[0].z),'gate',1,.9);Q.R.legs.forEach((L,i)=>{hh+=L.hr*Q.cp;const t=L.B.t;if(t!=='pass')mapNode(g,X(hh),Y(L.B.h),t,1,.85)});
  if(PLN.gd)for(const h of wHaz(Q)){if(!h.v||h.k==='thin')continue;const a=Q.A[h.at[h.at.length>>1]];if(!a)continue;const o={wind:-2,rain:-1,rock:0,ava:1,thun:2,cold:3,dark:-3}[h.k]||0;hzStamp(g,h,wCl(X(a.h)+o*20,x0+12,x0+w-12),Math.max(top+6,Y(a.z)-24),10)}
  // 出発の旗と、いま見ている時刻
  const sx=X(P.st);g.strokeStyle='#22120b';g.lineWidth=2;g.beginPath();g.moveTo(sx,bot);g.lineTo(sx,R0.y+72);g.stroke();g.fillStyle='#e8792f';g.beginPath();g.roundRect(sx-(sx<x0+40?6:58),R0.y+66,64,21,4);g.fill();g.stroke();g.fillStyle='#fff';g.font=UIF(12.500);g.textAlign='center';g.fillText('⇔ 出発',sx-(sx<x0+40?6:58)+32,R0.y+77);
  const q=pnAt(Q,PLN.hr),cx=X(wCl(PLN.hr,0,24));g.strokeStyle='#1d5f8f';g.lineWidth=2;g.beginPath();g.moveTo(cx,R0.y+22);g.lineTo(cx,bot);g.stroke();if(PLN.hr>=P.st&&PLN.hr<=Q.eta){g.fillStyle='#1d5f8f';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(cx,Y(q.z),6,0,7);g.fill();g.stroke()}
  g.font=UIF(13);const t=pnH(PLN.hr),tw=g.measureText(t).width+20,bx=wCl(cx-tw/2,R0.x+4,R0.x+R0.w-tw-4);g.fillStyle='#1d5f8f';g.beginPath();g.roundRect(bx,R0.y+2,tw,21,4);g.fill();g.fillStyle='#fff';g.textAlign='left';g.fillText(t,bx+10,R0.y+13);g.restore()}
/* 地図と時間の図を、マウスや指でさわる */
function dsHits(){const D=dsLay(),mh=$('#mphit'),th=$('#tmhit'),pos=e=>{const r=$('#lay').getBoundingClientRect();return[(e.clientX-r.left)/STG.k,(e.clientY-r.top)/STG.k]};
  mh.onpointermove=e=>{PLN.pt=pos(e);pnDirty()};mh.onpointerdown=e=>{PLN.pt=pos(e);if(PLN.step===1)dsPick(PLN.pt);pnDirty()};mh.onpointerleave=()=>{PLN.pt=null;pnDirty()};
  let dr=null;const X=x=>{const t=tmX(D.tm);return(x-t.x0)/t.w*24};th.onpointerdown=e=>{const [x,y]=pos(e),h=X(x),t=tmX(D.tm),sx=t.x0+t.w*PLN.P.st/24;dr=Math.abs(x-sx+(sx<t.x0+40?-26:26))<38&&y<D.tm.y+94||Math.abs(x-sx)<12?{k:'st',o:h-PLN.P.st}:{k:'hr'};try{th.setPointerCapture(e.pointerId)}catch(q){}mv(h)};const mv=h=>{if(!dr)return;if(dr.k==='st')dsSt(h-dr.o);else{PLN.hr=wCl(Math.round(h*6)/6,0,24);dsLgd();pnDirty()}};
  th.onpointermove=e=>{const [x]=pos(e);if(dr)mv(X(x));else{const t=tmX(D.tm),sx=t.x0+t.w*PLN.P.st/24;th.style.cursor=Math.abs(x-sx)<14?'ew-resize':'crosshair'}};th.onpointerup=th.onpointercancel=()=>{dr=null}}
// 地図の道をおしたとき：近い道をえらぶ（同じ所をもう一度おすと、そこを通る別の道）
function dsPick(p){const v=PLN.mv,P=PLN.P,m=wM(P.k);let b=null,bd=16;for(const e of m.edges){const L=wLeg(m,e[0],e[1]);for(let i=1;i<L.line.length;i++){const a=L.line[i-1],c=L.line[i],x1=v.X(a[0]),y1=v.Y(a[1]),x2=v.X(c[0]),y2=v.Y(c[1]),dx=x2-x1,dy=y2-y1,f=wCl(((p[0]-x1)*dx+(p[1]-y1)*dy)/((dx*dx+dy*dy)||1),0,1),d=Math.hypot(p[0]-x1-dx*f,p[1]-y1-dy*f);if(d<bd){bd=d;b=L}}}
  if(!b)return;const rs=pnRts(m,P.mon).filter(r=>r.legs.includes(b)),i=rs.findIndex(r=>r.key===P.rt),n=rs[(i+1)%rs.length];if(n){P.rt=n.key;dsBook()}}
// 持ち物の画面から、作戦の机にもどる
function deskBack(){pnStart('desk');deskPaint();PLN.fit=LW+'x'+Math.round(KS*100)}
PLNON=1;
