/* ===== 画面の大きさ・設定・背景・キーでの操作 =====
   画面は窓いっぱいに出す。絵（#cv）は窓の細かさでかき、文字やボタン（#lay）は高さ 720 の大きさで組んでから窓に合わせて拡大・縮小する。
   だから、どの大きさの画面でも、絵とボタンの位置がずれず、画面の外にはみ出さない */
/* ---- 遊ぶ人の設定（端末に覚える） ---- */
const OPT=Object.assign({q:'auto',shake:1,flash:1,aq:1,hud:'world'},(()=>{try{return JSON.parse(localStorage.getItem('tr_opt')||'{}')||{}}catch(e){return{}}})());
try{if(!localStorage.getItem('tr_opt')&&matchMedia('(prefers-reduced-motion:reduce)').matches){OPT.shake=0;OPT.flash=0}}catch(e){}
function optSet(k,v){OPT[k]=v;try{localStorage.setItem('tr_opt',JSON.stringify(OPT))}catch(e){}if(k==='q'){OPT.aq=1;STG.n=STG.acc=0;stageFit()}}
/* ---- 窓に合わせる ---- */
// STG.k＝#lay の拡大率　OPT.aq＝自動で下げた絵の細かさ（1＝窓の細かさ）
let PLNON=0;   // 1＝作戦の画面（src/t5_plan.js）を読み終えた
const STG={k:1,w:0,h:0,n:0,acc:0,last:0,min:1.5,max:2.4};
function stageFit(){const yg=document.getElementById('yg'),wr=$('#wrap'),ly=$('#lay');if(!yg||!wr)return;const od=wr.style.display;wr.style.display='none';let W=yg.clientWidth||innerWidth,H=yg.clientHeight;wr.style.display=od;
  const top=Math.max(0,yg.getBoundingClientRect().top);if(H<240)H=innerHeight-top;H=Math.max(200,Math.min(H,innerHeight));
  let w=W,h=H;if(w/h<STG.min)h=Math.round(w/STG.min);if(w/h>STG.max)w=Math.round(h*STG.max);
  STG.w=w;STG.h=h;STG.k=h/LH;LW=Math.round(LH*w/h);wr.style.width=w+'px';wr.style.height=h+'px';ly.style.width=LW+'px';ly.classList.toggle('nar',LW<1200);ly.style.transform=`scale(${STG.k})`;
  const d=Math.min(1.5,window.devicePixelRatio||1),q=OPT.q==='high'?d:OPT.q==='low'?.62:d*OPT.aq,ch=Math.max(400,Math.min(1080,Math.round(h*q))),cw=Math.round(ch*LW/LH);
  const ch0=cv.width!==cw||cv.height!==ch;if(ch0){cv.width=cw;cv.height=ch}KS=ch/LH;if(ch0&&S&&S.paused){try{draw()}catch(e){}}if(typeof homeDraw==='function'&&!S&&!(PLNON&&pnFit()))homeDraw()}
// 重い端末では、絵の細かさを自動で下げる（文字とボタンは下げない）。大きさを変えると絵が消えるので、毎こまの絵をかく前に呼ぶ
function stageMeasure(now){const d=now-STG.last;STG.last=now;if(OPT.q!=='auto'||!S||S.state!=='run'||d>200||d<=0)return;STG.acc+=d;if(++STG.n<45)return;const a=STG.acc/STG.n;STG.n=STG.acc=0;
  if(a>25&&OPT.aq>.55){OPT.aq=Math.max(.55,OPT.aq*(a>45?.7:.84));optSet('aq',OPT.aq);stageFit()}}
addEventListener('resize',stageFit);document.addEventListener('fullscreenchange',()=>setTimeout(stageFit,60));
try{new ResizeObserver(()=>stageFit()).observe(document.getElementById('yg').parentNode)}catch(e){}
function fullToggle(){const e=document.getElementById('yg');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(e.requestFullscreen)e.requestFullscreen().catch(()=>{})}
/* ---- メニューの背景：朝の山と、道の上に立つ自分の登山者 ---- */
const HOMEC={seed:'home',H:3000,snow:0,lv:1};let HOME={raf:0,mode:'idle',t:0,eq:null};
const homeY=x=>598+Math.sin(x*.006+.6)*16+Math.sin(x*.021)*5;
function homeDraw(){if(S)return;if(HOME.ttl){ttDraw();return}G=g;const c0=C,l0=LV,x0=cam.x,y0=cam.y,z0=Z,t0=T;C=HOMEC;LV=LEVELS[0];cam.x=HOME.t*5+400;cam.y=-260;Z=1;T=HOME.t;try{
  flatBg();G.setTransform(KS,0,0,KS,0,0);G.lineJoin='round';G.lineCap='round';
  const top=[];for(let x=-20;x<=LW+20;x+=16)top.push([x,homeY(x)]);
  for(const [x,h,v] of [[36,190,1],[430,150,3],[LW-300,170,7],[LW-90,240,9],[LW-190,140,12]])flPine(x,homeY(x)+6,h,v);
  const fill=(d,c)=>{G.fillStyle=c;G.beginPath();G.moveTo(-20,LH+20);top.forEach((q,i)=>G.lineTo(q[0],q[1]+d+(d>20?Math.sin(q[0]*.05)*6:0)));G.lineTo(LW+20,LH+20);G.fill()};
  fill(0,'#74a84a');fill(16,'#8a6238');fill(62,'#6b4a2b');G.fillStyle='#5b8636';for(let x=-10;x<LW+20;x+=22){const y=homeY(x)+15;G.beginPath();G.moveTo(x-12,y-1);G.quadraticCurveTo(x,y+11,x+12,y-1);G.fill()}
  for(let i=0;i<34;i++){const x=(i*137.7)%LW,y=homeY(x)+36+(i*53)%70,w=6+(i*7)%12;G.fillStyle=i%2?'#a58252':'#4f3620';G.beginPath();G.ellipse(x,y,w,w*.55,.2,0,7);G.fill()}
  G.strokeStyle=FI;G.lineWidth=2.6;G.beginPath();top.forEach((q,i)=>i?G.lineTo(q[0],q[1]):G.moveTo(q[0],q[1]));G.stroke();
  flFlower(90,homeY(90),26,1);flFlower(520,homeY(520),24,2);flCairn(LW-420,homeY(LW-420)+2,40,3);
  if(ready())bdFigure(g,HOME.x||252,homeY(HOME.x||252)+4,HOME.h||262,HOME.mode,HOME.t,HOME.eq)}catch(e){console.warn(e)}finally{C=c0;LV=l0;cam.x=x0;cam.y=y0;Z=z0;T=t0}}
function homeStart(o){HOME=Object.assign({raf:HOME.raf,mode:'idle',t:HOME.t,eq:{hand:'pole'},x:252,h:262},o||{});cancelAnimationFrame(HOME.raf);let l=0;const f=now=>{if(S){HOME.raf=0;return}HOME.raf=requestAnimationFrame(f);if(now-l<45)return;HOME.t+=Math.min(.1,l?(now-l)/1000:.05);l=now;homeDraw();figTick(now)};homeDraw();HOME.raf=requestAnimationFrame(f)}
function drawBackdrop(){homeStart()}
// 画面の中の登山者の絵（<canvas data-fig="walk">）。動きを少しずつ進める。持ち物の画面の体の絵（data-fig="me"）は、いまの装備を着せる
let figL=0;function figTick(now){if(now-figL<50)return;figL=now;const L=document.querySelectorAll('#lay canvas[data-fig]');if(!L.length)return;for(const c of L){const x=c.getContext('2d'),k=c.width/c.clientWidth||2,m=c.dataset.fig,W1=c.width,H1=c.height;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W1,H1);
  const h=H1*(+c.dataset.h||.86);bdFigure(x,W1/2,H1*(+c.dataset.y||.95),h,m==='me'?'front':m,now/1000+(+c.dataset.o||0),m==='me'?invFigEq():c.dataset.eq?JSON.parse(c.dataset.eq):{})}}
function invFigEq(){const e=INV.eq,has=k=>Object.keys(e).some(s=>e[s]&&e[s].k===k);return{hand:e.hand&&e.hand.k,feet:has('cramp')?'cramp':'',oxy:has('oxy'),lamp:has('lamp'),rain:has('rain')}}
/* ---- 絵記号（線の絵） ---- */
const ICP={boot:'M7.500 3.500v8L5 15v4.500h15.500V17c0-2.500-5.500-2.500-7-5.500V3.500zM5 16.500h9M9.500 7h2M9.500 9.500h2',back:'M15 5l-7 7 7 7',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',gear:'M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1',help:'M9 9a3 3 0 115 2.2c-1.3 1-2 1.6-2 3.1M12 18.2v.3',
  snd:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11',mute:'M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5',full:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',flag:'M6 21V4l12 4-12 4.5',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.6-4 3.6-6 7.5-6s6.900 2 7.500 6',users:'M9 11.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 19.500c.5-3.500 3-5.300 6.500-5.300s6 1.800 6.500 5.300M16 5a3.300 3.300 0 010 6.300M18 14.500c2 .7 3.200 2.300 3.500 4.500',
  clock:'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500V12l3.200 2',check:'M5 12.500l4.500 4.500L19 7.500',x:'M6 6l12 12M18 6L6 18',mt:'M2.500 19.500L9.500 7l4 7 2.500-4 5.500 9.500zM7.300 11l2.200 1.600L11.600 11',wind:'M3 9h10.500a2.700 2.700 0 10-2.600-3.500M3 13h15a2.700 2.700 0 11-2.600 3.500M3 17h7',rain:'M7 14a4 4 0 01.4-8 5 5 0 019.400 1.500A3.300 3.300 0 0117 14zM8 17l-1 3M12.500 17l-1 3M17 17l-1 3',
  snow:'M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2',sun:'M12 7.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19',cloud:'M7 18a4.200 4.200 0 01.4-8.400 5.500 5.500 0 0110.600 1.600A3.500 3.500 0 0117.500 18z',
  house:'M3.500 11.500L12 4.500l8.500 7M6 10v9.500h12V10M10 19.500v-5h4v5',river:'M3 8c3-3 6 3 9 0s6 3 9 0M3 13c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0',wall:'M6 21L8 3h8l2 18M10 8h1.500M13 12h1.500M9.500 16H11',slab:'M6 21L8 3h8l2 18M12 3v13M12 16a2 2 0 102 2',gap:'M2 9h6l1 12M22 9h-6l-1 12M9.500 5q2.500-3 5 0M14.500 5V2.500M14.500 5H12',ice:'M3 19L21 9M7 13l-1.500-4M12 11l-1-5M17 8l-.5-4M21 9v10H3',crev:'M2 8h5l3 13 2-13M12 8l1 7 3-7h6',log:'M4 10h13a3 4 0 010 8H4a3 4 0 010-8zM17 10a3 4 0 000 8',
  star:'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z',box:'M4 7.500h16v12H4zM4 11.500h16M9 7.500v12M15 7.500v12',lost:'M9 4h6v3l1.500 2v11h-9V9L9 7zM7.500 13h9',again:'M19.500 8A8.500 8.500 0 104 14.500M20 3.500V8.500h-5',book:'M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500V20',down:'M12 4v14M6 12.500l6 6 6-6',pack:'M6 10a6 6 0 0112 0v10H6zM9 14h6v4H9zM9.500 4.500a2.500 2.500 0 015 0',warn:'M12 4L2.500 20h19zM12 10v5M12 17.300v.4',pts:'M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM12 7.500l1.300 2.800 3 .4-2.200 2.100.5 3-2.600-1.500-2.600 1.500.5-3-2.200-2.100 3-.4z',bolt:'M13 2.500L5 13.500h6l-1 8 8-11h-6z'};
const uic=(k,s)=>`<svg class="uic" viewBox="0 0 24 24" ${s?`style="width:${s}px;height:${s}px"`:''} aria-hidden="true"><path d="${ICP[k]||''}"/></svg>`;
const ukey=k=>`<kbd>${k}</kbd>`;
const WXIC=['sun','cloud','rain','wind','snow'],wxIc=lv=>WXIC[Math.max(1,Math.min(5,lv))-1];
/* ---- キーボードだけで、どの画面も動かせるようにする：矢印＝ボタンを選ぶ　Enter＝決める　Esc＝もどる（[data-esc] を押す） ---- */
function navRoot(){const L=[...document.querySelectorAll('#lay .modal,#lay .invov')].filter(e=>e.offsetParent);return L[L.length-1]||(ui.firstElementChild?ui:null)}
const navList=r=>[...r.querySelectorAll('button:not(:disabled):not([hidden]),[tabindex="0"]')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden');
function navMove(dx,dy){const r=navRoot();if(!r)return false;const L=navList(r);if(!L.length)return false;const a=document.activeElement;if(!L.includes(a)){(L.find(b=>b.matches('[data-af],.main,.on'))||L[0]).focus();return true}
  const c=q=>{const b=q.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2,b]},[ax,ay,A]=c(a);let best=null,bs=1e9;for(const b of L){if(b===a)continue;const [x,y,B]=c(b);
    const f=dx?(dx>0?B.left-A.right:A.left-B.right):(dy>0?B.top-A.bottom:A.top-B.bottom);if(f<-6)continue;const ov=dx?Math.max(0,Math.max(A.top,B.top)-Math.min(A.bottom,B.bottom)):Math.max(0,Math.max(A.left,B.left)-Math.min(A.right,B.right));
    const sc=Math.max(0,f)+ov*2.4+(dx?Math.abs(y-ay)*.25:Math.abs(x-ax)*.12);if(sc<bs){bs=sc;best=b}}
  if(best){best.focus();best.scrollIntoView({block:'nearest'})}return true}
addEventListener('keydown',e=>{const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.code];
  if(e.code==='Escape'){if(S&&S.bag){S.bag=false;e.preventDefault();return}if(S&&S.state==='run'&&dhOn()&&DV.map&&!navRoot()){mapToggle();e.preventDefault();return}const r=navRoot(),b=r&&r.querySelector('[data-esc]');if(b){e.preventDefault();b.click()}else if(!r&&S&&canControl()){e.preventDefault();pauseOpen()}return}
  if(S&&S.bag&&D)return;const r=navRoot();if(!r)return;
  // 問題のカード：走っていたときのキーで、まちがって答えないようにする（はじめの .5 秒と、スペースは受けつけない）
  if(S&&(S.state==='quiz'||S.state==='hut')){if(e.code==='Space'){e.preventDefault();return}if((D||e.code==='Enter')&&(e.repeat||performance.now()-(navRoot.t||0)<500)){e.preventDefault();return}}
  // まだ何も選んでいないときの Enter は、おすすめのボタン（[data-af]）を押す
  if(e.code==='Enter'&&!e.repeat&&!e.isComposing&&!navList(r).includes(document.activeElement)&&!/INPUT|TEXTAREA|SELECT|SUMMARY/.test((document.activeElement||{}).tagName||'')){const b=r.querySelector('[data-af]:not(:disabled)');if(b&&b.offsetParent){e.preventDefault();b.click()}return}
  if(D&&navMove(D[0],D[1]))e.preventDefault()});
addEventListener('keyup',e=>{if(e.code==='Space'&&S&&S.state==='quiz')e.preventDefault()});
/* ---- ボタンの音と、画面の切りかえ ---- */
// 主のボタン（.main）はカラビナの音、ほかは木をたたく音。登っている間の指のボタン（.pad）では鳴らさない
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#lay button');if(b&&!b.closest('.pad'))sndSyn(b.matches('.main,.wpin')?'go':'tap',.8)},true);
// 画面を切りかえたとき、暗い所から明るくする（ms＝明るくなりきるまでの時間）
function scrCut(ms){const L=$('#lay'),o=L.querySelector('.cut');if(o)o.remove();const d=document.createElement('div');d.className='cut';d.style.animationDuration=(ms||260)+'ms';d.onanimationend=()=>d.remove();L.appendChild(d)}
/* ---- 説明の札：data-tip のついた物に、マウスを置く・指でふれる・キーで選ぶと出る ---- */
let TIPE=null;function tipShow(t){if(!TIPE){TIPE=document.createElement('div');TIPE.className='tip2';TIPE.setAttribute('role','tooltip')}const L=$('#lay');L.appendChild(TIPE);TIPE.innerHTML=esc(t.dataset.tip).replace(/\n/g,'<br>');const a=t.getBoundingClientRect(),b=L.getBoundingClientRect(),k=STG.k,w=TIPE.offsetWidth,h=TIPE.offsetHeight,x=(a.left-b.left)/k+a.width/k/2-w/2,up=(a.top-b.top)/k-h-10;
  TIPE.style.left=Math.max(8,Math.min(LW-w-8,x))+'px';TIPE.style.top=(up>4?up:(a.bottom-b.top)/k+10)+'px'}
function tipHide(){if(TIPE)TIPE.remove()}
document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('#lay [data-tip]');if(t)tipShow(t);else tipHide()});document.addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('#lay [data-tip]');if(t&&t.matches(':focus-visible'))tipShow(t);else tipHide()});document.addEventListener('pointerdown',e=>{if(!(e.target.closest&&e.target.closest('[data-tip]')))tipHide()});
/* ---- 案内の文のキーの名前を、指で遊ぶときは画面のボタンの名前にかえる ---- */
const TCHN=['ロープ','ピッケル','ストック','アイゼン','酸素','ライト','雨具','食料'];
const TCHT=[[/E キーを押すと（画面の「雪をぬぐう」を押しても）/g,'画面の「雪をぬぐう」を押すと'],[/左手（F）と右手（J）/g,'「左手」と「右手」'],[/F・J/g,'「左手」「右手」'],[/そばで F を/g,'そばで「拾う」を'],[/([1-8]) キーを押して/g,(m,n)=>`下のベルトの「${TCHN[n-1]}」をさわって`],[/([1-8]) キーで/g,(m,n)=>`下のベルトの「${TCHN[n-1]}」をさわって、`],[/（[1-8] キー）/g,''],[/（スペース）/g,'（「ジャンプ」）'],[/スペース(キー)?/g,'「ジャンプ」'],[/Shift( キー)?/g,'「ダッシュ」'],[/↓ で岩に体をよせ/g,'「身をよせる」で岩に体をよせ'],[/↓/g,'「しゃがむ」'],[/← →/g,'◀ ▶'],[/→ を押/g,'▶ を押'],[/← を押/g,'◀ を押'],[/I で/g,'「リュック」で'],[/I キー/g,'「リュック」'],[/をクリック(（タップ）)?/g,'をタップ'],[/（Q）/g,''],[/Q か、/g,'地図をさわるか、'],[/Q キー(で|を)/g,(m,p)=>'下のベルトの「地図」'+p]];
function tchTx(h){if(INM.touch)for(const [a,b] of TCHT)h=h.replace(a,b);return h}
/* ---- 指で遊ぶときのボタン：いま使えるものだけを出す ---- */
// D のボタンは、道では「しゃがむ」（強い風・雷）、岩壁では「支点」、落石のときは「身をよせる」になる
let PADK='';function padTick(){const mb=$('#hbMenu'),mh=!(canControl()||S&&S.paused);if(mb.hidden!==mh)mb.hidden=mh;
  const on=INM.touch&&canControl()&&!S.bag&&!(dhOn()&&DV.map),hand=on&&(S.mode==='climb'||S.mode==='rope'||S.mode==='trav'),walk=on&&S.mode==='walk',al=NV&&S&&S.al||null,
    br=!on?'':walk?(S.gustW||S.burst||al&&al.bo.ev||Math.abs(WIND.v)>.72&&(PL[S.plat]||{}).exposed?'しゃがむ':''):al&&al.rk.ev&&(S.mode==='climb'||S.mode==='rope')?'身を<br>よせる':al&&S.mode==='climb'&&S.pit>0?`支点<br>×${S.pit}`:'',
    hot=br&&al&&(walk?al.bo.ev||S.gustW||S.burst:al.rk.ev),dim=br&&!hot&&!walk&&!S.pitOK&&!(S.pitT>0),pk=walk&&!!S.lostNear&&!S.pick,wp=on&&LV.blizzard&&SNOWS.cov>SCR.show*.7,dh=dhOn()&&!VS,k=[on,hand,walk,pk,wp,dh,!!hot,!!dim].map(Number).join('')+br;
  if(k===PADK)return;PADK=k;$('#lay').classList.toggle('dh',dh);$('#padL').hidden=!walk;$('#padR').hidden=!on;const s=(q,v)=>document.querySelectorAll('#padR '+q).forEach(b=>b.hidden=!v);s('.p-walk',walk);s('.p-hand',hand);$('#padR').classList.toggle('hands',hand);s('.p-brace',!!br);s('.p-pick',hand||pk);s('.p-wipe',wp);const p=$('#padR .p-pick'),q=$('#padR .p-brace');p.textContent=pk?'拾う':'左手';if(br)q.innerHTML=br;q.classList.toggle('hot',!!hot);q.classList.toggle('dim',!!dim);if(!br)KEY.D=0;if(!walk)KEY.L=KEY.R=KEY.S=0}
function showPads(){PADK='';$('#hbMenu').hidden=false;padTick()}
function hidePads(){PADK='';$('#padL').hidden=$('#padR').hidden=true;$('#hbMenu').hidden=true}
$('#hbMenu').innerHTML=uic('pause',24);$('#hbMenu').onclick=()=>{if(canControl())pauseOpen()};
const fxTick=dt=>physStep(dt,true);   // 登頂・滑落のあと：体は止めて、砂ぼこりやカメラだけを進める
stageFit();
