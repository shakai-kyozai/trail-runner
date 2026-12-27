/* ===== はじめの画面（単元をえらぶ） =====
   左：本物の標高からかいた山・雲海・登山口の道しるべ（練習の山・操作・設定・記録帳）　右：手帳の「単元をえらぶ」
   見える山は、開くたびに変わる（まだ登頂していない山から）。空は、いまの時刻に合わせて、朝・昼・夕・夜になる */
// 見える山の表：［山, 月, 山頂の高さ（画面の上から何割）, 見える広さ（ラジアン）, 山を見る方角の名前は自動］
const TTM=[['fuji',4,.3,.66],['matter',6,.24,.8],['yari',8,.25,.72],['kili',7,.32,.66],['denali',5,.25,.8],['aconc',0,.25,.8],['elbrus',6,.27,.7],['asahi',8,.32,.66],['chimb',11,.26,.74],['k2',6,.24,.8]];
// 空の表：朝・昼・夕・夜。s＝空の色（上・中・下）、m＝山にかける色（上・下）、c＝雲の色（上・下）、g＝手前の岩にかける色
const TTS=[{s:['#3c5c97','#e79c86','#ffdfae'],m:['rgba(255,176,120,.34)','rgba(96,92,156,.34)'],c:['#fff3e2','#e9b8a8'],g:'rgba(90,60,90,.16)'},
 {s:['#4793cc','#9ccfe9','#e8f3f2'],m:['rgba(255,255,255,0)','rgba(150,190,220,.16)'],c:['#ffffff','#cfe0ea'],g:'rgba(0,0,0,0)'},
 {s:['#2c3b70','#cb6a88','#ffc27c'],m:['rgba(255,140,90,.36)','rgba(70,50,110,.42)'],c:['#ffdcbc','#b87c98'],g:'rgba(70,36,66,.28)'},
 {s:['#0b1330','#1f3560','#4c678f'],m:['rgba(20,32,74,.62)','rgba(18,30,66,.7)'],c:['#90a6ca','#425882'],g:'rgba(8,16,44,.52)'}];
const ttPh=()=>{const h=new Date().getHours();return h>=4&&h<9?0:h>=9&&h<15?1:h>=15&&h<19?2:3};
let TTL={K:'',i:-1};
// 開くたびに、ちがう山を見せる。まだ登頂していない山を先に
function ttNext(){let n=+(lsGet('tr_ttl')||0)||0;lsSet('tr_ttl',String((n+1)%840));const L=TTM.filter(q=>!((logOf(q[0])||{}).top)),A=L.length?L:TTM;return TTM.indexOf(A[n%A.length])}
/* ---- 絵（下書きを1回だけかいて、毎こまは重ねるだけ） ---- */
const ttCv=(w,h,f)=>{const c=mpCv(w*KS,h*KS),x=c.getContext('2d');x.scale(KS,KS);x.lineJoin='round';x.lineCap='round';f(x);return c};
const ttX=()=>LW<1200?LW*.3:LW*.335;   // 山頂の、画面の左からの位置
function ttSky(p){const q=TTS[p];return ttCv(LW,LH,x=>{const l=x.createLinearGradient(0,0,0,LH*.86);l.addColorStop(0,q.s[0]);l.addColorStop(.62,q.s[1]);l.addColorStop(1,q.s[2]);x.fillStyle=l;x.fillRect(0,0,LW,LH);
  const r=rng(31);if(p===3){for(let i=0;i<150;i++){const a=r();x.fillStyle=`rgba(255,250,232,${.25+a*.7})`;x.beginPath();x.arc(r()*LW,r()*LH*.62,.5+a*a*1.5,0,7);x.fill()}x.fillStyle='#fdf3d4';x.strokeStyle='rgba(20,24,40,.5)';x.beginPath();x.arc(LW*.49,LH*.16,25,0,7);x.fill();x.fillStyle='rgba(206,190,150,.5)';for(const [a,b,c] of [[-7,-5,6],[8,4,4.500],[-3,9,3.500]]){x.beginPath();x.arc(LW*.49+a,LH*.16+b,c,0,7);x.fill()}}
  else{const X=p===1?LW*.52:ttX()+(p?150:-150),Y=p===1?LH*.06:LH*.6,R=p===1?LH*.5:LH*.62,a=x.createRadialGradient(X,Y,10,X,Y,R);a.addColorStop(0,p===1?'rgba(255,255,240,.6)':'rgba(255,238,190,.95)');a.addColorStop(.3,p===1?'rgba(255,255,240,.2)':'rgba(255,214,150,.42)');a.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=a;x.fillRect(0,0,LW,LH)}
  // 高い空の、うすい筋雲
  for(let i=0;i<9;i++){const X=r()*LW,Y=26+r()*LH*.3,w=90+r()*260;x.strokeStyle=`rgba(255,252,244,${(p===3?.08:.2)+r()*.14})`;x.lineWidth=2+r()*5;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+w*.5,Y-9-r()*10,X+w,Y+r()*8-4);x.stroke()}})}
// 山の絵。画面より広くかいて、山頂が ttX() の所へ来るように、ずらして置く（vwLater で少しずつかく）
function*ttView(i,p){const [k,mon,sy,fov]=TTM[i],W=Math.round(Math.max(LW-ttX(),ttX())*2*KS),H=Math.round(LH*KS),m=wM(k),v=yield*mtViewG(k,Object.assign({w:W,h:H,mon,sy,fov,mist:0,fine:1,fc:p===3?[70,92,134]:p===1?[200,221,233]:[236,190,170]},vwBest(k,m.va,W/H,sy))),c=mpCv(W,H),x=c.getContext('2d'),q=TTS[p],l=x.createLinearGradient(0,H*sy,0,H*.86);x.drawImage(v,0,0);x.globalCompositeOperation='source-atop';l.addColorStop(0,q.m[0]);l.addColorStop(1,q.m[1]);x.fillStyle=l;x.fillRect(0,0,W,H);return c}
// 雲海：円をつなげた形。P のはばでくり返す。s＝手前ほど大きい（1〜3の3枚）
function ttCloud(p,s,h){const q=TTS[p],P=Math.round(LW*1.3),r=rng(7+s*13),n=Math.round(P/(34+s*15)),L=[];for(let i=0;i<n;i++){const R=(20+r()*26)*(.7+s*.42);L.push([i/n*P+r()*20,h*.42+r()*12-R*.18,R])}
  const c=ttCv(P,h,x=>{const each=f=>{for(const [X,Y,R] of L)for(const o of [-P,0,P])if(X+o>-R-9&&X+o<P+R+9)f(X+o,Y,R)};x.fillStyle=p===3?'rgba(18,26,52,.6)':'rgba(48,54,76,.5)';each((X,Y,R)=>{x.beginPath();x.arc(X,Y,R+1.5,0,7);x.fill()});
    const l=x.createLinearGradient(0,h*.1,0,h*.95);l.addColorStop(0,q.c[0]);l.addColorStop(.45,q.c[0]);l.addColorStop(1,q.c[1]);x.fillStyle=l;each((X,Y,R)=>{x.beginPath();x.arc(X,Y,R,0,7);x.fill()});x.fillRect(0,h*.44,P,h);
    // ふくらみのかげ（2段目）
    x.fillStyle=q.c[1];x.globalAlpha=.42;L.forEach(([X,Y,R],i)=>{if(i%2)return;for(const o of [-P,0,P]){x.beginPath();x.arc(X+o+R*.5,Y+R*1.05,R*.86,0,7);x.fill()}});x.globalAlpha=1;x.fillStyle=q.c[1];x.globalAlpha=.55;x.fillRect(0,h*.86,P,h);x.globalAlpha=1});return{c,P,h}}
// 手前の岩尾根（登山口）と、道しるべの柱
const ttY=x=>{const e=LW*(LW<1200?.44:.5);return 640-34*Math.exp(-Math.pow((x-e*.72)/150,2))+Math.sin(x*.031)*4+Math.sin(x*.013+2)*7+Math.max(0,x-e)*.62};
const ttPost=()=>LW<1200?116:136,ttMan=()=>LW*(LW<1200?.325:.36);
function ttFore(p){const e=LW*.66;return ttCv(LW,LH,x=>{const G0=G,r=rng(19);G=x;const top=[];for(let X=-20;X<=e+90;X+=14)top.push([X,ttY(X)+(r()-.5)*3.500]);
  const body=(d,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(-20,LH+20);top.forEach((q,i)=>x.lineTo(q[0],q[1]+d+(d?Math.sin(i*1.7)*d*.16:0)));x.lineTo(e+90,LH+20);x.fill()};
  // 柱（岩のうしろに立つ）
  const px=ttPost(),py=ttY(px)+16;x.fillStyle='#7a5232';x.strokeStyle=FI;x.lineWidth=2.6;x.beginPath();x.roundRect(px-10,212,20,py-212,5);x.fill();x.stroke();x.fillStyle='rgba(40,22,10,.3)';x.fillRect(px+2,215,6,py-218);x.strokeStyle='rgba(40,22,10,.45)';x.lineWidth=1.3;for(let i=0;i<7;i++){const Y=226+i*56;x.beginPath();x.moveTo(px-5,Y);x.quadraticCurveTo(px-3,Y+16,px-6,Y+34);x.stroke()}
  body(0,'#a89c88');body(9,'#8b7d6a');body(40,'#6d6052');body(74,'#574c42');
  // 岩の面
  for(let i=0;i<34;i++){const X=r()*e,Y=ttY(X)+16+r()*70,s=9+r()*18;x.fillStyle=i%3?'rgba(214,202,180,.28)':'rgba(30,24,20,.2)';x.beginPath();x.moveTo(X-s,Y+s*.3);x.lineTo(X-s*.2,Y-s*.4);x.lineTo(X+s,Y-s*.1);x.lineTo(X+s*.4,Y+s*.5);x.closePath();x.fill()}
  x.strokeStyle='rgba(28,24,22,.55)';x.lineWidth=1.6;for(let i=0;i<12;i++){const X=30+i*e/12+r()*18,Y=ttY(X)+6;x.beginPath();x.moveTo(X,Y);x.lineTo(X-6+r()*12,Y+18+r()*10);x.lineTo(X-14+r()*26,Y+38+r()*24);x.stroke()}
  x.strokeStyle=FI;x.lineWidth=3;x.beginPath();top.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();
  // 草・花・ケルン
  for(let i=0;i<30;i++){const X=r()*e*.94,Y=ttY(X)+1;x.strokeStyle=i%3?'#6f8f45':'#8aa552';x.lineWidth=2.1;for(let j=-1;j<2;j++){x.beginPath();x.moveTo(X+j*2.4,Y);x.quadraticCurveTo(X+j*4,Y-6,X+j*6.5,Y-9-r()*6);x.stroke()}}
  flFlower(ttPost()+66,ttY(ttPost()+66)+1,23,1);flFlower(ttMan()-74,ttY(ttMan()-74)+1,20,0);flFlower(ttMan()+66,ttY(ttMan()+66)+1,21,3);flCairn(ttMan()+112,ttY(ttMan()+112)+3,42,3);
  // 柱の根もとの石
  for(const [a,b,s] of [[-19,5,15],[17,7,17],[2,11,20]]){x.fillStyle='#b3a893';x.strokeStyle=FI;x.lineWidth=2;x.beginPath();x.ellipse(px+a,ttY(px)+b,s,s*.62,a*.01,0,7);x.fill();x.stroke()}
  x.globalCompositeOperation='source-atop';x.fillStyle=TTS[p].g;x.fillRect(0,0,LW,LH);G=G0})}
function ttDraw(){const p=ttPh(),K=[TTL.i,p,LW,KS.toFixed(2)].join(),sv=G,sT=T;if(TTL.K!==K){Object.assign(TTL,{K,p,sky:ttSky(p),cl:[ttCloud(p,1,150),ttCloud(p,2,190),ttCloud(p,3,200)],fg:ttFore(p),v:null});setTimeout(()=>{if(TTL.K===K&&!S)vwLater(ttView(TTL.i,p),v=>{if(TTL.K!==K||S)return;TTL.v=v;TTL.t0=HOME.t})},40)}
  G=g;T=HOME.t;try{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(TTL.sky,0,0,cv.width,cv.height);
    // 山は、もやが晴れるように、すっと出る
    if(TTL.v){g.globalAlpha=wCl((HOME.t-TTL.t0)/.7,0,1);g.drawImage(TTL.v,Math.round(ttX()*KS-TTL.v.width/2),0);g.globalAlpha=1}
    const band=(q,y,v)=>{const w=q.P*KS,o=((HOME.t*v*KS)%w+w)%w;for(let X=-o;X<cv.width;X+=w)g.drawImage(q.c,Math.round(X),Math.round(y*KS))};band(TTL.cl[0],LH*.655,3.2);band(TTL.cl[1],LH*.745,6.5);band(TTL.cl[2],LH*.85,10);
    g.drawImage(TTL.fg,0,0,cv.width,cv.height);g.setTransform(KS,0,0,KS,0,0);
    // 山を見る登山者（リュックのリボンが風になびく）
    if(ready()){const X=ttMan(),Y=ttY(X)+3,h=LW<1200?168:188;g.save();dhRibW(X-h*.155,Y-h*.45,24,.62+Math.sin(HOME.t*.9)*.18,'#e2452a');g.restore();bdFigure(g,X,Y,h,'look',HOME.t,{hand:'pole'})}
    if(p>1){g.save();g.globalCompositeOperation='multiply';g.fillStyle=p===3?'rgba(120,136,190,.35)':'rgba(236,190,190,.3)';g.restore()}
  }catch(e){console.warn(e)}finally{G=sv;T=sT}}
/* ---- 画面 ---- */
// 見えている山の名前と、見ている方角（北から見た姿、など）
function ttCap(i){const m=wM(TTM[i][0]),b=vwBest(m.k,m.va,Math.max(LW-ttX(),ttX())*2/LH,TTM[i][2]);return `<b>${m.name}</b> ${pnN(m.h)}m<small>（${m.area}）　${wDir8((b.az+180)%360)}から見た姿です</small>`}
function showSelect(){stopLoop();S=null;hidePads();pnStop();scrCut(420);TTL.i=ttNext();homeStart({ttl:1});const o=INIT.open||{ok:true},M=INIT.mountains,done=M.filter(m=>m.best&&m.best.summit).length,first=!lsGet(PRACKEY),n=logSc();
  ui.innerHTML=`<div class="scr sel">
    <div class="ttl"><h1>トレイルランナー</h1><p>地形図と天気を読んで、世界の山に登ります</p></div>
    <nav class="sgn"><button id="prac" class="b ${first?'main':''}">${uic('flag')}<span>練習の山<small>問題なし・3分ほど</small></span></button><button class="b" id="tlog">${uic('book')}<span>登山の記録帳<small><i>${rankOf(n).n}・</i>七大陸最高峰 ${logSev()}／7</small></span></button><button class="b" data-help>${uic('help')}<span>操作のしかた</span></button><button class="b" data-set>${uic('gear')}<span>設定</span></button></nav>
    <p class="tcap" id="tcap">${ttCap(TTL.i)}</p>
    <section class="nbk tnb"><header><h2>単元をえらぶ</h2>${M.length?`<span>${uic('flag',19)}登頂した単元<em><b>${done}</b>／${M.length}</em></span>`:''}</header>
    ${INIT.me.teacher?`<p class="note sm"><b>先生のためしです。</b>記録とポイントは残りません。</p>`:''}${o.ok?'':`<p class="note sm warn"><b>${esc(o.msg)}</b></p>`}
    ${M.length?'<p class="lead">えらんだ単元の問題が出ます。山と道は、次の画面でえらびます。</p>':`<div class="note"><b>いま登れる単元はありません。</b><br>登れるのは、単元の最後の授業が始まった単元と、自分が登頂した単元です。その単元の問題を先生が確かめ終わると、ここに出ます。</div>`}
    <div class="tul">${M.map((m,i)=>{const lv=Math.max(1,Math.min(5,Math.round(+m.level||3))),d=m.best&&m.best.summit;return `<article class="tuc${d?' done':''}"><span class="tsm" aria-hidden="true">${d?'登頂':uic('mt',26)}</span><div class="n"><b>${esc(m.name)}</b><span class="meta">${esc(m.field)}・${esc(m.nen)}年<i${d?' class="on"':''}>${d?`登頂 ${esc(m.best.at)}`:'まだ登頂していません'}${m.best&&m.best.plays?`・${m.best.plays}回挑戦`:''}</i></span><span class="meta">${R.chooseLevel?'おすすめ':'先生が決めた'} レベル${lv}${pips(lv)}</span></div>
      <div class="bt"><button class="b main" data-i="${i}" ${i?'':'data-af'} ${o.ok?'':'disabled'}>${uic('user')}一人で登る</button><button class="b" data-v="${i}" ${o.ok&&R.firebase?'':'disabled'} ${R.firebase?'':'data-tip="2〜4人の対戦です。ソーシャルトレイルの設定に、Firebase のアドレスを入れると使えます。"'}>${uic('users')}みんなで登る</button></div></article>`}).join('')}</div>
    ${LIVE?'':`<details class="dev"><summary>試作の切りかえ（つながっていないときだけ出ます）</summary><div class="row small">姿：${SAMPLES.map((x,i)=>`<button data-sm="${i}" class="b s ${MOCKOPT.sample===i?'on':''}">${'ABC'[i]}</button>`).join('')}<button data-sm="9" class="b s ${MOCKOPT.sample===9?'on':''}">数字から</button>　血の表現：<button data-bl="1" class="b s ${MOCKOPT.blood?'on':''}">あり</button><button data-bl="0" class="b s ${MOCKOPT.blood?'':'on'}">なし</button>　<button data-cl class="b s">${MOCKOPT.closed?'遊べない時間（ためし中）':'遊べない時間をためす'}</button><button data-te class="b s">${MOCKOPT.teacher?'先生として（ためし中）':'先生として開く'}</button></div></details>`}
    </section><footer class="kf">${INM.touch?'':keyHint(['← ↑ ↓ →','えらぶ'],['Enter','決める'])}<span class="crd">標識の絵記号：game-icons.net（CC BY 3.0）、Material Design Icons（Apache License 2.0）</span></footer></div>`;
  wireTop();
  ui.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const m=M[+b.dataset.i];askPractice(()=>planOpen(m))});ui.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const m=M[+b.dataset.v];askPractice(()=>vsLobby(m))});$('#prac').onclick=startPractice;$('#tlog').onclick=()=>logOpen(null,()=>{pnStop();showSelect()});
  ui.querySelectorAll('[data-sm]').forEach(b=>b.onclick=()=>{MOCKOPT.sample=+b.dataset.sm;boot()});ui.querySelectorAll('[data-bl]').forEach(b=>b.onclick=()=>{MOCKOPT.blood=b.dataset.bl==='1';boot()});
  const cl=ui.querySelector('[data-cl]');if(cl)cl.onclick=()=>{MOCKOPT.closed=!MOCKOPT.closed;boot()};const te=ui.querySelector('[data-te]');if(te)te.onclick=()=>{MOCKOPT.teacher=!MOCKOPT.teacher;boot()}}
