/* ===== 1回の登山 ===== */
async function startClimb(mtn){
  ui.innerHTML=`<div class="ov"><div class="card"><p>${esc(mtn.name)}の問題を用意しています…</p></div></div>`;
  let qs,marks;
  try{[qs,marks]=await Promise.all([call('gameQuestions',mtn.unitId,R.questionsPerClimb),call('gameMarks',mtn.unitId).catch(()=>[])])}
  catch(e){ui.innerHTML=`<div class="ov"><div class="card"><h2>山に入れませんでした</h2><p>${esc(e&&e.message||e)}</p><button class="main" id="bk">山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  if(qs&&qs.closed){INIT.open={ok:false,msg:qs.msg};showSelect();return}
  if(!qs||!qs.length){ui.innerHTML=`<div class="ov"><div class="card"><h2>この山の問題がまだありません</h2><button class="main" id="bk">山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  const lv=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)));
  const mt=buildMountain(mtn.unitId,lv);
  S={mtn,qs,qi:0,mt,x:60,d:0,jh:0,vh:0,air:false,stam:TUNE.st.max,food:1,on:'trail',mode:'walk',walk:0,vxNow:0,keyq:[],
     t:0,limit:R.climbLimit,state:'run',ev:null,charm:null,charmUsed:0,charmFrom:[],answered:0,correct:0,wrong:[],log:[],mistakes:0,
     parts:[],drops:[],splats:[],rocks:[],falling:[],gusts:[],dust:[],toast:null,zone:-1,runT:0,stumbleT:0,fellHaz:'',
     wx:{rain:0,snow:0,ash:0,storm:0},flash:0,boltT:5,bolt:null,water:null,rockT:2,gust:null,gustT:2.5,cramp:false,hide:0,
     bag:false,eq:{rope:false,cramp:false,oxy:false},oxy:100,breath:0};
  S.y=ridgeY(S.x);S.rem=placeRemains(marks);
  ui.innerHTML='';showPads();startLoop();
  try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}
}

/* ===== 入力 ===== */
// ← →：移動　スペース：ダッシュ　↑↓：斜面を上り下り・かがむ　F・J：左手・右手　D・K：左足・右足　E：道具を使う　I：リュック（1〜3で出す・しまう）
const K={L:0,R:0,U:0,Dn:0,J:0};
const KEYMAP={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'Dn',Space:'J'};
const KEYACT={KeyF:'LH',KeyJ:'RH',KeyD:'LF',KeyK:'RF',KeyE:'IT',KeyI:'BAG',Digit1:'B1',Digit2:'B2',Digit3:'B3',Digit4:'B4',Numpad1:'B1',Numpad2:'B2',Numpad3:'B3',Numpad4:'B4'};
function pushAct(a){if(!S)return;S.keyFlash=S.keyFlash||{};S.keyFlash[a]=S.t;if(S.state==='run')S.keyq.push({a,t:S.t})}
addEventListener('keydown',e=>{
  if(S&&S.state==='quiz'&&/^(Digit|Numpad)[1-4]$/.test(e.code)){pick(+e.code.slice(-1)-1);return}
  if(KEYACT[e.code]){if(!e.repeat)pushAct(KEYACT[e.code]);if(S&&S.state!=='done')e.preventDefault();return}
  const k=KEYMAP[e.code];if(k){K[k]=1;if(S&&S.state!=='done')e.preventDefault()}});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k)K[k]=0});
document.querySelectorAll('.pad button').forEach(b=>{
  const k=b.dataset.k,a=b.dataset.a;
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(a){pushAct(a);return}K[k]=1;b.setPointerCapture(e.pointerId)});
  ['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>{if(k)K[k]=0}));
});
function showPads(){const t=matchMedia('(pointer:coarse)').matches||/pad/.test(location.hash);$('#padL').hidden=$('#padR').hidden=$('#padA').hidden=!t}
function hidePads(){$('#padL').hidden=$('#padR').hidden=$('#padA').hidden=true}
const ACTNAME={LH:'左手（F）',RH:'右手（J）',LF:'左足（D）',RF:'右足（K）'};
const PAIRS=[['LH','LF'],['RH','RF'],['LH','RF'],['RH','LF']];

/* ===== 動き ===== */
function step(dt){
  const s=S;s.t+=dt;
  if(s.t>=s.limit){s.t=s.limit;fall('time');return}
  wxTick(dt,zoneAt(s.x));
  hazTick(dt);
  if(s.state==='event'){evTick(dt);return}
  if(s.state!=='run')return;
  const bot=window.__bot&&window.__bot(s);const k=bot||K;
  if(bot&&bot.acts)bot.acts.forEach(a=>s.keyq.push({a,t:s.t}));
  const z=zoneAt(s.x),zid=M().zi[idx(s.x)];
  if(zid!==s.zone){s.zone=zid;if(z.hint)toast(`<b>${esc(z.name)}</b><br>${esc(z.hint)}`,4.6)}
  const acts=s.keyq;s.keyq=[];
  s.dashing=false;
  if(s.mode==='cliff'){cliffTick(dt,acts);return afterMove(dt,0)}
  if(s.mode==='rope'){ropeTick(dt,acts,k);return afterMove(dt,0)}
  if(s.mode==='scr'){scrTick(dt,acts);return afterMove(dt,0)}
  if(s.mode==='rest'){s.restT-=dt;if(s.restT<=0){s.mode='walk';s.stam=Math.min(TUNE.st.max,s.stam+TUNE.st.food);s.tiredTold=0;toast(`休けいして、スタミナが少しもどりました（＋${TUNE.st.food}）。`,2.4)}return afterMove(dt,0)}
  if(s.mode==='equip'){s.eqT-=dt;if(s.eqT<=0){s.mode='walk';const it=s.eqItem;s.eq[it.id]=!s.eq[it.id];s.cramp=s.eq.cramp;
    toast(s.eq[it.id]?({rope:'ロープを手に持ちました。崖の下で E を押して投げます。',cramp:'アイゼンをつけました。凍った斜面を歩けます。岩の上では少し歩きにくくなります。',oxy:'酸素マスクをつけました。'})[it.id]:it.name+'をリュックにしまいました。',2.2)}return afterMove(dt,0)}
  // リュック（I）：開いている間は進めない。1〜4で道具を出す・しまう、食料で休む
  for(const a of acts){if(a.a==='BAG'){s.bag=!s.bag;if(s.mode!=='walk'){s.bag=false;toast('リュックは、登山道を歩いているときに開けます。',1.8)}}
    if(s.bag&&/^B[1-4]$/.test(a.a)&&s.mode==='walk'){const it=TUNE.items[+a.a[1]-1];
      if(it.id==='food'){if(s.food<=0){toast('食料は、もう食べてしまいました。',1.6)}else{s.food=0;s.mode='rest';s.restT=TUNE.st.rest;s.bag=false;toast(`座って食料を食べ、${TUNE.st.rest}秒休けいします。`,2.4);return afterMove(dt,0)}}
      else if(it.id==='oxy'&&s.oxy<=0){toast('酸素ボンベは空です。',1.6)}else{s.mode='equip';s.eqT=it.eq;s.eqItem=it;s.bag=false;return afterMove(dt,0)}}}
  if(s.bag){s.vxNow=0;return afterMove(dt,0)}
  if(s.mode==='steep'){steepTick(dt,acts);return afterMove(dt,s.st&&s.st.anim>0?100:0)}
  if(s.mode==='slab'){slabTick(dt,acts);return afterMove(dt,s.sb&&s.sb.anim>0?100:0)}
  const ST=TUNE.st,tired=s.stam<=0;
  let dir=(k.R?1:0)-(k.L?1:0),mul=tired?ST.tiredSpeed:1;
  s.crouch=(k.Dn&&s.d===0)?1:0;if(s.crouch)dir=0;           // かがんでいる間は進めない
  s.hide=s.crouch&&z.id==='ridge'?Math.min(1,(s.hide||0)+dt*6):Math.max(0,(s.hide||0)-dt*6);   // 稜線では、反対側に体を半分かくす
  // ダッシュ（スペース）：スタミナが減る。スタミナがなければダッシュできない
  if(k.J&&dir&&!tired&&s.d===0){s.dashing=true;mul*=TUNE.dash;useStam(ST.dash*dt)}
  if(s.d>0){ // 手前の斜面（トレイルの外）：上り下りでスタミナが減る
    mul*=TUNE.terrain[z.off].mul;
    if(k.U){s.d-=TUNE.upV*dt*(tired?.6:1);mul*=.6;useStam(ST.up*dt)}else if(k.Dn){s.d+=TUNE.downV*dt;useStam(ST.down*dt)}
    else if(z.off==='snow')s.d+=12*dt;
    s.d=Math.min(TUNE.dMax,Math.max(0,s.d));
  }else if(k.Dn&&false){}
  let vx=dir*TUNE.speed*mul,nx=Math.max(20,s.x+vx*dt);
  // 崖：トレイルの上なら登りはじめる。斜面の上では先に進めない
  const c=vx>0?cliffAhead(s.x,nx+8):vx<0?M().cliffs.find(c=>c.x<s.x&&c.x>=nx-12):null;
  if(c){if(vx>0&&s.d===0&&!c.done){if(c.rope)startRope(c);else startCliff(c);return afterMove(dt,0)}
    if(vx<0&&c.x<s.x){nx=c.x+12}
    else{nx=c.done?nx:c.x-10;if(s.d>0&&!c.done&&!s.cliffHint){s.cliffHint=1;toast('崖です。↑でトレイルにもどってから登ります。',2.4)}}}
  // 急斜面・なめらかな岩
  if(s.d===0&&vx>0){const q=inSec(M().steeps,nx);if(q&&s.x<q.b-4){s.x=Math.max(s.x,q.a);startSteep(q);return afterMove(dt,0)}
    const sl=inSec(M().slabs,nx);if(sl&&s.x<sl.b-4){s.x=Math.max(s.x,sl.a);startSlab(sl);return afterMove(dt,0)}}
  // 岩の段・倒木・下りの段・ひび・クレバス
  for(const o of M().obs){
    if(o.type==='step'||o.type==='log'){
      if(vx>0&&s.d===0&&!o.done&&s.x<o.x&&nx+6>=o.x){startScr(o);return afterMove(dt,0)}
      if(o.type==='step'&&(s.d>0||vx<0)){ // 斜面の上や、後ろへは、岩の段をこえられない
        if(vx>0&&s.x<o.x&&nx>=o.x-6&&!o.done){nx=o.x-8;if(!s.stepHint){s.stepHint=1;toast('岩の段です。↑でトレイルにもどってから乗りこえます。',2.2)}}
        if(vx<0&&s.x>o.x&&nx<=o.x+8){nx=o.x+10}}}
    if(o.type==='down'&&vx>0&&s.d===0&&s.x<o.x&&nx>=o.x&&s.dashing){
      if(z.exposed){mistake('scramble');return}useStam(ST.slip);s.d=40;toast('ダッシュのまま段を下りて、足をくじきかけました。斜面に落ちました。',2.4);return afterMove(dt,0)}
    if(o.type==='crack'&&s.d===0&&s.dashing&&nx+6>o.x&&s.x<o.x+o.w){mistake('crumble');return}
    if(o.type==='crev'&&s.d===0&&nx>o.x&&s.x<o.x+o.w){
      if(s.dashing){mistake('crevasse');return}
      s.bridgeT=(s.bridgeT||0)+(dir?0:dt);if(s.bridgeT>1.2){s.bridgeT=0;mistake('crevasse');return}}
  }
  if(!M().obs.some(o=>o.type==='crev'&&s.x>o.x&&s.x<o.x+o.w))s.bridgeT=0;
  const ice=inSec(M().ices,nx);
  if(ice&&s.d===0&&!s.cramp&&vx>0&&s.x<ice.a+4){s.x=ice.a+4;mistake('ice');return}
  if(ice&&s.cramp){nx=s.x+(nx-s.x)*.6}else if(s.cramp){nx=s.x+(nx-s.x)*.8}
  if(s.breath>30)nx=s.x+(nx-s.x)*(1-.4*(s.breath-30)/70);
  s.x=nx;
  // 雪の上でダッシュすると、すべる
  if(z.id==='snow'&&s.d===0&&!inSec(M().ices,s.x)){if(s.dashing)s.runT+=dt;else s.runT=Math.max(0,s.runT-dt*2);if(s.runT>.8){s.runT=0;mistake('slip');return}}else s.runT=0;
  afterMove(dt,vx);
}
function useStam(v){const s=S;s.stam=Math.max(0,s.stam-v);if(s.stam<=0&&!s.tiredTold){s.tiredTold=1;toast('スタミナがなくなりました。ダッシュできず、歩くのも遅くなります。リュック（I）の食料で1回だけ休めます。',3.6)}}
/* 岩の段・倒木：出ている手と足の順に押して乗りこえる。まちがえると、けわしい所では滑落の危険（問題が出る） */
function startScr(o){const s=S;s.mode='scr';s.sc={o,i:0,anim:0};s.x=o.x-6;s.vxNow=0;
  if(o.type==='log'&&!s.logTold){s.logTold=1;toast('倒れた木です。出ている足の順に押して、またぎます。',2.6)}
  if(o.type==='step'&&!s.scrTold){s.scrTold=1;toast('岩の段です。出ている手と足の順に押して、乗りこえます。',2.8)}}
function scrTick(dt,acts){
  const s=S,sc=s.sc,o=sc.o;if(sc.anim>0)sc.anim=Math.max(0,sc.anim-dt*6);
  for(const a of acts){if(!['LH','RH','LF','RF'].includes(a.a))continue;
    if(a.a!==o.seq[sc.i]){
      if(o.type==='step'&&zoneAt(o.x).exposed){mistake('scramble');return}
      useStam(TUNE.st.slip);sc.i=0;toast(o.type==='log'?'足がひっかかって、つまずきました。':'手足がずれて、ずり落ちました。',1.8);return}
    sc.i++;sc.anim=1;s.walk+=1;useStam(TUNE.st.move);if(a.a==='LH'||a.a==='RH')sc.hand=a.a;
    if(sc.i>=o.seq.length){o.done=true;s.mode='walk';s.sc=null;s.x=o.x+(o.type==='log'?o.w+8:10);return}}
}
function stumble(msg){const s=S;s.d=46;toast(msg+'<br><span class="small">↑を押し続けると、トレイルにもどります。</span>',2.6)}

/* 崖：岩のある側の手（F＝左手、J＝右手）を出して1手ずつ登る */
function startCliff(c){const s=S;s.mode='cliff';s.cl={c,i:0,climb:0,anim:0,holdT:0,hand:null};s.x=c.x-10;s.vxNow=0;
  if(!s.cliffTold){s.cliffTold=1;toast('崖です。光っている岩が左にあれば左手（F）、右にあれば右手（J）を押します。',3.4)}}
function cliffTick(dt,acts){
  const s=S,cl=s.cl,c=cl.c;cl.holdT+=dt;
  if(cl.anim>0){cl.anim=Math.max(0,cl.anim-dt*8)}
  const cur=c.holds[cl.i-1];
  if(cur&&cur.loose&&cl.holdT>1.1){mistake('loose');return}
  for(const a of acts){if(a.a!=='LH'&&a.a!=='RH')continue;
    const need=c.holds[cl.i].side==='L'?'LH':'RH';
    if(a.a!==need){mistake('handslip');return}
    cl.i++;cl.holdT=0;cl.anim=1;cl.hand=a.a;s.walk+=1;useStam(TUNE.st.move);
    if(cl.i>=c.holds.length){c.done=true;s.mode='walk';s.x=c.x+14;s.cl=null;toast('崖を登りきりました。',1.4);return}
  }
}
/* ロープの崖：まずロープを投げて岩角にかける（E）。そのあと左手（F）・右手（J）を交互にたぐって登る。
   風でロープが左右に振られるので、← → でおさえながら登る。大きく振られたり、振られている間に手を出したりするとミス */
function startRope(c){const s=S;s.mode='rope';s.x=c.x-10;s.vxNow=0;
  s.rp={c,phase:'throw',t:0,ang:0,tries:0,climb:0,th:0,thv:0,last:null,wind:0,windT:1.5,windDir:1,anim:0};}
function ropeTick(dt,acts,k){
  const s=S,r=s.rp,c=r.c;r.t+=dt;if(r.anim>0)r.anim=Math.max(0,r.anim-dt*6);
  if(r.phase==='throw'&&(k.L||acts.some(a=>a.a==='BAG'))){const bag=acts.some(a=>a.a==='BAG');s.mode='walk';s.rp=null;s.x=c.x-22;if(bag)s.bag=true;return}
  if(r.phase==='throw'){r.ang=Math.sin(r.t*2.4)*1.05;
    for(const a of acts){if(a.a!=='IT')continue;
      if(!s.eq.rope){toast('ロープを手に持っていません。リュック（I）を開いて、1 でロープを出します。',2.6);continue}
      if(Math.abs(r.ang-.3)<.17){r.phase='rise';r.rt=0;toast('ロープが岩角にかかりました。',1.4)}
      else{r.phase='miss';r.mt=0;r.tries++;toast('ロープが届きませんでした。もう一度投げます（E）。',1.6)}}
    return}
  if(r.phase==='miss'){r.mt+=dt;if(r.mt>.8)r.phase='throw';return}
  if(r.phase==='rise'){r.rt+=dt;if(r.rt>.6){r.phase='climb'}return}
  // 風：ときどき左右から吹く
  r.windT-=dt;if(r.windT<=0){r.windDir=Math.random()<.5?-1:1;r.wind=r.windDir*(1.6+Math.random()*1.6+(M().lv-1)*.25);r.windDur=1.0+Math.random()*.8;r.windT=r.windDur+1.2+Math.random()*1.6}
  const w=(r.windDur>0)?r.wind:0;if(r.windDur>0)r.windDur-=dt;
  const ctrl=((k.R?1:0)-(k.L?1:0))*3.4;
  r.thv+=(-7*r.th-1.6*r.thv+w+ctrl)*dt;r.th+=r.thv*dt;
  if(Math.abs(r.th)>.78){r.th=Math.sign(r.th)*.5;r.thv=0;mistake('swing');return}
  for(const a of acts){if(a.a!=='LH'&&a.a!=='RH')continue;
    if(a.a===r.last){mistake('handslip');return}
    if(Math.abs(r.th)>.42){mistake('swing');return}
    r.last=a.a;r.climb+=TUNE.ropeStep;r.anim=1;s.walk+=1;useStam(TUNE.st.move);
    if(r.climb>=c.h){c.done=true;s.mode='walk';s.x=c.x+14;s.rp=null;toast('崖を登りきりました。',1.4);return}}
}
/* 急斜面：D（左足）と K（右足）を交互に */
function startSteep(q){const s=S;s.mode='steep';s.st={q,last:null,lastT:-9,idle:0,anim:0};s.vxNow=0;
  if(!s.steepTold){s.steepTold=1;toast('急な斜面です。左足（D）と右足（K）を交互に押して、一歩ずつ登ります。',3.4)}}
function steepTick(dt,acts){
  const s=S,st=s.st,q=st.q;st.idle+=dt;if(st.anim>0)st.anim=Math.max(0,st.anim-dt*6);
  if(q.snow&&st.idle>1.6){s.x=Math.max(q.a,s.x-14*dt)}          // 雪の斜面では、止まっているとずり落ちる
  for(const a of acts){if(a.a!=='LF'&&a.a!=='RF')continue;
    if(a.a===st.last||a.t-st.lastT<(q.snow?.2:.12)+(s.stam<=0?.15:0)){mistake('footslip');return}
    st.last=a.a;st.lastT=a.t;st.idle=0;st.anim=1;s.x+=TUNE.step;s.walk+=1;useStam(TUNE.st.move);
    if(s.x>=q.b-2){s.x=q.b+2;s.mode='walk';s.st=null;return}
  }
}
/* 岩（レベル4・5）：言われた手と足を、同時に押す */
function startSlab(q){const s=S;s.mode='slab';s.sb={q,i:Math.round((s.x-q.a)/TUNE.slabStep),pend:[],anim:0};s.vxNow=0;
  if(!s.slabTold){s.slabTold=1;toast('なめらかな岩です。出ている手と足を、同時に押して登ります。左手（F）・右手（J）・左足（D）・右足（K）',3.8)}}
function slabTick(dt,acts){
  const s=S,sb=s.sb,q=sb.q;if(sb.anim>0)sb.anim=Math.max(0,sb.anim-dt*6);
  const lone=sb.pend.filter(p=>s.t-p.t>=.45);if(lone.length&&!sb.warned){sb.warned=1;toast('手と足を、同時に押します。',1.6)}
  sb.pend=sb.pend.filter(p=>s.t-p.t<.45);
  for(const a of acts){sb.pend.push(a);
    const hands=sb.pend.filter(p=>p.a==='LH'||p.a==='RH'),feet=sb.pend.filter(p=>p.a==='LF'||p.a==='RF');
    if(hands.length>1||feet.length>1){mistake('handslip');return}
    if(hands.length&&feet.length){const need=PAIRS[q.seq[Math.min(sb.i,q.seq.length-1)]];
      if(hands[0].a!==need[0]||feet[0].a!==need[1]){mistake('handslip');return}
      sb.pend=[];sb.i++;sb.anim=1;s.x=q.a+sb.i*TUNE.slabStep;s.walk+=1;useStam(TUNE.st.move);
      if(sb.i>=q.seq.length){s.x=q.b+2;s.mode='walk';s.sb=null;return}}
  }
}

/* ===== 落石・噴石・風（よければ問題は出ない） ===== */
function hazTick(dt){
  const s=S;if(s.state!=='run'&&s.state!=='quiz'&&s.state!=='event')return;
  const z=zoneAt(s.x),lv=M().LV;
  if(s.state==='run'&&(z.id==='rock'||z.id==='ash')&&s.mode!=='cliff'){s.rockT-=dt;
    if(s.rockT<=0){s.rockT=(2.6+Math.random()*2.4)/lv.rock;const tx=s.x+(s.vxNow>0?150:60)+Math.random()*140;
      s.falling.push({tx,t:0,dur:1.5,r:9+Math.random()*7,hot:z.id==='ash',done:false})}}
  for(const f of s.falling){if(s.state!=='run')continue;f.t+=dt;
    if(!f.done&&f.t>=f.dur-.22&&Math.abs(s.x-f.tx)<24&&s.d<24&&s.mode!=='cliff'&&s.mode!=='rope'){f.done=true;f.hit=true;mistake(f.hot?'bombhit':'rockhit');return}
    if(!f.done&&f.t>=f.dur){f.done=true;f.land=s.t}}
  s.falling=s.falling.filter(f=>!f.land||s.t-f.land<1.5);
  // 空気がうすい所：酸素ボンベを使っていないと、息苦しさがたまる
  if(s.state==='run'){if(s.eq.oxy){s.oxy=Math.max(0,s.oxy-TUNE.oxyUse*dt);if(s.oxy<=0){s.eq.oxy=false;toast('酸素ボンベが空になりました。',2)}}
    if(z.thin&&!s.eq.oxy){s.breath=Math.min(100,s.breath+TUNE.breathUp*dt);if(s.breath>=100){s.breath=60;mistake('hypoxia');return}}
    else s.breath=Math.max(0,s.breath-TUNE.breathDown*dt)}
  // 稜線の風：「風が来ます」のあと、↓でかがんでいないと飛ばされる
  if(s.state==='run'&&z.id==='ridge'){
    if(!s.gust){s.gustT-=dt;if(s.gustT<=0){s.gust={t:0,warn:1.2,dur:1.3};toast('<b>風が来ます！</b>　↓を押し続けて、身をかがめます。',1.4);s.gusts.push({t:0,dur:2.5,big:1})}}
    else{const g0=s.gust;g0.t+=dt;
      if(g0.t>g0.warn+.2&&g0.t<g0.warn+g0.dur&&(s.dashing||(!s.crouch&&s.mode==='walk'&&s.d===0))){s.gust=null;s.gustT=3+Math.random()*3;mistake('blow');return}
      if(g0.t>g0.warn+g0.dur){s.gust=null;s.gustT=3.5+Math.random()*3.5}}}
  s.gusts.forEach(g=>g.t+=dt);s.gusts=s.gusts.filter(g=>g.t<g.dur);
}
function afterMove(dt,vx){
  const s=S;if(vx)s.walk+=dt*Math.abs(vx)/40;s.vxNow=vx;s.on=s.air?'air':s.d>0?'slope':'trail';legTick(dt);
  s.y=ridgeY(s.x)+s.d-s.jh;
  if(s.mode==='cliff'&&s.cl){const c=s.cl.c;s.y=ridgeY(c.x-10)-s.cl.i*TUNE.hold+s.cl.anim*6}
  if(s.mode==='scr'&&s.sc){const o=s.sc.o,n=o.seq.length,f=s.sc.i/n;s.y=ridgeY(o.x-6)-f*(o.h||0)-(o.type==='log'?10*Math.sin(f*Math.PI):0)-s.sc.anim*3}
  if(s.mode==='rope'&&s.rp){const r=s.rp,c=r.c,g0=ridgeY(c.x-10),ty=g0-c.h-30;
    if(r.phase!=='climb'){s.x=c.x-10;s.y=g0}
    else{const feet=g0-Math.min(1,r.climb/c.h)*c.h+r.anim*4,Lh=Math.max(8,(feet-52)-ty);s.x=c.x-10+Math.sin(r.th)*Lh;s.y=feet-(1-Math.cos(r.th))*Lh*.3}}
  if(s.x>=M().summit){summit();return}
  // 亡きがら
  for(const r of s.rem){if(!r.taken&&s.d>12&&Math.abs(s.x-r.x)<26&&Math.abs(s.d-r.d)<28){
    if(s.charm){if(!r.warned){r.warned=1;toast('お守りはもう持っています（持てるのは1つまで）。')}}
    else{r.taken=true;s.charm=r.mark;const ph=phrase(r.mark.phraseId);
      toast(r.mark.id?`お守りを受け取りました。<br>「${esc(ph||'')}」${r.mark.hazard?'<br><span class="small">（'+esc(r.mark.hazard)+'で滑落した登山者）</span>':''}`:'名前のわからない登山者の亡きがらから、お守りを受け取りました。',3.2)}
  }}
  // 地図に仕掛けた大きなできごと
  const e=M().bigs.find(e=>!e.done);
  if(e&&s.x>=e.x&&s.mode==='walk'){e.done=true;trigger(e.type)}
}
function phrase(id){const p=(INIT.phrases||[]).find(p=>p.id===id);return p?p.text:''}
function toast(html,sec=2.4){S.toast={html,until:S.t+sec};renderToast()}
function renderToast(){let el=$('#toast');const t=S&&S.toast;
  if(!t||S.t>t.until||S.state==='quiz'||S.state==='note'){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='toast';el.className='toast';$('#wrap').appendChild(el)}
  if(el._h!==t.html){el.innerHTML=t.html;el._h=t.html}}

/* ===== 危険（できごと） ===== */
// ミスをしたとき：問題が残っていれば問題を出す。残っていなければ、問題は出さずに時間を失うだけ
function mistake(type){
  const s=S;s.mistakes++;
  if(s.qi>=s.qs.length){
    if(s.mode==='cliff'&&s.cl){s.cl.i=0;s.cl.holdT=0;toast('手がすべって、崖の下までずり落ちました。',2.4)}
    else if(s.mode==='rope'&&s.rp){s.rp.climb=Math.max(0,s.rp.climb-60);s.rp.th=0;s.rp.thv=0;s.rp.last=null;toast('ロープをすべり落ちました。',2.4)}
    else if(type==='scramble'&&s.sc){s.sc.i=0;useStam(TUNE.st.slip);toast('手足がずれて、ずり落ちました。',2.2)}
    else if(type==='crevasse'){const o=M().obs.find(o=>o.type==='crev'&&Math.abs(o.x-s.x)<120);if(o)s.x=o.x-20;toast('雪の橋がくずれかけたので、手前にもどりました。',2.4)}
    else if(type==='hypoxia'){s.breath=60;toast('息が苦しくて、しばらく動けませんでした。',2.4)}
    else if(type==='ice'){const q=inSec(M().ices,s.x)||M().ices[0];s.x=q.a-40;toast('氷ですべって、もどされました。アイゼンをつけてから進みます。',2.6)}
    else if(s.mode==='steep'&&s.st){s.x=Math.max(s.st.q.a,s.x-70);s.st.last=null;toast('足がすべって、少しずり落ちました。',2.4)}
    else if(s.mode==='slab'&&s.sb){s.sb.i=Math.max(0,s.sb.i-3);s.x=s.sb.q.a+s.sb.i*TUNE.slabStep;s.sb.pend=[];toast('手と足がずれて、少しずり落ちました。',2.4)}
    else{s.mode='walk';s.d=60;toast(TUNE.ev[type].lead+'<br><span class="small">斜面に落ちました。↑でトレイルにもどります。</span>',2.6)}
    return}
  trigger(type);
}
function trigger(type){
  const s=S;const q=s.qs[s.qi++];if(!q)return;
  const E=TUNE.ev[type];s.state='event';s.air=false;s.jh=0;s.vh=0;s.runT=0;
  s.ev={type,q,phase:'pre',t:0,x0:s.x,d0:s.d,y0:s.y};s.fellHaz=E.name;
  const y0=ridgeY(s.x);
  if(type==='rockhit'||type==='bombhit'){const hot=type==='bombhit';s.rocks=[{x:s.x+40,y:s.y-260,tx:s.x+2,ty:s.y-30,r:14,a:0,hot}];s.falling=s.falling.filter(f=>!f.hit)}
  if(type==='collapse'||type==='eruption'){const hot=type==='eruption';s.rocks=[];
    for(let i=0;i<9;i++)s.rocks.push({x:s.x+180+Math.random()*260,y:y0-380-Math.random()*140,tx:s.x-60+Math.random()*180,ty:y0+s.d-20+Math.random()*80,r:i<3?16+Math.random()*8:5+Math.random()*6,a:0,small:i>=3,hot})}
  if(type==='flood')s.water={x:s.x+6,t:0,level:0};
  if(type==='lightning'){s.boltT=.35}
  if(type==='avalanche'){s.aval={t:0}}
  toast(`<b>${esc(E.lead)}</b>`,E.pre+.2);
}
function evTick(dt){
  const s=S,e=s.ev,E=TUNE.ev[e.type];e.t+=dt;
  const rocky=['rockhit','bombhit','collapse','eruption'].includes(e.type);
  if(e.phase==='pre'){const f=Math.min(1,e.t/E.pre);
    if(rocky)s.rocks.forEach(r=>{r.px=r.x+(r.tx-r.x)*f*.85;r.py=r.y+(r.ty-r.y)*(f*.85)**1.6;r.a+=dt*6});
    if(e.type==='crumble'){s.d=e.d0+f*26}
    if(e.type==='slip'||e.type==='footslip'){s.d=e.d0+f*f*40;s.x=e.x0-f*10}
    if(e.type==='handslip'||e.type==='loose'||e.type==='swing'){s.y=e.y0+f*f*30}
    if(e.type==='ice'){s.x=e.x0-f*20;s.d=e.d0+f*f*30}
    if(e.type==='scramble'){s.d=e.d0+f*f*28}
    if(e.type==='crevasse'){s.d=e.d0+f*f*40}
    if(e.type==='blow'){s.lean=f*.3}
    if(e.type==='flood'&&s.water){s.water.level=f;s.water.t+=dt}
    if(e.type==='lightning'){s.lean=Math.sin(e.t*30)*.03}
    if(e.type==='avalanche'&&s.aval)s.aval.t=f*.85;
    if(!['handslip','loose','swing'].includes(e.type))s.y=ridgeY(s.x)+s.d;
    if(e.t>=E.pre){e.phase='q';askQuiz()}
  }else if(e.phase==='res'){const f=Math.min(1,e.t/1.1);
    if(e.ok){
      if(e.type==='flood'){s.x=e.x0+f*40;s.jh=Math.sin(f*Math.PI)*36;if(s.water)s.water.level=1-f*.7}
      if(e.type==='lightning'){s.d=e.d1+f*(32-e.d1);s.crouch=Math.min(1,f*2)*.8}
      if(rocky){s.x=e.x0-f*36;s.jh=Math.sin(f*Math.PI)*30;s.rocks.forEach(r=>{r.px+=(r.small?-60:-90)*dt;r.py+=(160+f*300)*dt;r.a+=dt*8})}
      if(e.type==='crumble'){s.d=e.d1*(1-f)}
      if(e.type==='slip'){s.axe=1}
      if(e.type==='footslip'){s.d=e.d1*(1-f)}
      if(e.type==='handslip'||e.type==='loose'||e.type==='swing'){s.y=e.y0+30*(1-f)}
      if(e.type==='ice'){s.axe=1;s.d=e.d1*(1-f)}
      if(e.type==='scramble'||e.type==='crevasse'){s.d=e.d1*(1-f)}
      if(e.type==='blow'){s.lean=.3*(1-f);s.crouch=Math.sin(f*Math.PI)}
      if(e.type==='avalanche'&&s.aval){s.aval.t=.85+f*.6;s.axe=1;s.crouch=.8}
    }
    if(!['handslip','loose','swing'].includes(e.type))s.y=ridgeY(s.x)+s.d-s.jh;
    if(e.t>=1.1){s.jh=0;s.crouch=0;s.lean=0;if(e.type!=='slip')s.axe=0;s.rocks=[];s.water=null;s.aval=null;s.ev=null;s.state='run';
      if(s.mode==='cliff'&&s.cl){s.cl.holdT=0;if(e.type==='loose'){/* もろい岩はくずれたので、次の岩へ */}}
      if(s.mode==='steep'&&s.st)s.st.last=null;
      if(s.mode==='rope'&&s.rp){s.rp.th=0;s.rp.thv=0;s.rp.last=null}
      if(e.type==='hypoxia')s.breath=40;
      if(e.type==='scramble'&&s.sc){s.sc.i=0}
      if(e.type==='crevasse'){const o=M().obs.find(o=>o.type==='crev'&&Math.abs(o.x-e.x0)<120);if(o){s.x=o.x+o.w+8;s.d=0}}
      if(e.type==='ice'){const q=M().ices.find(q=>Math.abs(q.a-e.x0)<60)||M().ices[0];s.x=q.a-40;s.d=0}
      if(s.mode==='slab'&&s.sb)s.sb.pend=[];
      toast(E.ok,2.6)}
  }
}

/* ===== 4択 ===== */
let Q=null;
function askQuiz(){
  const s=S,e=s.ev,E=TUNE.ev[e.type];s.state='quiz';const q=e.q;Q={q,left:R.timeLimit,done:false};
  ui.innerHTML=`<div class="ov top"><div class="card qcard">
    <div class="row"><span class="tag">${esc(E.name)}</span><b>${esc(E.head)}</b>${s.charm?'<span class="tag">お守りあり</span>':''}</div>
    <div class="bar"><i id="qb" style="width:100%"></i></div>
    <p class="q">${esc(q.text)}</p>
    <div class="ch">${q.choices.map((c,i)=>`<button data-c="${i}">${i+1}．${esc(c)}</button>`).join('')}</div>
    <p class="small" id="ql">残り ${R.timeLimit} 秒（登頂までの時間も減っています）</p></div></div>`;
  ui.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>pick(+b.dataset.c));
}
function quizTick(dt){
  if(!Q||Q.done)return;Q.left-=dt;
  const b=$('#qb');if(b)b.style.width=Math.max(0,Q.left/R.timeLimit*100)+'%';
  const l=$('#ql');if(l)l.textContent=`残り ${Math.max(0,Math.ceil(Q.left))} 秒（登頂までの時間も減っています）`;
  if(Q.left<=0)pick(-1);
}
function pick(c){
  if(!Q||Q.done||S.state!=='quiz')return;Q.done=true;const s=S,q=Q.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok});
  ui.querySelectorAll('[data-c]').forEach(b=>{const i=+b.dataset.c;b.disabled=true;if(i===q.answer)b.classList.add('ok');else if(i===c)b.classList.add('ng')});
  if(ok){setTimeout(()=>{ui.innerHTML='';Q=null;resolve(true)},550);return}
  const saved=!!s.charm;
  setTimeout(()=>showNote(q,c,saved),500);
}
function resolve(ok){const s=S,e=s.ev;e.phase='res';e.t=0;e.ok=ok;e.d1=s.d;s.state='event'}
function showNote(q,c,saved){
  const s=S;s.state='note';let wait=TUNE.noteMin;const E=TUNE.ev[s.ev.type];
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>${c<0?'時間切れです':'まちがいです'}</h2>
    <p>正しい答えは「${esc(q.choices[q.answer])}」です。</p>
    <div class="note">${esc(q.note)}</div>
    ${saved?'<p><b>お守りが身代わりになりました。</b>このまま登り続けられます。</p>':`<p><b>${esc(E.name)}で滑落します。</b></p>`}
    <button class="main" id="nb" disabled>読みました（${wait}）</button></div></div>`;
  const b=$('#nb');const iv=setInterval(()=>{wait--;if(wait>0)b.textContent=`読みました（${wait}）`;else{clearInterval(iv);b.textContent='読みました';b.disabled=false}},1000);
  b.onclick=()=>{ui.innerHTML='';Q=null;
    if(saved){s.charmUsed++;if(s.charm.id)s.charmFrom.push(s.charm.id);s.charm=null;resolve(true)}
    else{s.qTimeout=c<0;fall('wrong')}};
}

/* ===== 滑落（死に方は危険によって変える） ===== */
// burst：はじけ飛ぶ（落石・噴石）／slide：斜面をすべり落ちて画面の外へ（足場・雪）／swept：水に流される（鉄砲水）
// blown：風に飛ばされる（強風）／strike：雷の光のあと、くずれてすべり落ちる（落雷）／dusk：日がくれて動けなくなる（時間切れ）
function fall(by){
  const s=S;if(s.state==='fall'||s.state==='done')return;
  const type=s.ev&&s.ev.type;s.state='fall';s.fellBy=by;s.fellX=s.x;hidePads();
  if(by==='time')s.fellHaz='';
  if(Q){Q.done=true;Q=null}ui.innerHTML='';
  s.death=by==='time'?'dusk':(type&&TUNE.ev[type].death)||'burst';s.mode='walk';s.rp=null;s.sc=null;s.hide=0;
  s.fallT=0;s.drops=[];s.splats=[];s.dust=[];s.camLock={x:cam.x,y:cam.y};
  s.body={x:s.x,y:s.y,vx:0,vy:0,a:0,va:0,alpha:1,sc:1};
  const b=s.body;
  if(s.death==='slide'){b.vx=-30;b.vy=40;b.va=-1.2}
  if(s.death==='drop'){b.vx=-20;b.vy=0;b.va=-2.2}
  if(s.death==='avalanche'){b.vx=-140;b.vy=60;b.va=-3;s.aval=s.aval||{t:.85}}
  if(s.death==='swept'){b.vx=-60;b.vy=60;b.va=-2;if(!s.water)s.water={x:s.x,t:0,level:1};s.water.level=1}
  if(s.death==='blown'){b.vx=-260;b.vy=-180;b.va=-7}
  if(s.death==='strike'){s.flash=1;b.vx=-10;b.vy=0}
  if(s.death==='burst')burst();
}
function burst(){
  const s=S,px=s.x,py=s.y,sc=TUNE.playerH/120,type=s.ev&&s.ev.type;
  const kick=['rockhit','bombhit','collapse','eruption'].includes(type)?[-160,-260]:[-40,-160];
  s.parts=partImgs.map((p,i)=>({img:p.c,w:p.w*sc,h:p.h*sc,x:px+(p.x+p.w/2-50)*sc,y:py+(p.y+p.h/2-120)*sc,
    vx:kick[0]+(Math.random()-.5)*220,vy:kick[1]-Math.random()*180,a:0,va:(Math.random()-.5)*14,rest:0,k:p.k,
    rd:s.d+90+Math.random()*120}));
  // 血の表現（rules.blood）。出さないときは、土ぼこりにする
  const blood=!!R.blood,n=blood?34:22;
  const joints=[[0,-62],[-14,-40],[14,-40],[0,-20]];
  for(let i=0;i<n;i++){const j=joints[i%joints.length];
    s.drops.push({x:px+j[0]*sc*2.2,y:py+j[1]*sc,vx:(Math.random()-.5)*320-40,vy:-120-Math.random()*300,r:blood?1.8+Math.random()*2.6:3+Math.random()*4,
      c:blood?(Math.random()<.5?'#b3121b':'#8e0d14'):'rgba(150,135,115,.75)',life:blood?9:1.4+Math.random()*.8,blood,rd:s.d+20+Math.random()*180})}
}
function dustAt(x,y,kind,n){const s=S;for(let i=0;i<n;i++){const snow=kind==='snow',water=kind==='water';
  s.dust.push({x:x+(Math.random()-.5)*26,y:y+(Math.random()-.5)*10,vx:(Math.random()-.5)*60+20,vy:-30-Math.random()*60,r:snow?5+Math.random()*6:6+Math.random()*8,
    life:1.2+Math.random()*.8,max:2,c:water?'rgba(120,150,170,':snow?'rgba(250,252,255,':'rgba(150,135,115,'})}}
function fallTick(dt){
  const s=S;s.fallT+=dt;const b=s.body;
  if(s.death==='burst'){
    for(const p of s.parts){if(p.rest>1)continue;p.vy+=TUNE.grav*.7*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
      const gy=ridgeY(p.x)+p.rd;if(p.y>gy&&p.vy>0){p.y=gy;p.vy*=-.3;p.vx*=.5;p.va*=.5;if(Math.abs(p.vy)<40){p.vy=0;p.rest+=dt*3}}}
    for(const d of s.drops){if(d.dead)continue;d.life-=dt;if(!d.blood){d.x+=d.vx*dt*.5;d.y+=d.vy*dt*.4;d.vy+=200*dt;d.r+=dt*6;if(d.life<=0)d.dead=1;continue}
      d.vy+=TUNE.grav*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const gy=ridgeY(d.x)+d.rd;if(d.y>=gy&&d.vy>0){d.dead=1;if(s.splats.length<60)s.splats.push({x:d.x,d:d.rd,r:d.r*(1.3+Math.random()),c:d.c})}}
  }else if(s.death==='slide'||s.death==='swept'||s.death==='drop'||s.death==='avalanche'||(s.death==='strike'&&s.fallT>.6)){
    if(s.aval)s.aval.t+=dt*.5;
    // 斜面をすべり落ちる（だんだん速く）。砂ぼこり・雪けむり・水しぶきを立てる
    b.vy+=(s.death==='swept'?260:330)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt*(s.death==='swept'?1:.6);
    const z=zoneAt(b.x);s.dustT=(s.dustT||0)-dt;
    if(s.dustT<=0){s.dustT=.03;dustAt(b.x,b.y,s.death==='swept'?'water':(z.off==='snow'||s.death==='avalanche')?'snow':'dust',s.death==='avalanche'?7:4)}
    if(R.blood&&s.death!=='swept'&&Math.random()<.25&&s.splats.length<40)s.splats.push({x:b.x+(Math.random()-.5)*8,d:b.y-ridgeY(b.x),r:1.5+Math.random()*1.5,c:'rgba(140,14,20,.7)'});
  }else if(s.death==='blown'){
    b.vy+=420*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;b.sc=Math.max(.55,b.sc-dt*.15);
  }else if(s.death==='dusk'){
    s.crouch=Math.min(1,s.fallT*1.2);b.alpha=Math.max(.35,1-s.fallT*.25);
  }
  for(const d of s.dust){d.life-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy+=20*dt;d.r+=dt*10}
  s.dust=s.dust.filter(d=>d.life>0);
  if(s.flash>0)s.flash=Math.max(0,s.flash-dt*(s.fallT<.5?1.2:3));
  const wait=s.death==='dusk'?3.2:s.death==='burst'?2.8:3.4;
  if(s.fallT>wait&&!s.markAsked){s.markAsked=1;askMark()}
}
function askMark(){
  const s=S;let ic=0,ph=null;
  const kinds=['応援','無念','注意'];
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>${s.fellBy==='time'?'日がくれて、これ以上登れなくなりました':'滑落しました'}</h2>
    <p>この地点に標識を立てます。あとから同じ山を登る人の画面に出ます。名前は出ません。斜面に残るあなたの亡きがらは、あとから来た人のお守りになります。</p>
    <h3>アイコンを1つ選んでください</h3>
    <div class="ic">${TUNE.icons.map((n,i)=>`<button data-ic="${i}" class="${i===0?'on':''}" title="${n}" aria-label="${n}">${iconSvg(i)}</button>`).join('')}</div>
    <h3>文を1つ選んでください</h3>
    ${kinds.map(k=>`<p class="small">${k}</p><div class="ph">${INIT.phrases.filter(p=>p.kind===k).map(p=>`<button data-ph="${p.id}">${esc(p.text)}</button>`).join('')}</div>`).join('')}
    <p class="row" style="margin-top:12px"><button class="main" id="mk" disabled>標識を立てる</button></p></div></div>`;
  ui.querySelectorAll('[data-ic]').forEach(b=>b.onclick=()=>{ic=+b.dataset.ic;ui.querySelectorAll('[data-ic]').forEach(x=>x.classList.toggle('on',x===b))});
  ui.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{ph=b.dataset.ph;ui.querySelectorAll('[data-ph]').forEach(x=>x.classList.toggle('on',x===b));$('#mk').disabled=false});
  $('#mk').onclick=()=>finish(false,{x:Math.round(s.fellX),icon:ic,phraseId:ph,hazard:s.fellBy==='time'?'':s.fellHaz});
}
function summit(){const s=S;s.state='done';hidePads();toast('登頂しました！',3);setTimeout(()=>finish(true,null),1400)}
