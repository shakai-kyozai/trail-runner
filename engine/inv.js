/* ===== 持ち物：体の装備の場所と、リュック・チョッキのます目 =====
   体の絵のまわりに装備の場所（頭・顔・体・手・足・胸・背中）があり、背中にリュック、胸にチョッキをつけると、その中のます目に物を入れられる。
   物は大きさ（よこ×たて のます目の数）があり、空いている所にしか入らない。重いほどスタミナが早く減る（PACK.k）。
   操作：物をドラッグして、ます目や装備の場所へ動かす。クリック（タップ）すると、装備の場所としまう場所を行き来する（食料は食べる）。
         よこ×たてがちがう物は、回して横向き・たて向きにできる（右上の矢印・右クリック・R キー。ドラッグ中は R キー・右クリック・2本目の指）。
         山の上では「捨てる」に動かすと、その場に置いていく。落とし物は、足もとに置かれる。
   山小屋へ運ぶ物資（cargo）も、リュックのます目に入れて運ぶ（重さは RIV.cargo.kg、大きさは ISZ.cargo）。
   先生が変える数値：CONT（入れ物の大きさと重さ）、ISZ（物の大きさ）、LKG（落とし物の重さ） */
const CONT={pack_s:{name:'リュック（小）',sub:'25リットル',kg:.8,w:4,h:4,slot:'back'},pack_l:{name:'リュック（大）',sub:'45リットル',kg:1.6,w:5,h:6,slot:'back'},
  vest:{name:'チョッキ',sub:'ポケットつき',kg:.4,w:4,h:2,slot:'chest'}};
const ISZ={rope:[2,2],axe:[1,3],pole:[1,3],cramp:[2,1],oxy:[1,3],lamp:[1,1],rain:[2,2],food:[1,1],bottle:[1,2],glove:[1,1],map:[1,1],cap:[1,1],compass:[1,1],binoc:[2,1],cargo:[2,2],pack_s:[3,3],pack_l:[3,4],vest:[3,2]};
const LKG={bottle:.4,glove:.1,map:.1,cap:.1,compass:.1,binoc:.5};
const SLOTS=[{s:'head',name:'頭',acc:['lamp']},{s:'face',name:'顔',acc:['oxy']},{s:'hand',name:'手',acc:['rope','axe','pole']},{s:'body',name:'体',acc:['rain']},
  {s:'feet',name:'足',acc:['cramp']},{s:'chest',name:'胸',acc:['vest']},{s:'back',name:'背中',acc:['pack_s','pack_l']}];
let INV={eq:{},g:{back:[],chest:[]},n:1,ver:0};
const invEsc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const isCont=k=>!!CONT[k];
function itName(it){if(it.lost!=null)return it.name;if(it.k==='cargo')return'物資';if(CONT[it.k])return CONT[it.k].name;const d=ITEMS.find(i=>i.k===it.k);return d?d.name:it.k}
function contKg(){return allIt().filter(it=>isCont(it.k)).reduce((a,it)=>a+itKg(it),0)}
function itKg(it){if(it.lost!=null)return LKG[it.k]||.2;if(it.k==='cargo')return RIV.cargo.kg;if(CONT[it.k])return CONT[it.k].kg;const d=ITEMS.find(i=>i.k===it.k);return d?d.kg:0}
function mkIt(k,extra){const z=ISZ[k]||[1,1];return Object.assign({id:INV.n++,k,w:z[0],h:z[1],x:0,y:0},extra||{})}
const gridCont=s=>{const c=INV.eq[s];return c&&CONT[c.k]?CONT[c.k]:null};
function allIt(){const a=[];for(const s in INV.eq)if(INV.eq[s])a.push(INV.eq[s]);for(const s in INV.g)for(const it of INV.g[s])a.push(it);return a}
function whereIt(it){for(const s in INV.eq)if(INV.eq[s]===it)return{slot:s};for(const s in INV.g)if(INV.g[s].includes(it))return{grid:s};return null}
function fits(s,it,x,y){const G=gridCont(s);if(!G||x<0||y<0||x+it.w>G.w||y+it.h>G.h)return false;
  return !INV.g[s].some(o=>o!==it&&x<o.x+o.w&&o.x<x+it.w&&y<o.y+o.h&&o.y<y+it.h)}
function takeOut(it){for(const s in INV.eq)if(INV.eq[s]===it)INV.eq[s]=null;for(const s in INV.g)INV.g[s]=INV.g[s].filter(o=>o!==it)}
function putAt(s,it,x,y){if(!fits(s,it,x,y))return false;takeOut(it);it.x=x;it.y=y;INV.g[s].push(it);INV.ver++;return true}
// 空いている所に入れる（リュックが先、次にチョッキ）。たてに入らないときは、向きを変えてためす
function autoPut(it,order){for(const s of order||['back','chest']){const G=gridCont(s);if(!G)continue;
  for(const rot of [0,1]){if(rot){if(it.w===it.h)break;[it.w,it.h]=[it.h,it.w]}
    for(let y=0;y<=G.h-it.h;y++)for(let x=0;x<=G.w-it.w;x++)if(fits(s,it,x,y)){takeOut(it);it.x=x;it.y=y;INV.g[s].push(it);INV.ver++;return true}
    if(rot)[it.w,it.h]=[it.h,it.w]}}return false}
// 向き：はじめの大きさ（ISZ）から、たてと横を入れかえてあるか
const canTurn=it=>it.w!==it.h,isTurned=it=>it.w!==it.h&&(ISZ[it.k]||[1,1])[0]!==it.w;
const flipIt=it=>{[it.w,it.h]=[it.h,it.w]};
// ます目の中で、その場で回す。まわりの物に当たるときは、同じ入れ物の中のいちばん近い空きへ動かす。空きがなければ、回さずに false
function turnIt(it){const w=whereIt(it);if(!w||!w.grid||!canTurn(it))return false;const G=gridCont(w.grid),x0=it.x,y0=it.y;flipIt(it);let best=null,bs=1e9;
  for(let y=0;y<=G.h-it.h;y++)for(let x=0;x<=G.w-it.w;x++){if(!fits(w.grid,it,x,y))continue;const d=Math.abs(x-x0)+Math.abs(y-y0);if(d<bs){bs=d;best=[x,y]}}
  if(!best){flipIt(it);return false}it.x=best[0];it.y=best[1];INV.ver++;return true}
function slotFor(k){const s=SLOTS.find(q=>q.acc.includes(k));return s?s.s:null}
// 装備の場所に入れる。入っていた物は、空いている所へもどす（入らなければ、やめる）
function equipTo(s,it){if(!SLOTS.find(q=>q.s===s).acc.includes(it.k))return'その場所には、つけられません。';
  const old=INV.eq[s];if(old===it)return'';const from=whereIt(it);
  if(isCont(it.k)){// 入れ物をかえる：中身を新しい入れ物へうつす
    const inside=old?INV.g[s].slice():[];takeOut(it);INV.eq[s]=it;INV.g[s]=[];const left=[];for(const o of inside)if(!autoPut(o))left.push(o);
    INV.ver++;return{left,old}}
  takeOut(it);INV.eq[s]=null;if(old){if(!autoPut(old)){INV.eq[s]=old;if(from&&from.grid)putAt(from.grid,it,it.x,it.y);return'しまう場所が空いていないので、かえられません。'}}
  INV.eq[s]=it;INV.ver++;return''}
/* ---- 持ち物から、ゲームの状態（S.eq・S.carry・S.food・重さ）をつくる ---- */
function invSync(){if(!S)return;const e=S.eq,q=INV.eq,feet0=e.feet;
  e.hand=q.hand?q.hand.k:null;e.feet=q.feet?'cramp':'boots';e.lamp=!!q.head;e.rain=!!q.body;e.oxy=!!q.face&&S.oxy>0;
  const c={};let w=0,wc=0,food=0,finds=0,cargo=0;for(const it of allIt()){w+=itKg(it);if(isCont(it.k))wc+=itKg(it);if(it.k==='food')food++;else if(it.k==='cargo')cargo++;else if(it.lost!=null)finds++;else if(!isCont(it.k))c[it.k]=1}
  S.cargo=cargo;
  S.carry=c;S.food=food;S.finds=finds;S.packW=Math.round(w*10)/10;S.packK=1+PACK.k*(w-wc)/PACK.cap;   // リュック・チョッキそのものの重さは、スタミナの減り方に入れない（前の版と同じ重さの感じにする）
  if(feet0!==e.feet&&typeof updIce==='function'&&C)updIce()}
// 食料の数（S.food）が、食べたり山小屋でもらったりして変わったら、ます目の食料をふやす・へらす
function invFoodSync(){if(!S)return;let fs=allIt().filter(it=>it.k==='food'),d=S.food-fs.length;
  while(d<0){takeOut(fs.pop());d++;INV.ver++}
  while(d>0){if(!autoPut(mkIt('food'),['chest','back'])){S.food-=d;toast('食料がリュックに入りきらないので、置いていきました。',2.4);break}d--}
  if(INV.ver!==INV.sv){INV.sv=INV.ver;invSync()}}
// 物資を n 個、持ち物から取り出す（落としたとき・山小屋にわたしたとき）。取り出した数を返す
function invCargoOut(n){let k=0;for(const it of allIt().filter(o=>o.k==='cargo').reverse()){if(k>=n)break;takeOut(it);k++}if(k){INV.ver++;INV.sv=INV.ver;invSync()}return k}
/* ---- 持ち物の作り方（出発の準備で選んだ形 spec から。なければ、持ってきた物を大きいリュックに順に入れる） ---- */
// spec：{eq:{head:'lamp',back:'pack_l',...}, g:{back:[['rope',0,0],...],chest:[...]}}
function invFromSpec(spec){INV={eq:{},g:{back:[],chest:[]},n:1,ver:1};const left=[];
  for(const s of SLOTS)if(isCont((spec.eq||{})[s.s]||'')&&s.acc.includes(spec.eq[s.s]))INV.eq[s.s]=mkIt(spec.eq[s.s]);
  for(const s of SLOTS){const k=(spec.eq||{})[s.s];if(k&&!isCont(k)&&s.acc.includes(k)&&ITEMS.some(i=>i.k===k))INV.eq[s.s]=mkIt(k)}
  for(const s of ['back','chest'])for(const [k,x,y,rot] of ((spec.g||{})[s]||[])){if(!ISZ[k]||isCont(k))continue;const it=mkIt(k);if(rot)[it.w,it.h]=[it.h,it.w];if(!putAt(s,it,x|0,y|0))left.push(it)}
  for(const it of left)autoPut(it);return INV}
function invSpec(){const sp={eq:{},g:{back:[],chest:[]}};for(const s of SLOTS)sp.eq[s.s]=INV.eq[s.s]?INV.eq[s.s].k:null;
  for(const s of ['back','chest'])sp.g[s]=INV.g[s].filter(it=>it.lost==null).map(it=>[it.k,it.x,it.y,(ISZ[it.k]||[1,1])[0]!==it.w?1:0]);return sp}
/* ---- 数字キー（すぐ使う物の列）：1〜8 は ITEMS の順（1 ロープ … 8 食料）。I を開かなくても使える ----
   体につけている物とチョッキの物は、すぐ使える。リュックの中の物は、取り出すのに QUICK.pack 秒かかり、その間は立ち止まる */
const QUICK={pack:1.2};
const QNAME={rope:'ロープ',axe:'ピッケル',pole:'ストック',cramp:'アイゼン',oxy:'酸素',lamp:'ライト',rain:'雨具',food:'食料'};
// その種類の物を1つ選ぶ（体につけた物 → チョッキ → リュックの順）
function quickItem(k){const a=allIt().filter(o=>o.k===k&&o.lost==null);const r=o=>{const w=whereIt(o);return w.slot?0:w.grid==='chest'?1:2};a.sort((p,q)=>r(p)-r(q));return a[0]||null}
function quickWhere(k){const it=quickItem(k);if(!it)return null;const w=whereIt(it);return w.slot?'body':w.grid==='chest'?'vest':'pack'}
function quickUse(k){if(!S||S.dead||S.dig)return;const d=ITEMS.find(i=>i.k===k);if(!d)return;
  if(S.mode!=='walk'||T-S.gnd>.2){toast('道具は、道に立っているときに出し入れします。',1.8);return}
  const it=quickItem(k);if(!it){if(k==='food')useItem('food');else toast(d.name+'は、持ってきていません。',1.8);return}
  if(k==='food'&&S.eat){toast('いま食べているところです。食べ終わってから、次の食料を食べます。',1.8);return}
  if(whereIt(it).grid==='back'&&!S.bag){S.dig={k,it,t:0};toast(`リュックから${d.name}を出しています…（チョッキに入れておくと、すぐ出せます）`,1.6);return}
  quickDo(k,it)}
function quickDo(k,it){if(k==='food'){const f0=S.food;useItem('food');if(S.eat&&S.food===f0-1){takeOut(it);INV.ver++;INV.sv=INV.ver;invSync();toast(`食料を1つ食べています（のこり ${S.food} こ）。`,1.8)}}else useItem(k)}
function quickTick(dt){const g=S.dig;if(!g)return;g.t+=dt;if(S.mode!=='walk'||S.dead){S.dig=null;return}if(g.t>=QUICK.pack){S.dig=null;if(allIt().includes(g.it))quickDo(g.k,g.it)}}
function invDefault(carry,food){const sp={eq:{back:'pack_l',chest:'vest'},g:{}};invFromSpec(sp);
  for(const it of ITEMS)if(it.k!=='food'&&(!carry||carry[it.k]))autoPut(mkIt(it.k));for(let i=0;i<(food||0);i++)autoPut(mkIt('food'),['chest','back']);return INV}
function invInit(){if(S.inv)invFromSpec(S.inv);else invDefault(S.carry,S.food);INV.sv=INV.ver;S.invPend=null;
  if(!allIt().some(it=>it.k==='oxy'))S.oxy=0;else if(!(S.oxy>0))S.oxy=100;invSync()}
/* ---- 山の上で道具を出し入れする（数字キー・自動プレイから。リュックを開いたときのクリックも同じ） ---- */
function invToggle(k){const it=allIt().find(o=>o.k===k&&o.lost==null&&!isCont(k));const d=ITEMS.find(i=>i.k===k);if(!it||!d){toast((d?d.name:'それ')+'は、持ってきていません。',1.8);return false}
  const w=whereIt(it);
  if(w.slot){takeOut(it);if(!autoPut(it)){INV.eq[w.slot]=it;toast('リュックに空きがないので、しまえません。I でリュックを開き、捨てる物を選びます。',2.6);return false}
    toast(k==='cramp'?'アイゼンをはずしました。':k==='oxy'?'酸素ボンベを止めました。':d.name+'をしまいました。',1.8)}
  else{if(k==='oxy'&&S.oxy<=0){toast('酸素ボンベは空です。');return false}const r=equipTo(slotFor(k),it);if(r){toast(r,2);return false}
    toast(k==='cramp'?'アイゼンをつけました。凍った斜面を歩けます。土や岩の道では歩きにくくなります。':k==='oxy'?'酸素ボンベを使いはじめました。':d.slot==='hand'?d.name+'を手に持ちました。':d.name+'を使いはじめました。',2.2)}
  invSync();return true}
/* ---- 落とし物を拾う（F）・捨てる ---- */
function invPickLost(L){const it=mkIt(L.k,{lost:L.i,name:L.name});if(!autoPut(it)){S.invPend=L;return false}L.got=1;S.invPend=null;invSync();return true}
function invDrop(it){const w=whereIt(it);if(!w)return;if(w.slot&&isCont(it.k)){toast('リュックやチョッキは、山の上では捨てられません。',2);return}
  takeOut(it);INV.ver++;
  if(it.lost!=null&&C&&C.lost){const L=C.lost[it.lost];if(L){L.got=0;L.p=S.plat;L.x=CH.base.position.x+(S.face||1)*10;const p=PL[L.p];L.y=surf(p,Math.max(X0(p),Math.min(X1(p),L.x)))-2;L.at='drop'}toast(`${itName(it)}を足もとに置きました。`,2)}
  else if(it.k==='food'){S.food=Math.max(0,S.food-1);toast('食料を1つ置いていきました。',1.8)}
  else if(it.k==='cargo')toast('物資を1つ置いていきました。山小屋には届けられません。',2.4)
  else toast(`${itName(it)}を置いていきました。この山では、もう使えません。`,2.4);
  if(it.k==='food')INV.sv=INV.ver;invSync()}
/* ===== 画面（HTML）：体の絵・装備の場所・ます目。出発の準備（prep）と山の上（game）で使う ===== */
const INVCSS=`.inv{--ln:#4d5e52;display:flex;gap:14px;align-items:flex-start;font-family:"BIZ UDPGothic","BIZ UDPゴシック",sans-serif;color:#e6dfcc;background:#1c2620;border:1px solid #000;border-radius:4px;padding:12px;user-select:none;-webkit-user-select:none;touch-action:none}
.inv h4{margin:0 0 4px;font-size:13px;font-weight:bold;color:#b8c4ad;letter-spacing:.08em;border-bottom:1px solid var(--ln);padding-bottom:3px}.inv .col{display:flex;flex-direction:column;gap:6px}
.inv .body{position:relative;width:236px;height:300px;background:#243029;border:1px solid var(--ln)}
.inv .body canvas{position:absolute;left:58px;top:40px;width:120px;height:144px}
.inv .slot{position:absolute;width:56px;height:56px;border:1px solid var(--ln);background:#2b3830;display:flex;align-items:center;justify-content:center}
.inv .slot>span.l{position:absolute;top:1px;left:3px;font-size:10px;color:#9fae98}.inv .slot.ok{border-color:#b9cf7a}
.inv .grid{position:relative;background-color:#243029;background-image:linear-gradient(var(--ln) 1px,transparent 1px),linear-gradient(90deg,var(--ln) 1px,transparent 1px);border:1px solid var(--ln)}
.inv .it .qk{position:absolute;left:1px;top:1px;font:bold 11px/1 "BIZ UDPGothic",sans-serif;font-style:normal;color:#18231c;background:#efe8d6;padding:1px 3px}
.inv .it{position:absolute;box-sizing:border-box;border:1px solid #6f8274;background:#46584b;display:flex;align-items:center;justify-content:center;flex-direction:column;cursor:grab;overflow:hidden;color:#efe8d6}
.inv .it[data-k="food"]{background:#46583a}.inv .it[data-k="cargo"]{background:#5c4a33}.inv .it[data-k^="pack"],.inv .it[data-k="vest"]{background:#3c4a52}
.inv .it img,.inv .it canvas,.inv .it svg{max-width:78%;max-height:60%;pointer-events:none}.inv .it b{font-size:10px;font-weight:normal;line-height:1.1;text-align:center;pointer-events:none;padding:0 2px;color:#ddd5bf}
.inv .it.lost{background:#40391f;border-color:#b79a45}.inv .slot .it{position:relative;width:100%;height:100%;border:0}
.inv .none{color:#9fae98;font-size:13px;padding:8px;border:1px dashed var(--ln)}
.inv .zone{min-width:170px;min-height:64px;border:1px dashed #a34b45;background:#2a1c1b;color:#e08a82;font-weight:700;display:flex;align-items:center;justify-content:center;padding:6px;text-align:center}
.inv .col.wide{flex:1 1 0;min-width:0}.inv .col.wide .tip{max-width:none}
.inv .stash{display:flex;flex-direction:row;flex-wrap:wrap;gap:4px;align-items:stretch}.inv .stash .sep{width:1px;background:var(--ln);margin:2px 4px}
.inv .stash .tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;width:92px;min-height:104px;box-sizing:border-box;text-align:center;font:inherit;font-size:12px;line-height:1.25;padding:6px 4px;border:1px solid var(--ln);border-radius:0;background:#2b3830;color:#efe8d6;cursor:pointer;box-shadow:none}
.inv .stash .tile .pic{height:46px;display:flex;align-items:center;justify-content:center}.inv .stash .tile b{font-size:12px;font-weight:bold}.inv .stash .tile small{font-size:11px;color:#b8c4ad;font-weight:normal}
.inv .stash .tile i{position:absolute;right:3px;top:2px;font-style:normal;font-weight:bold;color:#d6e89a;font-size:14px}
.inv .stash .tile.on{background:#4f5f37;border-color:#b9cf7a}.inv .stash .tile:disabled{opacity:.4}
.inv .stash .tile.food{cursor:default;width:112px}.inv .stash .pm{display:flex;align-items:center;gap:4px;margin-top:2px}.inv .stash .pm button{font:inherit;font-size:17px;font-weight:bold;width:32px;height:28px;min-height:0;padding:0;border:1px solid var(--ln);border-radius:0;background:#46584b;color:#efe8d6;cursor:pointer;box-shadow:none}.inv .stash .pm button:disabled{opacity:.4}.inv .stash .pm .fn{font-size:17px;min-width:1.3em}
.inv .stash img{width:44px;height:44px;object-fit:contain}
.inv .wbar{font-size:13px;color:#e6dfcc}.inv .wbar small{display:block;color:#b8c4ad}.inv .wbar b{font-size:18px}.inv .wg{display:block;height:7px;background:#243029;border:1px solid var(--ln);margin:4px 0}.inv .wg i{display:block;height:100%;background:#b9cf7a}.invg{position:absolute;inset:0;pointer-events:none!important;z-index:99;background:none!important;border:0!important;padding:0!important}.inv .ghost{position:absolute;pointer-events:none;opacity:.85;z-index:99}.inv .tip{font-size:12px;color:#b8c4ad;max-width:250px}
.inv .it .rp{display:flex;align-items:center;justify-content:center;pointer-events:none}.inv .it .rp>span{flex:none;display:flex;align-items:center;justify-content:center;transform:rotate(90deg)}.inv .it .rp img,.inv .it .rp canvas{max-width:100%;max-height:100%}
.inv .it .rt{position:absolute;right:1px;top:1px;width:17px;height:17px;display:flex;align-items:center;justify-content:center;background:#18231c;color:#efe8d6;border-radius:3px;cursor:pointer}.inv .it .rt::before{content:'';position:absolute;inset:-2px -2px -14px -14px}.inv .it .rt svg{width:13px;height:13px;max-width:none;max-height:none}.inv .it .rt:hover{background:#e8792f}.inv .ghost .rt{display:none}
.inv .pv{position:absolute;box-sizing:border-box;pointer-events:none;z-index:2;border:2px solid #b9cf7a;background:rgba(185,207,122,.32)}.inv .pv.ng{border-color:#e06a5c;background:rgba(224,106,92,.32)}.inv .it.lift{opacity:.3}
.invov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(10,14,20,.45);z-index:20}
.invov>.card{box-shadow:none;background:#1c2620;color:#e6dfcc;text-align:left;border:1px solid #4d5e52;border-radius:4px;padding:10px 12px;max-width:96%;max-height:96%;overflow:auto}
.invov .hd{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}.invov .hd b{font-size:15px;color:#efe8d6;letter-spacing:.08em}.invov .hd button{font:inherit;padding:5px 14px;border-radius:0;border:1px solid #4d5e52;background:#3a4a3f;color:#efe8d6;cursor:pointer}`;
function invCss(){if(document.getElementById('invcss'))return;const st=document.createElement('style');st.id='invcss';st.textContent=INVCSS;document.head.appendChild(st)}
const CELL=40;
// ドラッグ中は、持っている物を回す関数が入る。R キー：ドラッグ中の物か、マウスの下にある物を回す
let INVDRAG=null;
addEventListener('keydown',e=>{if(e.code!=='KeyR'||e.repeat||e.ctrlKey||e.metaKey)return;if(INVDRAG){e.preventDefault();INVDRAG();return}const d=document.querySelector('.inv .grid .it:hover');if(d&&d._turn){e.preventDefault();d._turn()}});
// 物資の絵（ひもをかけた木箱）
const CARGOPIC='<svg viewBox="0 0 48 48" width="46" height="46" style="pointer-events:none"><rect x="6" y="10" width="36" height="30" rx="2" fill="#b08a52" stroke="#4a3420" stroke-width="2"/><path d="M6 20h36M6 30h36" stroke="#8a6a3a" stroke-width="2"/><path d="M18 10v30M30 10v30" stroke="#4a3420" stroke-width="3"/></svg>';
function itIcon(it){if(it.lost!=null||LKG[it.k]){const im=typeof aimg==='function'?aimg('lost_'+it.k,0):null;if(im&&im.src)return`<img src="${im.src}" alt="">`;return`<canvas data-lostk="${it.k}" width="48" height="48"></canvas>`}
  if(it.k==='cargo')return CARGOPIC;if(CONT[it.k])return'';const n=typeof aname==='function'?aname('icon_'+it.k,0):null;if(!n)return'';const im=IMG[n];const src=im?im.src:((window.__yamaAssets||{})[n]||(window.__yamaBase?window.__yamaBase+'assets/'+n+'.webp':''));return src?`<img src="${src}" alt="">`:''}
// 回す矢印
const TURNPIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 13a7.5 7.5 0 1 1-2.6-6.2"/><path d="M17.5 1.8v5.4h-5.4"/></svg>';
// ます目の中の絵：物の向きに合わせて 90 度回す（水筒の絵だけは、もとが横長）
function itPic(it,inSlot){const h=itIcon(it);if(!h||inSlot||!canTurn(it)||isTurned(it)===(it.k==='bottle'))return h;
  const bw=Math.round(it.w*CELL*(it.w>it.h?.62:.78)),bh=Math.round(it.w>it.h?it.h*CELL-17:it.h*CELL*.6);return`<span class="rp" style="width:${bw}px;height:${bh}px"><span style="width:${bh}px;height:${bw}px">${h}</span></span>`}
function itHtml(it,inSlot){const st=inSlot?'':`left:${it.x*CELL+1}px;top:${it.y*CELL+1}px;width:${it.w*CELL-2}px;height:${it.h*CELL-2}px;`;
  return`<div class="it${it.lost!=null?' lost':''}" data-k="${it.k}" data-id="${it.id}" style="${st}">${itPic(it,inSlot)}${it.lost==null&&QNAME[it.k]?`<i class="qk">${ITEMS.findIndex(i=>i.k===it.k)+1}</i>`:''}<b>${invEsc(itName(it))}${it.k==='oxy'&&S&&S.mode?' '+Math.round(S.oxy)+'%':''}</b>${!inSlot&&canTurn(it)?`<span class="rt" title="回す（R）">${TURNPIC}</span>`:''}</div>`}
// 体の絵（アバターの正面の部品を重ねる。なければ、かんたんな形）
function bodyPic(cv){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);const F=RIG&&RIG.front;
  if(F&&F.body){for(const k of ['legL','legR','body','armL','armR','head'])if(F[k])x.drawImage(F[k],0,0,cv.width,cv.height);return}
  x.fillStyle='#8d8676';x.beginPath();x.arc(60,28,18,0,7);x.fill();x.fillRect(38,50,44,52);x.fillRect(42,102,14,38);x.fillRect(64,102,14,38);x.fillRect(24,52,12,44);x.fillRect(84,52,12,44)}
const SLOTPOS={head:[90,2],face:[164,40],hand:[8,110],body:[164,110],feet:[90,236],chest:[8,40],back:[164,180]};
/* 持ち物の画面を el の中に作る。opt.mode＝'prep'（準備：右に「置き場」）か 'game'（山の上：「捨てる」と「足もと」）。opt.onChange＝変わったときに呼ぶ */
function invPanel(el,opt){invCss();opt=opt||{};const game=opt.mode==='game';
  const draw=()=>{const TURNHOW=INM.touch?'2本目の指で画面にふれる':'R キーか右クリック';const w=allIt().reduce((a,it)=>a+itKg(it),0),gb=gridCont('back'),gc=gridCont('chest'),pend=game&&S&&S.invPend;
    const grid=(s,G)=>G?`<div class="grid" data-grid="${s}" style="width:${G.w*CELL+4}px;height:${G.h*CELL+4}px;background-size:${CELL}px ${CELL}px;background-position:1px 1px">${INV.g[s].map(it=>itHtml(it)).join('')}</div>`:`<div class="none">${s==='back'?'背中にリュックをつけると、ここに物を入れられます。':'胸にチョッキをつけると、ここに物を入れられます。'}</div>`;
    el.innerHTML=`<div class="inv">
      <div class="col"><h4>体（装備）</h4><div class="body">${typeof figTick==='function'?'<canvas data-fig="me" data-h=".9" width="240" height="360" style="left:58px;top:54px;width:120px;height:180px;max-width:none"></canvas>':'<canvas width="200" height="240"></canvas>'}${SLOTS.map(q=>{const p=SLOTPOS[q.s],it=INV.eq[q.s];return`<div class="slot" data-slot="${q.s}" style="left:${p[0]}px;top:${p[1]}px"><span class="l">${q.name}</span>${it?itHtml(it,1):''}</div>`}).join('')}</div>
        <div class="wbar">重さ <b>${Math.round(w*10)/10}</b> kg<i class="wg"><i style="width:${Math.min(100,w/PACK.cap*62)}%"></i></i><small>重いほど、スタミナが早く減ります（いま ${(1+PACK.k*Math.max(0,w-contKg())/PACK.cap).toFixed(2)} 倍）</small></div></div>
      <div class="col"><h4>${gb?invEsc(gb.name)+'　'+gb.sub:'リュック'}</h4>${grid('back',gb)}<h4>${gc?invEsc(gc.name):'チョッキ'}</h4>${grid('chest',gc)}</div>
      <div class="col${game?'':' wide'}">${game?`${pend?`<h4>足もとの落とし物</h4><div class="grid" data-pend="1" style="width:${(ISZ[pend.k]||[1,1])[0]*CELL+4}px;height:${(ISZ[pend.k]||[1,1])[1]*CELL+4}px">${itHtml(mkIt(pend.k,{id:'p',lost:pend.i,name:pend.name}))}</div><p class="tip">空いている所へドラッグして入れます。空きがないときは、ほかの物を「捨てる」へ動かします。</p>`:''}
        <h4>捨てる</h4><div class="zone" data-trash="1">ここへドラッグすると、その場に置いていきます</div>
        <p class="tip">クリック（タップ）：道具をつける・はずす、食料を食べる<br>ドラッグ：好きな所へ動かす<br>右上の矢印：回して、横向き・たて向きをかえる。ドラッグ中は ${TURNHOW}<br>左上の数字：そのキーで使える（リュックの物は、出すのに少し時間がかかる）</p>`
        :`<h4>置き場（押すと、入れる・出す）</h4><div class="stash">${(opt.stash||[]).map(s=>s.html).join('')}</div><p class="tip">入れた物は、ドラッグで場所を変えたり、体につけたりできます。右上の矢印を押すと、回して横向きにできます（ドラッグ中は ${TURNHOW}）。左の「体」につけた物は、出発したときから使えます。</p>`}</div></div>`;
    const bc=el.querySelector('.body canvas');if(bc){if(bc.dataset.fig)figTick(performance.now()+99);else bodyPic(bc)}
    el.querySelectorAll('canvas[data-lostk]').forEach(c=>{const g0=G;try{G=c.getContext('2d');G.setTransform(2.6,0,0,2.6,24,24);drawLostItem(c.dataset.lostk,0,0)}finally{G=g0}});
    el.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{opt.onStash&&opt.onStash(b.dataset.sk,+(b.dataset.sd||0));draw();opt.onChange&&opt.onChange()});
    el.querySelectorAll('.it').forEach(d=>{d.addEventListener('pointerdown',e=>drag(e,d));d.addEventListener('contextmenu',e=>e.preventDefault());d._turn=()=>turn(find(d.dataset.id))})};
  const find=id=>id==='p'?'pend':allIt().find(o=>String(o.id)===String(id));
  function turn(it){if(!it||it==='pend'||!whereIt(it)||!whereIt(it).grid||!canTurn(it))return;done(turnIt(it)?'':'回した向きで入る場所が、空いていません。')}
  // ます目の上のどこに入るか（ドラッグ中の色と、放したときの両方で使う）。そのままの向きで入らないときは、回した向きもためす
  function aim(o,f,px,py){const t=document.elementFromPoint(px,py),z=t&&t.closest('[data-grid]');if(!z||!z.dataset.grid)return null;const s=z.dataset.grid,G=gridCont(s),b=z.getBoundingClientRect(),K=invK();if(!G)return null;
    const at=(w,h,ox,oy)=>{const w0=o.w,h0=o.h,x=Math.max(0,Math.min(G.w-w,Math.round(((px-b.left)/K-ox-2)/CELL))),y=Math.max(0,Math.min(G.h-h,Math.round(((py-b.top)/K-oy-2)/CELL)));[o.w,o.h]=[w,h];const ok=fits(s,o,x,y);[o.w,o.h]=[w0,h0];return{z,s,x,y,w,h,ok}};
    const p=at(f.w,f.h,f.ox,f.oy);if(p.ok||f.w===f.h)return p;const q=at(f.h,f.w,f.oy,f.ox);return q.ok?q:p}
  function drag(e,d){e.preventDefault();e.stopPropagation();const it=find(d.dataset.id);if(!it)return;if(opt.onMsg)opt.onMsg('');if(e.button===2){turn(it);return}if(INVDRAG)return;
    const o=real(it),K=invK(),LY=invHost(),r=d.getBoundingClientRect(),inG=!!d.closest('.grid'),pid=e.pointerId,sx=e.clientX,sy=e.clientY,onTurn=!!e.target.closest('.rt');
    // f＝手に持っている向きと、つかんだ所（ox・oy は、物の左上から指までの長さ）
    const f={w:o.w,h:o.h};f.ox=inG?(sx-r.left)/K:f.w*CELL/2;f.oy=inG?(sy-r.top)/K:f.h*CELL/2;let gh=null,gw=null,pv=null,moved=false,lx=sx,ly=sy;
    const ghost=()=>{gw.innerHTML=itHtml(Object.assign({},o,{w:f.w,h:f.h,x:0,y:0}));gh=gw.firstElementChild;gh.classList.add('ghost')};
    const paint=()=>{const q=LY.getBoundingClientRect();gh.style.left=(lx-q.left)/K-f.ox+'px';gh.style.top=(ly-q.top)/K-f.oy+'px';if(pv)pv.remove();pv=null;if(isCont(o.k))return;const a=aim(o,f,lx,ly);if(!a)return;
      pv=document.createElement('div');pv.className='pv'+(a.ok?'':' ng');pv.style.cssText=`left:${a.x*CELL+1}px;top:${a.y*CELL+1}px;width:${a.w*CELL-1}px;height:${a.h*CELL-1}px`;a.z.appendChild(pv)};
    const flip=()=>{if(!moved||!canTurn(o))return;[f.w,f.h]=[f.h,f.w];[f.ox,f.oy]=[f.oy,f.ox];ghost();paint()};
    const mv=ev=>{if(ev.pointerId!==pid)return;if(ev.button===2&&ev.buttons&2){flip();return}lx=ev.clientX;ly=ev.clientY;if(!moved&&Math.hypot(lx-sx,ly-sy)<6)return;if(!moved){moved=true;gw=document.createElement('div');gw.className='inv invg';LY.appendChild(gw);ghost();d.classList.add('lift')}paint()};
    const two=ev=>{if(ev.pointerId!==pid){ev.preventDefault();ev.stopPropagation();flip()}},menu=ev=>ev.preventDefault();
    const end=()=>{INVDRAG=null;removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',no);removeEventListener('pointerdown',two,true);setTimeout(()=>removeEventListener('contextmenu',menu,true),60);if(gw)gw.remove();if(pv)pv.remove();d.classList.remove('lift')};
    const no=ev=>{if(ev.pointerId===pid){end();if(moved)done()}};
    const up=ev=>{if(ev.pointerId!==pid)return;end();if(!moved){if(onTurn)turn(it);else click(it);return}drop(it,o,f,ev.clientX,ev.clientY)};
    INVDRAG=flip;addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',no);addEventListener('pointerdown',two,true);addEventListener('contextmenu',menu,true)}
  function real(it){if(it!=='pend')return it;const L=S.invPend;return mkIt(L.k,{lost:L.i,name:L.name})}
  function done(msg){if(msg){if(opt.onMsg)opt.onMsg(msg);else toast(msg,2.6)}if(game)invSync();draw();opt.onChange&&opt.onChange()}
  function click(it){if(it==='pend'){const L=S.invPend;if(invPickLost(L))lostGot(L);else toast('空いている所がありません。ほかの物を「捨てる」へ動かします。',2.4);done();return}
    if(game){if(it.k==='food'){// クリックした食料をます目から消して、食べたことがわかるようにする
        if(S.eat){done('いま食べているところです。食べ終わってから、次の食料を食べます。');return}
        const f0=S.food;if(typeof useItem==='function')useItem('food');S.bag=true;
        if(S.eat&&S.food===f0-1){takeOut(it);INV.ver++;INV.sv=INV.ver;invSync();done(`食料を1つ食べています（のこり ${S.food} こ）。食べ終わると、スタミナがもどります。`)}else done();return}if(it.lost!=null){done(`${itName(it)}：だれかの落とし物です。下山したら届けます。`);return}if(it.k==='cargo'){done('山小屋へ届ける物資です。山小屋に着くと、わたせます。');return}if(isCont(it.k)){done();return}invToggle(it.k);done();return}
    if(opt.onClickIt)opt.onClickIt(it);done()}
  function drop(it,o,f,px,py){const t=document.elementFromPoint(px,py);const z=t&&t.closest('[data-grid],[data-slot],[data-trash],.stash');if(!z){done();return}
    if(z.dataset.trash){if(it!=='pend')invDrop(it);done();return}
    if(z.classList.contains('stash')){if(!game&&it!=='pend'){opt.onUnstash&&opt.onUnstash(it)}done();return}
    const L=it==='pend'?S.invPend:null;
    if(z.dataset.slot){if(L){done('落とし物は、ます目に入れます。');return}if(game&&isCont(o.k)){done('リュックやチョッキは、出発の前に選びます。');return}const r=equipTo(z.dataset.slot,o);if(r&&typeof r==='string'){done(r);return}if(r&&r.left&&r.left.length){opt.onLeft&&opt.onLeft(r.left)}if(r&&r.old&&!game)opt.onLeft&&opt.onLeft([r.old]);done();return}
    if(isCont(o.k)){done('入れ物は、体につけたまま使います。');return}
    const fromSlot=whereIt(o)&&whereIt(o).slot,a=aim(o,f,px,py);if(!a||!a.ok){done('そこには入りません。');return}
    o.w=a.w;o.h=a.h;putAt(a.s,o,a.x,a.y);
    if(L){L.got=1;S.invPend=null;lostGot(L)}
    if(fromSlot&&game)toast(`${itName(o)}をしまいました。`,1.6);done()}
  draw();return{draw}}
// 山の上で開くリュックの画面（I）。S.bag が true の間だけ出す
let INVOV=null;
// 画面（#lay）は窓に合わせて拡大・縮小しているので、ドラッグの位置はその割合でわる
const invK=()=>typeof STG!=='undefined'?STG.k:1,invHost=()=>document.getElementById('lay')||cv.parentElement;
function invOverlay(){const host=(typeof cv!=='undefined'&&cv)?invHost():null;if(!host)return;const want=!!(S&&S.bag&&!S.dead);
  if(!want){if(INVOV){INVOV.el.remove();INVOV=null}return}
  if(!INVOV){invCss();const el=document.createElement('div');el.className='invov';el.innerHTML='<div class="card"><div class="hd"><b>リュック（I で閉じる）</b><button type="button">閉じる</button></div><div class="pn"></div></div>';
    host.appendChild(el);el.querySelector('.hd button').onclick=()=>{S.bag=false};el.addEventListener('pointerdown',e=>{if(e.target===el)S.bag=false});
    INVOV={el,ver:-1,pend:null};INVOV.p=invPanel(el.querySelector('.pn'),{mode:'game'})}
  if(INVOV.ver!==INV.ver||INVOV.pend!==S.invPend){INVOV.ver=INV.ver;INVOV.pend=S.invPend;INVOV.p.draw()}}
