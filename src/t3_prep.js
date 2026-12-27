/* ===== 出発前の準備・練習の山 =====
   準備：山の形（seed）を先に決め、その山の天気と道のようすを見せる。重さに限りのあるリュック（PACK.cap）に、持っていく物を選んで入れる。
         重いほどスタミナが早く減る（PACK.k）。持ってこなかった道具は、山の上では使えない。前に選んだ物は、その端末に覚えておく。
   練習の山：問題も記録もない短い山で、操作を1つずつためす。はじめての人には、先に練習をすすめる。 */
// 練習の山：高尾山の6号路（沢ぞいの道）で、5月の晴れた日に登る。形は、練習するたびに変わる。部品の順番は engine/env.js の NVT.prac
const PRACTICE={lv:2,tries:14,k:'takao',mon:4,st:9,rt:'kiyo-biwa-oyam-top'};
function practiceSeed(){const m=wM(PRACTICE.k);let sd='p';for(let i=0;i<80;i++){sd='p'+i;if(wDays(m,PRACTICE.mon,sd)[0].k==='high')break}
  let best=null,bs=-1;for(let i=0;i<PRACTICE.tries;i++){const s=wSeed({k:PRACTICE.k,mon:PRACTICE.mon,day:0,st:PRACTICE.st,rt:PRACTICE.rt,sd,rn:Math.random().toString(36).slice(2,8)}),c=genCourse(PRACTICE.lv,s,{plan:Object.assign(wParse(s),{prac:1})}),rv=c.rivers||[],W=c.walls;
    const sc=(W.some(w=>!w.rope)?1:0)+(W.some(w=>w.rope)?1:0)+(c.plats.some(p=>p.logs&&p.logs.length)?1:0)+(rv.some(r=>r.kind==='ford')?1:0)+(rv.some(r=>r.kind==='deep')?1:0)+(W.some(w=>!w.rope&&w.by-w.top>200&&Math.abs(w.ex-w.bx-14)<52)?1:0);
    if(sc>bs){bs=sc;best=s}if(sc>=6)break}return best}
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
const DAYIC={sun:'sun',thun:'bolt',come:'rain',pass:'wind',rain:'rain',side:'cloud',wind:'wind'};
// 道のようす：{i 絵記号, n 数, t 短い名前, d くわしい文}。道具がいる所：{need 道具, w 短いわけ, d くわしい文, must ないと登れない}
function prepInfo(lv,seed){const plan=wParse(seed);if(plan)return prepNv(genCourse(lv,seed,{plan}));const L=LEVELS[lv-1],c=genCourse(lv,seed);const R2=[],N=[];
  const slab=c.walls.filter(w=>w.rope).length,wall=c.walls.filter(w=>!w.rope).length,ice=c.plats.filter(p=>p.ice).length,crev=c.gaps.filter(g=>g.kind==='crev').length,gap=c.gaps.length-crev,rv=c.rivers||[],fo=rv.filter(r=>r.kind==='ford').length,dp=rv.filter(r=>r.kind==='deep').length,ri=L.rain>=1?rv.length:rv.filter(r=>r.rise).length;
  const wx=`${L.blizzard?'雪と強い風で、前が見えにくくなります。':L.rain>=1?'雨で道がぬれて、すべりやすくなります。':L.wind>=.9?'ときどき、体が流されるほどの突風が吹きます。':L.wind>=.45?'風があります。':'おだやかな天気です。'}`;
  const r=(i,n,t,d)=>{if(n)R2.push({i,n,t,d})},q=(need,w,d,must)=>N.push({need,w,d,must});
  r('wall',wall,'岩壁',`岩壁が${wall}か所あります。手と足で登ります（道具はいりません）。`);r('slab',slab,'一枚岩',`手がかりのない一枚岩が${slab}か所あります。ロープがないと登れません。`);r('gap',gap,'岩のすき間',`岩のすき間が${gap}か所あります。手前でジャンプします。`);
  r('river',fo,'浅い川',`浅い川が${fo}か所あります。歩いてわたります。水の中ではスタミナが急に減るので、食料を食べてから入ります。`);r('river',dp,'深い川',`深い川が${dp}か所あります。岸でロープにつかまり、F・J を交互に押してわたります。`);if(ri)R2.push({i:'warn',n:ri,t:'増える川',d:`${L.rain>=1?'雨で、':'上流の雨や雪どけで、'}時間がたつほど水かさが増える川が${ri}か所あります。早いうちにわたります。`});
  r('ice',ice,'凍った斜面',`凍った斜面が${ice}か所あります。アイゼンがないと、すべります。`);r('crev',crev,'雪の割れ目',`雪の割れ目（クレバス）が${crev}か所あります。ピッケルがあると、落ちかけても止まれます。`);r('house',L.huts,'山小屋',`山小屋が${L.huts}軒あります。問題に正しく答えると、食料などを1つもらえます。`);
  if(slab)q('rope','一枚岩を登る',`手がかりのない一枚岩が${slab}か所あります。ロープがないと登れません。`,1);if(L.cold)q('rain',L.blizzard?'吹雪の冷えをふせぐ':L.rain>=1?'雨の冷えをふせぐ':'冷たい風をふせぐ','体が冷えます。雨具がないと、スタミナが減りつづけます。');if(ice)q('cramp','凍った斜面を歩く','アイゼンがないと、凍った斜面ですべります。');
  if(c.snow||crev)q('axe',crev?'雪の割れ目で止まる':'雪ですべっても止まる','ピッケルがあると、雪ですべったり、割れ目に落ちかけたりしても止まれます。');if(c.thinY>-1e9)q('oxy','空気がうすい山頂へ','酸素ボンベがないと息が苦しくなり、めまいが起きます。');
  q('pole','急な坂でつかれにくい','急な坂が続くと、つかれます。ストックがあると、つかれにくくなります。');q('lamp','日ぐれの足もとを照らす','時間がかかると、日がくれます。ヘッドランプがあると、足もとが見えます。');q('food',`スタミナが ${TT.st.food} もどる`,`スタミナの減りやすさは「${(L.stamK||1)>=1.8?'とても大きい':(L.stamK||1)>=1.4?'大きい':'ふつう'}」です。食料1つで、スタミナが${TT.st.food}もどります。`);
  return{wx,road:R2,need:N}}
/* 世界の山：えらんだ日・時刻・道（作戦）から、道のようすと、役に立つ道具を出す
   need の lv＝2 ないと危ない・1 あると楽。w＝短いわけ、d＝くわしい文、no＝持っていかないと、どうなるか */
function prepNv(c){const E=c.nv,Q=E.Q,H={},R2=[],N=[],r=(i,n,t,d)=>{if(n)R2.push({i,n,t,d})},q=(need,lv,w,d,no)=>{if(lv>0)N.push({need,lv,must:lv>1?1:0,w,d,no:no||''})};for(const h of wHaz(Q))H[h.k]=h.v;
  const main=c.plats.filter(p=>!p.br&&!p.det),W=c.walls.filter(w=>!w.br),n=f=>W.filter(f).length,ice=n(w=>w.ice),fix=n(w=>w.fixed),slab=n(w=>w.rope&&!w.fixed),wall=n(w=>!w.rope&&!w.ice),gs=c.gaps.filter(g=>!g.br).sort((a,b)=>a.a-b.a),gn=f=>gs.filter(f).length,crev=gn(g=>g.kind==='crev'),brg=gn(g=>g.kind==='crumble'&&g.snow),crum=gn(g=>g.kind==='crumble'&&!g.snow),gap=gs.filter((g,i)=>g.kind==='rock'&&!(g.rhy&&i&&gs[i-1].rhy&&g.a-gs[i-1].b<120)).length,rv=c.rivers||[],ford=rv.filter(v=>v.kind==='ford').length,deep=rv.length-ford,rise=rv.filter(v=>v.rise).length,icy=main.filter(p=>p.ice).length,steep=main.filter(p=>p.steepsn).length,hut=c.huts.filter(h=>h.kind==='hut').length,camp=c.huts.length-hut,snow=Q.A.some(a=>a.w.snow),wet=Q.A.some(a=>a.w.rain>.12&&!a.w.snow);
  r('wall',wall,'岩壁',`手と足で登る岩壁が${wall}か所あります。ロープを持っていくと、支点を打てます。`);r('slab',slab,'一枚岩',`手がかりのない一枚岩が${slab}か所あります。ロープをたぐって登ります。`);r('slab',fix,'くさり・はしご',`くさりやはしごのある所が${fix}か所あります。ロープはいりません。`);r('wall',ice,'氷の壁',`氷の壁が${ice}か所あります。ピッケルとアイゼンがないと、手がすぐにすべります。`);
  r('gap',gap,'岩のすき間',`岩のすき間が${gap}か所あります。手前でジャンプします。`);r('gap',crum,'くずれる足場',`乗るとくずれる足場が${crum}か所あります。止まらずにわたります。`);r('crev',brg,'雪の橋',`割れ目の上に雪がのった「雪の橋」が${brg}か所あります。止まらずにわたります。`);r('crev',crev,'雪の割れ目',`雪の割れ目（クレバス）が${crev}か所あります。ピッケルがあると、落ちかけても止まれます。`);r('ice',icy,'凍った斜面',`凍った斜面が${icy}か所あります。アイゼンがないと、すべります。`);r('ice',steep,'雪の急な斜面',`雪の急な斜面が${steep}か所あります。アイゼンがないと、歩くのがおそくなり、ときどきすべります。`);
  r('river',ford,'浅い川',`浅い川が${ford}か所あります。歩いてわたります。水の中では、スタミナが急にへります。`);r('river',deep,'深い川',`深い川が${deep}か所あります。岸のロープにつかまり、F・J を交互に押してわたります。`);if(rise)r('warn',rise,'水がふえる川',`雨や雪どけで、時間がたつほど水がふえる川が${rise}か所あります。早いうちにわたります。`);
  r('house',hut,'山小屋',`山小屋が${hut}軒あります。問題に正しく答えると、食料などを1つもらえます。休むこともできます。`);r('tent',camp,'キャンプ',`キャンプが${camp}か所あります。問題に正しく答えると、食料などを1つもらえます。休むこともできます。`);
  if(slab)q('rope',2,wall?'一枚岩を登る・支点を打つ':'一枚岩を登る',`一枚岩が${slab}か所あります。${wall?'岩壁では、支点を3つ打てます。まちがえて落ちても、支点の所で止まります。':''}`,'一枚岩では、前の登山者が残した古いロープを使うことになります。とちゅうで切れるおそれがあります。');else if(wall)q('rope',1,'岩壁に支点を打つ','岩壁に、支点を3つ打てます。まちがえて落ちても、支点の所で止まります。');
  if(ice||crev||steep||icy)q('axe',ice||crev?2:1,ice?'氷の壁を登る・雪の上で止まる':crev?'雪の割れ目で止まる':'雪ですべっても止まる',`${ice?'氷の壁では、アイゼンといっしょに使います。':''}雪の上ですべったり、割れ目に落ちかけたりしても、止まれます。`,ice?'氷の壁で、手がすぐにすべります。':'雪の割れ目に落ちかけたとき、止まれません。');
  if(ice||icy||steep)q('cramp',ice||icy||steep>2?2:1,ice?'氷の壁・凍った斜面を登る':icy?'凍った斜面を歩く':'雪の急な斜面を歩く','くつにつけるつめです。氷や雪の上で、すべりにくくなります。土や岩の道では、歩きにくくなります。',ice||icy?'氷の上で、すべります。':'雪の急な斜面で、おそくなり、ときどきすべります。');
  if(H.thin>1)q('oxy',H.thin>2?2:1,`空気がうすい ${pnN(Math.round((2800+5200*(H.thin>2?.62:.35))/100)*100)}m から上で使う`,'使うと、息が楽になります。使っている間だけ、中身がへります。','空気がうすい所で、スタミナがはやくへり、めまいがします。');
  if(H.rain||H.cold||H.wind>1)q('rain',Math.max(H.rain||0,H.cold||0)>1?2:1,wet?'雨のぬれをふせぐ':snow?'雪と風をふせぐ':'冷たい風をふせぐ','ぬれたり、風に当たったりすると、体が冷えます。体が冷えると、手がかじかんで動けなくなります。','体が冷えて、手がかじかみます。');
  if(H.dark)q('lamp',2,'暗い間の足もとを照らす','日の出の前や、日の入りのあとに歩く時間があります。','暗い所で、足もとが見えません。');else if(Q.rest<wDown(Q)+1)q('lamp',1,'日がくれても足もとが見える','山頂に着くころには、日の入りが近くなります。おくれると、暗い中を歩きます。');
  q('pole',1,H.wind>1?'坂でつかれにくい・風にたえる':'急な坂でつかれにくい','坂道でつかれにくくなり、体もふらつきにくくなります。');q('food',1,`スタミナが ${TT.st.food} もどる`,`食料1つで、スタミナが${TT.st.food}もどり、体もあたたまります。山小屋やキャンプでも、もらえることがあります。`,'つかれたとき、スタミナをもどせません。');
  const T1=Q.A.map(a=>a.w.T);N.sort((a,b)=>b.lv-a.lv);
  return{nv:1,E,Q,P:E.P,road:R2,need:N,huts:c.huts.length,d:Q.d,T:[Math.round(Math.max(...T1)),Math.round(Math.min(...T1))],feel:Math.round(Q.mF),wind:Math.round(Q.mW),hr:Q.eta-E.P.st}}
const iconSrc=k=>{const n=aname('icon_'+k,0);if(!n)return'';const im=IMG[n];if(im)return im.src;const emb=window.__yamaAssets||{},base=window.__yamaBase;return emb[n]||(base?base+'assets/'+n+'.webp':'')};
// 準備の画面（el の中に作る）。左：その山の天気・道のようす・役に立つ道具。右：持ち物（体の装備・リュック・チョッキ）と置き場。onChange(p) で、選んだ物を返す
// auto＝1（おまかせで登る）：役に立つ道具を全部と、食料を3つ入れておく。この形は、端末に覚えない（自分でえらんだ形を消さないため）
function prepPanel(el,lv,seed,p,onChange,auto){const F=prepInfo(lv,seed),hutN=F.nv?F.huts:LEVELS[lv-1].huts;let msg='';if(auto){const c={};for(const f of F.need)if(f.need!=='food')c[f.need]=1;p={carry:c,food:3};msg='おまかせで、役に立つ道具を入れました。使わない物は、押すと置き場にもどせます。'}p=packFit(p);if(!hutN)for(const it of allIt().filter(o=>o.k==='cargo'))takeOut(it);
  const save=()=>{p={v:2,spec:invSpec(),cargo:cargoCount()};if(!auto)lsSet(PACKKEY,JSON.stringify(p));onChange&&onChange(p)};
  const canAdd=k=>{const it=mkIt(k);if(autoPut(it)){takeOut(it);INV.ver++;return true}return false};
  const stash=()=>{const has=packCarry(),fc=allIt().filter(it=>it.k==='food').length,cc=cargoCount(),ic=k=>iconSrc(k)?`<img src="${iconSrc(k)}" alt="">`:'';
    // 置き場：絵つきのタイルを横に並べる（入れ物 → 道具 → 食料）。入れた物には「✓」がつく
    const cpic=k=>k==='vest'?'<svg viewBox="0 0 48 48" width="44" height="44"><path d="M14 6l6 6h8l6-6 6 6v30H28V20h-8v22H8V12z" fill="#7a8a5a" stroke="#3a3f46" stroke-width="2"/><rect x="11" y="26" width="8" height="8" fill="#5d6b44"/><rect x="29" y="26" width="8" height="8" fill="#5d6b44"/></svg>'
      :`<svg viewBox="0 0 48 48" width="${k==='pack_l'?46:36}" height="${k==='pack_l'?46:36}"><path d="M16 10c0-8 16-8 16 0" fill="none" stroke="#3a3f46" stroke-width="3"/><rect x="9" y="10" width="30" height="34" rx="8" fill="#b5722e" stroke="#3a3f46" stroke-width="2"/><rect x="14" y="26" width="20" height="13" rx="3" fill="#8e5720"/><rect x="9" y="16" width="30" height="5" fill="#8e5720"/></svg>`;
    return [...['pack_s','pack_l','vest'].map(k=>{const on=allIt().some(it=>it.k===k);return{html:`<button data-sk="${k}" class="tile${on?' on':''}" data-tip="${esc(CONT[k].sub)}">${on?'<i>✓</i>':''}<span class="pic">${cpic(k)}</span><b>${esc(CONT[k].name)}</b><small>${CONT[k].kg}kg<br>${CONT[k].w}×${CONT[k].h}ます</small></button>`}}),
      ...ITEMS.filter(i=>i.k!=='food').map(it=>{const on=!!has[it.k],dis=!on&&!canAdd(it.k);return{html:`<button data-sk="${it.k}" data-gear="${it.k}" class="tile${on?' on':''}" ${dis?'disabled':''} data-tip="${esc(it.desc)}">${on?'<i>✓</i>':''}<span class="pic">${ic(it.k)}</span><b>${it.name}</b><small>${it.kg}kg<br>${ISZ[it.k][0]}×${ISZ[it.k][1]}ます</small></button>`}}),
      {html:`<div class="tile food${fc>0?' on':''}"><span class="pic">${ic('food')}</span><b>食料</b><small>1つ ${ITEMS.find(i=>i.k==='food').kg}kg</small><span class="pm"><button data-sk="food" data-sd="-1" data-food="-1" ${fc<=0?'disabled':''}>－</button><b class="fn">${fc}</b><button data-sk="food" data-sd="1" data-food="1" ${canAdd('food')?'':'disabled'}>＋</button></span></div>`},
      ...(hutN?[{html:`<div class="tile food cargo${cc>0?' on':''}" data-tip="山小屋に届けると、1つにつき食料が${RIV.cargo.food}つもらえ、届けた数が記録に残ります。転んだり落ちかけたりすると、1つ落とします。"><span class="pic">${CARGOPIC}</span><b>届ける物資</b><small>1つ ${RIV.cargo.kg}kg</small><span class="pm"><button data-sk="cargo" data-sd="-1" data-cargo="-1" ${cc<=0?'disabled':''}>－</button><b class="fn">${cc}</b><button data-sk="cargo" data-sd="1" data-cargo="1" ${cc<RIV.cargo.max&&canAdd('cargo')?'':'disabled'}>＋</button></span></div>`}]:[])]};
  const onStash=(k,d)=>{msg='';
    if(k==='cargo'){if(d>0){if(cargoCount()>=RIV.cargo.max)msg=`物資は${RIV.cargo.max}つまでです。`;else if(!autoPut(mkIt('cargo')))msg='物資を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='cargo').pop();if(f){takeOut(f);INV.ver++}}}
    else if(k==='food'){if(d>0){if(!autoPut(mkIt('food'),['chest','back']))msg='食料を入れる場所が空いていません。'}else{const f=allIt().filter(it=>it.k==='food').pop();if(f){takeOut(f);INV.ver++}}}
    else if(isCont(k)){const cur=allIt().find(it=>it.k===k);if(cur){const s=whereIt(cur).slot;INV.g[s]=[];takeOut(cur);INV.ver++;msg=`${CONT[k].name}をはずしました。中に入れていた物は、置き場にもどしました。`}
      else{const r=equipTo(CONT[k].slot,mkIt(k));if(r&&r.left&&r.left.length)msg='新しい入れ物に入りきらなかった物は、置き場にもどしました。'}}
    else{const cur=allIt().find(it=>it.k===k);if(cur){takeOut(cur);INV.ver++}else if(!autoPut(mkIt(k)))msg='入れる場所が空いていません。'}
    save();paint()};
  let pn=null;
  const paint=()=>{const c=packCarry();
    const has=k=>k==='food'?allIt().some(it=>it.k==='food'):!!c[k],lack=F.need.filter(f=>f.must&&!has(f.need));
    const nm=k=>k==='food'?'食料':ITEMS.find(i=>i.k===k).name,li=f=>`<li data-need="${f.need}" data-tip="${esc(f.d+(f.no?'　持っていかないと：'+f.no:''))}" class="${has(f.need)?'has':f.must?'warn':''}">${iconSrc(f.need)?`<img src="${iconSrc(f.need)}" alt="">`:''}<span><b>${nm(f.need)}</b><small>${esc(f.w)}</small></span>${uic(has(f.need)?'check':'x',20)}</li>`,
      road=F.road.map(f=>`<span data-tip="${esc(f.d)}" tabindex="-1">${uic(f.i,20)}${f.t}<b>${f.n}</b></span>`).join('');
    // 世界の山：作戦の手帳のつづき（天気・道のようす・役に立つ道具）
    const ask=F.nv?`<aside class="cond nbk pkn"><div class="pkh"><span class="dic ${F.d.ic}">${uic(DAYIC[F.d.ic],28)}</span><span><small>${F.P.mon+1}月・${F.P.day+1}日目　<b>${pnH(F.P.st)}</b> 出発</small><b>${F.d.n}</b></span></div>
      <dl class="pks"><div data-tip="${esc(`道のとちゅうで、いちばん高い気温と低い気温です。風がふくと、もっと寒く感じます（いちばん寒い所で ${F.feel}℃）。`)}"><dt>${uic('temp',15)}気温</dt><dd>${F.T[0]}<i>〜</i>${F.T[1]}<small>℃</small></dd></div><div data-tip="道の上で、いちばん強くふく所の風です。"><dt>${uic('wind',15)}最大の風</dt><dd>${F.wind}<small>m/s</small></dd></div><div><dt>${uic('clock',15)}歩く時間</dt><dd>${pnHr(F.hr).replace('時間','<small>時間</small>').replace('分','<small>分</small>')}</dd></div></dl>
      <h3>道のようす</h3><div class="road">${road}</div><h3>役に立つ道具</h3><ul class="need">${F.need.map(li).join('')}</ul>${F.need.length+Math.ceil(F.road.length/2.4)<8?`<div class="tip3">${uic('book',20)}<span><b>先輩の登山者のことば</b>荷物が重いほど、スタミナが早くへります。使わない道具は、置いていきます。</span></div>`:''}</aside>`
     :`<aside class="cond"><p class="wx">${uic(wxIc(lv),34)}<span><b>${esc(LEVELS[lv-1].name)}</b>${esc(F.wx)}</span></p><h3>道のようす</h3><div class="road">${road}</div><h3>役に立つ道具</h3><ul class="need">${F.need.map(li).join('')}</ul></aside>`;
    el.innerHTML=`<div class="prep">${ask}
      <div class="invw"><div id="invp"></div><p class="pmsg ${msg||lack.length?'warnp':''}">${msg?esc(msg):lack.length?`${uic('warn',20)}${F.nv?`${lack.map(f=>nm(f.need)).join('・')}がありません。${esc(lack[0].no)}`:'この山には、ロープがないと登れない所があります。'}`:'道具は、山の上で数字キー 1〜8 を押して使います。チョッキの物はすぐ、リュックの物は少し時間がかかります。'}</p></div></div>`;
    // 手帳の「役に立つ道具」を押しても、入れる・出す
    if(F.nv)el.querySelectorAll('[data-need]').forEach(e=>e.onclick=()=>{const k=e.dataset.need;onStash(k,k==='food'?1:0)});
    pn=invPanel(el.querySelector('#invp'),{mode:'prep',get stash(){return stash()},onStash,onChange:()=>{save();paint()},
      onMsg:m=>{msg=m},
      onClickIt:it=>{if(isCont(it.k))return;const w=whereIt(it);if(w.slot){takeOut(it);if(!autoPut(it))msg='しまう場所が空いていないので、置き場にもどしました。'}else{const s=slotFor(it.k);if(s){const r=equipTo(s,it);if(typeof r==='string'&&r)msg=r}}},
      onUnstash:it=>{if(isCont(it.k)){const s=whereIt(it).slot;INV.g[s]=[]}takeOut(it);INV.ver++}});
};
  paint();save()}
/* ---- 山のレベル（rules.chooseLevel が true のとき、生徒がえらぶ。はじめは先生が決めた山のレベル） ---- */
function lvNames(){const L=Array.isArray(R.levels)?R.levels:[];return [1,2,3,4,5].map(n=>{const x=L.find(l=>+l.level===n)||{};
  return{n,name:String(x.name||['ハイキング','山歩き','登山','険しい山','吹雪の山'][n-1]),hard:x.mix&&x.mix.hard!=null?+x.mix.hard:null}})}
const lvName=n=>(lvNames()[n-1]||{}).name||'';
function levelRow(cur,rec,can){return `<div class="lvrow">${lvNames().map(l=>`<button data-lv="${l.n}" class="b ${l.n===cur?'on':''}" ${can?'':'disabled'} aria-pressed="${l.n===cur}">${uic(wxIc(l.n),30)}<span><b>レベル${l.n}　${esc(l.name)}</b><small>${l.hard!=null?'むずかしい問題 '+l.hard+'％':esc(LEVELS[l.n-1].name)}</small></span>${l.n===rec?'<em>先生のおすすめ</em>':''}</button>`).join('')}</div>`}
/* ---- 一人で登る：準備 ---- */
// plan＝作戦（世界の山。src/t5_plan.js）。作戦があるときは、レベルは道と月で決まる
function prepSolo(mtn,lv0,plan){vsQuit();const rec=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)));if(plan&&!plan.rn)plan.rn=Math.random().toString(36).slice(2,7);const M=plan&&wM(plan.k),seed=plan?wSeed(plan):'t'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);let lv=plan?(R.chooseLevel?wLevel(M,plan.rt,plan.mon):rec):R.chooseLevel&&lv0||rec,pk=packLoad(lv);
  if(plan)pnStart('prep');ui.innerHTML=`<div class="scr pr${plan?' plan pack':''}">${topBar('出発の準備',{back:'bk',backT:plan?'作戦にもどる':'山を選ぶ',sub:plan?`<b>${esc(M.name)}</b>　${esc((wRoute(M,plan.rt)||{}).name||'')}　<span id="lvt"></span>`:`<b>${esc(mtn.name)}</b>　<span id="lvt"></span>`})}<div class="bdy">${R.chooseLevel&&!plan?'<div id="lvs"></div>':''}<div id="prep"></div></div>
    <footer class="bar2">${keyHint(['← ↑ ↓ →','えらぶ'],['Enter','入れる・出す'])}<span class="sp"></span><button class="b main go" id="pgo" data-af>${uic('mt')}この持ち物で出発する</button></footer></div>`;wireTop();
  const draw=()=>{$('#lvt').textContent=plan?`レベル${lv}　${lvName(lv)}`:`レベル${lv}　${lvName(lv)}（${LEVELS[lv-1].name}）`;const s=$('#lvs');if(s){s.innerHTML=levelRow(lv,rec,true);s.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;draw();const n=s.querySelector(`[data-lv="${lv}"]`);if(n)n.focus({preventScroll:true})})}
    prepPanel($('#prep'),lv,seed,pk,p=>{pk=p},plan&&plan.auto)};
  draw();$('#bk').onclick=()=>plan?plan.auto?planOpen(mtn):deskBack():showSelect();$('#pgo').onclick=()=>{$('#pgo').disabled=true;pnStop();startClimb(Object.assign({},mtn,{level:lv}),seed,pk)}}
/* ---- 練習の山 ---- */
// やること：[名前, 文, 指で遊ぶときの文（ちがうときだけ）]。山で出てくる順にならべる
const PTASK=[['walk','← → で歩く'],['map','Q キーで地図を開いて、いまの場所と、この先の道を見る','下のベルトの「地図」を開いて、いまの場所と、この先の道を見る'],['wch','T キーで腕時計を大きくして、時刻と標高を見る','腕時計をさわって大きくして、時刻と標高を見る'],['jump','スペースでジャンプして、倒れた木をこえる','「ジャンプ」を押して、倒れた木をこえる'],['dash','Shift を押しながら歩いて、ダッシュする'],['bag','3 キーでストックを手に持つ（I でリュックを開いてもよい）','下のベルトの「ストック」をさわって、手に持つ'],
  ['wall','岩壁を、F・J を交互にリズムよく押して登る'],['rope','1 キーでロープを出して、一枚岩を F・J でたぐって登る','下のベルトの「ロープ」を出して、一枚岩を「左手」「右手」でたぐって登る'],['eat','8 キーで食料を食べる','下のベルトの「食料」をさわって、食べる'],['ford','浅い川を歩いてわたる'],['deep','深い川を、ロープ（F・J を交互に押す）でわたる'],
  ['pit','岩壁のとちゅうで ↓ を押しつづけて、支点を打つ','岩壁のとちゅうで「支点」を押しつづけて、支点を打つ'],['rock','小石が落ちてきたら、↓ を押して、岩に体をよせる','小石が落ちてきたら、「身をよせる」を押す'],['top','山頂に着く']];
const ptx=t=>INM.touch?t[2]||tchTx(t[1]):t[1];
const pHigh=w=>!!w&&!w.rope&&w.by-w.top>200;
// その山でためせることだけを出す（岩壁や川がない山では、その行を出さない）
function ptasks(){const W=C.legs.filter(l=>l.w).map(l=>WL[l.w]),rv=C.rivers||[],no={map:!NV||!dhOn(),wch:!NV||!dhOn(),wall:!W.some(w=>!w.rope),rope:!W.some(w=>w.rope),jump:!C.plats.some(p=>p.logs&&p.logs.length),ford:!rv.some(r=>r.kind==='ford'),deep:!rv.some(r=>r.kind==='deep'),pit:!NV||!W.some(pHigh),rock:!NV||!W.some(pHigh)};return PTASK.filter(t=>!no[t[0]])}
// ためす場所のあるもの：道のりで [[はじめ, おわり], …]。近づいたら先に出し、通りすぎたら後ろに回す
function pplace(k){const P=S.practice,Q=P.pl||(P.pl={});if(k in Q)return Q[k];const wl=f=>C.legs.filter(l=>l.w&&f(WL[l.w])).map(l=>[l.s,l.s+l.len]),on=(id,a,b)=>{const l=C.legs.find(q=>q.p===id);return l?[[l.s+Math.abs(a-l.a),l.s+Math.abs(b-l.a)].sort((x,y)=>x-y)]:[]};
  return Q[k]=k==='wall'?wl(w=>!w.rope):k==='rope'?wl(w=>w.rope):k==='pit'||k==='rock'?wl(pHigh):k==='ford'||k==='deep'?(C.rivers||[]).filter(q=>q.kind===k).flatMap(v=>on(v.p,v.a,v.b)):k==='jump'?C.plats.flatMap(p=>(p.logs||[]).flatMap(x=>on(p.id,x,x))):k==='top'?[[ROUTE_LEN-60,ROUTE_LEN]]:null}
function pnext(){const P=S.practice,x=rxNow(),v=t=>{const q=pplace(t[0]);return t[0]==='walk'?-1:!q?(t[0]==='map'||t[0]==='wch'?1:1.5):q.some(r=>x<r[1]+60&&x>r[0]-(t[0]==='top'?200:t[0]==='jump'?170:460))?0:q.some(r=>x<r[0])?2:3};return ptasks().filter(t=>!P.done[t[0]]).map((t,i)=>[v(t),i,t]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(q=>q[2])}
async function startPractice(){vsQuit();await (window.__yamaLibs||Promise.resolve());
  const mtn={name:'練習の山',unitId:'',level:PRACTICE.lv};
  if(!beginClimb(mtn,[],[],practiceSeed(),{practice:{done:{},x0:null,dashT:0,rkT:0,rkN:0},limit:900,carry:{rope:1,axe:1,pole:1,cramp:1,lamp:1,rain:1},food:3,oxy:0}))return;
  LV=Object.assign({},LEVELS[0],{n:0,name:'練習の山',huts:0,trip:.15});C.bigs={};C.huts=[];C.boards=[];
  toast('<b>練習の山</b>です。問題は出ません。右上の「つぎにやること」を、順にためします。',4)}
function practiceTick(dt){const s=S,P=s.practice;if(!P||!CH)return;const d=P.done,x=CH.base.position.x;if(P.x0==null)P.x0=x;
  const ok=k=>{if(!d[k]){d[k]=1;const t=PTASK.find(q=>q[0]===k);toast(`できました：${t?ptx(t):''}`,1.8)}};
  if(Math.abs(x-P.x0)>80)ok('walk');
  if(NV){if(DV.map&&T-DV.map.t>.9)ok('map');if(DV.zt)P.wt=(P.wt||0)+dt;if(P.wt>.7)ok('wch')}
  // 倒れた木の手前から向こう側へ移ったら、こえたことにする
  if(!d.jump){P.side=P.side||{};for(const p of C.plats){if(s.plat!==p.id)continue;for(const L of p.logs||[]){const k=p.id+':'+Math.round(L);if(Math.abs(x-L)<90){const sd=Math.sign(x-L);if(P.side[k]&&sd&&P.side[k]!==sd)ok('jump');if(sd)P.side[k]=sd}}}}
  if(s.dashing){P.dashT+=dt;if(P.dashT>.8)ok('dash')}
  if(s.eq&&s.eq.hand==='pole')ok('bag');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&!s.mant.w.rope)ok('wall');
  if(s.mode==='mant'&&s.mant&&s.mant.w&&s.mant.w.rope)ok('rope');
  if(s.eat)ok('eat');
  // 高い岩壁：支点を打ったら（打たずに半分より上へ来ても）、小石を落として、身をよせる練習をする。当たったら、3回までやり直す
  if((s.dodge||0)>0)ok('rock');
  if(NV&&s.al&&s.mode==='climb'&&s.cl&&pHigh(s.cl.w)){const w=s.cl.w,f=(w.by-CH.base.position.y)/(w.by-w.top),e=s.al.rk.ev;if(s.pit<ALP.pit.n)ok('pit');
    if(!d.rock&&!e&&P.rkN<3&&(d.pit?f>.3:f>.5)&&f<.9&&!s.halt){P.rkT+=dt;if(P.rkT>(P.rkN?1.6:.5)){P.rkT=0;P.rkN++;NV.rock=.5;s.al.rk.n=0}}}
  for(const r of C.rivers||[])if(x>r.b+6&&s.plat!==r.p&&(s.riverSeen=s.riverSeen||{})[r.id]){ok(r.kind==='ford'?'ford':'deep')}
  for(const r of C.rivers||[])if(x>r.a&&x<r.b)(s.riverSeen=s.riverSeen||{})[r.id]=1}
// つぎにやること（右上）。できたものは数だけ、のこりは3つまで見せる。はじめの1つを大きく出す
function drawPractice(){const P=S&&S.practice;if(!P||S.dead||S.state==='done')return;g.setTransform(KS,0,0,KS,0,0);const A0=ptasks(),L=pnext(),n=A0.length-L.length,w=300,x0=LW-92-w,y0=18,X=L.slice(0,3),wrap=(t,m)=>{const a=[];let l='';for(const c of t){if(g.measureText(l+c).width>m&&!'、。）」'.includes(c)){a.push(l);l=c}else l+=c}if(l)a.push(l);return a};
  // 手帳の1ページ：いまやることを大きく、つぎの2つを小さく書く
  g.save();g.textAlign='left';g.textBaseline='alphabetic';g.font=UIF(16.500);const A=X.length?wrap(ptx(X[0]),w-50):[],h=50+A.length*24+Math.max(0,X.length-1)*24+(X.length>1?8:0);dkSheet(g,x0,y0,w,h,{c:'#fbf5e2'});g.strokeStyle='rgba(96,130,160,.3)';g.lineWidth=1;g.beginPath();for(let y=y0+37.500;y<y0+h-6;y+=24){g.moveTo(x0+8,y);g.lineTo(x0+w-8,y)}g.stroke();
  g.fillStyle='rgba(226,196,120,.88)';g.fillRect(x0+w/2-36,y0-9,72,17);g.fillStyle='#8c1f10';g.font=UIF(14);g.fillText('つぎにやること',x0+16,y0+27);g.textAlign='right';g.fillStyle='#5a4a34';g.font=UIF(13);g.fillText(`${n}／${A0.length}`,x0+w-14,y0+27);g.textAlign='left';
  const box=(x,y,z)=>{g.strokeStyle='#5a4a34';g.lineWidth=1.8;g.beginPath();g.roundRect(x,y-z+2,z,z,2.500);g.stroke()};
  if(A.length){box(x0+15,y0+52,14);g.fillStyle='#2a2013';g.font=UIF(16.500);A.forEach((t,i)=>g.fillText(t,x0+37,y0+53+i*24))}g.font=UIF(13,0);X.slice(1).forEach((t,i)=>{let u=ptx(t);while(g.measureText(u).width>w-56)u=u.slice(0,-2)+'…';const y=y0+57+(A.length+i)*24;box(x0+16,y,11);g.fillStyle='#6b5c44';g.fillText(u,x0+37,y)});g.restore()}
// 練習のおわり（over＝制限時間になった）
function practiceDone(over){const s=S;s.state='done';hidePads();lsSet(PRACKEY,'1');if(!over)s.practice.done.top=1;const A=ptasks(),L=A.filter(t=>!s.practice.done[t[0]]),n=A.length-L.length;
  setTimeout(()=>{if(S!==s)return;ui.innerHTML=`<div class="ov"><div class="card md"><h2>${over?'練習の時間が終わりました':'練習の山の山頂に着きました'}</h2><div class="two"><canvas data-fig="${over?'rest':'cheer'}" data-h=".68" width="260" height="300" class="fig"></canvas><div>
    <p>やることのうち、<b>${n}つ／${A.length}つ</b>ができました。</p>${L.length?`<p class="small">まだのもの：${L.map(t=>esc(ptx(t))).join('、')}</p>`:''}
    <p>世界の山では、ミスをすると問題が出ます。正しく答えると、命拾いします。</p><p>登る前に、地形図や雨温図、天気の予報を読んで、月・日・道・出発の時刻をえらびます。えらび方で、出会う危険が変わります。</p><p class="small">この道は、高尾山（東京都、標高599m）の6号路をもとにした、短い道です。</p></div></div>
    <p class="row end"><button class="b" id="again">${uic('again')}もう一度練習する</button><button class="b main" id="bk" data-esc data-af>${uic('mt')}山を選ぶ画面にもどる</button></p></div></div>`;
    $('#bk').onclick=showSelect;$('#again').onclick=startPractice},over?300:2000)}
function practiceQuit(){if(!S||!S.practice)return;stopLoop();hidePads();S=null;showSelect()}
