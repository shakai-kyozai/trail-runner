/* ===== 出発前の準備・練習の山 =====
   準備：山の形（seed）を先に決め、その山の天気と道のようすを見せる。重さに限りのあるリュック（PACK.cap）に、持っていく物を選んで入れる。
         重いほどスタミナが早く減る（PACK.k）。持ってこなかった道具は、山の上では使えない。前に選んだ物は、その端末に覚えておく。
   練習の山：問題も記録もない短い山で、操作を1つずつためす。はじめての人には、先に練習をすすめる。 */
// 練習の山：練習するたびに新しく作る。やること（PTASK）をすべてためせるように、岩壁・一枚岩・倒れた木・川（浅い川と深い川）がある形を選ぶ
const PRACTICE={lv:2,tries:40};
function practiceSeed(){let best=null,bs=-1;for(let i=0;i<PRACTICE.tries;i++){const sd='p'+Date.now().toString(36)+i.toString(36)+Math.random().toString(36).slice(2,5),c=genCourse(PRACTICE.lv,sd,{rivers:['ford','deep']});
  const rv=c.rivers||[],sc=(c.walls.some(w=>!w.rope)?1:0)+(c.walls.some(w=>w.rope)?1:0)+(c.plats.some(p=>p.logs&&p.logs.length)?1:0)+(rv.some(r=>r.kind==='ford')?1:0)+(rv.some(r=>r.kind==='deep')?1:0);
  if(sc>bs){bs=sc;best=sd}if(sc>=5)break}return best}
const PACKKEY='trailPack',PRACKEY='trailPracticed';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* ---- 持ち物（engine/inv.js の、体の装備とリュック・チョッキのます目）。前に選んだ形を、その端末に覚えておく ---- */
// p＝{v:2, spec（持ち物の形）, cargo（リュックに入れた物資の数。spec の中の cargo の数と同じ）}。前の形（carry・food）は、大きいリュックとチョッキに入れなおす
function packFit(p){const cg=Math.max(0,Math.min(RIV.cargo.max,(p&&p.cargo)|0));
  if(!p||p.v!==2||!p.spec)invDefault(p&&p.carry||{pole:1},p&&p.food!=null?p.food:2);else invFromSpec(p.spec);
  // 前の形（物資を数だけで持っていた）は、リュックのます目に入れなおす
  let n=cargoCount();while(n<cg&&autoPut(mkIt('cargo')))n++;
  return{v:2,spec:invSpec(),cargo:cargoCount()}}
const cargoCount=()=>allIt().filter(it=>it.k==='cargo').length;
function packW(p){packFit(p);return Math.round(allIt().reduce((a,it)=>a+itKg(it),0)*10)/10}
function packCarry(){const c={};for(const it of allIt())if(!isCont(it.k)&&it.k!=='food'&&it.lost==null)c[it.k]=1;return c}
function packLoad(lv){let p=null;try{p=JSON.parse(lsGet(PACKKEY)||'null')}catch(e){}if(!p)p={carry:{pole:1},food:LEVELS[lv-1].food==null?2:LEVELS[lv-1].food};return packFit(p)}
// 物資：リュックのます目に入れて運ぶ。山小屋のない山では、持っていかない
function packExtra(p,lv){p=packFit(p);if(lv&&!LEVELS[lv-1].huts){for(const it of allIt().filter(o=>o.k==='cargo'))takeOut(it);p={v:2,spec:invSpec(),cargo:0}}
  const w=allIt().reduce((a,it)=>a+itKg(it),0),c=packCarry(),food=allIt().filter(it=>it.k==='food').length,cg=cargoCount();
  return{inv:p.spec,carry:c,food,oxy:c.oxy?100:0,packK:1+PACK.k*(w-contKg())/PACK.cap,packW:Math.round(w*10)/10,cargo:cg,cargoN:cg,delivered:0}}
/* ---- その山の天気と道のようす ---- */
function prepInfo(lv,seed){const L=LEVELS[lv-1],c=genCourse(lv,seed),F=[];
  const slab=c.walls.filter(w=>w.rope).length,wall=c.walls.filter(w=>!w.rope).length,ice=c.plats.filter(p=>p.ice).length,crev=c.gaps.filter(g=>g.kind==='crev').length,gap=c.gaps.length-crev;
  F.push({t:`天気：${L.name}。${L.blizzard?'雪と強い風で、前が見えにくくなります。':L.rain>=1?'雨で道がぬれて、すべりやすくなります。':L.wind>=.9?'ときどき、体が流されるほどの突風が吹きます。':L.wind>=.45?'風があります。':'おだやかな天気です。'}`});
  if(L.cold)F.push({t:`${L.blizzard?'吹雪':L.rain>=1?'雨':'冷たい風'}で体が冷えます。雨具がないと、スタミナが減りつづけます。`,need:'rain'});
  if(slab)F.push({t:`手がかりのない一枚岩が${slab}か所あります。ロープがないと登れません。`,need:'rope',must:1});
  if(wall)F.push({t:`岩壁が${wall}か所あります。手と足で登ります（道具はいりません）。`});
  if(gap)F.push({t:`岩のすき間が${gap}か所あります。手前でジャンプします。`});
  {const rv=c.rivers||[],fo=rv.filter(r=>r.kind==='ford').length,dp=rv.filter(r=>r.kind==='deep').length,ri=L.rain>=1?rv.length:rv.filter(r=>r.rise).length;
    if(fo)F.push({t:`浅い川が${fo}か所あります。歩いてわたります。水の中ではスタミナが急に減るので、食料を食べてから入ります。`,need:'food'});
    if(dp)F.push({t:`深い川が${dp}か所あります。岸でロープにつかまり、F・J を交互に押してわたります。`});
    if(ri)F.push({t:`${L.rain>=1?'雨で、':'上流の雨や雪どけで、'}時間がたつほど水かさが増える川が${ri}か所あります。早いうちにわたります。`})}
  if(L.blizzard)F.push({t:'吹雪で、ゴーグルに雪がついて前が見えにくくなります。E キーで雪をぬぐいます。'});
  if(ice)F.push({t:`凍った斜面が${ice}か所あります。アイゼンがないと、すべります。`,need:'cramp'});
  if(c.snow)F.push({t:'上のほうは雪の斜面です。ピッケルがあると、すべっても止まれます。',need:'axe'});
  if(crev)F.push({t:`雪の割れ目（クレバス）が${crev}か所あります。ピッケルがあると、落ちかけても止まれます。`,need:'axe'});
  if(c.thinY>-1e9)F.push({t:'山頂の近くは空気がうすくなります。酸素ボンベがないと息が苦しくなり、めまいが起きます。',need:'oxy'});
  F.push({t:'急な坂が続くと、つかれます。ストックがあると、つかれにくくなります。',need:'pole'});
  F.push({t:'時間がかかると、日がくれます。ヘッドランプがあると、足もとが見えます。',need:'lamp'});
  F.push({t:`スタミナの減りやすさ：${(L.stamK||1)>=1.8?'とても大きい':(L.stamK||1)>=1.4?'大きい':'ふつう'}。食料1つで、スタミナが${TT.st.food}もどります。`,need:'food'});
  if(L.huts)F.push({t:`山小屋が${L.huts}軒あります。問題に正しく答えると、食料などを1つもらえます。`});
  return F}
const iconSrc=k=>{const n=aname('icon_'+k,0);if(!n)return'';const im=IMG[n];if(im)return im.src;const emb=window.__yamaAssets||{},base=window.__yamaBase;return emb[n]||(base?base+'assets/'+n+'.webp':'')};
// 準備の画面（el の中に作る）。左：その山の天気と道のようす。右：持ち物（体の装備・リュック・チョッキ）と置き場。onChange(p) で、選んだ物を返す
function prepPanel(el,lv,seed,p,onChange){const F=prepInfo(lv,seed);let msg='';p=packFit(p);
  const save=()=>{p={v:2,spec:invSpec(),cargo:cargoCount()};lsSet(PACKKEY,JSON.stringify(p));onChange&&onChange(p)};
  const canAdd=k=>{const it=mkIt(k);if(autoPut(it)){takeOut(it);INV.ver++;return true}return false};
  const stash=()=>{const has=packCarry(),fc=allIt().filter(it=>it.k==='food').length,cc=cargoCount(),ic=k=>iconSrc(k)?`<img src="${iconSrc(k)}" alt="">`:'';
    // 置き場：絵つきのタイルを横に並べる（入れ物 → 道具 → 食料）。入れた物には「✓」がつく
    const cpic=k=>k==='vest'?'<svg viewBox="0 0 48 48" width="44" height="44"><path d="M14 6l6 6h8l6-6 6 6v30H28V20h-8v22H8V12z" fill="#7a8a5a" stroke="#3a3f46" stroke-width="2"/><rect x="11" y="26" width="8" height="8" fill="#5d6b44"/><rect x="29" y="26" width="8" height="8" fill="#5d6b44"/></svg>'
      :`<svg viewBox="0 0 48 48" width="${k==='pack_l'?46:36}" height="${k==='pack_l'?46:36}"><path d="M16 10c0-8 16-8 16 0" fill="none" stroke="#3a3f46" stroke-width="3"/><rect x="9" y="10" width="30" height="34" rx="8" fill="#b5722e" stroke="#3a3f46" stroke-width="2"/><rect x="14" y="26" width="20" height="13" rx="3" fill="#8e5720"/><rect x="9" y="16" width="30" height="5" fill="#8e5720"/></svg>`;
    return [...['pack_s','pack_l','vest'].map(k=>{const on=allIt().some(it=>it.k===k);return{html:`<button data-sk="${k}" class="tile${on?' on':''}" title="${esc(CONT[k].sub)}">${on?'<i>✓</i>':''}<span class="pic">${cpic(k)}</span><b>${esc(CONT[k].name)}</b><small>${CONT[k].kg}kg・${CONT[k].w}×${CONT[k].h}ます</small></button>`}}),
      {html:'<span class="sep"></span>'},
      ...ITEMS.filter(i=>i.k!=='food').map(it=>{const on=!!has[it.k],dis=!on&&!canAdd(it.k);return{html:`<button data-sk="${it.k}" data-gear="${it.k}" class="tile${on?' on':''}" ${dis?'disabled':''} title="${esc(it.desc)}">${on?'<i>✓</i>':''}<span class="pic">${ic(it.k)}</span><b>${it.name}</b><small>${it.kg}kg・${ISZ[it.k][0]}×${ISZ[it.k][1]}ます</small></button>`}}),
      {html:`<div class="tile food${fc>0?' on':''}"><span class="pic">${ic('food')}</span><b>食料</b><small>1つ ${ITEMS.find(i=>i.k==='food').kg}kg・1×1ます</small><span class="pm"><button data-sk="food" data-sd="-1" data-food="-1" ${fc<=0?'disabled':''}>－</button><b class="fn">${fc}</b><button data-sk="food" data-sd="1" data-food="1" ${canAdd('food')?'':'disabled'}>＋</button></span></div>`},
      ...(LEVELS[lv-1].huts?[{html:`<div class="tile food cargo${cc>0?' on':''}" title="山小屋に届けると、1つにつき食料が${RIV.cargo.food}つもらえ、届けた数が記録に残ります。転んだり落ちかけたりすると、1つ落とします。"><span class="pic">${CARGOPIC}</span><b>山小屋への物資</b><small>1つ ${RIV.cargo.kg}kg・${ISZ.cargo[0]}×${ISZ.cargo[1]}ます</small><span class="pm"><button data-sk="cargo" data-sd="-1" data-cargo="-1" ${cc<=0?'disabled':''}>－</button><b class="fn">${cc}</b><button data-sk="cargo" data-sd="1" data-cargo="1" ${cc<RIV.cargo.max&&canAdd('cargo')?'':'disabled'}>＋</button></span></div>`}]:[])]};
  const onStash=(k,d)=>{msg='';
    if(k==='cargo'){if(d>0){if(cargoCount()>=RIV.cargo.max)msg=`物資は${RIV.cargo.max}つまでです。`;else if(!autoPut(mkIt('cargo')))msg='物資を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='cargo').pop();if(f){takeOut(f);INV.ver++}}}
    else if(k==='food'){if(d>0){if(!autoPut(mkIt('food'),['chest','back']))msg='食料を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='food').pop();if(f){takeOut(f);INV.ver++}}}
    else if(isCont(k)){const cur=allIt().find(it=>it.k===k);if(cur){const s=whereIt(cur).slot;INV.g[s]=[];takeOut(cur);INV.ver++;msg=`${CONT[k].name}をはずしました。中に入れていた物は、置き場にもどしました。`}
      else{const r=equipTo(CONT[k].slot,mkIt(k));if(r&&r.left&&r.left.length)msg='新しい入れ物に入りきらなかった物は、置き場にもどしました。'}}
    else{const cur=allIt().find(it=>it.k===k);if(cur){takeOut(cur);INV.ver++}else if(!autoPut(mkIt(k)))msg='入れる場所が空いていません。'}
    save();paint()};
  let pn=null;
  const paint=()=>{const c=packCarry();
    el.innerHTML=`<div class="prep">
      <div><h3>この山の天気と道のようす</h3><ul class="fc">${F.map(f=>`<li ${f.need?`data-need="${f.need}"`:''} class="${f.must&&!c[f.need]?'warn':''}">${f.need&&iconSrc(f.need)?`<img src="${iconSrc(f.need)}" alt="">`:'<span class="dot"></span>'}<span>${esc(f.t)}</span></li>`).join('')}</ul></div>
      <div><h3>持ち物（体につける物と、リュック・チョッキに入れる物）</h3>
      <p class="small">リュックやチョッキのます目に、物の大きさの分だけ入ります。重いほど、スタミナが早く減ります。持ってこなかった道具は、山の上では使えません。体の「手」「足」などにつけた物は、出発したときから使っています。</p>
      <p class="small"><b>山の上では、数字キー 1〜8（または画面の下の列をタッチ）で道具や食料を使えます。</b>左上の数字がその物のキーです。体につけた物とチョッキの物はすぐに出せますが、リュックの中の物は出すのに少し時間がかかり、その間は立ち止まります。</p>
      <div id="invp"></div>${msg?`<p class="warnp">${esc(msg)}</p>`:''}
      ${LEVELS[lv-1].huts?`<p class="small">山小屋へ運ぶ物資は、リュックのます目に入れて運びます（${RIV.cargo.max}つまで）。山小屋に届けると、1つにつき食料が${RIV.cargo.food}つもらえ、届けた数が記録に残ります。転んだり落ちかけたりすると、1つ落とします。</p>`:''}
      ${F.some(f=>f.must&&!c[f.need])?'<p class="warnp">この山には、ロープがないと登れない所があります。</p>':''}</div></div>`;
    pn=invPanel(el.querySelector('#invp'),{mode:'prep',get stash(){return stash()},onStash,onChange:()=>{save();paint()},
      onClickIt:it=>{if(isCont(it.k))return;const w=whereIt(it);if(w.slot){takeOut(it);if(!autoPut(it))msg='しまう場所が空いていないので、置き場にもどしました。'}else{const s=slotFor(it.k);if(s){const r=equipTo(s,it);if(typeof r==='string'&&r)msg=r}}},
      onUnstash:it=>{if(isCont(it.k)){const s=whereIt(it).slot;INV.g[s]=[]}takeOut(it);INV.ver++}});
};
  paint();save()}
/* ---- 山のレベル（rules.chooseLevel が true のとき、生徒がえらぶ。はじめは先生が決めた山のレベル） ---- */
function lvNames(){const L=Array.isArray(R.levels)?R.levels:[];return [1,2,3,4,5].map(n=>{const x=L.find(l=>+l.level===n)||{};
  return{n,name:String(x.name||['ハイキング','山歩き','登山','険しい山','吹雪の山'][n-1]),hard:x.mix&&x.mix.hard!=null?+x.mix.hard:null}})}
const lvName=n=>(lvNames()[n-1]||{}).name||'';
function levelRow(cur,rec,can){return `<div class="lvrow">${lvNames().map(l=>`<button data-lv="${l.n}" class="${l.n===cur?'on':''}" ${can?'':'disabled'}><b>レベル${l.n}　${esc(l.name)}</b><br><small>${esc(LEVELS[l.n-1].name)}${l.hard!=null?'・むずかしい問題 '+l.hard+'％':''}</small>${l.n===rec?'<em>先生のおすすめ</em>':''}</button>`).join('')}</div>`}
/* ---- 一人で登る：準備 ---- */
function prepSolo(mtn){vsQuit();const rec=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3))),seed='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);let lv=rec,pk=packLoad(lv);
  ui.innerHTML=`<div class="ov"><div class="card wide"><h1>出発の準備</h1><p><b>${esc(mtn.name)}</b>　<span id="lvt"></span></p>
    ${R.chooseLevel?'<h3>山のレベルをえらぶ</h3><div id="lvs"></div>':''}
    <div id="prep"></div><p class="row" style="margin-top:10px"><button class="main" id="pgo">この持ち物で出発する</button><button id="bk">山を選ぶ画面にもどる</button></p></div></div>`;
  const draw=()=>{$('#lvt').textContent=`レベル${lv}　${lvName(lv)}（${LEVELS[lv-1].name}）`;const s=$('#lvs');if(s){s.innerHTML=levelRow(lv,rec,true);s.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;draw()})}
    prepPanel($('#prep'),lv,seed,pk,p=>{pk=p})};
  draw();$('#bk').onclick=showSelect;
  $('#pgo').onclick=()=>{$('#pgo').disabled=true;startClimb(Object.assign({},mtn,{level:lv}),seed,pk)}}
// はじめての人には、先に練習の山をすすめる
function askPractice(go){if(lsGet(PRACKEY)){go();return}
  ui.innerHTML=`<div class="ov"><div class="card"><h2>はじめての人へ</h2><p>トレイルランナーは、歩く・ジャンプ・ダッシュ・岩壁を登る・ロープ・リュックの道具など、操作がたくさんあります。</p>
    <p>はじめての人は、問題の出ない「練習の山」で、操作を1つずつためしてから登ります。2分ほどで終わります。</p>
    <p class="row"><button class="main" id="gopr">練習の山へ</button><button id="nopr">練習しないで登る</button></p></div></div>`;
  $('#gopr').onclick=startPractice;$('#nopr').onclick=()=>{lsSet(PRACKEY,'skip');go()}}
/* ---- 練習の山 ---- */
const PTASK=[['walk','← → で歩く'],['jump','スペースでジャンプして、倒れた木をこえる'],['dash','Shift を押しながら歩いて、ダッシュする'],['bag','3 キーでストックを手に持つ（I でリュックを開いてもよい）'],
  ['wall','岩壁を、F・J を交互にリズムよく押して登る'],['rope','1 キーでロープを出して、一枚岩を F・J でたぐって登る'],['eat','8 キーで食料を食べる'],['ford','浅い川を歩いてわたる'],['deep','深い川を、ロープ（F・J を交互に押す）でわたる'],['top','山頂に着く']];
async function startPractice(){vsQuit();await (window.__yamaLibs||Promise.resolve());
  const mtn={name:'練習の山',unitId:'',level:PRACTICE.lv};
  if(!beginClimb(mtn,[],[],practiceSeed(),{practice:{done:{},x0:null,dashT:0},limit:900,carry:{rope:1,axe:1,pole:1,cramp:1,lamp:1,rain:1},food:3,oxy:0}))return;
  LV=Object.assign({},LEVELS[0],{n:0,name:'練習の山',huts:0,trip:.15});C.bigs={};C.huts=[];C.boards=[];
  toast('<b>練習の山</b>です。問題は出ません。右上の「やること」を、上から順にためします。<br><span class="small">Esc で練習をやめます。</span>',5)}
function practiceTick(dt){const s=S,P=s.practice;if(!P||!CH)return;const d=P.done,x=CH.base.position.x;if(P.x0==null)P.x0=x;
  const ok=k=>{if(!d[k]){d[k]=1;const t=PTASK.find(q=>q[0]===k);toast(`できました：${t?t[1]:''}`,1.8)}};
  if(Math.abs(x-P.x0)>80)ok('walk');
  // 倒れた木の手前から向こう側へ移ったら、こえたことにする
  if(!d.jump){P.side=P.side||{};for(const p of C.plats){if(s.plat!==p.id)continue;for(const L of p.logs||[]){const k=p.id+':'+Math.round(L);if(Math.abs(x-L)<90){const sd=Math.sign(x-L);if(P.side[k]&&sd&&P.side[k]!==sd)ok('jump');if(sd)P.side[k]=sd}}}}
  if(s.dashing){P.dashT+=dt;if(P.dashT>.8)ok('dash')}
  if(s.eq&&s.eq.hand==='pole')ok('bag');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&!s.mant.w.rope)ok('wall');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&s.mant.w.rope)ok('rope');
  if(s.eat)ok('eat');
  for(const r of C.rivers||[])if(x>r.b+6&&s.plat!==r.p&&(s.riverSeen=s.riverSeen||{})[r.id]){ok(r.kind==='ford'?'ford':'deep')}
  for(const r of C.rivers||[])if(x>r.a&&x<r.b)(s.riverSeen=s.riverSeen||{})[r.id]=1}
function drawPractice(){const P=S&&S.practice;if(!P)return;g.setTransform(KS,0,0,KS,0,0);const w=420,x0=LW-80-w,y0=14,h=40+PTASK.length*26;
  g.fillStyle='rgba(36,58,44,.93)';g.strokeStyle='#18231c';g.lineWidth=3;g.beginPath();g.roundRect(x0,y0,w,h,12);g.fill();g.stroke();
  g.fillStyle='#f3ead2';g.font='bold 16px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillText('やること（練習の山）',x0+12,y0+25);
  PTASK.forEach(([k,t],i)=>{const y=y0+50+i*26,dn=P.done[k];g.fillStyle=dn?'#9ccf62':'#ffffff';g.font=(dn?'':'')+'14px "BIZ UDPGothic",sans-serif';
    g.fillText((dn?'✓ ':'□ ')+t,x0+14,y)})}
function practiceDone(){const s=S;s.state='done';hidePads();lsSet(PRACKEY,'1');s.practice.done.top=1;const n=PTASK.filter(t=>s.practice.done[t[0]]).length;
  setTimeout(()=>{stopLoop();S=null;ui.innerHTML=`<div class="ov"><div class="card"><h2>練習の山の山頂に着きました</h2>
    <p>やることのうち、${n}つ／${PTASK.length}つができました。</p>
    ${n<PTASK.length?`<p class="small">できなかったこと：${PTASK.filter(t=>!s.practice.done[t[0]]).map(t=>esc(t[1])).join('、')}</p>`:''}
    <p>本番の山では、ミスをすると問題が出ます。正しく答えると命拾いします。出発の前に、天気と道のようすを見て、リュックに入れる物を選びます。</p>
    <p class="row"><button class="main" id="bk">山を選ぶ画面にもどる</button><button id="again">もう一度練習する</button></p></div></div>`;
    $('#bk').onclick=showSelect;$('#again').onclick=startPractice},1500)}
function practiceQuit(){if(!S||!S.practice)return;stopLoop();hidePads();S=null;showSelect()}
addEventListener('keydown',e=>{if(e.code==='Escape'&&S&&S.practice&&S.state!=='done'){e.preventDefault();practiceQuit()}});
