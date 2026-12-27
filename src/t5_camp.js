/* ===== 世界の山の、山小屋とキャンプ =====
   入り口の前で止まると開く。中の机に地形図と手帳を広げ、ここから先をどう登るかを決めなおす。
   ① 問題に答える：食料・酸素・お守り・くわしい天気から1つもらえる（1回の登山で、多くて CPS.qmax か所）
   ② 1時間休む：時計が進むかわりに、スタミナと体のあたたかさがもどり、うすい空気になれる
   ③ 道をえらび直す：ここから先の道が分かれているとき、別の道に変えられる（みんなで登るときは変えられない）
   ④ 引き返す：登頂はできないが、拾った物・届けた物は失わずに、無事に下山する
   地図・時間の図・見た目は、作戦の机（t5_plan.js）と同じ物を使う（PLN.camp があるときは、山小屋の中）。 */
const CPS={
 rest:1,     // 「休む」1回で進む時間（時間）
 acc:.5,     // 1回休むと、いまの高さへのなれが、のこりの何割進むか（ゲームの数。本当の高地順応は、何日もかけて行う）
 warm:55,    // 1回休むともどる、体のあたたかさ
 qmax:4};    // 問題を出してくれる山小屋・キャンプの数（多くて）
let CP=null;
// ここから先の道：いままで通った点が同じ道すじ
function cpRts(h){const R=NV.R,i=h.li+2,k=R.p.slice(0,i).join();if(VS)return[R];return wRoutes(NV.m).filter(r=>r===R||r.p.length>i-1&&r.p.slice(0,i).join()===k&&pnOk(NV.m,r.key,NV.P.mon))}
// 机に広げる作戦：いまの時刻に、ちょうどこの小屋にいるように、出発の時刻をずらした物
function cpPlan(){const E=NV,cp=wCpR(E.m,wRoute(E.m,CP.rt)||E.R);let a=0;for(let i=0;i<=CP.h.li;i++)a+=E.R.legs[i].hr*cp;PLN.P=Object.assign({},E.P,{rt:CP.rt,st:E.h-a,off:S.fc?E.off:0});CP.now=E.h}
// 地図は、いまいる所から山頂までが大きく見えるように、せまい所を広げて出す
function cpBox(h){const m=NV.m,G1=NV.G;return as=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const r of CP.rts)r.legs.forEach((L,i)=>{if(i<h.li)return;for(const p of L.line){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}});
  const F=mapBox(m,as),mg=Math.max(5,(c-a)*.2,(d-b)*.2);let w=Math.max(c-a+mg*2,(d-b+mg*2)*as,F.w*.36),h1=w/as;if(w>F.w*.9)return F;return{x:wCl((a+c)/2-w/2,0,Math.max(0,WNX-1-w)),y:wCl((b+d)/2-h1/2,0,Math.max(0,WNY-1-h1)),w,h:h1}}}
function cpOpen(h){const s=S,E=NV;if(!s||s.state!=='run'||!E)return;s.state='hut';s.halt=true;for(const k in KEY)KEY[k]=0;s.bag=false;
  let msg='';if(s.cargo>0){const n=s.cargo,f=Math.min(Math.max(0,HUTC.foodMax-s.food),n*RIV.cargo.food);s.delivered=(s.delivered||0)+n;invCargoOut(n);s.food+=f;msg=`背負ってきた物資を${n}つ、わたしました。${f?`お礼に食料を${f}つもらいました。`:''}`}
  const tr=[];for(let i=0;i<=h.li;i++)for(const p of E.R.legs[i].pts)tr.push([p[0],p[1]]);
  CP={h,msg,tr,rt:E.P.rt,rts:null,rest:null,vk:0};CP.rts=cpRts(h);CP.V=cpBox(h);h.seen=1;PLN.u=s.mtn;PLN.mode='camp';PLN.camp=CP;PLN.hov=null;PLN.pt=null;PLN.gd=0;PLN.step=1;PLN.ly='wind';PLN.A={};cpPlan();PLN.hr=E.h;cpPaint();PLN.fit=LW+'x'+Math.round(KS*100);sndSyn('paper',.5)}
// 問題のあと・休んだあとに、机へもどる
function cpBack(msg){if(!CP)return;CP.msg=msg||'';S.state='hut';cpPlan();cpPaint()}
const cpWx=()=>{const o=NV.off,t=o?`${Math.abs(o)<1?`${Math.round(Math.abs(o)*60)}分`:pnHr(Math.abs(o))}${o>0?'早く':'おそく'}変わります`:'予報のとおりに変わります';return`くわしい天気を聞きました。天気は、${t}。地図と時間の図を直しました。`};
function cpPaint(){const m=NV.m,D=dsLay(),h=CP.h,cm=h.kind==='camp';
  ui.innerHTML=`<div class="scr plan desk camp"><header class="bar1"><h1>${uic(cm?'tent':'house',26)}${h.n}</h1><span class="sub"><b>${pnN(h.h)} m</b>　${m.name}　${NV.R.name}</span><span class="sp"></span><button class="b ic" data-set aria-label="設定">${uic('gear')}<span>設定</span></button><button class="b ic" data-help aria-label="操作のしかた">${uic('help')}<span>操作</span></button></header>
    <div class="lyt" style="left:${D.map.x+8}px;top:${D.map.y-34}px" role="tablist" aria-label="地図に重ねる物">${DLY.map(([k,t,i])=>`<button data-ly="${k}" role="tab">${uic(i,18)}${t}</button>`).join('')}</div>
    <div class="hit" id="mphit" style="left:${D.map.x}px;top:${D.map.y}px;width:${D.map.w}px;height:${D.map.h}px"></div><div class="lgd" id="lgd" style="left:${D.map.x+7}px;top:${D.map.y+7}px"></div>
    <div class="hit tm" id="tmhit" style="left:${D.tm.x}px;top:${D.tm.y}px;width:${D.tm.w}px;height:${D.tm.h}px"></div>
    <section class="nbk cpn" style="left:${D.nx}px;width:${D.nw}px"><div class="nbb" id="nbb"></div><footer><button class="b main" id="hutno" data-af data-esc></button></footer></section></div>`;
  wireTop();ui.querySelectorAll('[data-ly]').forEach(b=>b.onclick=()=>dsLy(b.dataset.ly));$('#hutno').onclick=cpGo;dsHits();dsLy(PLN.ly);cpBook();navRoot.t=performance.now()}
// 手帳の中身：時刻と体のようす、できること
function cpBook(){const el=$('#nbb');if(!el||!CP)return;const s=S,E=NV,m=E.m,h=CP.h,Q=pnQ(),cap=stCap(),rr=E.turn-Q.eta,hi=m.h>NVT.air.z0,ac=Math.round(s.acc/10)*10,a2=Math.round((s.acc+Math.max(0,h.h-s.acc)*CPS.acc)/10)*10,sc=el.scrollTop,busy=!!CP.rest,cm=h.kind==='camp';
  const bar=(ic,t,v,c,x)=>`<div class="cbr">${uic(ic,17)}<span>${t}</span><i><em style="width:${Math.max(3,Math.round(v))}%;background:${c}"></em>${ic==='bolt'&&cap<99?`<u style="left:${cap}%"></u>`:''}</i><b>${x}</b></div>`;
  const nq=h.q&&!h.asked,GN={food:'食料',oxy:'酸素',charm:'お守り',wx:'くわしい天気'};
  el.innerHTML=`<div class="cph"><canvas id="wcc" style="width:104px;height:104px"></canvas><div><small>いまの時刻</small><b id="cpt">${pnH(E.h)}</b><dl class="eta"><div class="${rr<0?'ng':rr<1?'wa':''}"><dt>${uic('flag',16)}山頂に着く見こみ</dt><dd>${pnH(Q.eta)}</dd></div><div class="${rr<0?'ng':rr<1?'wa':''}"><dt>${uic('clock',16)}行動の終わり</dt><dd>${pnH(E.turn)}</dd></div></dl></div></div>
    ${CP.msg?`<p class="cmsg">${CP.msg}</p>`:rr<0?'<p class="cmsg ng">このままでは、暗くなって動けなくなる前に、山頂に着けません。</p>':''}
    <div class="cbs">${bar('bolt','スタミナ',s.stam,s.stam<30?'#c8452c':'#5fa83c',Math.round(s.stam))}${bar('temp','あたたかさ',s.warm,s.warm<38?'#3f7fb6':'#d98a2c',Math.round(s.warm))}${hi?`<div class="cbr">${uic('lung',17)}<span>体がなれた高さ</span><b class="w">${pnN(ac)} m${ac<h.h-60?`<small>（ここは ${pnN(h.h)} m）</small>`:''}</b></div>`:''}</div>
    ${nq?`<button class="cbt" id="hutq" ${busy?'disabled':''}>${ukey(1)}${uic('book',24)}<span><b>問題に答えて、1つもらう</b><small>食料・${hi?'酸素・':''}お守り・くわしい天気から1つ。まちがえても滑落はしません。</small></span></button>`:h.gain?`<p class="cgn">${uic('check',18)}もらった物：${GN[h.gain]||''}</p>`:''}
    <button class="cbt" data-cp="rest" ${busy?'disabled':''}>${ukey(2)}${uic('clock',24)}<span><b>${CPS.rest}時間休む</b><small>スタミナとあたたかさがもどります。${hi&&a2>ac+40?`体が ${pnN(a2)} m の高さになれます。`:''}</small></span></button>
    ${CP.rts.length>1?`<h3>${uic('map',18)}ここから先の道</h3>${CP.rts.map(r=>{const on=r.key===CP.rt,L=r.legs.slice(h.li+1),hr=L.reduce((a,l)=>a+l.hr,0)*wCpR(m,r),lv=wLevel(m,r.key,E.P.mon),to=[...new Set(L.map(l=>l.B.n))].slice(0,3).join(' → ');return`<button class="rtc${on?' on':''}" data-rt="${r.key}" aria-pressed="${on}" ${busy?'disabled':''}><span class="rt1"><b>${to}</b>${pips(lv)}</span><span class="rt2"><span>${uic('clock',15)}${pnHr(hr)}</span>${on?`<span class="rtk">${rtKinds({legs:L},E.m,E.P.mon)}</span>`:''}</span></button>`}).join('')}`:''}
    ${CP.rts.length>1?'':`<h3>${uic('map',18)}ここから先の道</h3><div class="rtk">${rtKinds({legs:E.R.legs.slice(h.li+1)},E.m,E.P.mon)}</div><div class="tip3">${uic('book',20)}<span><b>${cm?'キャンプの仲間':'山小屋の人'}のことば</b>${cpTip(Q)}</span></div>`}
    ${VS?'':`<button class="cbt sm" data-cp="back" ${busy?'disabled':''}>${ukey(3)}${uic('again',20)}<span><b>ここで引き返す</b><small>無事に下山します。拾った物は失いません。</small></span></button>`}`;
  const go=$('#hutno');if(go){go.disabled=busy;go.innerHTML=busy?'休んでいます…':CP.rt!==E.P.rt?`${uic('flag')}この道に変えて出発する`:`${uic('flag')}出発する`}
  const c=$('#wcc'),d=KS*1.4;c.width=c.height=104*d;const x=c.getContext('2d');x.scale(d,d);wchDraw(x,52,52,48,{h:E.h,sr:Q.sr,ss:Q.ss,a:E.h,b:Math.min(E.h+11.9,Q.eta),only:1});
  const q=$('#hutq');if(q)q.onclick=cpAsk;const rb=el.querySelector('[data-cp=rest]');if(rb)rb.onclick=cpRest;const bb=el.querySelector('[data-cp=back]');if(bb)bb.onclick=cpTurn;
  el.querySelectorAll('[data-rt]').forEach(b=>{b.onclick=()=>cpPick(b.dataset.rt);b.onmouseenter=()=>{PLN.hov=b.dataset.rt;pnDirty()};b.onmouseleave=()=>{PLN.hov=null;pnDirty()}});el.scrollTop=sc}
// ここから先だけの見通しで、いちばん気をつけることを言う
function cpTip(Q){const A=Q.A.filter(a=>a.li>CP.h.li);if(!A.length)return'';if(NV.turn-Q.eta<0)return'この時刻からでは、暗くなる前に山頂へ着けません。引き返すことも考えます。';return pnTip(Object.assign({},Q,{A,hz:null,rest:Math.max(1,Q.rest)}))}
function cpPick(k){if(!CP||CP.rest||!CP.rts.some(r=>r.key===k))return;CP.rt=k;CP.msg='';cpPlan();cpBook();pnDirty();sndSyn('tick',.5)}
function cpAsk(){if(!CP||CP.rest||!CP.h.q||CP.h.asked)return;CP.h.asked=1;HQ={h:CP.h,q:CP.h.q,stage:'ask',left:R.timeLimit,done:false};hutAsk()}
// 休む：1.4 秒で1時間進む
function cpRest(){const s=S,E=NV;if(!CP||CP.rest)return;if(s.t+E.sph*CPS.rest>=s.limit-1){CP.msg='いま休むと、行動できる時間がなくなります。';cpBook();return}CP.rest={t:0,t0:s.t,h0:E.h,e0:pnQ().eta,b0:[s.stam,s.warm],b1:[stCap(),Math.min(100,s.warm+CPS.warm)]};CP.msg='';PLN.pt=null;cpBook();sndSyn('tick',.6)}
function cpTick(dt){const q=CP&&CP.rest,s=S,E=NV;if(!q)return;q.t+=dt;const f=Math.min(1,q.t/1.4),e=f*f*(3-2*f);s.t=q.t0+E.sph*CPS.rest*e;E.h=E.P.st+s.t/E.sph;PLN.hr=E.h;CP.now=E.h;pnDirty();
  // 時刻・着く見こみ・体のようすも、いっしょに進める
  const tx=(k,v)=>{const n=ui.querySelector(k);if(n&&n.textContent!==v)n.textContent=v};tx('#cpt',pnH(E.h));tx('.cph .eta dd',pnH(q.e0+CPS.rest*e));ui.querySelectorAll('.cbs .cbr').forEach((n,i)=>{if(i>1)return;const v=q.b0[i]+(q.b1[i]-q.b0[i])*e,m=n.querySelector('em'),b=n.querySelector('b');m.style.width=Math.max(3,v)+'%';b.textContent=Math.round(v)});dsLgd();
  const c=$('#wcc');if(c){const x=c.getContext('2d'),Q=pnQ();x.clearRect(0,0,999,999);wchDraw(x,52,52,48,{h:E.h,sr:Q.sr,ss:Q.ss,a:E.h,b:Math.min(E.h+11.9,Q.eta),only:1})}
  if(f<1)return;CP.rest=null;E.w=null;s.acc+=Math.max(0,E.z-s.acc)*CPS.acc;s.warm=Math.min(100,s.warm+CPS.warm);s.wetb=0;s.hyp=0;s.dizzy=null;E.wg=wCl((E.wg||0)+(E.rain>.1?.4:-.3),0,1);nvTick(0);s.stam=stCap();s.toldLow=s.toldEmpty=0;s.rested=(s.rested||0)+1;
  CP.msg='休みました。スタミナと、体のあたたかさがもどりました。';cpPlan();cpBook();dsLgd()}
function cpTurn(){if(!CP||CP.rest)return;const d=modal(`<h2>ここで引き返しますか</h2><p>天気や時間がきびしいときに引き返すのも、山に登る人の大事な判断です。</p><p class="small">登頂の記録はつきません。拾った落とし物と、届けた物資の分のポイントは入ります。</p><p class="row end"><button class="b" id="cpno" data-esc>やめる</button><button class="b main" id="cpok" data-af>引き返して下山する</button></p>`,'md');
  $('#cpno').onclick=modalClose;$('#cpok').onclick=()=>{modalClose();const s=S;cpEnd();s.turned=1;s.fellBy='time';s.fellX=Math.round(rxNow()/ROUTE_LEN*10000);s.fellY=CH.base.position.y;hidePads();finish(false,null)}}
function cpEnd(){PLN.mode='';PLN.camp=null;CP=null;HQ=null;ui.innerHTML=''}
// 出発する。道を変えたときは、ここから先の山道を作り直す
function cpGo(){if(!CP||CP.rest)return;const s=S,h=CP.h,rt=CP.rt;cpEnd();s.state='run';s.halt=false;s.hutWait=0;h.done=1;if(rt!==NV.P.rt){reCourse(rt,h);toast(`道を変えました。<br><b>${NV.R.name}</b>`,3)}else toast(`${h.n}を出発しました。`,1.8)}
/* ---- 道をえらび直したとき：新しい作戦で山道を作り直し、同じ小屋の前から続ける ---- */
function reCourse(rt,h){const s=S,E0=NV,m=E0.m,P=Object.assign({},E0.P,{rt}),seed=wSeed(P),hr=E0.h,K={acc:s.acc,warm:s.warm,wetb:s.wetb,pit:s.pit,finds:s.finds,fN:s.findsN,wg:E0.wg},at=rxNow(),lv0=s.lvMin||C.lv,rxP=o=>{const l=C.legs.find(q=>q.p===o.p);return l?l.s+Math.abs(o.x-l.a):0};
  const got=(C.lost||[]).filter(o=>o.got),left=(C.lost||[]).filter(o=>!o.got&&rxP(o)>at).length,qs=C.huts.filter(q=>q.q&&!q.asked&&q.rx>h.rx+1).map(q=>q.q),old=C.huts.filter(q=>q.rx<=h.rx+1),tk=s.rem.map(r=>r.taken);
  S=null;buildCourse(wLevel(m,rt,P.mon),seed,null);S=s;s.t=(hr-P.st)*NV.sph;s.limit=nvLimit(NV,R.climbLimit);
  // 同じ小屋の前に立つ
  const h2=C.huts.find(q=>q.node===h.node)||C.huts[0];for(const q of C.huts){const o=old.find(v=>v.node===q.node);if(o)Object.assign(q,{q:o.q,asked:o.asked,gain:o.gain,seen:o.seen})}h2.done=1;h2.told=1;
  s.mode='walk';s.cl=s.rp=s.tv=s.brg=s.ign=s.gndPlat=s.board=s.drop=null;s.plat=h2.p;setChar(h2.x,surf(PL[h2.p],h2.x));s.safe={x:h2.x,plat:h2.p};s.gnd=T;s.fx=[];s.bigDone={};s.lvMin=Math.min(lv0,C.lv);
  nvStart();Object.assign(s,{acc:K.acc,warm:K.warm,wetb:K.wetb});NV.wg=K.wg;alpInit();s.pit=K.pit;
  // まだ使っていない小屋の問題を、この先の小屋にわりあてる（小屋が足りない分は、ミスの問題の後ろに足す）
  const ah=C.huts.filter(q=>q.rx>h2.rx+1);qs.forEach((q,i)=>{const t=ah[Math.floor((i+.5)*ah.length/qs.length)];if(t&&!t.q)t.q=q;else s.qs.push(q)});
  // 落とし物：拾った物はそのまま。まだの分だけ、この先に置く
  C.lost=(C.lost||[]).filter(o=>rxP(o)>h2.rx+40).slice(0,left);lureInit();C.lost=[...got,...C.lost];C.lost.forEach((o,i)=>{o.ni=i});for(const it of allIt())if(it.lost!=null){const o=got.find(g=>g.i===it.lost);if(o)it.lost=o.ni}C.lost.forEach((o,i)=>{o.i=i});s.finds=K.finds;s.findsN=K.fN-left+(C.lost.length-got.length);
  // 問題が出た所と、先に登った人の標識を、新しい山道の上に置き直す
  for(const e of s.evs||[]){if(e.li==null)continue;const q=posAt(nvRx(e.li,e.f));e.x=q.x;e.y=surf(PL[q.plat],q.x)}
  s.rem=placeRem(s.marks0||[]);s.rem.forEach((r,i)=>{r.taken=!!tk[i]});buildScenery();cam.x=CH.base.position.x-LW/Z*.42;cam.y=CH.base.position.y-LH/Z*.6}
// 机の絵をかく（engine/draw.js の draw から）。山小屋の中にいる間は、山の絵のかわりに机の絵を出す
function cpDraw(){if(S&&S.res&&RSV)return rsDraw();if(!CP||PLN.mode!=='camp')return false;const now=performance.now(),dt=Math.min(.1,(now-(CP.vt||now))/1000);if(!PLN.dirty&&CP.vk&&now-CP.vk<(PLN.ly==='wind'?33:90))return true;CP.vt=now;CP.vk=now;PLN.dirty=0;PLN.T+=dt;const G0=G;pnDraw(dt);G=G0;return true}
addEventListener('keydown',e=>{if(!CP||!S||S.state!=='hut'||HQ||document.querySelector('#lay .modal'))return;const m=/^(Digit|Numpad)([1-3])$/.exec(e.code);if(!m)return;e.preventDefault();const b=m[2]==='1'?$('#hutq'):ui.querySelector(m[2]==='2'?'[data-cp=rest]':'[data-cp=back]');if(b&&!b.disabled)b.click()});
