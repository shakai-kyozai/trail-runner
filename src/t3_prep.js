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
/* ---- 持ち物 ---- */
function packW(p){let w=0;for(const it of ITEMS){if(it.k==='food')w+=it.kg*(p.food||0);else if(p.carry[it.k])w+=it.kg}return Math.round(w*10)/10}
function packFit(p){p={carry:Object.assign({},p&&p.carry||{}),food:Math.max(0,Math.min(PACK.foodMax,(p&&p.food)|0)),cargo:Math.max(0,Math.min(RIV.cargo.max,(p&&p.cargo)|0))};for(const k in p.carry)if(!ITEMS.some(i=>i.k===k&&k!=='food'))delete p.carry[k];
  while(packW(p)>PACK.cap&&p.food>0)p.food--;for(const it of ITEMS.slice().reverse())if(packW(p)>PACK.cap&&p.carry[it.k])delete p.carry[it.k];return p}
function packLoad(lv){let p=null;try{p=JSON.parse(lsGet(PACKKEY)||'null')}catch(e){}if(!p)p={carry:{pole:1},food:LEVELS[lv-1].food==null?2:LEVELS[lv-1].food};return packFit(p)}
// 物資（背負子）：リュックの重さの上限には入らないが、重さの分だけスタミナが早く減る
function packExtra(p,lv){p=packFit(p);const w=packW(p),cg=lv&&!LEVELS[lv-1].huts?0:p.cargo,cw=cg*RIV.cargo.kg;return{carry:Object.assign({},p.carry),food:p.food,oxy:p.carry.oxy?100:0,packK:1+PACK.k*(w+cw)/PACK.cap,packW:w,cargo:cg,cargoN:cg,delivered:0}}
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
    if(dp)F.push({t:`深い川が${dp}か所あります。岸で ↑ を押すと吊り橋、↓ を押すとロープでわたります。`});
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
// 準備の画面（el の中に作る）。onChange(p) で、選んだ物を返す
function prepPanel(el,lv,seed,p,onChange){const F=prepInfo(lv,seed);
  const draw=()=>{const w=packW(p),cap=PACK.cap,full=w/cap;
    el.innerHTML=`<div class="prep">
      <div><h3>この山の天気と道のようす</h3><ul class="fc">${F.map(f=>`<li ${f.need?`data-need="${f.need}"`:''} class="${f.must&&!p.carry[f.need]?'warn':''}">${f.need&&iconSrc(f.need)?`<img src="${iconSrc(f.need)}" alt="">`:'<span class="dot"></span>'}<span>${esc(f.t)}</span></li>`).join('')}</ul></div>
      <div><h3>リュックに入れる物</h3>
      <div class="pw"><span>重さ <b>${w}</b> ／ ${cap} kg</span><div class="pbar"><i style="width:${Math.min(100,full*100)}%;background:${full>.85?'#c8541e':full>.6?'#e0a21b':'#2d8a4e'}"></i></div></div>
      <p class="small">重いほど、スタミナが早く減ります（いまは ${Math.round(PACK.k*full*100)}％多く減ります）。持ってこなかった道具は、山の上では使えません。</p>
      <div class="gear">${ITEMS.filter(i=>i.k!=='food').map(it=>{const on=!!p.carry[it.k],dis=!on&&w+it.kg>cap+1e-9;
        return `<button data-gear="${it.k}" class="${on?'on':''}" ${dis?'disabled':''}>${iconSrc(it.k)?`<img src="${iconSrc(it.k)}" alt="">`:''}<span><b>${it.name}</b>　${it.kg}kg${on?'　<em>入れた</em>':''}<br><small>${esc(it.desc)}</small></span></button>`}).join('')}
        <div class="food">${iconSrc('food')?`<img src="${iconSrc('food')}" alt="">`:''}<span><b>食料</b>（1つ ${ITEMS.find(i=>i.k==='food').kg}kg・${PACK.foodMax}つまで）</span>
          <button data-food="-1" ${p.food<=0?'disabled':''}>－</button><b class="fn">${p.food}</b><button data-food="1" ${p.food>=PACK.foodMax||w+ITEMS.find(i=>i.k==='food').kg>cap+1e-9?'disabled':''}>＋</button></div></div>
      ${LEVELS[lv-1].huts?`<div class="food cargo"><span><b>山小屋へ運ぶ物資（背負子）</b>（1つ ${RIV.cargo.kg}kg・${RIV.cargo.max}つまで）<br><small>リュックとは別に背負います。山小屋に届けると、1つにつき食料が${RIV.cargo.food}つもらえ、届けた数が記録に残ります。重いほどスタミナが早く減り、転んだり落ちかけたりすると1つ落とします。</small></span>
          <button data-cargo="-1" ${p.cargo<=0?'disabled':''}>－</button><b class="fn">${p.cargo}</b><button data-cargo="1" ${p.cargo>=RIV.cargo.max?'disabled':''}>＋</button></div>`:''}
      ${F.some(f=>f.must&&!p.carry[f.need])?'<p class="warnp">この山には、ロープがないと登れない所があります。</p>':''}</div></div>`;
    el.querySelectorAll('[data-gear]').forEach(b=>b.onclick=()=>{const k=b.dataset.gear;if(p.carry[k])delete p.carry[k];else p.carry[k]=1;p=packFit(p);lsSet(PACKKEY,JSON.stringify(p));draw();onChange&&onChange(p)});
    el.querySelectorAll('[data-food]').forEach(b=>b.onclick=()=>{p.food+=+b.dataset.food;p=packFit(p);lsSet(PACKKEY,JSON.stringify(p));draw();onChange&&onChange(p)});
    el.querySelectorAll('[data-cargo]').forEach(b=>b.onclick=()=>{p.cargo=(p.cargo||0)+(+b.dataset.cargo);p=packFit(p);lsSet(PACKKEY,JSON.stringify(p));draw();onChange&&onChange(p)})};
  draw();onChange&&onChange(p)}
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
const PTASK=[['walk','← → で歩く'],['jump','スペースでジャンプして、倒れた木をこえる'],['dash','Shift を押しながら歩いて、ダッシュする'],['bag','I でリュックを開き、ストックを手に持つ'],
  ['wall','岩壁を、F・J を交互にリズムよく押して登る'],['rope','リュックからロープを出して、一枚岩を F・J でたぐって登る'],['eat','リュックから食料を出して食べる'],['ford','浅い川を歩いてわたる'],['deep','深い川を、吊り橋（↑）かロープ（↓）でわたる'],['top','山頂に着く']];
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
  g.fillStyle='rgba(247,244,238,.95)';g.strokeStyle='#3a3f46';g.lineWidth=2;g.beginPath();g.roundRect(x0,y0,w,h,10);g.fill();g.stroke();
  g.fillStyle='#1d232b';g.font='bold 16px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillText('やること（練習の山）',x0+12,y0+25);
  PTASK.forEach(([k,t],i)=>{const y=y0+50+i*26,dn=P.done[k];g.fillStyle=dn?'#2f7a4b':'#1d232b';g.font=(dn?'':'')+'14px "BIZ UDPGothic",sans-serif';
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
