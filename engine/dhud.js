/* ===== 山の世界の物で見せる表示（腕時計・紙の地図・腰の道具・体のまわりの輪など） =====
   wchDraw＝腕時計（作戦の机でも、登っている間でも使う） */
// 腕時計。o＝｛h いまの時刻, sr・ss 日の出・日の入り, a・b＝時刻のはんい（だいだい色の帯）, alt 標高, f 登った割合（0〜1。外の輪）, mk 外の輪の印 [[割合,'hut'|'camp'],…], warn 時間がないとき, strap バンド｝
function wchDraw(x,cx,cy,r,o){const A=h=>((h%12)+12)%12/12*Math.PI*2-Math.PI/2,INK='#17120d';x.save();x.translate(cx,cy);x.scale(r/80,r/80);x.lineJoin='round';x.lineCap='round';x.textBaseline='middle';x.textAlign='center';
  // ケースと、りゅうず
  x.fillStyle='#5b625a';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.roundRect(76,-8,11,16,3);x.fill();x.stroke();x.fillStyle='#3a413b';x.beginPath();x.arc(0,0,79,0,7);x.fill();x.stroke();x.fillStyle='#697066';x.beginPath();x.arc(0,0,74,0,7);x.arc(0,0,60,0,7,true);x.fill();
  // 外の輪：標高（左下から時計回りに、登山口 → 山頂）
  if(o.f!=null){const a0=Math.PI*.75,al=Math.PI*1.5,r1=67;x.lineCap='butt';x.strokeStyle='#22291f';x.lineWidth=10;x.beginPath();x.arc(0,0,r1,a0,a0+al);x.stroke();x.strokeStyle='#f08a3c';x.lineWidth=6.5;if(o.f>.003){x.beginPath();x.arc(0,0,r1,a0,a0+al*Math.min(1,o.f));x.stroke()}
    for(const [f,t] of o.mk||[]){const a=a0+al*f;x.save();x.rotate(a+Math.PI/2);x.translate(0,-r1);x.fillStyle=f<=o.f?'#fff3d6':'#c9cdbb';x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();if(t==='top'){x.moveTo(-6,5);x.lineTo(0,-6);x.lineTo(6,5)}else{x.moveTo(-5,5);x.lineTo(-5,-1);x.lineTo(0,-6);x.lineTo(5,-1);x.lineTo(5,5)}x.closePath();x.fill();x.stroke();x.restore()}
    const a=a0+al*wCl(o.f,0,1);x.save();x.rotate(a+Math.PI/2);x.translate(0,-r1);x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(0,8);x.lineTo(-6,-7);x.lineTo(6,-7);x.closePath();x.fill();x.stroke();x.restore();x.lineCap='round'}
  // 文字ばん
  x.fillStyle='#171c1b';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.arc(0,0,60,0,7);x.fill();x.stroke();
  if(o.a!=null){const n=Math.min(11.99,o.b-o.a);x.lineCap='butt';x.strokeStyle='rgba(240,138,60,.85)';x.lineWidth=8;x.beginPath();x.arc(0,0,55,A(o.a),A(o.a)+n/12*Math.PI*2);x.stroke();x.lineCap='round'}
  for(let i=0;i<60;i++){const a=i*Math.PI/30,b=i%5===0;x.strokeStyle=b?'#f4efe0':'rgba(244,239,224,.45)';x.lineWidth=b?2.6:1.1;x.beginPath();x.moveTo(Math.cos(a)*(b?50:53),Math.sin(a)*(b?50:53));x.lineTo(Math.cos(a)*57,Math.sin(a)*57);x.stroke()}
  x.fillStyle='#f4efe0';x.font=UIF(13);for(let i=1;i<=12;i++){const a=i/6*Math.PI-Math.PI/2;x.fillText(i,Math.cos(a)*41,Math.sin(a)*41+1)}
  // 日の出・日の入りの印
  if(o.ss>o.sr&&o.ss<24)for(const [h,c] of [[o.ss,'#ff9d52'],[o.sr,'#ffd35c']]){if(o.only&&h===o.sr)continue;const a=A(h);x.save();x.translate(Math.cos(a)*56,Math.sin(a)*56);x.rotate(a+Math.PI/2);x.fillStyle=c;x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();x.arc(0,2,6,Math.PI,0);x.closePath();x.fill();x.stroke();x.restore()}
  // 午前・午後のしるし（短い針と反対のがわ）
  const h=((o.h%24)+24)%24,nt=o.ss>o.sr?h<o.sr||h>o.ss:o.ss!==24&&o.sr===o.ss;x.font=UIF(9.500,0);x.fillStyle='#c9cdbb';if(o.alt==null)x.fillText(h<12?'午前':'午後',h%12>.4&&h%12<5.6?-21:21,1);
  // 針
  const hd=(a,l,w,c,t)=>{x.strokeStyle=INK;x.lineWidth=w+3.4;x.beginPath();x.moveTo(-Math.cos(a)*(t||6),-Math.sin(a)*(t||6));x.lineTo(Math.cos(a)*l,Math.sin(a)*l);x.stroke();x.strokeStyle=c;x.lineWidth=w;x.stroke()};hd(A(h),29,5.4,o.warn?'#ff8a66':'#f7f2e2');hd((h%1)*Math.PI*2-Math.PI/2,46,3.6,o.warn?'#ff8a66':'#f7f2e2',9);x.fillStyle='#e8792f';x.strokeStyle=INK;x.lineWidth=1.8;x.beginPath();x.arc(0,0,4.6,0,7);x.fill();x.stroke();
  // 標高の小窓：外の輪の切れ目（いちばん下）に置く。文字ばんの外なので、針をかくさない。気圧の矢印（o.baro：−1 下がる・0・1 上がる）も、ここに出す
  if(o.alt!=null){const Y=h%12>3&&h%12<9?-22:23,n=h<12?'午前':'午後';x.font=UIF(11.500);x.strokeStyle='#171c1b';x.lineWidth=4.5;x.strokeText(n,0,Y);x.fillStyle='#dfe2cf';x.fillText(n,0,Y);
    const t=altS(o.alt),bw=o.baro==null?0:18,w=(t.length>4?92:72)+bw,X=-w/2;x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.roundRect(X,63,w,28,7);x.stroke();x.fillStyle='#0b0f0e';x.strokeStyle='#9aa595';x.lineWidth=2.6;x.fill();x.stroke();x.font=UIF(22.500);x.fillStyle='#fff';x.fillText(t,X+(w-bw)/2-6.500,78);x.font=UIF(13);x.fillStyle='#d9ddcb';x.fillText('m',X+w-bw-8.500,80.500);
    if(bw){const b=o.baro;x.save();x.translate(X+w-12,77);x.fillStyle=b<0?'#ff8a4a':b>0?'#8fd3f2':'#8d9488';x.beginPath();if(b){x.scale(1,b);x.moveTo(0,-8);x.lineTo(7.500,5);x.lineTo(-7.500,5)}else x.roundRect(-6.500,-2,13,4,2);x.closePath();x.fill();x.restore()}}
  // ガラスの光
  x.fillStyle='rgba(255,255,255,.09)';x.beginPath();x.ellipse(-16,-24,36,20,-.6,0,7);x.fill();if(nt){x.fillStyle='rgba(120,220,170,.08)';x.beginPath();x.arc(0,0,59,0,7);x.fill()}
  x.restore()}
/* ===== 登っている間の表示（設定「登りの表示」が「山の道具で出す」のとき。もう1つの「板で出す」は hud.js） =====
   板をならべるかわりに、山の世界にある物で見せる：
   ・体のまわりの輪 … 緑＝スタミナ、空色＝酸素。寒さ・うすい空気でへった上限は、しま模様になる
   ・左下のうでの腕時計 … 時刻・日の入り・標高・山小屋までの道のり・気圧の矢印（下がる＝天気がくずれる前ぶれ）。T で大きく見る
   ・腰のベルト … Q 地図・1〜8 の道具・I リュック。落とし物と物資は、荷札
   ・リュックのリボン＝風、画面のふちの霜＝体の冷え、息の白さ＝寒さとつかれ
   ・手がかりのチョークの印＝F・J と、押してよい時、知らせ＝手帳の切れはし、着いた場所の名前＝大きな字
   絵をかくだけで、登り方の計算は変えない。DV＝画面だけの動きの記録 */
const dhOn=()=>typeof OPT==='undefined'||OPT.hud!=='full';
const DHF=(px)=>`bold ${px}px "BIZ UDPMincho","BIZ UDP明朝","BIZ UDPGothic",serif`,DHI='#17120d';
let DV={s:null};const DHC={};
// 絵の下書き（key が変わったときだけ、かき直す）
function dhCv(n,w,h,key,f){let c=DHC[n];const K=key+'|'+KS.toFixed(3)+'|'+w+'x'+h;if(c&&c.k===K)return c;const W1=Math.max(1,Math.ceil(w*KS)),H1=Math.max(1,Math.ceil(h*KS));if(!c)c=DHC[n]=document.createElement('canvas');if(c.width!==W1||c.height!==H1){c.width=W1;c.height=H1}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W1,H1);x.scale(KS,KS);x.lineJoin='round';x.lineCap='round';f(x);c.k=K;return c}
// ふちどりのある字（どんな地の色の上でも読める）
function dhTx(x,t,X,Y,px,o){o=o||{};x.font=o.f||UIF(px);x.textAlign=o.al||'left';x.lineJoin='round';x.lineWidth=o.lw||px*.3;x.strokeStyle=o.hl||'rgba(20,16,11,.92)';x.strokeText(t,X,Y);x.fillStyle=o.c||'#fffaf0';x.fillText(t,X,Y);return x.measureText(t).width}
// いまの時刻・標高など（練習の山には作戦がないので、残り時間から時刻をつくる）
function dhInfo(){const E=NV,f=wCl(rxNow()/ROUTE_LEN,0,1);if(E)return{nv:1,h:E.h,sr:E.sr,ss:E.ss,end:E.P.st+S.limit/E.sph,alt:E.z,f};const k=Math.min(1,S.t/(S.limit||1));return{h:9+8*k,sr:6,ss:17,end:17,alt:altM(CH.base.position.y),f}}
// 山頂に着く見こみ（作戦のとおりの速さで、残りの道を登ったとき）
function nvEta(){const E=NV,q=E&&E.q;if(!q)return E?E.h:0;let t=0;E.Q.R.legs.forEach((L,i)=>{t+=L.hr*E.cp*(i<q.g.li?0:i===q.g.li?1-q.f:1)});return E.h+t}
// 気圧の変わり方：1.5時間あとの天気が、いまより悪くなるとき −1、よくなるとき ＋1
const dhBad=w=>w.rain*1.2+w.thun*1.5+Math.max(0,w.wind-6)/11+w.cloud*.25;
function dhBaro(){const E=NV,q=E&&E.q;if(!q)return 0;const g=h=>dhBad(wAt(E.m,E.G,E.d,E.P.mon,h,q.x,q.y,q.z)),d=Math.max(g(E.h+1),g(E.h+1.8))-g(E.h);return d>.32?-1:d<-.32&&g(E.h+1.8)<g(E.h)-.3?1:0}
const dhEase=t=>{t=wCl(t,0,1);return t*t*(3-2*t)};
/* ---- 毎こまの、画面だけの動き ---- */
function dhTick(){if(DV.s!==S)DV={s:S,t:T,z:0,zt:0,a:S.face<0?.2:2.94,R:54,sf:S.stam,quiet:0,br:0,baro:0,bt:0,ttl:null,tq:[],rx:-1,al:NV?NV.z:0,lab:9,map:null,mp:0,fr:0,wv:0};
  const v=DV,dt=v.dt=wCl(T-v.t,0,.05);v.t=T;v.z+=(v.zt-v.z)*Math.min(1,dt*9);if(v.zt&&(v.zo+=dt)>9)v.zt=0;
  const f=S.stam;v.quiet=Math.abs(f-v.sf)>.4||f<TT.st.max*.5?0:v.quiet+dt;if(Math.abs(f-v.sf)>.4)v.sf=f;v.wv+=(WIND.v-v.wv)*Math.min(1,dt*3);v.lab-=dt;
  if(NV){v.fr+=(wCl((56-S.warm)/44,0,1)-v.fr)*Math.min(1,dt*.8);if((v.bt-=dt)<=0){v.bt=2.5;const b=dhBaro();if(b<0&&v.baro>=0&&S.state==='run'&&S.t>3)alpTell('baro','腕時計の気圧の矢印が下がりました。天気がくずれる前ぶれです。',4);v.baro=b}
    dhMarks();dhBreath(dt)}
  v.mp+=((v.map?1:0)-v.mp)*Math.min(1,dt*10);if(v.map&&S.mode!=='walk')v.map=null}
/* ---- 体のまわりの輪：スタミナと酸素 ---- 向いている方と反対のがわに出す（前をふさがない） */
function dhBody(){const v=DV,c=CH.torso.position,cl=S.mode==='climb'||S.mode==='rope'||S.mode==='trav'||S.mode==='drop'||S.mode==='mant',X=(c.x-cam.x)*Z,Y=(c.y-cam.y)*Z-(cl?0:6),mx=TT.st.max,f=S.stam/mx,cap=stCap()/mx,low=f<.25,ta=cl?2.5:S.face<0?.2:2.94;
  v.a+=(ta-v.a)*Math.min(1,v.dt*7);v.R+=((cl?70:54)-v.R)*Math.min(1,v.dt*5);const R=v.R,sp=.86,left=Math.cos(v.a)<0,a0=v.a+(left?-sp:sp),d=left?2*sp:-2*sp,arc=(r,p,q)=>{G.beginPath();G.arc(X,Y,r,a0+d*p,a0+d*q,!left)};
  G.save();G.lineCap='round';const al=v.quiet>2.5&&!S.eq.oxy?.5:1;G.globalAlpha=al;
  G.strokeStyle='rgba(18,15,11,.82)';G.lineWidth=12;arc(R,0,1);G.stroke();G.strokeStyle='rgba(255,250,235,.2)';G.lineWidth=7;arc(R,0,1);G.stroke();
  if(cap<.985){G.lineCap='butt';G.strokeStyle=S.warm<44?'#a9d8f2':'#b3a2d6';G.lineWidth=7;G.setLineDash([3,3.4]);arc(R,cap,1);G.stroke();G.setLineDash([]);G.lineCap='round'}
  const col=low?(Math.sin(T*9)>0?'#ff6a4a':'#d8391f'):S.dashing?UI.or:f<.5?'#f0c23e':'#8fd05a';if(f>.012){G.strokeStyle=col;G.lineWidth=7;arc(R,0,Math.max(.012,f));G.stroke();G.strokeStyle='rgba(255,255,255,.38)';G.lineWidth=2;arc(R+1.6,0,Math.max(.012,f));G.stroke()}
  G.lineCap='butt';G.strokeStyle='rgba(18,15,11,.8)';G.lineWidth=1.6;for(const q of [.25,.5,.75]){const a=a0+d*q;G.beginPath();G.moveTo(X+Math.cos(a)*(R-3.5),Y+Math.sin(a)*(R-3.5));G.lineTo(X+Math.cos(a)*(R+3.5),Y+Math.sin(a)*(R+3.5));G.stroke()}
  const ox=S.eq.oxy,at=(r,q)=>[X+Math.cos(a0+d*q)*r,Y+Math.sin(a0+d*q)*r];if(ox){const o=S.oxy/100,r=R+13;G.lineCap='round';G.strokeStyle='rgba(18,15,11,.82)';G.lineWidth=9;arc(r,0,1);G.stroke();G.strokeStyle=o<.25?UI.pk:'#7ed0f0';G.lineWidth=5;if(o>.01){arc(r,0,o);G.stroke()}}
  G.globalAlpha=1;
  // はじめのうちと、へったときは、名前を出す
  const nm=(t,q,r,c,on)=>{if(!on)return;const [x,y]=at(r,q);G.globalAlpha=on;dhTx(G,t,x+(left?-9:9),y+5,14,{al:left?'right':'left',c});G.globalAlpha=1};
  nm('スタミナ',0,R+(ox?16:4),low?'#ffb09c':'#e6f7cf',low?1:wCl(v.lab,0,1));if(ox)nm(`酸素 ${Math.round(S.oxy)}％`,1,R+16,'#c9efff',1);
  if(cap<.93&&!ox)nm(S.warm<44?'体が冷えています':'空気がうすい',1,R+6,S.warm<44?'#c9ecff':'#dccff5',wCl(Math.sin(T*1.1)*2+1.4,0,1));
  G.restore()}
/* ---- うでと腕時計 ---- */
const dhW=()=>({x:LW<1200?88:100,y:INM.touch?100:LH-88,r:LW<1200?62:70});
// うで（時計の中心が 0,0、時計の半径が 62 のときの大きさ）。o＝{col そでの色, wet, snow}
function dhArm(x,o){const S0=(w,c)=>{x.lineWidth=w;x.strokeStyle=c;x.stroke()};x.save();x.rotate(-.07);
  const sl=()=>{x.beginPath();x.moveTo(-260,-50);x.bezierCurveTo(-170,-62,-70,-57,56,-43);x.lineTo(60,45);x.bezierCurveTo(-40,60,-140,68,-260,62);x.closePath()};
  // 手ぶくろ（にぎった手）
  x.fillStyle='#474f55';x.beginPath();x.moveTo(64,-31);x.bezierCurveTo(88,-40,108,-44,124,-35);x.bezierCurveTo(140,-31,149,-20,148,-6);x.bezierCurveTo(152,10,146,26,131,33);x.bezierCurveTo(116,43,92,40,64,34);x.closePath();x.fill();S0(4,DHI);
  x.lineWidth=2.6;x.strokeStyle='rgba(15,18,20,.75)';x.beginPath();x.moveTo(120,-35);x.quadraticCurveTo(114,-25,118,-16);x.moveTo(141,-24);x.quadraticCurveTo(130,-18,130,-8);x.moveTo(149,-3);x.quadraticCurveTo(135,1,134,10);x.stroke();
  x.fillStyle='#596269';x.beginPath();x.ellipse(98,20,21,10.500,-.32,0,7);x.fill();S0(3,DHI);x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(110,-26,14,4.500,.2,0,7);x.fill();
  // そで
  sl();x.fillStyle=o.col;x.fill();x.save();x.clip();x.fillStyle='rgba(12,14,20,.2)';x.beginPath();x.moveTo(-260,34);x.bezierCurveTo(-120,40,-30,32,70,22);x.lineTo(70,80);x.lineTo(-260,80);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(-260,-48);x.bezierCurveTo(-170,-58,-70,-53,56,-40);x.lineTo(56,-32);x.bezierCurveTo(-70,-44,-170,-49,-260,-38);x.closePath();x.fill();
  x.lineWidth=2.6;x.strokeStyle='rgba(12,14,20,.42)';x.beginPath();x.moveTo(-78,-52);x.quadraticCurveTo(-70,-30,-86,-12);x.moveTo(-104,-54);x.quadraticCurveTo(-96,-20,-114,6);x.moveTo(-72,54);x.quadraticCurveTo(-78,36,-66,24);x.stroke();x.restore();
  if(o.snow){x.fillStyle='#fbfdff';x.beginPath();x.moveTo(-240,-50);for(let i=0;i<14;i++){const q=-240+i*21;x.quadraticCurveTo(q+10,-73-(i*37%9)+i*.9,q+21,-60+i*1.1)}x.lineTo(54,-38);x.bezierCurveTo(-70,-50,-170,-54,-240,-44);x.closePath();x.fill();S0(2.4,DHI)}
  sl();S0(4.4,DHI);
  // そで口
  x.fillStyle='rgba(12,14,20,.28)';x.beginPath();x.roundRect(48,-47,21,95,8);x.fillStyle=o.col;x.fill();x.fillStyle='rgba(12,14,20,.3)';x.fill();S0(3.6,DHI);x.lineWidth=1.8;x.strokeStyle='rgba(12,14,20,.5)';x.beginPath();for(const q of [54,59,64]){x.moveTo(q,-40);x.lineTo(q,40)}x.stroke();
  // ベルト
  x.fillStyle='#2c302c';x.beginPath();x.roundRect(-25,-64,50,130,12);x.fill();S0(4,DHI);x.fillStyle='#464c45';x.beginPath();x.roundRect(-19,-62,38,126,10);x.fill();
  x.restore()}
function dhWatch(){const v=DV,I=dhInfo(),B=dhW(),k=dhEase(v.z),big=k>.02,R0=B.r*(1+k*.6),bx=B.x+k*84,by=B.y+k*(INM.touch?70:-66),rem=I.end-I.h,warn=rem<(NV?1:.6),mk=(C.marks||[]).filter(q=>q.t==='hut'||q.t==='camp').map(q=>[q.rx/ROUTE_LEN,q.t]);if(!NV)for(const h of C.huts||[]){const l=C.legs.find(q=>q.p===h.p);if(l)mk.push([(l.s+Math.abs(h.x-l.a))/ROUTE_LEN,'hut'])}mk.push([1,'top']);
  const sn=NV?NV.snow>.12:0,rn=NV?NV.rain>.12:LV.rain>0,col=S.eq.rain?RAINC:RC.arm,w=(big?520:330),h=big?290:212,ox=big?206:152,oy=big?146:106,sc=big?Math.round(R0/62*20)/20:B.r/62,key=[Math.floor(I.h*60),Math.round(I.alt),v.baro,warn?1:0,sn?1:0,rn?Math.floor(T*3)%9:0,col,sc,C.seed].join();
  const c=dhCv(big?'wL':'wS',w,h,key,x=>{x.translate(ox,oy);x.scale(sc,sc);dhArm(x,{col,snow:sn});x.rotate(-.05);wchDraw(x,0,0,62,{h:I.h,sr:I.sr,ss:I.ss,a:I.h,b:Math.min(I.h+11.9,I.end),alt:Math.round(I.alt),f:I.f,mk,warn,only:1,baro:NV?v.baro:null});
    if(rn||sn)for(let i=0;i<9;i++){const q=(i*2.4)%6.28,r=14+i*5.2;x.fillStyle=sn?'rgba(255,255,255,.85)':'rgba(190,226,246,.6)';x.strokeStyle='rgba(20,40,60,.35)';x.lineWidth=.8;x.beginPath();x.ellipse(Math.cos(q)*r,Math.sin(q)*r,2.2+i%3*.8,2.8+i%2,0,0,7);x.fill();x.stroke()}});
  if(warn&&!big){G.fillStyle=`rgba(255,96,58,${.16+.12*Math.sin(T*6)})`;G.beginPath();G.arc(bx,by,R0+15,0,7);G.fill()}
  if(big){const q=R0/62/sc;G.drawImage(c,bx-ox*q,by-oy*q,w*q,h*q);if(k>.5)dhNoteT(I,k,by-R0)}else G.drawImage(c,bx-ox,by-oy,w,h);
  if(!big){dhWind(16,INM.touch?by+R0+27:by-R0-34);if(!INM.touch&&v.lab>-6&&NV){G.globalAlpha=wCl(v.lab+6,0,1);dhKey('T',bx+R0+10,by-R0-1,20);G.globalAlpha=1}}}
// キーの札（小さい）
function dhKey(k,x,y,s,on){G.fillStyle=on?UI.or:'#fffdf5';G.strokeStyle=DHI;G.lineWidth=1.8;G.beginPath();G.roundRect(x,y,s,s,s*.22);G.fill();G.stroke();G.fillStyle=on?'#fff':DHI;G.font=UIF(s*.66);const a=G.textAlign;G.textAlign='center';G.fillText(k,x+s/2,y+s*.74);G.textAlign=a}
// 風：そでに結んだリボンが、ふいている向きへなびく
function dhRib(x,X,Y,L,v,c){const a=Math.abs(v),s=v<0?-1:1,n=9,P=[];let px=X,py=Y;for(let i=0;i<=n;i++){P.push([px,py]);const t=1.5-Math.min(1.42,a*1.75)+Math.sin(T*(5+a*13)-i*.75)*(.12+.24*Math.min(1,a*1.6))*(i/n+.3);px+=Math.cos(t)*L/n*s;py+=Math.sin(t)*L/n}
  for(const [w,q] of [[9.500,DHI],[5.6,c]]){x.strokeStyle=q;x.lineWidth=w;x.lineCap='butt';x.lineJoin='round';x.beginPath();P.forEach((q2,i)=>i?x.lineTo(q2[0],q2[1]):x.moveTo(q2[0],q2[1]));x.stroke()}x.lineCap='round'}
const dhWl=()=>{const a=Math.abs(WIND.v);return a>.8?3:a>.5?2:a>.2?1:0},dhWc=n=>['#6fb7dc','#6fb7dc','#f08a3c','#e2452a'][n];
function dhWind(x,y){const n=dhWl();G.save();dhRib(G,x+30,y+6,30,DV.wv,dhWc(n));G.fillStyle='#d9c9a0';G.strokeStyle=DHI;G.lineWidth=2;G.beginPath();G.arc(x+30,y+6,4.4,0,7);G.fill();G.stroke();dhTx(G,['風 弱い','風 ふつう','風 強い','風 とても強い'][n],x+68,y+19,15,{c:n>2?'#ffb8a5':n>1?'#ffd2a4':'#fffaf0'});G.restore()}
// リュックのリボン（体の絵の後ろ。draw.js の drawChar の前に呼ぶ）
function dhPack(){if(!NV||!dhOn()||S.dead||!BF||!BF.R0)return;const R0=BF.R0,B=BF.P&&BF.P.back,d=B?0:(BF.tn>0?-1:BF.tn<0?1:-(S.face||1)),lx=B?13:d*17,ly=-60,c=Math.cos(R0.a),s=Math.sin(R0.a),n=dhWl(),vx=CH.base.velocity.x;W();dhRibW(R0.x+(lx*c-ly*s)*PS,R0.y+(lx*s+ly*c)*PS,17,wCl(DV.wv*1.15-vx*.12,-1.2,1.2),n?dhWc(n):'#e2452a')}
function dhRibW(X,Y,L,v,c){const g0=G;G.save();G.translate(X,Y);G.scale(.5,.5);dhRib(G,0,0,L*2,v,c);G.restore();G=g0}
// 大きく見たときの、そでにはさんだ紙
function dhNoteT(I,k,top){const E=NV,nr=LW<1200,W1=nr?340:352,rows=[];if(E){const b=DV.baro,eta=nvEta(),rr=I.end-eta,n16=wDir8(E.w?E.w.wd:0);
    rows.push(['temp','気温',`${Math.round(E.T)} ℃`,E.feel<E.T-3?`体には ${Math.round(E.feel)} ℃`:'']);rows.push(['wind','風',`${n16}から ${Math.round(E.wind)} m/s`,'']);rows.push(['cloud','気圧',b<0?'下がっている':b>0?'上がっている':'変わらない',b<0?'くずれる前ぶれ':b>0?'よくなる前ぶれ':'',b<0?'#b0341c':'']);
    rows.push(['flag','山頂に着く見こみ',dhHm(eta),'',rr<0?'#b0341c':'']);rows.push(['sun','日の入り',I.ss>=24?'しずまない':I.ss<=I.sr?'出ない':dhHm(I.ss),'']);rows.push(['clock','行動の終わり',dhHm(I.end),`あと ${dhHr(I.end-I.h)}`,rr<0?'#b0341c':'']);
    if(E.m.h>NVT.air.z0)rows.push(['lung','体がなれた高さ',`${altS(Math.round(S.acc/10)*10)} m`,S.acc<E.z-150?`いまは ${altS(Math.round(E.z/10)*10)} m`:'']);rows.push(['pit','支点',`${S.pit||0} 本`,''])}
  else rows.push(['mt','標高',`${altS(Math.round(I.alt))} m`,''],['clock','のこり時間',`${Math.floor((S.limit-S.t)/60)} 分`,'']);
  const h=22+rows.length*26+(E?26:0),y=INM.touch?top+256:Math.max(10,top-h-26),x=nr?9:20;G.save();G.globalAlpha=dhEase((k-.5)*2);G.translate(x+W1/2,y+h/2);G.rotate(-.012);G.translate(-W1/2,-h/2);dhPaper(G,0,0,W1,h);
  let yy=26;for(const [ic,t,v2,x2,c] of rows){dhIc(ic,20,yy-5,16,'#6a5a40');G.textAlign='left';G.font=UIF(13.500,0);G.fillStyle='#5a4a34';G.fillText(t,34,yy);G.font=UIF(16);G.fillStyle=c||'#22180d';const w=G.measureText(v2).width,x3=x2?150:150;G.fillText(v2,x3,yy+.5);if(x2){G.font=UIF(12,0);G.fillStyle=c||'#5a4a34';G.fillText(x2,x3+w+8,yy)}yy+=26}
  if(E){dhIc('temp',20,yy-5,16,'#6a5a40');G.font=UIF(13.500,0);G.fillStyle='#5a4a34';G.fillText('体のあたたかさ',34,yy);G.fillStyle='#d9cba4';G.strokeStyle='#22180d';G.lineWidth=1.6;G.beginPath();G.roundRect(150,yy-13,150,13,6);G.fill();G.stroke();const f=S.warm/100;G.fillStyle=S.warm<38?'#3f7fb6':'#d98a2c';G.beginPath();G.roundRect(151.500,yy-11.500,Math.max(4,147*f),10,5);G.fill()}
  G.restore()}
const dhHm=h=>{const d=h>=24?'翌日 ':'';h=((h%24)+24)%24;const q=Math.round(h*60);return`${d}${Math.floor(q/60)%24}:${String(q%60).padStart(2,'0')}`},dhHr=h=>{const q=Math.max(0,Math.round(h*12)*5);return q>=60?`${Math.floor(q/60)}時間${q%60?`${q%60}分`:''}`:`${q}分`};
function dhIc(k,x,y,s,col){if(k==='pit'){G.save();G.translate(x,y);G.scale(s/40,s/40);tlPic(G,k);G.restore()}else if(typeof icC==='function')icC(G,k,x,y,s,col,2.2)}
// 手帳の紙（けい線・破れたふち）
function dhPaper(x,X,Y,w,h,o){o=o||{};const r=rng(Math.round(w*7+h));x.save();x.translate(X,Y);const ed=[];const n=Math.max(4,Math.round(h/9));ed.push([0,0],[w,0]);for(let i=1;i<=n;i++)ed.push([w+(o.torn?(r()-.5)*5:0),h*i/n]);ed.push([0,h]);if(o.torn)for(let i=n-1;i>0;i--)ed.push([(r()-.5)*5,h*i/n]);
  const P=()=>{x.beginPath();ed.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath()};x.translate(2,4);P();x.fillStyle='rgba(12,8,4,.4)';x.fill();x.translate(-2,-4);P();x.fillStyle=o.c||'#fbf5e2';x.fill();x.save();x.clip();x.strokeStyle='rgba(96,130,160,.28)';x.lineWidth=1;x.beginPath();for(let y=o.l0||31;y<h;y+=26){x.moveTo(0,y);x.lineTo(w,y)}x.stroke();x.restore();P();x.strokeStyle='#22180d';x.lineWidth=2.2;x.lineJoin='round';x.stroke();x.restore()}
/* ---- 腰のベルト ---- */
const DB={w:55,h:74,gap:4,get n(){return ITEMS.length+2},get W(){return this.n*(this.w+this.gap)-this.gap},get x(){return LW/2-this.W/2+(LW<1200?(INM.touch?(VS?-43:-6):22):0)},get y(){return LH-80},
  hit(sx,sy){if(!S||typeof quickWhere!=='function'||sy<this.y-6)return null;for(let i=0;i<this.n;i++){const x=this.x+i*(this.w+this.gap);if(sx>x-2&&sx<x+this.w+2)return i===0?'map':i>ITEMS.length?'bag':ITEMS[i-1].k}return null}};
const dhBtm=()=>DB.y-14;   // 知らせの紙を置く高さ（ベルトの上）
// 道具の絵（BSC と同じ、太い線と平らな色）。まん中が 0,0、大きさは 44 くらい
function tlPic(x,k){const L=(w,c,f)=>{x.lineWidth=w;x.strokeStyle=c;x.beginPath();f();x.stroke()},F=(c,f,w)=>{x.beginPath();f();x.fillStyle=c;x.fill();x.lineWidth=w||2.2;x.strokeStyle=DHI;x.stroke()};x.lineJoin='round';x.lineCap='round';
  if(k==='rope'){for(const [w,c] of [[14,DHI],[9.500,'#e2622c']])L(w,c,()=>x.ellipse(0,1,12,15,0,0,7));L(1.7,'rgba(110,34,8,.8)',()=>{for(let i=0;i<15;i++){const a=i*.42;x.moveTo(Math.cos(a)*8,1+Math.sin(a)*10.500);x.lineTo(Math.cos(a+.24)*16,1+Math.sin(a+.24)*19)}});L(3,'rgba(255,214,180,.5)',()=>x.arc(-1,0,13.500,3.5,4.6));F('#f0a05c',()=>x.roundRect(-9.500,-19,19,9,3));L(1.5,DHI,()=>{for(const q of [-4,1,6]){x.moveTo(q,-18);x.lineTo(q,-11)}});for(const [w,c] of [[7,DHI],[3.6,'#e2622c']])L(w,c,()=>{x.moveTo(12,12);x.quadraticCurveTo(20,16,17,23)})}
  else if(k==='axe'){x.save();x.rotate(.5);for(const [w,c] of [[8,DHI],[4.6,'#d99a4e']])L(w,c,()=>{x.moveTo(0,-15);x.lineTo(0,19)});L(5,'#3b4046',()=>{x.moveTo(0,8);x.lineTo(0,16)});F('#c5ced5',()=>{x.moveTo(-2.500,19);x.lineTo(2.500,19);x.lineTo(0,27);x.closePath()},1.8);F('#c5ced5',()=>{x.moveTo(-15,-19);x.lineTo(3,-22);x.quadraticCurveTo(18,-20,24,-8);x.quadraticCurveTo(14,-14,4,-14);x.lineTo(-13,-11);x.closePath()});L(1.4,'rgba(255,255,255,.8)',()=>{x.moveTo(-11,-17);x.lineTo(5,-19.500)});x.restore()}
  else if(k==='pole'){for(const s of [-1,1]){x.save();x.translate(s*7,0);x.rotate(s*.1);for(const [w,c] of [[5.6,DHI],[2.8,'#d8dee3']])L(w,c,()=>{x.moveTo(0,-12);x.lineTo(0,23)});L(2.8,'#e8792f',()=>{x.moveTo(0,2);x.lineTo(0,8)});F('#2f353a',()=>x.roundRect(-3.6,-23,7.2,13,3.4),2);L(2,'#8f6a3a',()=>{x.moveTo(3,-19);x.quadraticCurveTo(9,-14,3,-8)});F('#3f474d',()=>x.ellipse(0,17,6,2.3,0,0,7),1.8);x.restore()}}
  else if(k==='cramp'){for(const [ox,oy,s] of [[-6,-6,.92],[4,5,1]]){x.save();x.translate(ox,oy);x.scale(s,s);L(4.6,DHI,()=>{for(const q of [-14,-6,3,11]){x.moveTo(q,2);x.lineTo(q-1,12)}x.moveTo(17,1);x.lineTo(24,7)});L(2.2,'#dfe5ea',()=>{for(const q of [-14,-6,3,11]){x.moveTo(q,3);x.lineTo(q-1,11)}x.moveTo(17,1);x.lineTo(23,6)});F('#aeb9c1',()=>x.roundRect(-18,-3.500,37,7,3.4));for(const [w,c] of [[6,DHI],[3,'#e8792f']]){L(w,c,()=>{x.moveTo(-13,-3);x.quadraticCurveTo(-12,-13,-3,-12)});L(w,c,()=>{x.moveTo(4,-3);x.quadraticCurveTo(6,-12,14,-10)})}x.restore()}}
  else if(k==='oxy'){x.save();x.translate(-6,1);F('#3f8f62',()=>x.roundRect(-8.500,-14,17,36,7));F('#f0e2b8',()=>x.rect(-8.500,-2,17,8),1.6);L(2.6,'rgba(255,255,255,.45)',()=>{x.moveTo(-4,-8);x.lineTo(-4,-5)});F('#c9d1d7',()=>x.roundRect(-3.500,-21,7,8,2));L(5,DHI,()=>{x.moveTo(3,-18);x.bezierCurveTo(20,-24,24,-8,17,0)});L(2.2,'#8d99a2',()=>{x.moveTo(3,-18);x.bezierCurveTo(20,-24,24,-8,17,0)});x.restore();F('#59656e',()=>{x.moveTo(5,3);x.quadraticCurveTo(12,-5,19,3);x.quadraticCurveTo(20,14,12,17);x.quadraticCurveTo(4,14,5,3)});F('#9ed4ec',()=>x.ellipse(12,6,4.500,3.4,0,0,7),1.6)}
  else if(k==='lamp'){for(const [w,c] of [[8.500,DHI],[5,'#3a4a5c']])L(w,c,()=>x.ellipse(0,-3,18,9.500,0,2.3,7.1));for(const [w,c] of [[8.500,DHI],[5,'#5d7288']])L(w,c,()=>x.ellipse(0,-3,18,9.500,0,.6,2.6));F('#d7dde2',()=>x.roundRect(-11,-3,22,18,6));F('#ffe58a',()=>x.arc(0,6,6.6,0,7));L(1.8,'#fff',()=>x.arc(0,6,3.6,3.4,4.8));L(2,'#ffd34d',()=>{for(const [a,b,c,d] of [[-15,13,-19,16],[15,13,19,16],[0,19,0,23],[-9,18,-12,22],[9,18,12,22]]){x.moveTo(a,b);x.lineTo(c,d)}})}
  else if(k==='rain'){F('#256b95',()=>{x.moveTo(-10,-11);x.lineTo(-22,4);x.lineTo(-17,15);x.lineTo(-10,8);x.lineTo(-11,22);x.lineTo(11,22);x.lineTo(10,8);x.lineTo(17,15);x.lineTo(22,4);x.lineTo(10,-11);x.closePath()});F('#2f7fae',()=>{x.moveTo(-10,-11);x.lineTo(-12,22);x.lineTo(12,22);x.lineTo(10,-11);x.closePath()});F('#2f7fae',()=>{x.moveTo(-10,-9);x.bezierCurveTo(-13,-25,13,-25,10,-9);x.quadraticCurveTo(0,-2,-10,-9)});F('#173f58',()=>x.ellipse(0,-12,5.500,5,0,0,7),1.8);L(1.8,'#dbeefa',()=>{x.moveTo(0,-3);x.lineTo(0,21)});L(1.6,'rgba(255,255,255,.6)',()=>{x.moveTo(-7,2);x.lineTo(-7.500,9)})}
  else if(k==='food'){F('#fbfaf4',()=>{x.moveTo(-3,-17);x.quadraticCurveTo(0,-20,3,-17);x.lineTo(19,11);x.quadraticCurveTo(21,18,14,18);x.lineTo(-14,18);x.quadraticCurveTo(-21,18,-19,11);x.closePath()},2.4);F('#26312a',()=>{x.moveTo(-8,3);x.lineTo(8,3);x.lineTo(9,18);x.lineTo(-9,18);x.closePath()},2);L(1.6,'rgba(120,110,90,.5)',()=>{for(const [a,b] of [[-4,-8],[3,-5],[-9,1],[10,4],[0,-12]]){x.moveTo(a,b);x.lineTo(a+2,b+1)}});F('#d8432c',()=>x.arc(0,-4,2.6,0,7),1.5)}
  else if(k==='map'){for(const [a,b,c,d,q] of [[-20,-13,-7,-18,'#e7dcb4'],[-7,-18,7,-12,'#cfdcae'],[7,-12,20,-17,'#e7dcb4']])F(q,()=>{x.moveTo(a,b);x.lineTo(c,d);x.lineTo(c,d+31);x.lineTo(a,b+31);x.closePath()});L(1.4,'rgba(120,96,50,.65)',()=>{x.moveTo(-16,2);x.quadraticCurveTo(-8,-8,0,-2);x.quadraticCurveTo(8,4,16,-6);x.moveTo(-15,10);x.quadraticCurveTo(-4,2,4,7);x.quadraticCurveTo(10,10,17,3)});L(3,'#d23a22',()=>{x.moveTo(-14,12);x.lineTo(-5,5);x.lineTo(2,8);x.lineTo(12,-6)});F('#d23a22',()=>{x.moveTo(12,-14);x.lineTo(16,-6);x.lineTo(8,-6);x.closePath()},1.6)}
  else if(k==='bag'){F('#8a5a2c',()=>x.roundRect(-20,-6,8,19,4));F('#8a5a2c',()=>x.roundRect(12,-6,8,19,4));F('#c98a3f',()=>x.roundRect(-15,-17,30,38,10));F('#a96f2c',()=>x.roundRect(-10.500,2,21,14,4));L(2.2,DHI,()=>{x.moveTo(-15,-5);x.lineTo(15,-5)});F('#e0b070',()=>x.roundRect(-3,-8,6,7,1.6),1.8);L(3.4,DHI,()=>x.arc(0,-17,5.500,Math.PI,0))}
  else if(k==='pit'){for(const [w,c] of [[7,DHI],[3.6,'#aeb8c0']])L(w,c,()=>{x.moveTo(-12,12);x.lineTo(5,-5)});for(const [w,c] of [[6.500,DHI],[3,'#e8792f']])L(w,c,()=>x.arc(9,-9,6.500,0,7))}}
const DHN=Object.assign({},QNAME,{map:'地図',bag:'リュック'});
// 荷札：落とし物・物資など（ひもでさげた札を、上から下へならべる）
function dhTags(x,tx,tyy,tags){const t0=tyy;for(const [a,b] of tags){x.font=UIF(13);const w=x.measureText(a+(b?' '+b:'')).width+30;x.save();x.translate(tx,tyy);x.strokeStyle='#8f7a4a';x.lineWidth=2;x.beginPath();x.moveTo(-12,3);x.quadraticCurveTo(-4,14,7,9);x.stroke();x.fillStyle='#f3e3b6';x.strokeStyle=DHI;x.lineWidth=2;x.beginPath();x.moveTo(8,0);x.lineTo(w,0);x.lineTo(w,20);x.lineTo(8,20);x.lineTo(0,14);x.lineTo(0,6);x.closePath();x.fill();x.stroke();x.fillStyle=DHI;x.beginPath();x.arc(7,10,2.2,0,7);x.fill();x.textAlign='left';x.fillStyle='#3a2a16';x.font=UIF(13,0);x.fillText(a,14,14.800);if(b){x.font=UIF(13);x.fillText(b,14+x.measureText(a).width+2,14.800)}x.restore();tyy+=24;if(tyy>62&&!INM.touch){tyy=t0;tx+=110}}}
function dhBelt(){if(typeof quickWhere!=='function'||S.bag)return;const can=S.mode==='walk',Lk=['map',...ITEMS.map(d=>d.k),'bag'],st=Lk.map(k=>{const b=k==='map'||k==='bag',w=b?'body':quickWhere(k),on=k==='map'?!!DV.map:!b&&(w==='body'||(k==='food'&&S.eat)||(k==='oxy'&&S.eq.oxy));return{k,have:k==='map'?!!NV:b||!!w,pack:w==='pack',on}}),fd=S.food|0,ox=Math.round(S.oxy/4)*4,tags=[];
  if(S.findsN)tags.push(['落とし物',`${S.finds}／${S.findsN}`]);if(S.cargo>0)tags.push(['届ける物資',String(S.cargo)]);if(S.charm)tags.push(['お守り','']);if(S.rope)tags.push(['命綱','']);
  const tch=INM.touch,X0b=DB.x-34,W1=DB.W+68+(tags.length&&!tch?170:0),H1=98,Y0b=LH-H1,key=[st.map(q=>(q.have?1:0)+(q.pack?2:0)+(q.on?4:0)).join(''),fd,ox,can?1:0,tags.join(),LW,INM.touch?1:0].join('|');
  const c=dhCv('belt',W1,H1,key,x=>{const xs=34,ty=14;
    // ベルト（両はしは、うすくなって消える）
    const bw=DB.W+68,by=ty+1,gr=x.createLinearGradient(0,0,bw,0);for(const [q,a] of [[0,0],[.06,1],[.94,1],[1,0]])gr.addColorStop(q,`rgba(23,18,13,${a})`);x.strokeStyle=gr;x.lineWidth=17;x.lineCap='butt';const ln=()=>{x.beginPath();x.moveTo(0,by-5);x.quadraticCurveTo(bw/2,by+7,bw,by-5);x.stroke()};ln();const g2=x.createLinearGradient(0,0,bw,0);for(const [q,a] of [[0,0],[.06,1],[.94,1],[1,0]])g2.addColorStop(q,`rgba(86,94,66,${a})`);x.strokeStyle=g2;x.lineWidth=12;ln();x.setLineDash([5,4]);x.lineWidth=1.3;const g3=x.createLinearGradient(0,0,bw,0);for(const [q,a] of [[0,0],[.08,.75],[.92,.75],[1,0]])g3.addColorStop(q,`rgba(226,214,166,${a})`);x.strokeStyle=g3;for(const o of [-3.6,3.6]){x.beginPath();x.moveTo(0,by-5+o);x.quadraticCurveTo(bw/2,by+7+o,bw,by-5+o);x.stroke()}x.setLineDash([]);x.lineCap='round';
    st.forEach((q,i)=>{const X=xs+i*(DB.w+DB.gap)+DB.w/2,s=(X/bw-.5)*2,yy=by+1-5*s*s;
      // カラビナ
      x.lineWidth=5;x.strokeStyle=DHI;x.beginPath();x.roundRect(X-6,yy-3,12,18,6);x.stroke();x.lineWidth=2.4;x.strokeStyle=q.have?'#cfd7dd':'#8b938f';x.stroke();
      x.save();x.translate(X,yy+36);if(!q.have){x.globalAlpha=.3;x.scale(.84,.84);tlPic(x,q.k);x.restore()}
      else{if(q.on){x.fillStyle=UI.or;x.strokeStyle=DHI;x.lineWidth=2.2;x.beginPath();x.roundRect(-25,-22,50,45,11);x.fill();x.stroke();x.strokeStyle='rgba(255,235,205,.8)';x.lineWidth=1.6;x.beginPath();x.roundRect(-22,-19,44,39,9);x.stroke()}x.globalAlpha=can?1:.72;x.scale(.86,.86);tlPic(x,q.k);x.restore()}
      const nm=DHN[q.k]||'';if(!INM.touch){x.save();x.fillStyle=q.on?'#fff3d6':'#fffdf5';x.strokeStyle=DHI;x.lineWidth=1.8;x.globalAlpha=q.have?1:.6;x.beginPath();x.roundRect(X-DB.w/2,yy+8,17,17,4);x.fill();x.stroke();x.fillStyle=q.on?'#b2460c':DHI;x.font=UIF(13);x.textAlign='center';x.fillText(q.k==='map'?'Q':q.k==='bag'?'I':String(i),X-DB.w/2+8.500,yy+21.200);x.restore()}
      if(q.have)dhTx(x,nm,X,H1-9,13,{al:'center',lw:4.4,c:q.on?'#ffd9a8':'#fffaf0'});
      const bd=(t,c2)=>{x.fillStyle=c2;x.strokeStyle=DHI;x.lineWidth=1.8;x.beginPath();x.arc(X+19,yy+18,9.500,0,7);x.fill();x.stroke();x.fillStyle='#fff';x.font=UIF(13.500);x.textAlign='center';x.fillText(t,X+19,yy+22.800)};
      if(q.k==='food'&&fd)bd(String(fd),UI.or);if(q.k==='oxy'&&q.have){const f=ox/100;x.fillStyle=DHI;x.beginPath();x.roundRect(X+17,yy+12,8,34,3);x.fill();x.fillStyle=f<.25?'#ff6a4a':'#7ed0f0';x.fillRect(X+19,yy+14+30*(1-f),4,30*f)}
      });
    if(!tch)dhTags(x,bw-20,8,tags)});
  G.drawImage(c,X0b,Y0b,W1,H1);
  // 指で遊ぶときは、右下にボタンがあるので、荷札は腕時計の下にさげる
  if(tch&&tags.length&&DV.z<.05){const t=dhCv('tags',150,tags.length*24+6,tags.join(),x=>dhTags(x,14,3,tags));G.drawImage(t,8,dhW().y+dhW().r+60,150,tags.length*24+6)}
  // リュックから取り出している途中
  if(S.dig){const i=Lk.indexOf(S.dig.k),f=Math.min(1,S.dig.t/QUICK.pack);if(i>=0){const X=DB.x+i*(DB.w+DB.gap)+DB.w/2,Y=LH-H1+51;G.lineCap='round';G.strokeStyle=DHI;G.lineWidth=8;G.beginPath();G.arc(X,Y,25,0,7);G.stroke();G.strokeStyle='#ffd25a';G.lineWidth=4.6;G.beginPath();G.arc(X,Y,25,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke()}}}
/* ---- 知らせ：手帳の切れはし（文と、キーの札） ---- */
function dhNote(parts,cx,y,warn){const kw=k=>{G.font=UIF(15);return Math.max(25,G.measureText(k).width+12)};let w=0;for(const q of parts){if(q.k)w+=kw(q.k)+7;else{G.font=UIF(18);w+=G.measureText(q).width+4}}
  const W1=w+(warn?68:44),h=40,X=cx-W1/2+(warn?Math.sin(T*26)*Math.max(0,1-(T-(DV.nt||0))*3)*2:0),key=parts.map(q=>q.k||q).join('')+(warn?1:0);if(DV.nk!==key){DV.nk=key;DV.nt=T}const e=dhEase((T-DV.nt)*5),yy=y+(1-e)*14;G.save();G.globalAlpha=e;
  dhPaper(G,X,yy,W1,h,{torn:1,l0:33,c:warn?'#fde9c9':'#fbf5e2'});G.fillStyle='rgba(222,190,110,.8)';G.strokeStyle='rgba(60,44,20,.55)';G.lineWidth=1;G.save();G.translate(cx,yy);G.rotate(.02);G.beginPath();G.rect(-27,-8,54,14);G.fill();G.stroke();G.restore();
  let x=X+22;if(warn){G.fillStyle='#c8321f';G.strokeStyle='#22120b';G.lineWidth=1.8;G.beginPath();G.moveTo(x+8,yy+8);G.lineTo(x+20,yy+30);G.lineTo(x-4,yy+30);G.closePath();G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(15);G.textAlign='center';G.fillText('!',x+8,yy+27.500);x+=26}
  G.textAlign='left';for(const q of parts){if(q.k){const kk=kw(q.k);G.fillStyle='#22180d';G.beginPath();G.roundRect(x,yy+8,kk,26,5);G.fill();G.fillStyle='#fffdf5';G.beginPath();G.roundRect(x+2,yy+8,kk-4,21,4);G.fill();G.fillStyle='#22180d';G.font=UIF(15);G.textAlign='center';G.fillText(q.k,x+kk/2,yy+24);G.textAlign='left';x+=kk+7}else{G.font=UIF(18);G.fillStyle=warn?'#7a1d0e':'#2a2013';G.fillText(q,x,yy+27);x+=G.measureText(q).width+4}}
  G.restore()}
/* ---- 手のキー：岩壁では手がかりのチョークの印（alpart.js の alMark）。ロープでは、にぎる手のそばに出す ---- */
function dhHands(){const o=S.mode==='climb'?S.cl:S.mode==='rope'?S.rp:S.mode==='trav'?S.tv:null;if(!o)return;const n=o.combo||0,c=CH.torso.position,X=(c.x-cam.x)*Z,Y=(c.y-cam.y)*Z;
  if(S.mode!=='climb'&&!INM.touch){const mv=o.mv,lt=o.lastL||o.last||(mv&&mv.l),nx=lt==='LH'?'RH':lt==='RH'?'LH':null,ready=!mv||mv.t>=CLIMB.early,gap=S.t-(o.endT==null?-9:o.endT),hot=!mv&&nx&&gap<CLIMB.win,up=S.mode==='trav'?-118:-92;
    for(const [l,k,s] of [['LH','F',-1],['RH','J',1]]){const on=nx===l||!nx,x=X+s*(S.mode==='trav'?66:58),y=Y+up*.62+(on?-8:6),r=on?19:14;G.save();G.globalAlpha=on?1:.62;G.fillStyle=on&&ready?UI.or:'#fffdf5';G.strokeStyle=DHI;G.lineWidth=2.6;G.beginPath();G.arc(x,y,r,0,7);G.fill();G.stroke();
      if(on&&nx){const f=mv?Math.min(1,mv.t):1;G.strokeStyle=hot?'#ffe06a':'#fff';G.lineWidth=3.6;G.lineCap='round';G.beginPath();G.arc(x,y,r+4.500,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke();if(hot){G.globalAlpha=1-gap/CLIMB.win;G.beginPath();G.arc(x,y,r+8+gap*38,0,7);G.stroke()}}
      G.globalAlpha=on?1:.75;G.fillStyle=on&&ready?'#fff':DHI;G.textAlign='center';G.font=UIF(on?21:15);G.fillText(k,x,y+(on?7.600:5.400));G.restore()}}
  // リズム：腰のそばの、チョークの線（1本ずつふえる）
  if(n>=1){const mx=CLIMB.max,x0=X+(S.mode==='climb'?46:40),y0=Y+34;G.lineCap='round';for(let i=0;i<mx;i++){const x=x0+i*7,a=i<n;for(const [w,q] of [[6,DHI],[3.2,a?'#ffe06a':'rgba(255,255,255,.35)']]){if(!a&&w===6)continue;G.strokeStyle=q;G.lineWidth=w;G.beginPath();G.moveTo(x,y0+7);G.lineTo(x+2.500,y0-7);G.stroke()}}
    const rh=S.rhythm;if(rh&&S.t-rh.t<1&&n>=2){const q=S.t-rh.t;G.globalAlpha=1-q;dhTx(G,n>=mx?`最高のリズム ×${n}`:`リズム ×${n}`,X,Y-112-q*16,21+n*1.4,{al:'center',c:'#ffe06a'});G.globalAlpha=1}}
  if(NV&&S.mode==='climb'&&!S.cl.w.rope&&!INM.touch){const y=Y+62,x=X+46,p=S.pit||0;dhKey('↓',x,y-9,19,KEY.D);G.save();G.translate(x+34,y+1);G.scale(.66,.66);G.globalAlpha=p?1:.4;tlPic(G,'pit');G.restore();dhTx(G,`×${p}`,x+48,y+7,16,{c:p?'#fffaf0':'#ff9c86'});if(S.pitT>0){const f=wCl(S.pitT/ALP.pit.t,0,1);G.strokeStyle=DHI;G.lineWidth=7;G.beginPath();G.arc(x+34,y+1,17,0,7);G.stroke();G.strokeStyle='#ffd25a';G.lineWidth=4;G.beginPath();G.arc(x+34,y+1,17,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke()}}
  if(NV&&INM.touch&&S.mode==='climb'&&S.pitT>0){const f=wCl(S.pitT/ALP.pit.t,0,1),x=X+58,y=Y-6;G.save();G.translate(x,y);G.scale(.8,.8);tlPic(G,'pit');G.restore();G.strokeStyle=DHI;G.lineWidth=8;G.beginPath();G.arc(x,y,22,0,7);G.stroke();G.strokeStyle='#ffd25a';G.lineWidth=4.600;G.beginPath();G.arc(x,y,22,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke()}
  G.textAlign='left'}
/* ---- 着いた場所の名前（登山口・目印・森林限界・雪の線） ---- */
function dhSay(a,b,d,sm){DV.tq.push({a,b,d:d||3.4,sm});if(document.fonts&&document.fonts.load)document.fonts.load(DHF(40),a).catch(()=>{})}
function dhMarks(){const v=DV,E=NV,rx=rxNow();if(S.state!=='run')return;
  if(v.rx<0){v.rx=rx;if(S.t<2){const g=C.marks[0];if(S.practice)dhSay('練習の山',`${E.m.name}　${E.R.name}　${E.P.mon+1}月 ${dhHm(E.h)}　${nvName(E)}`,4.6);else dhSay(g?g.n:E.m.name,`${E.m.name}　${E.R.name}　${E.P.mon+1}月 ${dhHm(E.h)}　${nvName(E)}`,4.6)}v.al=E.z;v.sn=E.Q.sn;return}
  for(const q of C.marks)if(q.t!=='gate'&&!q.seen&&rx>=q.rx-70&&rx<q.rx+400){q.seen=1;if(v.rx<q.rx)dhSay(q.n,`標高 ${altS(Math.round(q.h))} m`,3.2)}
  const z=E.z,tr=E.m.tree,tell=(k,h,a,b)=>{if(h&&v.al<h-4&&z>=h&&!v['_'+k]&&h<E.m.h-60){v['_'+k]=1;dhSay(a,b,3.6,1)}};
  if(tr<E.Q.sn)tell('t',tr,'森林限界','ここから上は寒さと風がきびしく、高い木が育ちません');tell('s',E.Q.sn>C.ya[0][1]+30?E.Q.sn:0,'雪のさかい目','ここから上は、雪が残っています');v.al=Math.max(v.al,z);v.rx=Math.max(v.rx,rx)}
function dhTitle(){const v=DV,cx=LW/2-(S.practice?71:0);if(!v.ttl){if(!v.tq.length||S.mode==='climb'&&v.tq[0].sm)return;v.ttl=v.tq.shift();v.ttl.t=T}const q=v.ttl;if(v.mp>.02&&v.tT)q.t+=wCl(T-v.tT,0,.1)*v.mp;v.tT=T;const t=T-q.t;if(t>q.d||t<0){v.ttl=null;return}const a=Math.min(1,t/.45,(q.d-t)/.7),px=q.sm===2?56:q.sm?30:42,y=(q.sm===2?170:q.sm?104:120)+(v.ty=(v.ty||0)+((S.toast&&S.t<S.toast.until&&(LW>=1200||S.practice)?(q.sm===2?0:50):0)-(v.ty||0))*.16),e=dhEase(t/.9);G.save();G.globalAlpha=wCl(a,0,1)*(1-wCl(v.mp||0,0,1));
  G.save();G.translate(cx,y-px*.1+4);G.scale(1,(px*1.1+60)/620);const gr=G.createRadialGradient(0,0,0,0,0,430);for(const [p,c] of [[0,.44],[.45,.31],[.8,.08],[1,0]])gr.addColorStop(p,`rgba(14,18,16,${c})`);G.fillStyle=gr;G.fillRect(-430,-430,860,860);G.restore();
  const w=dhTx(G,q.a,cx,y,px,{f:DHF(px),al:'center',lw:px*.16,hl:'rgba(14,14,12,.75)',c:'#fffdf4'});G.strokeStyle='#f3ead2';G.lineWidth=2;for(const s of [-1,1]){G.beginPath();G.moveTo(cx+s*(w/2+22),y-px*.34);G.lineTo(cx+s*(w/2+22+110*e),y-px*.34);G.stroke()}
  dhTx(G,q.b,cx,y+(q.sm===2?42:30),q.sm===2?23:17,{al:'center',lw:4,hl:'rgba(14,14,12,.7)',c:'#f3ead2'});G.restore()}
/* ---- 息・霜・風の前ぶれ ---- */
function dhBreath(dt){const E=NV,cold=E.T<6||E.feel<2,tired=S.stam<TT.st.max*.3;if(!S.fx||S.dead||S.eq.oxy||!(cold||tired)||S.state!=='run')return;DV.br-=dt*(tired?2.6:S.dashing?2:1);if(DV.br>0)return;DV.br=2.3;if(!cold)return;const h=CH.torso.position,f=S.face||1,B=BF&&BF.P&&BF.P.back;if(B)return;for(let i=0;i<3;i++)S.fx.push({puff:1,sm:1,snow:1,x:h.x+f*(11+i*2.4),y:h.y-27+i*.6,vx:f*(.55+i*.16)+WIND.v*.9,vy:-.12-i*.07,r:1.5+i*.55,life:.42+i*.1})}
// ふちの霜：体が冷えるほど、画面の外がわから氷の結晶がのびる
function dhFrost(){const k=DV.fr;if(k<.03)return;const c=DHC.frost||(DHC.frost=(()=>{const W1=512,H1=288,c=document.createElement('canvas');c.width=W1;c.height=H1;const x=c.getContext('2d'),r=rng(4242);x.lineCap='round';const br=(X,Y,a,l,w,n)=>{const x2=X+Math.cos(a)*l,y2=Y+Math.sin(a)*l;x.lineWidth=w;x.beginPath();x.moveTo(X,Y);x.lineTo(x2,y2);x.stroke();if(n>0)for(let i=1;i<=3;i++){const f=i/3.4,qx=X+(x2-X)*f,qy=Y+(y2-Y)*f;br(qx,qy,a+.95,l*(.52-.1*i),w*.62,n-1);br(qx,qy,a-.95,l*(.52-.1*i),w*.62,n-1)}};
      for(let i=0;i<150;i++){const e=r()*4|0,q=r(),X=e===0?q*W1:e===1?q*W1:e===2?-4:W1+4,Y=e===0?-4:e===1?H1+4:e===2?q*H1:q*H1,a=(e===0?Math.PI/2:e===1?-Math.PI/2:e===2?0:Math.PI)+(r()-.5)*1.3;x.strokeStyle=`rgba(${225+r()*30|0},${240+r()*15|0},255,${.35+r()*.5})`;br(X,Y,a,20+r()*46,1.7,2)}
      const g1=x.createRadialGradient(W1/2,H1/2,H1*.36,W1/2,H1/2,W1*.56);g1.addColorStop(0,'rgba(0,0,0,1)');g1.addColorStop(.55,'rgba(0,0,0,.45)');g1.addColorStop(1,'rgba(0,0,0,0)');x.globalCompositeOperation='destination-out';x.fillStyle=g1;x.fillRect(0,0,W1,H1);x.globalCompositeOperation='destination-over';const g2=x.createRadialGradient(W1/2,H1/2,H1*.45,W1/2,H1/2,W1*.6);g2.addColorStop(0,'rgba(214,236,250,0)');g2.addColorStop(1,'rgba(214,236,250,.62)');x.fillStyle=g2;x.fillRect(0,0,W1,H1);return c})());
  const e=(1-k)*34;G.globalAlpha=Math.min(1,k*1.7);G.imageSmoothingEnabled=true;G.drawImage(c,-e*1.8,-e,LW+e*3.6,LH+e*2);G.globalAlpha=1}
// 突風の前ぶれ：風上のはしから、草の葉・雪・砂が流れこんでくる
function dhGust(){const q=S.gustW,b=S.burst;if(!q&&!b||S.dead)return;const s=q?q.s:Math.sign(b.s),k=q?1:.7,sn=NV?snP(PL[S.plat]):false,wood=NV?NV.z<NV.m.tree&&!sn:!sn,c=sn?['#ffffff','#eef6fc']:wood?['#7aa348','#c9a23c','#a4632c']:['#c9b48a','#b19a70'];G.save();G.lineWidth=1.4;G.strokeStyle='rgba(20,18,12,.7)';for(let i=0;i<26;i++){const p=(T*(.55+(i*37%10)*.05)+i*.137)%1,X=s>0?-30+p*(q?LW*.42:LW+60):LW+30-p*(q?LW*.42:LW+60),Y=(i*83.7%LH)*.86+30+Math.sin(T*7+i)*12,r=4+(i*13%5);G.globalAlpha=k*(1-p*(q?.9:.3));G.save();G.translate(X,Y);G.rotate(T*8*s+i);G.fillStyle=c[i%c.length];G.beginPath();if(wood)G.ellipse(0,0,r*1.35,r*.55,0,0,7);else G.arc(0,0,r*.5,0,7);G.fill();G.stroke();G.restore()}G.restore()}
/* ---- 紙の地図（Q）：両手で広げて、いまの場所・この先の道・天気を読む ---- 読んでいる間は立ち止まる。時計は進む。1〜5 で、重ねる物をかえる。歩き出すと、しまう */
function mapToggle(k){if(!S||S.bag)return;if(DV.map){if(k!=='open'){DV.map=null;sndSyn('paper',.35)}return}if(!NV){toast('この山には、地図がありません。',2);return}
  if(S.mode!=='walk'||S.eat||S.dizzy||T-S.gnd>.2){toast('両手がふさがっています。道に立っているときに、地図を開けます。',1.8);return}for(const q in KEY)KEY[q]=0;jumpQ=0;DV.zt=0;DV.map={t:T,ly:DV.mly||'top',h:-9,Q:null,A:{},k:'',at:0};DV.mapL=DV.map;sndSyn('paper',.5)}
function wchToggle(){if(!S)return;DV.zt=DV.zt?0:1;DV.zo=0;if(DV.zt)DV.map=null;sndSyn('tick',.4)}
function dhPlan(){const E=NV,q=E.q;let a=0;E.Q.R.legs.forEach((L,i)=>{a+=L.hr*E.cp*(i<q.g.li?1:i===q.g.li?q.f:0)});return wPlan(Object.assign({},E.P,{st:E.h-a,off:S.fc?E.off:0}))}
// 地図のはんい：いまいる所から山頂までが、大きく見えるように
function dhBox(as){const m=NV.m,q=NV.q;let a=q.x,b=q.y,c=q.x,d=q.y;NV.R.legs.forEach((L,i)=>{if(i<q.g.li)return;for(const p of L.line){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}});const F=mapBox(m,as),mg=Math.max(5,(c-a)*.2,(d-b)*.2),w=Math.max(c-a+mg*2,(d-b+mg*2)*as,F.w*.34),h=w/as;if(w>F.w*.9)return F;return{x:wCl((a+c)/2-w/2,0,Math.max(0,WNX-1-w)),y:wCl((b+d)/2-h/2,0,Math.max(0,WNY-1-h)),w,h}}
const dhMR=()=>{const W1=Math.min(760,LW*.62),H1=Math.min(500,LH-190);return{x:24,y:LH-H1-34,w:W1,h:H1,mw:W1-236,mh:H1-88}};
const MLY=[['top','地形'],['sun','日なた'],['wind','風'],['temp','気温と雪'],['rain','雨と雲']];
function dhMapHit(sx,sy){if(!DV.map)return false;const R0=dhMR(),n=MLY.length,w=(R0.mw+4)/n;if(sy>R0.y+4&&sy<R0.y+48&&sx>R0.x+12&&sx<R0.x+16+R0.mw){dhMapLy(Math.floor((sx-R0.x-12)/w));return true}if(sx>R0.x&&sx<R0.x+R0.w&&sy>R0.y&&sy<R0.y+R0.h){mapToggle();return true}return false}
function dhMapLy(i){const q=MLY[wCl(i,0,MLY.length-1)];if(!q||!DV.map)return;DV.map.ly=DV.mly=q[0];DV.map.k='';sndSyn('tick',.4)}
// 地図を持つ手とそで（紙の後ろ）
function dhMapArm(X,Y,s){const col=S.eq.rain?RAINC:RC.arm;G.save();G.translate(X,Y);G.scale(-s,1);G.lineJoin='round';const P=()=>{G.beginPath();G.moveTo(-14,24);G.bezierCurveTo(-60,60,-96,120,-116,230);G.lineTo(4,230);G.bezierCurveTo(0,150,6,90,26,56);G.closePath()};P();G.fillStyle=col;G.fill();G.save();G.clip();G.fillStyle='rgba(12,14,20,.22)';G.beginPath();G.moveTo(30,50);G.quadraticCurveTo(-30,110,-40,240);G.lineTo(40,240);G.closePath();G.fill();G.restore();P();G.strokeStyle=DHI;G.lineWidth=4.4;G.stroke();G.fillStyle='#474f55';G.lineWidth=4;G.beginPath();G.moveTo(24,-34);G.bezierCurveTo(-8,-40,-34,-26,-36,2);G.bezierCurveTo(-38,24,-26,44,-10,54);G.lineTo(34,58);G.closePath();G.fill();G.stroke();G.strokeStyle='rgba(15,18,20,.75)';G.lineWidth=2.6;G.beginPath();G.moveTo(-33,-10);G.lineTo(20,-12);G.moveTo(-36,10);G.lineTo(20,10);G.stroke();G.restore()}
function dhMap(){const v=DV,M=v.map||v.mapL,E=NV;if(!M||!E||!E.q)return;const R0=dhMR(),W1=R0.w,H1=R0.h,e=dhEase(v.mp),m=E.m;if(!M.Q||E.h-M.h>.2){M.Q=dhPlan();M.h=E.h;M.k=''}
  const key=[M.ly,Math.round(E.h*8),Math.round(rxNow()/12)].join(),wind=M.ly==='wind';let c=DHC.mapS;if(M.k!==key||!c||wind&&T-M.at>.045){const dt=Math.min(.1,T-M.at);M.at=T;M.k=key;c=dhCv('mapS',W1+20,H1+20,key+(wind?T:''),x=>{x.translate(8,6);dhPaper(x,0,0,W1,H1,{c:'#f4ead0',l0:9999});
    // 折り目
    x.strokeStyle='rgba(120,92,50,.22)';x.lineWidth=1.4;x.beginPath();for(const f of [.25,.5,.75]){x.moveTo(W1*f,2);x.lineTo(W1*f,H1-2)}x.moveTo(2,H1*.52);x.lineTo(W1-2,H1*.52);x.stroke();
    // 重ねる物のふだ
    const n=MLY.length,tw=(R0.mw+4)/n;MLY.forEach(([k,t],i)=>{const on=k===M.ly,X=12+i*tw;x.fillStyle=on?'#c8512a':'#fffaf0';x.strokeStyle='#22180d';x.lineWidth=2;x.beginPath();x.roundRect(X,10,tw-5,30,6);x.fill();x.stroke();x.font=UIF(14);const w=x.measureText(t).width,x0=X+(tw-5-w-(INM.touch?0:20))/2;if(!INM.touch){x.fillStyle=on?'#fff':'#22180d';x.beginPath();x.roundRect(x0,17,15,16,3);x.fill();x.fillStyle=on?'#c8512a':'#fff';x.font=UIF(12);x.textAlign='center';x.fillText(i+1,x0+7.500,29.500);x.textAlign='left'}x.fillStyle=on?'#fff':'#3a2a16';x.font=UIF(14);x.fillText(t,x0+(INM.touch?0:20),30)});
    const R1={x:14,y:46,w:R0.mw,h:R0.mh},q=E.q,tr=[];for(let i=0;i<=q.g.li;i++)for(const p of E.R.legs[i].pts){if(i===q.g.li&&E.R.legs[i].pts.indexOf(p)>q.f*LEGN)break;tr.push([p[0],p[1]])}tr.push([q.x,q.y]);
    x.save();const Mv=mapDraw(x,m,R1,{P:Object.assign({},E.P,{off:S.fc?E.off:0}),V:dhBox(R1.w/R1.h),tr,ly:M.ly,hr:E.h,rt:E.P.rt,at:[q.x,q.y],A:M.A,dt:wind?dt:0});if(VS)vsMapDots(x,Mv);x.restore();x.strokeStyle='#22180d';x.lineWidth=2;x.strokeRect(R1.x,R1.y,R1.w,R1.h);
    x.textBaseline='alphabetic';x.textAlign='left';x.font=UIF(13,0);x.fillStyle='#3a2a16';const lg={top:`等高線は ${mpStep(E.G.mx-E.G.mn)}m おき。せまい所ほど急な斜面です。`,sun:'明るい所＝日なた、青い所＝日かげ。日なたの岩場は、落石が多くなります。',wind:'赤い所＝風が強い所、緑の所＝風をさける所（風下）です。',temp:'色＝気温。青い所ほど寒く、白い線が 0℃ の所です。',rain:'ななめの線＝雨や雪がふっている斜面です。'}[M.ly];x.fillText(lg,16,H1-17);
    x.font=UIF(12.500,0);x.fillStyle='#7a6a4c';x.textAlign='right';x.fillText(INM.touch?'紙をさわると、しまいます':'Q か、歩き出すと、しまいます',W1-14,H1-17);x.textAlign='left';
    // この先の行程
    const X=R0.mw+30,w=W1-X-14,A=M.Q.A,L=M.Q.R.legs,li=q.g.li;x.font=UIF(16);x.fillStyle='#7a2a12';x.fillText('この先',X,32);x.font=UIF(13,0);x.fillStyle='#5a4a34';x.textAlign='right';x.fillText('着く見こみ',X+w,32);x.textAlign='left';x.strokeStyle='#7a2a12';x.lineWidth=2;x.beginPath();x.moveTo(X,39);x.lineTo(X+w,39);x.stroke();
    const S1=L.map((l,i)=>i).filter(i=>i>=li),mxr=Math.floor((H1-60)/64);let show=S1;if(S1.length>mxr)show=[...S1.slice(0,mxr-1),S1[S1.length-1]];let y=46;const hs={};for(const i of show){const l=L[i],a=A.filter(z=>z.li===i&&z.h>=E.h-.05),z=a[a.length-1];if(!z)continue;const Ws=a.reduce((r,o)=>({w:Math.max(r.w,o.w.wind),r:Math.max(r.r,o.w.rain),t:Math.max(r.t,o.w.thun),k:Math.max(r.k,o.rock),v:Math.max(r.v,o.ava),c:r.c+o.w.cloud/a.length,s:r.s||o.w.snow}),{w:0,r:0,t:0,k:0,v:0,c:0,s:false}),hz=[];
      if(Ws.t>.3)hz.push(['bolt','雷',Ws.t>.6?2:1]);if(Ws.k>.34)hz.push(['rockf','落石',Ws.k>.55?2:1]);if(Ws.v>.36)hz.push(['ava','雪崩',Ws.v>.58?2:1]);
      const late=z.h>E.P.st+S.limit/E.sph,wx=Ws.t>.3?'bolt':Ws.r>.12?Ws.s?'snow':'rain':Ws.c>.6?'cloud':'sun',tp=l.B.t;x.save();x.translate(X+9,y+15);mapNode(x,0,0,tp==='top'?'top':tp,0,.8);x.restore();x.fillStyle='#22180d';{const n=l.B.n.length>10?l.B.n.slice(0,9)+'…':l.B.n;x.font=UIF(16);const tw=x.measureText(dhHm(z.h)).width;x.font=UIF(15);const nw=x.measureText(n).width,av=w-22-tw-9;if(nw>av)x.font=UIF(Math.max(10.500,15*av/nw));x.fillText(n,X+22,y+20)}x.font=UIF(16);x.textAlign='right';x.fillStyle=late?'#b0241a':'#22180d';x.fillText(dhHm(z.h),X+w,y+20);x.textAlign='left';
      x.font=UIF(12.500,0);x.fillStyle='#5a4a34';x.fillText(`${altS(Math.round(l.B.h))}m`,X+22,y+39);let hx=X+86;icC(x,wx,hx,y+34.500,17,wx==='bolt'?'#b0341c':wx==='sun'?'#c07a12':'#2f6f9e',2.2);icC(x,'wind',hx+19,y+34.500,16,Ws.w>13?'#b0341c':Ws.w>8?'#c26a14':'#5a6a5a',2.2);x.fillStyle=Ws.w>13?'#b0341c':'#3a2a16';x.font=UIF(12.500);{const t=''+Math.round(Ws.w);x.fillText(t,hx+27,y+39);const q=x.measureText(t).width;x.font=UIF(10.500,0);x.fillText('m/s',hx+27.500+q,y+39)}
      const hq=hz.filter(h=>h[0]!=='bolt').slice(0,2);hx=X+w-9-(hq.length-1)*19;for(const [ic,t,lv] of hq){hs[ic]=t;x.fillStyle=lv>1?'#c8321f':'#e2a33a';x.strokeStyle='#22180d';x.lineWidth=1.4;x.beginPath();x.arc(hx,y+34.500,8.6,0,7);x.fill();x.stroke();icC(x,ic,hx,y+34.500,12.500,lv>1?'#fff':'#22180d',2.4);hx+=19}
      x.font=UIF(11.500,0);x.fillStyle='#7a5a34';const kd=[...new Set([...l.k])].map(z2=>typeof RKN==='undefined'?'':RKN[z2]).filter(Boolean).slice(0,4).join('・');x.fillText(kd.length>17?kd.slice(0,16)+'…':kd,X+22,y+54);x.strokeStyle='rgba(120,92,50,.35)';x.lineWidth=1;x.beginPath();x.moveTo(X,y+61.500);x.lineTo(X+w,y+61.500);x.stroke();y+=64}
    M.ry=Math.min(H1-50,Math.max(H1*.7,y+40));   // 右手は、行程の字をかくさない高さ
    // しるしの読み方（この先に、落石か雪崩があるときだけ）
    if(Object.keys(hs).length&&y<H1-52){let hx=X+8;const hy=H1-41;for(const k in hs){x.fillStyle='#e2a33a';x.strokeStyle='#22180d';x.lineWidth=1.3;x.beginPath();x.arc(hx,hy,7.4,0,7);x.fill();x.stroke();icC(x,k,hx,hy,11,'#22180d',2.4);x.font=UIF(12,0);x.fillStyle='#3a2a16';x.fillText(hs[k],hx+11,hy+4.500);hx+=51}x.fillStyle='#b0241a';x.fillText('赤＝多い',hx-7,hy+4.500)}
    })}
  const X=R0.x,Y=R0.y+(1-e)*(H1+80)+Math.sin(T*1.6)*1.6;G.save();G.translate(X+W1/2,Y+H1/2);G.rotate(-.008+Math.sin(T*1.1)*.0025);G.translate(-W1/2,-H1/2);const hy=s=>s<0?H1*.7:M.ry||H1*.7;for(const s of [-1,1])dhMapArm(s<0?0:W1,hy(s),s);G.drawImage(c,-8,-6,W1+20,H1+20);
  // 紙をおさえる親指（手ぶくろ）。手とそでは、紙の後ろ（dhMapArm）
  for(const s of [-1,1]){G.save();G.translate(s<0?0:W1,hy(s));G.scale(-s,1);G.rotate(-.5);G.lineJoin='round';G.fillStyle='#5b656c';G.strokeStyle=DHI;G.lineWidth=4;G.beginPath();G.moveTo(-26,-13);G.bezierCurveTo(-6,-19,18,-17,34,-14);G.bezierCurveTo(52,-10,52,12,34,14);G.bezierCurveTo(14,17,-8,18,-26,15);G.fill();G.beginPath();G.moveTo(-26,-13);G.bezierCurveTo(-6,-19,18,-17,34,-14);G.bezierCurveTo(52,-10,52,12,34,14);G.bezierCurveTo(14,17,-8,18,-26,15);G.stroke();G.fillStyle='rgba(255,255,255,.2)';G.beginPath();G.ellipse(16,-9,18,3.6,.06,0,7);G.fill();G.strokeStyle='rgba(15,18,20,.6)';G.lineWidth=2.2;G.beginPath();G.moveTo(12,-15);G.quadraticCurveTo(17,-1,11,15);G.stroke();G.restore()}
  G.restore()}
/* ---- まとめ（hud.js の drawHud から） ---- */
function dhDraw(ask){dhTick();if(NV)dhFrost();if(VS)drawRoute();if(!ask)dhBody();dhWatch();if(ask)return;dhGust();dhBelt();if(DV.mp>.01)dhMap();drawGustWarn();if(S.bag)return;if(INM.touch)drawHands();dhHands();dhTitle();const bd=drawBoardText();if(!bd&&S.state==='run'&&!DV.map){const m=hudMsg();if(m)dhNote(m.p,LW/2,dhBtm()-46,m.w);else DV.nk=''}}
