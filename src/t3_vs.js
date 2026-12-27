/* ===== みんなで登る（2〜4人） =====
   ソーシャルトレイルの Realtime Database（rules.firebase）を、REST と EventSource で使う（ライブラリは読まない）。
   書くのは、すべて /trail の下。名前・メールアドレス・学年組番号は書かない（呼び名は me.label と称号）。
     lobby/{単元ID}/{部屋}  … 人を待っている部屋の札：host, label, title, svg, n, max, lv, at
     idx/{部屋}             … 部屋を作った時刻（古い部屋を消すため）
     rooms/{部屋}/meta      … host, unitId, lv, st（wait／go）, at
     rooms/{部屋}/p/{uid}   … label, title, svg（登山者の姿）, at
     rooms/{部屋}/meta/seed … 部屋を作った人の作戦の番号（engine/world.js の wSeed。山・月・日・出発の時刻・道・天気がきまる）
     rooms/{部屋}/go        … seed（作戦の番号）, qs（部屋を作った人が受け取った問題）, n（出発した人数）, at
     rooms/{部屋}/ev/{id}   … できごと。u（だれ）, k, v, t
        k：p＝進んだ段（ふもと0〜山頂20）　q＝問題が出た（v＝何問めか）　a＝答えた（ok）
           h＝助けた（v＝cut／time／rope、to＝助けた相手、q＝何問めか）　f＝滑落　s＝登頂　x＝途中で抜けた
   順位は、登頂（s）の書きこみにつく Firebase の時刻の順で、それぞれの画面が同じように決める。 */
const VSC={steps:20,waitMin:20,dropMin:180,col:['#c8541e','#2b6fc0','#2d8a4e','#8a4fd0']};
let VS=null;
const FB={base:'',auth:''};
const TS={'.sv':'timestamp'};
function fbOn(){const u=String(R&&R.firebase||'').trim();
  if(!/^https:\/\/[^\s/]+/.test(u)&&!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?/.test(u))return false;
  FB.base=u.replace(/\.json$/,'').replace(/\/+$/,'');FB.auth=String(R.firebaseAuth||'');return true}
function fbUrl(p,q){const a=[];if(FB.auth)a.push('auth='+encodeURIComponent(FB.auth));if(q)a.push(q);
  return FB.base+'/trail/'+p.split('/').map(encodeURIComponent).join('/')+'.json'+(a.length?'?'+a.join('&'):'')}
async function fb(method,p,body,keep){
  const r=await fetch(fbUrl(p,method==='GET'?'':'print=silent'),{method,body:body===undefined?undefined:JSON.stringify(body),keepalive:!!keep,cache:'no-store'});
  if(!r.ok)throw new Error(r.status===401||r.status===403?'Firebase に書きこめませんでした。Firebase のルールに、トレイルランナーの分が入っているかを先生に確かめてもらってください。':'Firebase につながりませんでした（'+r.status+'）。');
  if(r.status===204)return null;const t=await r.text();return t?JSON.parse(t):null}
function fbSet(root,path,val){const ks=String(path).split('/').filter(Boolean);if(!ks.length)return val;
  root=(root&&typeof root==='object')?Object.assign({},root):{};let o=root;
  for(let i=0;i<ks.length-1;i++){const c=o[ks[i]];o[ks[i]]=(c&&typeof c==='object')?Object.assign({},c):{};o=o[ks[i]]}
  const k=ks[ks.length-1];if(val===null)delete o[k];else o[k]=val;return root}
// 読みつづける。最初にいまの中身、そのあとは変わった所だけが届く
function fbListen(p,on,bad){let data=null,es;try{es=new EventSource(fbUrl(p))}catch(e){if(bad)bad(e);return()=>{}}
  es.addEventListener('put',e=>{try{const m=JSON.parse(e.data);data=fbSet(data,m.path,m.data);on(data)}catch(err){console.warn(err)}});
  es.addEventListener('patch',e=>{try{const m=JSON.parse(e.data);for(const k in m.data)data=fbSet(data,m.path+'/'+k,m.data[k]);on(data)}catch(err){console.warn(err)}});
  es.addEventListener('cancel',()=>{es.close();if(bad)bad(new Error('Firebase を読む許可がありません。先生に Firebase のルールを確かめてもらってください。'))});
  es.onerror=()=>{if(es.readyState===2&&bad)bad(new Error('Firebase につながりませんでした。'))};
  return()=>es.close()}

/* ---- 呼び名・姿 ---- */
const okId=id=>/^r[0-9a-z]{6,14}$/.test(id);
const vsKey=u=>String(u||'').replace(/[.#$\[\]\/]/g,'_').slice(0,64)||'guest';
const svgSrc=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120">'+String(s||'')+'</svg>');
function vsMe(){return{label:String(INIT.me.label||'登山者').slice(0,30),title:String(INIT.me.title||'').slice(0,30),svg:String(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar||{}))}}
const vsLv=m=>Math.max(1,Math.min(5,Math.round(Number(m.level)||3)));
const vsRoomLv=()=>{const m=VS&&VS.data&&VS.data.meta;return Math.max(1,Math.min(5,Math.round(Number(m&&m.lv)||vsLv(VS.mtn))))};
const LET='ABCD';
function vsPlayers(d){const p=(d&&d.p)||{};
  return Object.entries(p).filter(([u,x])=>x&&typeof x==='object').sort((a,b)=>(+a[1].at||0)-(+b[1].at||0)||(a[0]<b[0]?-1:1))
    .map(([u,x],i)=>({uid:u,i,label:String(x.label||'登山者').slice(0,30),title:String(x.title||'').slice(0,30),svg:String(x.svg||''),ready:x.ready===true}))}
const pName=p=>p?(p.title?p.title+'・':'')+p.label:'登山者';
const badge=p=>`<span class="vsb" style="background:${VSC.col[p.i%4]}">${LET[p.i%4]}</span>`;
const pRow=(p,extra)=>`<div class="vsr">${badge(p)}<img src="${svgSrc(p.svg)}" alt=""><span class="vsn">${esc(p.label)}${p.title?'<br><small>'+esc(p.title)+'</small>':''}</span>${extra||''}</div>`;
// 部屋の人の札：呼び名、その下に「あなた」「部屋の主」か称号、右に準備のしるし（せまい画面で4人ならんでも、呼び名が読めるようにする）
const vsCard=p=>{const me=p.uid===VS.uid,sub=[me?'あなた':'',p.uid===VS.data.meta.host?'部屋の主':''].filter(Boolean).join('・')||p.title;
  return `<div class="vsr${me?' me':''}" data-tip="${esc(pName(p))}">${badge(p)}<img src="${svgSrc(p.svg)}" alt=""><span class="vsn"><b>${esc(p.label)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><span class="${p.ready?'vsready':'vswait'}" role="img" aria-label="${p.ready?'準備ができた':'準備中'}">${p.ready?uic('check'):'準備中'}</span></div>`};
function vsStatus(t){const s=$('#vsst');if(s)s.textContent=t||''}
const lobbyPath=id=>'lobby/'+vsKey(VS.mtn.unitId)+'/'+id;

/* ---- 待合所 ---- */
function vsLobby(mtn){
  if(!fbOn()){toast('みんなで登るための通信先（Firebaseのアドレス）が、まだ設定されていません。',3);return}
  vsQuit();VS={mtn,uid:vsKey(INIT.me.uid),stage:'lobby',unsub:null,rooms:{},img:{},st:{},seen:new Set()};
  vsLobbyView();VS.unsub=fbListen('lobby/'+vsKey(mtn.unitId),d=>{if(!VS||VS.stage!=='lobby')return;VS.rooms=d||{};vsLobbyView()},e=>vsStatus(e.message))}
function vsLobbyView(){const v=VS,now=Date.now(),max=R.maxPlayers||4;
  const all=Object.entries(v.rooms||{}).filter(([id,r])=>okId(id)&&r&&typeof r==='object');
  all.forEach(([id,r])=>{if(now-(+r.at||0)>VSC.dropMin*6e4)fb('DELETE',lobbyPath(id)).catch(()=>{})});
  const list=all.filter(([id,r])=>now-(+r.at||0)<VSC.waitMin*6e4&&(+r.n||1)<Math.min(+r.max||max,max)).sort((a,b)=>(+b[1].at||0)-(+a[1].at||0));
  // 部屋の作戦（山・道・月）は、部屋の札には書かれていないので、部屋の決まり（meta）から読む
  v.mt=v.mt||{};for(const [id] of list)if(v.mt[id]===undefined){v.mt[id]=null;fb('GET','rooms/'+id+'/meta').then(m=>{if(m&&VS===v){v.mt[id]=wParse(m.seed);if(v.stage==='lobby'&&v.mt[id])vsLobbyView()}}).catch(()=>{})}
  const mtOf=id=>{const P=v.mt[id],M=P&&wM(P.k);return M?`<span class="vsmt">${uic('mt',18)}<b>${M.name}</b>${P.mon+1}月・${esc((wRoute(M,P.rt)||{}).name||'')}</span>`:''};
  if(PLN.mode!=='prep')pnStart('prep');const keep=$('#vsst')?$('#vsst').textContent:'';
  ui.innerHTML=`<div class="scr plan pack vsw">${topBar('みんなで登る',{back:'bk',backT:'山を選ぶ',sub:`<b>${esc(v.mtn.name)}</b>の問題が出ます`})}<div class="bdy two2">
    <section class="sheet"><header><h2>人を待っている部屋</h2></header>${list.length?`<div class="vsl">${list.map(([id,r])=>`<div class="vsr"><img src="${svgSrc(r.svg)}" alt=""><span class="vsn"><b>${esc(String(r.label||'登山者').slice(0,30))}</b>${r.title?'<br><small>'+esc(String(r.title).slice(0,30))+'</small>':''}</span>${mtOf(id)}<span>${R.chooseLevel&&+r.lv?'レベル'+(+r.lv)+'<br>':''}${uic('users',18)}${+r.n||1}／${Math.min(+r.max||max,max)}人</span><button class="b main" data-r="${id}">この部屋に入る</button></div>`).join('')}</div>`
      :'<p class="note">いま、人を待っている部屋はありません。部屋を作ると、同じ単元を選んだ人の画面に出ます。</p>'}</section>
    <section class="sheet how"><header><h2>きまり</h2></header><ul><li>${uic('route')}<span>部屋を作る人が、世界地図と地形図で、登る山・月・道・出発の時刻をえらびます。</span></li><li>${uic('flag')}<span>2〜${max}人が、同じ山を同じ天気の中で登り、だれが先に山頂に着くかを競います。持ち物は、1人ずつえらびます。</span></li><li>${uic('down')}<span>滑落した人は、この山をクリアしたことになりません。</span></li><li>${uic('users')}<span>仲間が問題に答えていると、画面の右に知らせが出ます。選択肢を1つ消す・時間をのばす・命綱を渡すのどれかで助けられます。助けるかどうかは、自分で決めます。</span></li></ul></section></div>
    <footer class="bar2"><span class="small" id="vsst">${esc(keep)}</span><span class="sp"></span><button class="b main" id="mkr" data-af>${uic('house')}部屋を作る</button></footer></div>`;wireTop();
  ui.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{b.disabled=true;vsJoin(b.dataset.r)});
  $('#mkr').onclick=()=>vsPlan();$('#bk').onclick=()=>{pnStop();vsQuit();showSelect()}}
/* ---- 作戦：部屋を作る人が、世界地図と作戦の机で、山・月・日・道・出発の時刻をえらぶ（src/t5_plan.js）。部屋の全員が、同じ作戦・同じ天気で登る ---- */
function vsPlan(){const v=VS;v.planning=1;if(!v.room){if(v.unsub)v.unsub();v.unsub=null;v.stage='plan'}planOpen(v.mtn)}
function vsPlanBack(){const v=VS;v.planning=0;if(v.room){v.roomDrawn=0;vsRoomView(vsPlayers(v.data))}else vsBack('')}
const vsPlanLv=P=>R.chooseLevel?wLevel(wM(P.k),P.rt,P.mon):vsLv(VS.mtn);
function vsPlanDone(P){const v=VS;v.planning=0;P.rn=Math.random().toString(36).slice(2,7);if(!v.room){vsLobbyView();const b=$('#mkr');if(b)b.disabled=true;vsCreate(P);return}
  const seed=wSeed(P),lv=vsPlanLv(P);v.data.meta=Object.assign({},v.data.meta,{seed,lv});v.roomDrawn=0;vsRoomView(vsPlayers(v.data));fb('PATCH','rooms/'+v.room+'/meta',{seed,lv}).catch(e=>vsStatus(e.message));fb('PATCH',lobbyPath(v.room),{lv}).catch(()=>{})}
async function vsCreate(P){const v=VS,id='r'+Math.random().toString(36).slice(2,10).padEnd(8,'0'),me=vsMe(),lv=P?vsPlanLv(P):vsLv(v.mtn),max=R.maxPlayers||4;
  v.stage='lobby';vsStatus('部屋を作っています…');
  const seed=P?wSeed(P):'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  try{await fb('PUT','rooms/'+id,{meta:{host:v.uid,unitId:String(v.mtn.unitId),lv,seed,st:'wait',at:TS},p:{[v.uid]:Object.assign({at:TS},me)}});
    await fb('PUT','idx/'+id,TS);
    await fb('PUT',lobbyPath(id),{host:v.uid,label:me.label,title:me.title,svg:me.svg,n:1,max,lv,at:TS})}
  catch(e){vsBack(e.message);return}
  vsCleanOld();vsEnterRoom(id,true)}
async function vsJoin(id){const v=VS;if(!okId(id))return;vsStatus('部屋に入っています…');
  try{const m=await fb('GET','rooms/'+id+'/meta');if(!m||m.st!=='wait'){vsStatus('この部屋は、もう出発したか、閉じられました。');vsLobbyView();return}
    await fb('PUT','rooms/'+id+'/p/'+v.uid,Object.assign({at:TS},vsMe()))}
  catch(e){vsStatus(e.message);vsLobbyView();return}
  vsEnterRoom(id,false)}
// 3時間より古い部屋を消す（部屋を作った人が、ついでに行う）
async function vsCleanOld(){try{const ix=await fb('GET','idx');const now=Date.now();
  for(const id in ix||{})if(okId(id)&&now-(+ix[id]||0)>VSC.dropMin*6e4){await fb('DELETE','rooms/'+id).catch(()=>{});await fb('DELETE','idx/'+id).catch(()=>{})}}catch(e){}}

/* ---- 部屋（出発を待つ） ---- */
function vsEnterRoom(id,host){const v=VS;if(v.unsub)v.unsub();vsStatus('');Object.assign(v,{room:id,host,stage:'room',data:null,lastN:1});
  v.unsub=fbListen('rooms/'+id,d=>vsOnRoom(d),e=>{if(VS&&VS.stage==='room')vsBack(e.message)})}
function vsBack(msg){const v=VS;if(!v)return;if(v.unsub)v.unsub();v.unsub=null;v.stage='lobby';v.roomDrawn=0;v.starting=0;v.room=null;v.rooms={};
  vsLobbyView();vsStatus(msg);v.unsub=fbListen('lobby/'+vsKey(v.mtn.unitId),d=>{if(!VS||VS.stage!=='lobby')return;VS.rooms=d||{};vsLobbyView()},e=>vsStatus(e.message))}
function vsOnRoom(d){const v=VS;if(!v)return;v.data=d;
  if(v.stage==='room'){
    if(!d||!d.meta){vsBack('部屋を作った人が、部屋を閉じました。');return}
    const ps=vsPlayers(d),max=R.maxPlayers||4,me=ps.find(p=>p.uid===v.uid);
    if(d.go&&d.meta.st==='go'){vsGo(d);return}
    if(!me){vsBack('部屋から外れました。');return}
    if(me.i>=max){fb('DELETE','rooms/'+v.room+'/p/'+v.uid).catch(()=>{});vsBack('部屋がいっぱいでした。ほかの部屋を選ぶか、部屋を作ってください。');return}
    if(v.host&&ps.length!==v.lastN){v.lastN=ps.length;fb('PATCH',lobbyPath(v.room),{n:ps.length}).catch(()=>{})}
    if(!v.planning)vsRoomView(ps)}
  else if(v.stage==='climb'||v.stage==='done'||v.stage==='start')vsUpdate(d)}
// 部屋：出発を待つ間に、全員が出発の準備（持ち物選び）をする。準備ができたら「準備ができた」を押して、ほかの人に知らせる
function vsRoomView(ps){const v=VS,max=R.maxPlayers||4,lv=vsLv(v.mtn),seed=String(v.data.meta.seed||''),P=wParse(seed),M=P&&wM(P.k);
  if(P)PLN.u=v.mtn;if(!v.roomDrawn){if(P)pnStart('prep');else pnStop();v.roomDrawn=1;v.pack=v.pack||packLoad(lv);v.ready=false;const keep=$('#vsst')?$('#vsst').textContent:'';
    ui.innerHTML=`<div class="scr pr room${P?' plan pack':''}">${topBar('部屋で準備する',{back:'lv',backT:'部屋を出る',sub:`<b id="vsmt">${esc(v.mtn.name)}</b>　<span id="vslt"></span>　<span id="vsn"></span>`})}<div class="bdy"><div class="vsl h" id="vsmem"></div>${R.chooseLevel&&!P?'<div id="vslv"></div>':''}<div id="prep"></div></div>
      <footer class="bar2"><span class="small" id="vsst">${esc(keep)}</span><span class="sp"></span>${v.host?'<span class="small" id="gon"></span>':'<span class="small">部屋を作った人が「出発する」を押すと、3秒後に始まります。</span>'}${v.host&&P?`<button class="b" id="vspl">${uic('route')}作戦を変える</button>`:''}<button class="b" id="prdy">準備ができた</button>${v.host?`<button class="b main" id="go">${uic('mt')}出発する</button>`:''}</footer></div>`;wireTop();
    v.rec=lv;v.curLv=0;{const b=$('#vspl');if(b)b.onclick=vsPlan}
    $('#prdy').onclick=()=>{const vv=VS;vv.ready=!vv.ready;$('#prdy').textContent=vv.ready?'準備ができた（取り消す）':'準備ができた';$('#prdy').classList.toggle('main',vv.ready);fb('PATCH','rooms/'+vv.room+'/p/'+vv.uid,{ready:vv.ready}).catch(e=>vsStatus(e.message))};
    const g2=$('#go');if(g2)g2.onclick=()=>{g2.disabled=true;vsStart()};
    $('#lv').onclick=()=>{const vv=VS;if(vv.host){fb('DELETE',lobbyPath(vv.room)).catch(()=>{});fb('DELETE','rooms/'+vv.room).catch(()=>{});fb('DELETE','idx/'+vv.room).catch(()=>{})}
      else fb('DELETE','rooms/'+vv.room+'/p/'+vv.uid).catch(()=>{});vsBack('')}}
  // レベル：部屋を作った人がえらぶ。変わったら、全員の準備の画面（天気と道のようす）を作りなおす
  const clv=vsRoomLv();if(clv+seed!==v.curLv){if((v.curLv||v.host)&&(ps.find(p=>p.uid===v.uid)||{}).ready){v.ready=false;const b=$('#prdy');b.textContent='準備ができた';b.classList.remove('main');fb('PATCH','rooms/'+v.room+'/p/'+v.uid,{ready:false}).catch(()=>{})}v.curLv=clv+seed;const s=$('#vslv');if(s){s.innerHTML=levelRow(clv,v.rec,v.host);s.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const n=+b.dataset.lv;fb('PATCH','rooms/'+v.room+'/meta',{lv:n}).catch(e=>vsStatus(e.message));fb('PATCH',lobbyPath(v.room),{lv:n}).catch(()=>{})})}
    prepPanel($('#prep'),clv,seed,v.pack,p=>{v.pack=p});const lt=$('#vslt');if(lt)lt.textContent=P?`${(wRoute(M,P.rt)||{}).name||''}　レベル${clv}`:`レベル${clv}　${lvName(clv)}（${LEVELS[clv-1].name}）`;if(P)$('#vsmt').textContent=M.name}
  const list=ps.slice(0,max);$('#vsn').textContent=`${list.length}／${max}人　準備ができた人 ${list.filter(p=>p.ready).length}人`;
  $('#vsmem').innerHTML=list.map(p=>vsCard(p)).join('');$('#vsmem').classList.toggle('four',list.length>3);
  const g2=$('#go');if(g2&&!v.starting){g2.disabled=list.length<2;$('#gon').textContent=list.length<2?'2人以上そろうと出発できます。':list.every(p=>p.ready)?'全員の準備ができました。':'まだ準備中の人がいます。出発すると、ほかの人は入れません。'}}
async function vsStart(){const v=VS,ps=vsPlayers(v.data).slice(0,R.maxPlayers||4);if(ps.length<2)return;v.starting=1;vsStatus('問題を受け取っています…');
  let qs;try{qs=await call('gameQuestions',v.mtn.unitId,R.questionsPerClimb,vsRoomLv())}catch(e){v.starting=0;vsStatus(String(e&&e.message||e));return}
  if(!VS||VS.stage!=='room')return;
  if(qs&&qs.closed){v.starting=0;vsStatus(qs.msg||'');return}
  if(!qs||!qs.length){v.starting=0;vsStatus('この山の問題がまだありません。');return}
  v.marked=true;const seed=String(v.data.meta.seed||('v'+Date.now().toString(36)));
  const q2=qs.map(q=>({id:String(q.id),text:String(q.text),choices:q.choices.map(String),answer:+q.answer,note:String(q.note||''),level:+q.level||2}));
  try{await fb('PATCH','rooms/'+v.room,{go:{seed,qs:q2,n:ps.length,at:TS},'meta/st':'go'});fb('DELETE',lobbyPath(v.room)).catch(()=>{})}
  catch(e){v.starting=0;vsStatus(e.message);const b=$('#go');if(b)b.disabled=false}}

/* ---- 出発 ---- */
// Firebase では、配列が数字の名前のついた入れものとして届くことがあるので、どちらでも読む
const arr=a=>Array.isArray(a)?a:(a&&typeof a==='object'?Object.keys(a).sort((x,y)=>x-y).map(k=>a[k]):[]);
function vsQs(a){return arr(a).filter(q=>q&&arr(q.choices).length===4)
  .map(q=>({id:String(q.id||''),text:String(q.text||''),choices:arr(q.choices).map(c=>String(c)),answer:Math.max(0,Math.min(3,+q.answer||0)),note:String(q.note||''),level:+q.level||2}))}
async function vsGo(d){const v=VS;v.stage='start';v.mtn=Object.assign({},v.mtn,{level:Math.max(1,Math.min(5,+d.meta.lv||vsLv(v.mtn)))});const n=Math.max(1,Math.min(4,+d.go.n||4)),ps=vsPlayers(d).slice(0,n);
  if(!ps.find(p=>p.uid===v.uid)){vsBack('この部屋は、あなたが入る前に出発しました。');return}
  v.ps=ps;v.n=ps.length;v.qs=vsQs(d.go.qs);v.seed=String(d.go.seed||'').slice(0,40);v.st={};v.seen=new Set();v.helpSig='';
  ps.forEach(p=>{v.st[p.uid]={step:0,rx:0,q:null,fell:false,sum:false,left:false,t:0}});
  ui.innerHTML=`<div class="ov"><div class="card sm load"><p>出発の準備をしています…</p></div></div>`;
  if(!v.marked){let r;try{r=await call('gameQuestions',v.mtn.unitId,0,v.mtn.level)}catch(e){r={closed:true,msg:String(e&&e.message||e)}}
    if(!VS)return;if(r&&r.closed){vsSend('x',0);const m=r.msg||'';vsQuit();ui.innerHTML=`<div class="ov"><div class="card md"><h2>いまは登れません</h2><p>${esc(m)}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=boot;return}
    v.marked=true}
  let marks=[];try{marks=await call('gameMarks',v.mtn.unitId)}catch(e){}
  await (window.__yamaLibs||Promise.resolve());if(!VS)return;
  await Promise.all(ps.filter(p=>p.uid!==v.uid).map(p=>svgImg(p.svg||avatarFromNums({})).then(c=>{v.img[p.uid]=c})));
  if(!v.qs.length){vsSend('x',0);vsQuit();ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山の問題を受け取れませんでした</h2><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  for(let c=3;c>0;c--){ui.innerHTML=`<div class="ov"><div class="card md cd"><p>${esc((q=>q?wM(q.k).name:v.mtn.name)(wParse(v.seed)))}　${v.n}人で登ります</p><b class="cdn">${c}</b>
    <div class="vsl">${ps.map(p=>pRow(p,p.uid===v.uid?'<span class="tag">あなた</span>':'')).join('')}</div></div></div>`;await new Promise(r=>setTimeout(r,1000));if(!VS)return}
  pnStop();v.stage='climb';v.sent=0;v.lastSend=0;
  if(!beginClimb(v.mtn,v.qs,marks,v.seed,Object.assign(packExtra(v.pack||packLoad(vsLv(v.mtn)),vsLv(v.mtn)),{helped:0,rescued:0,rope:false}))){vsSend('x',0);vsQuit();return}
  vsUpdate(v.data)}
const vsSend=(k,v,extra,keep)=>{if(!VS||!VS.room)return Promise.resolve();return fb('POST','rooms/'+VS.room+'/ev',Object.assign({u:VS.uid,k,v:v===undefined?0:v,t:TS},extra||{}),keep).catch(e=>console.warn(e))};

/* ---- 登っている間 ---- */
const HELPN=()=>({cut:'選択肢を1つ消す',time:`時間を${R.helpPlus||10}秒のばす`,rope:'命綱を渡す'});
const vsP=u=>VS&&VS.ps?VS.ps.find(p=>p.uid===u):null;
function vsUpdate(d){const v=VS;if(!v||!v.ps)return;if(d)v.data=d;const ev=(v.data&&v.data.ev)||{};
  for(const id of Object.keys(ev).sort()){if(v.seen.has(id))continue;v.seen.add(id);const e=ev[id];if(!e||typeof e!=='object')continue;
    const p=vsP(e.u),st=p&&v.st[p.uid];if(!st)continue;const mine=p.uid===v.uid,nm=pName(p);
    if(e.k==='p')st.step=Math.max(st.step,Math.max(0,Math.min(VSC.steps,+e.v||0)));
    else if(e.k==='q'){if(!mine&&!st.fell&&!st.sum)st.q={qi:+e.v||0,at:performance.now(),given:null}}
    else if(e.k==='a'){if(st.q&&st.q.qi===(+e.v||0))st.q=null}
    else if(e.k==='h'){if(String(e.to)===v.uid&&!mine&&v.stage==='climb')vsGetHelp(p,String(e.v),+e.q||0)}
    else if(e.k==='f'){if(!st.fell){st.fell=true;st.q=null;if(!mine&&v.stage==='climb')toast(`${esc(nm)}（${LET[p.i]}）が滑落しました。`,2.4)}}
    else if(e.k==='s'){if(!st.sum){st.sum=true;st.q=null;st.t=+e.t||Date.now();st.key=id;st.step=VSC.steps;if(!mine&&v.stage==='climb')toast(`${esc(nm)}（${LET[p.i]}）が頂上に着きました！`,2.4)}}
    else if(e.k==='x'){st.left=true;st.q=null}}
  const r=$('#vsres');if(r)r.innerHTML=vsResHtml();if(RSV){RSV.bk='';pnDirty()}vsHelpView()}
function vsPlace(uid){const v=VS;const s=v.ps.filter(p=>v.st[p.uid].sum).sort((a,b)=>(v.st[a.uid].t-v.st[b.uid].t)||(v.st[a.uid].key<v.st[b.uid].key?-1:1));const i=s.findIndex(p=>p.uid===uid);return i<0?0:i+1}
function vsTick(dt){const v=VS;if(!v||!v.ps||!S)return;const now=performance.now();
  if(v.stage==='climb'&&S.state!=='done'&&S.state!=='fall'&&!S.dead){const stp=Math.floor(Math.max(0,Math.min(1,rxNow()/ROUTE_LEN))*VSC.steps);
    const me=v.st[v.uid];if(me)me.step=Math.max(me.step,stp);
    if(stp>v.sent&&stp<VSC.steps&&now-v.lastSend>900){v.sent=stp;v.lastSend=now;vsSend('p',stp)}}
  for(const p of v.ps){const st=v.st[p.uid];const tg=(st.sum?1:st.step/VSC.steps)*ROUTE_LEN,d=tg-st.rx;st.rx+=Math.sign(d)*Math.min(Math.abs(d),Math.max(70,Math.abs(d)*.9)*dt);
    if(st.q&&now-st.q.at>((R.timeLimit||20)+(R.helpPlus||10)*3+25)*1000)st.q=null}
  v.hv=(v.hv||0)+dt;if(v.hv>.25){v.hv=0;vsHelpView()}}
// 道のりの長さ（rx）から、山の中の位置を出す
function vsPos(rx){rx=Math.max(0,Math.min(ROUTE_LEN,rx));const L=C.legs;
  for(const l of L){if(rx<=l.s+l.len){if(l.p){const x=l.a+Math.sign(l.b-l.a)*(rx-l.s);return{x,y:surf(PL[l.p],x)}}
    const w=WL[l.w],f=l.len?(rx-l.s)/l.len:0;return{x:w.bx+(w.ex-w.bx)*f,y:w.by-(w.by-w.top)*f}}}
  const l=[...L].reverse().find(q=>q.p);return l?{x:l.b,y:surf(PL[l.p],l.b)}:{x:0,y:0}}
function vsDrawGhosts(){const v=VS;if(!v||!v.ps||!C)return;W();G.textAlign='center';
  for(const p of v.ps){if(p.uid===v.uid)continue;const st=v.st[p.uid],im=v.img[p.uid];const q=vsPos(st.rx);
    G.save();G.translate(q.x,q.y);G.globalAlpha=st.fell||st.left?.22:.5;if(im){const go=st.rx!==st.rx0;st.rx0=st.rx;st.wk=(st.wk||0)*.9+(go?.1:0);const w=Math.sin(T*11)*st.wk;G.save();G.translate(0,-Math.abs(w)*2.4);G.rotate(w*.07);G.drawImage(im,-50*PS,-118*PS,100*PS,120*PS);G.restore()}
    G.globalAlpha=st.fell||st.left?.4:.95;G.fillStyle=VSC.col[p.i%4];G.beginPath();G.arc(0,-128*PS,9,0,7);G.fill();G.fillStyle='#fff';G.font='bold 12px "BIZ UDPGothic",sans-serif';G.fillText(LET[p.i%4],0,-128*PS+4.5);G.restore()}
  G.textAlign='left'}
// 紙の地図の上の、仲間のいる所（M＝mapDraw の戻り値）。登っている間・山小屋・結果の地図で使う
function vsMapDots(g,M,r){const v=VS;if(!v||!v.ps||!NV||!C||!C.segs)return;r=r||9.5;g.save();g.textAlign='center';g.textBaseline='middle';v.ps.forEach(p=>{if(p.uid===v.uid)return;const st=v.st[p.uid],q=nvAt(Math.max(0,Math.min(1,st.sum?1:st.step/VSC.steps))*(ROUTE_LEN-1)),x=M.X(q.x),y=M.Y(q.y)-r*1.7;
    g.globalAlpha=st.fell||st.left?.5:1;g.fillStyle=VSC.col[p.i%4];g.strokeStyle='#fffaf0';g.lineWidth=2;g.beginPath();g.moveTo(x-r*.62,y+r*.6);g.lineTo(x,y+r*1.7);g.lineTo(x+r*.62,y+r*.6);g.fill();g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.font=`bold ${Math.round(r*1.25)}px "BIZ UDPGothic",sans-serif`;g.fillText(st.fell?'×':LET[p.i%4],x,y+.8)});g.restore()}
// 進み具合：右の縦の帯に印、右上に一覧
function vsDrawBar(){const v=VS;if(!v||!v.ps||S.state==='done')return;G.setTransform(KS,0,0,KS,0,0);const mx=RTB.x,top=RTB.top,bot=RTB.bot;G.textAlign='center';G.lineWidth=2;
  v.ps.forEach(p=>{if(p.uid===v.uid)return;const st=v.st[p.uid],f=st.sum?1:st.step/VSC.steps,y=bot-(bot-top)*f,x=mx-20;G.globalAlpha=st.fell||st.left?.4:1;G.fillStyle=VSC.col[p.i%4];G.strokeStyle=UI.ink;G.beginPath();G.moveTo(mx-5,y);G.lineTo(x+4,y-7);G.lineTo(x+4,y+7);G.fill();G.beginPath();G.arc(x,y,10,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(12);G.fillText(LET[p.i%4],x,y+4.5);G.globalAlpha=1});
  const w=282,x0=LW-92-w,y0=16,h=14+v.ps.length*27;uiPanel(x0,y0,w,h,14);
  v.ps.forEach((p,k)=>{const st=v.st[p.uid],y=y0+k*27+27;G.fillStyle=VSC.col[p.i%4];G.strokeStyle=UI.ink;G.beginPath();G.arc(x0+22,y-5,9.5,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(12);G.textAlign='center';G.fillText(LET[p.i%4],x0+22,y-.7);G.textAlign='left';
    G.fillStyle=UI.txt;G.font=UIF(15,p.uid===v.uid?1:0);let nm=p.uid===v.uid?'あなた':p.label;while(G.measureText(nm).width>136&&nm.length>2)nm=nm.slice(0,-2)+'…';G.fillText(nm,x0+38,y);
    const pl=st.sum?vsPlace(p.uid):0,s=st.sum?`登頂 ${pl}位`:st.fell?'滑落':st.left?'抜けた':st.q?'問題中':`${Math.round(st.step/VSC.steps*100)}％`;G.fillStyle=st.fell||st.left?'#f0a08c':st.sum?UI.gr:st.q?'#ffd25a':UI.sub;G.textAlign='right';G.fillText(s,x0+w-14,y);G.textAlign='left'})}
// 助ける：問題に答えている仲間の知らせ（右）
function vsBox(){let d=document.getElementById('vsh');if(!d){d=document.createElement('div');d.id='vsh';d.className='vsh';d.hidden=true;ui.parentNode.appendChild(d)}return d}
function vsHelpView(){const v=VS,d=vsBox();const on=v&&v.ps&&v.stage==='climb'&&S&&S.state!=='done'&&S.state!=='fall'&&!S.dead;
  const list=on?v.ps.filter(p=>p.uid!==v.uid&&v.st[p.uid].q&&!v.st[p.uid].fell):[];
  const sig=list.map(p=>p.uid+':'+v.st[p.uid].q.qi+':'+(v.st[p.uid].q.given||'')).join('|');if(sig===(v&&v.helpSig)&&!d.hidden===!!list.length)return;if(v)v.helpSig=sig;
  if(!list.length){d.hidden=true;d.innerHTML='';return}
  const H=HELPN();d.hidden=false;
  d.innerHTML=list.map(p=>{const q=v.st[p.uid].q;return `<div class="vshc"><div class="row" style="gap:6px">${badge(p)}<b>${esc(p.label)}</b></div><p>問題に答えています。助けますか。</p>
    ${q.given?`<p class="small">助けを送りました（${esc(H[q.given])}）。</p>`:`<div class="vshb">${['cut','time','rope'].map(k=>`<button class="b s" data-h="${k}" data-u="${esc(p.uid)}">${esc(H[k])}</button>`).join('')}</div>`}</div>`}).join('');
  d.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>vsHelp(b.dataset.u,b.dataset.h))}
function vsHelp(uid,k){const v=VS;const p=vsP(uid),st=p&&v.st[uid];if(!st||!st.q||st.q.given||!S)return;st.q.given=k;S.helped=(S.helped||0)+1;
  vsSend('h',k,{to:uid,q:st.q.qi});v.helpSig='';vsHelpView();try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}}
function vsGetHelp(p,k,qi){const s=S;if(!s||s.state==='done'||s.state==='fall'||s.dead)return;const nm=`${pName(p)}（${LET[p.i]}）`;let msg='';
  if(k==='rope'){if(s.rope)return;s.rope=true;msg=`${nm}から命綱を受け取りました。次のまちがい1回では滑落しません。`;const t=ui.querySelector('.qcard .row');if(t&&!t.querySelector('.rope'))t.insertAdjacentHTML('beforeend','<span class="tag rope">命綱あり</span>')}
  else if(Q&&!Q.done&&s.qi-1===qi&&Q.q===s.qs[qi]){
    if(k==='time'){const add=R.helpPlus||10;Q.left+=add;Q.max=(Q.max||R.timeLimit)+add;msg=`${nm}が、答える時間を${add}秒のばしてくれました。`}
    else if(k==='cut'){Q.cut=Q.cut||[];const wr=[0,1,2,3].filter(i=>i!==Q.q.answer&&!Q.cut.includes(i));if(wr.length<2)return;const c=wr[Math.floor(Math.random()*wr.length)];Q.cut.push(c);
      const b=ui.querySelector(`[data-c="${c}"]`);if(b){b.disabled=true;b.classList.add('cut')}msg=`${nm}が、まちがいの選択肢を1つ消してくれました。`}
    else return}
  else return;
  s.rescued=(s.rescued||0)+1;const h=$('#qh');if(h&&Q&&!Q.done)h.innerHTML+=(h.innerHTML?'<br>':'')+esc(msg);else toast(esc(msg),3)}
// 登頂：自分の書きこみに Firebase の時刻がつくのを待って、順位を決める
async function vsSummit(){const v=VS,t0=performance.now();await vsSend('s',0);
  while(performance.now()-t0<5000&&VS&&!(v.st[v.uid]&&v.st[v.uid].sum))await new Promise(r=>setTimeout(r,200));
  const w=1400-(performance.now()-t0);if(w>0)await new Promise(r=>setTimeout(r,w));v.place=vsPlace(v.uid)||1}
function vsResHtml(){const v=VS;if(!v||!v.ps)return'';const H=v.ps.slice().sort((a,b)=>{const A=v.st[a.uid],B=v.st[b.uid];const r=s=>s.sum?0:(!s.fell&&!s.left)?1:2;
    return r(A)-r(B)||(A.sum&&B.sum?vsPlace(a.uid)-vsPlace(b.uid):B.step-A.step)});
  return `<table class="res">${H.map(p=>{const s=v.st[p.uid];const st=s.sum?`<b>登頂　${vsPlace(p.uid)}位</b>${vsPlace(p.uid)===1?'（優勝）':''}`:s.fell?'滑落':s.left?'途中で抜けた':`登っている途中（${Math.round(s.step/VSC.steps*100)}％）`;
    return `<tr><td style="width:46%">${pRow(p,p.uid===v.uid?'<span class="tag">あなた</span>':'')}</td><td>${st}</td></tr>`}).join('')}</table>`}
// 終わる・抜ける
function vsQuit(){const v=VS;if(!v)return;VS=null;if(v.unsub)try{v.unsub()}catch(e){}
  const d=document.getElementById('vsh');if(d){d.hidden=true;d.innerHTML=''}
  if(!v.room)return;
  if(v.stage==='room'){if(v.host){fb('DELETE',lobbyPath2(v)).catch(()=>{});fb('DELETE','rooms/'+v.room).catch(()=>{});fb('DELETE','idx/'+v.room).catch(()=>{})}else fb('DELETE','rooms/'+v.room+'/p/'+v.uid).catch(()=>{});return}
  if(v.ps&&v.ps.every(p=>{const s=v.st[p.uid];return s.sum||s.fell||s.left})){fb('DELETE','rooms/'+v.room).catch(()=>{});fb('DELETE','idx/'+v.room).catch(()=>{})}}
const lobbyPath2=v=>'lobby/'+vsKey(v.mtn.unitId)+'/'+v.room;
addEventListener('pagehide',()=>{const v=VS;if(!v||!v.room)return;
  if(v.stage==='climb'&&S&&S.state!=='done')fb('POST','rooms/'+v.room+'/ev',{u:v.uid,k:'x',v:0,t:TS},true).catch(()=>{});
  else if(v.stage==='room'){if(v.host){fb('DELETE',lobbyPath2(v),undefined,true).catch(()=>{});fb('DELETE','rooms/'+v.room,undefined,true).catch(()=>{})}else fb('DELETE','rooms/'+v.room+'/p/'+v.uid,undefined,true).catch(()=>{})}});
