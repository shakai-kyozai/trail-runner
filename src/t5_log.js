/* ===== 登山の記録帳と、登ったあとの山行記録（世界の山） =====
   記録帳：山ごとのスタンプ・課題・道のしるし・月のしるし・段位。この端末だけに残る（ブラウザーの保存場所。個人の情報は入れない）
   山行記録：登り終わったあとの画面。歩いた道の地図・記念写真・計画と実際の時間の図・作戦の答え合わせ・出た問題
   LOGB＝{v,n 挑んだ回数, m:{山:{t 挑んだ回数, top 登頂の回数, b 引き返した回数, hi いちばん高く着いた標高, rt:{道:{n 登頂の回数, h 出発から登頂までの、いちばん短い時間（時間）, lv}},
     mo 登頂した月のしるし（1〜12月を2進数で）, st:{課題の番号:1}}}} */
const LOGK='tr_log';
let LOGB=(()=>{try{const v=JSON.parse(localStorage.getItem(LOGK)||'null');if(v&&v.v===1&&v.m)return v}catch(e){}return{v:1,n:0,m:{}}})();
const logOf=k=>LOGB.m[k]||null;
function logSave(){lsSet(LOGK,JSON.stringify(LOGB))}
/* ---- 先生が変えられる表 ---- */
// 段位：［しるしの数, 名前］。しるし＝できた課題の数＋登頂した道の数（課題は66、道は86）
const RNK=[[0,'見習い'],[2,'登山者'],[6,'ベテラン登山者'],[13,'山岳ガイド'],[24,'遠征隊員'],[38,'遠征隊長'],[60,'世界の山の案内人'],[105,'世界の山の名人']];
// 七大陸最高峰：［山, 大陸］（登山の世界でよく使われる数え方。ヨーロッパの最高峰をモンブラン、オセアニアの最高峰をニューギニア島のプンチャック・ジャヤとする数え方もある）
const WCT=[['everest','アジア'],['aconc','南アメリカ'],['denali','北アメリカ'],['kili','アフリカ'],['elbrus','ヨーロッパ'],['vinson','南極'],['kosci','オーストラリア']];
// 課題：1「山頂に着く」、2「1問もまちがえずに山頂に着く」、3 は山ごとの課題［文, できたかを調べる式］。c＝{s 登山の記録, P 作戦, Q 見通し, L 記録帳のこの山, h 登頂の時刻}
const CHLG={
 takao:['ちがう3つの道で、山頂に着く',c=>Object.keys(c.L.rt).length>=3],
 kosci:['南半球の冬（6〜8月）に、山頂に着く',c=>c.P.mon>=5&&c.P.mon<=7],
 fuji:['宝永火口を通る道で、山頂に着く',c=>/-uma-/.test(c.P.rt)],
 yari:['東鎌尾根か北鎌尾根を通って、山頂に着く',c=>/-mino-/.test(c.P.rt)],
 kili:['酸素を使わずに、山頂に着く',c=>!c.s.oxU],
 elbrus:['午後2時までに、山頂に着く',c=>c.h<=14],
 matter:['昼の12時より前に、山頂に着く',c=>c.h<12],
 aconc:['山小屋やキャンプで2回休み、体を高さにならして山頂に着く',c=>(c.s.rested||0)>=2],
 aoraki:['日の出より前に出発し、雪崩にまきこまれずに山頂に着く',c=>c.P.st<c.Q.sr&&!(c.s.evs||[]).some(e=>e.ty==='avalanche')],
 vinson:['体のあたたかさを50より下げずに、山頂に着く',c=>c.s.wmn>=50],
 denali:['カシン稜かマルドロー氷河を通って、山頂に着く',c=>/-cass-|^muld-/.test(c.P.rt)],
 everest:['ネパールがわとチベットがわの、両方の道で山頂に着く',c=>['sbc','nbc'].every(g=>Object.keys(c.L.rt).some(r=>r.startsWith(g+'-')))],
 asahi:['紅葉の始まる9月に、山頂に着く',c=>c.P.mon===8],
 yaku:['縄文杉の横を通る道で、山頂に着く',c=>/-jomo-/.test(c.P.rt)],
 yushan:['東埔温泉から、八通関を通って山頂に着く',c=>/^dong-/.test(c.P.rt)],
 kinab:['コタブルドの道の岩壁を登って、山頂に着く',c=>/-kota-/.test(c.P.rt)],
 sinai:['夜中に出発し、日の出の前後1時間のうちに、山頂に着く',c=>c.P.st<c.Q.sr-1&&Math.abs(c.h-c.Q.sr)<=1],
 olym:['ムーサの高原を通って、山頂に着く',c=>/-muse-/.test(c.P.rt)],
 nevis:['カーン・モーの弓形の尾根を通って、山頂に着く',c=>/-cmd-/.test(c.P.rt)],
 maunal:['展望台かアイナポの森から、2000m以上の標高差を登って山頂に着く',c=>/^(look|ainp)-/.test(c.P.rt)],
 chimb:['日の出の前に出発し、昼の12時より前に、山頂に着く',c=>c.P.st<c.Q.sr&&c.h<12],
 k2:['ちがう2つの道で、山頂に着く',c=>Object.keys(c.L.rt).length>=2]};
const chTx=(k,i)=>i===1?'山頂に着く':i===2?'1問もまちがえずに、山頂に着く':CHLG[k][0];
// しるしの数と段位
const logSc=()=>Object.values(LOGB.m).reduce((a,l)=>a+Object.keys(l.st).length+Object.keys(l.rt).length,0);
const rankOf=n=>{let i=0;while(i<RNK.length-1&&n>=RNK[i+1][0])i++;return{i,n:RNK[i][1],a:RNK[i][0],b:RNK[i+1]?RNK[i+1][0]:0,nx:RNK[i+1]?RNK[i+1][1]:''}};
const logTops=()=>WMT.filter(m=>(logOf(m.k)||{}).top).length,logSev=()=>WCT.filter(([k])=>(logOf(k)||{}).top).length;
// 時間（時間の数）→「6時間40分」（5分きざみ）
const durT=h=>{const q=Math.max(5,Math.round(h*12)*5),a=Math.floor(q/60),b=q%60;return(a?a+'時間':'')+(b||!a?b+'分':'')};
// 登り終わった記録を足す。戻り値：新しく入った記録［絵記号, 文］のならび
function logAdd(sum){const s=S,E=NV,m=E.m,k=m.k,P=E.P,L=LOGB.m[k]||(LOGB.m[k]={t:0,top:0,b:0,hi:0,rt:{},mo:0,st:{}}),nw=[],r0=rankOf(logSc()),sv0=logSev(),z=sum?m.h:Math.round(nvAt((s.fellX||0)/10000*ROUTE_LEN).z);LOGB.n++;L.t++;if(s.turned)L.b++;
  if(!sum){if(!L.top&&L.hi&&z>L.hi+20)nw.push(['ht',`${m.name}で、いままででいちばん高い所（${pnN(z)}m）に着きました`]);L.hi=Math.max(L.hi,z);logSave();return nw}
  const h=E.h-(s.P0||P).st,o=L.rt[P.rt],lv=C.lv;L.top++;L.hi=m.h;if(L.top===1)nw.push(['flag',`${m.name}に、はじめて登頂しました`]);
  const wc=WCT.find(q=>q[0]===k);if(wc&&logSev()>sv0)nw.push(['compass',`七大陸最高峰　${logSev()}／7（${wc[1]}）`]);
  if(!o){L.rt[P.rt]={n:1,h,lv};nw.push(['route',`新しい道のしるし：${E.R.name}`])}else{o.n++;o.lv=Math.max(o.lv,lv);if(h<o.h-.04){nw.push(['clock',`${E.R.name}で、いちばん早い登頂：${durT(h)}（前は ${durT(o.h)}）`]);o.h=h}}
  if(!(L.mo>>P.mon&1)){L.mo|=1<<P.mon;nw.push(['cal',`${P.mon+1}月のしるし`])}
  const c={s,P:Object.assign({},P,{st:(s.P0||P).st}),Q:E.Q,L,h:E.h},ok=[1,s.log.every(l=>l.ok),CHLG[k][1](c)];for(let i=0;i<3;i++)if(ok[i]&&!L.st[i+1]){L.st[i+1]=1;if(i)nw.push(['check',`課題ができました：${chTx(k,i+1)}`])}
  const r1=rankOf(logSc());if(r1.i>r0.i)nw.push(['star',`段位が「${r1.n}」に上がりました`]);logSave();return nw}
/* ================= 登頂スタンプ ================= */
// 山の形：本物の標高の表（engine/wdem.js）から、山の絵と同じ方角（va）で見た高さの線を、左から41点で取り出した物（0〜z＝0〜35。作り方 tools/world/sil.js）
const STSIL={takao:'037cfgghiklnrvxxwuuxzzzxvsppnmljihhfdddb8',kosci:'hijklmmklnprsspoptwzzxtqmlhcca98764332101',fuji:'9acdeghjlmoqstvxyxyyzyvtrpnljigeca9754310',yari:'03346adhknqsssuustwzyxspnmlkkllkjgfdb9766',kili:'01234556679acfimptvyzzxxxwwwvtroligdb9876',elbrus:'fghihhhijkllmnpruyzzzwwyxxuspmjhfc9764320',matter:'fffeddddcccddcdfilpvzwsomljihgfa865520000',aconc:'0012468acehjmpruwwxyzywutromkihhfffedccbb',aoraki:'0369cefegmptttuwxxxyzxtqoonnljihhkllnnoqr',denali:'89baaacegikmoprtuvwyzywurqpmjgdca88987400',vinson:'03569cdefghikmoqppqtzwrllkkkjklllnqrolhge',everest:'03677789aabcdfhknqswzwsqoljkmligfijihfffc',
 asahi:'234579begjlnpqrtuvxyzyxvtqomkigeca8764320',yaku:'000122357adimonlnqtxzxtqomkkjnqrromjfcabb',yushan:'aacdfjorttuutrrqrqswzxvuuutrqokhda7310000',kinab:'02579cefhjlnotwvwxxyzyyxvvuuuuvwwxxwwvuut',sinai:'011245799aacdfhjlnswzxuspmkigfeeb74210146',olym:'nqsspmkjkmoqrrssuwvvyvrpnkjlmoonppnkhea50',nevis:'013469cfilmmopprtvyzzzzyyxwvuuttsssssrpmj',maunal:'ppnllmmmmmnnnqsttuvxzzxvtsqonljifdb975420',chimb:'34678abceikmoqsuwxxyzzyxvtqmkigfca8643210',k2:'666542013468beilprtxzyvsqplkgeca999985433'};
const STC={};
// 1つのスタンプの絵（canvas）。R＝輪の半径、on＝押したか
function stPic(k,R,on){const q=Math.max(1,KS*1.15),key=[k,R,on?1:0,q.toFixed(2)].join();if(STC[key])return STC[key];const m=wM(k),d=R*2.2,c=mpCv(d*q,d*q),x=c.getContext('2d'),r=rng(hashStr(k)+7),ink=on?'#b32a18':'rgba(98,80,52,.62)',P=[...STSIL[k]].map((v,i)=>[(i/40-.5)*1.5*R,.2*R-parseInt(v,36)/35*.6*R]);x.scale(q,q);x.translate(d/2,d/2);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=x.fillStyle=ink;
  const ring=(a,w)=>{x.lineWidth=w*R;x.beginPath();x.arc(0,0,a*R,0,7);x.stroke()};
  if(!on){x.setLineDash([R*.1,R*.075]);ring(.95,.028);x.setLineDash([])}else{ring(.96,.06);ring(.86,.02)}
  x.save();x.beginPath();x.arc(0,0,R*(on?.84:.92),0,7);x.clip();
  if(on){for(let i=0;i<5;i++){x.lineWidth=R*.012;x.beginPath();x.moveTo(-R,-R*(.5-i*.13));x.lineTo(R,-R*(.5-i*.13));x.globalAlpha=.4;x.stroke();x.globalAlpha=1}
    x.save();x.globalCompositeOperation='destination-out';x.lineWidth=R*.09;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineTo(R,R*.3);x.lineTo(-R,R*.3);x.closePath();x.stroke();x.fill();x.restore();
    x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.lineTo(R,R*.3);x.lineTo(-R,R*.3);x.closePath();x.fill();
    // 雪と、日の当たる側の筋を白くぬく
    x.globalCompositeOperation='destination-out';if(m.h>2300){const Z=P.filter((p,i)=>parseInt(STSIL[k][i],36)>=23);if(Z.length>2){x.beginPath();Z.forEach((p,i)=>{const y=p[1]+R*.035;i?x.lineTo(p[0],y):x.moveTo(p[0],y)});const z=Z.slice().reverse();z.forEach((p,i)=>x.lineTo(p[0],Math.max(p[1]+R*.05,-R*(i%2?.12:.24))));x.closePath();x.fill()}}
    x.lineWidth=R*.02;x.lineCap='round';for(let i=0;i<9;i++){const p=P[6+i*3+(r()*2|0)],a=p[0],b=Math.max(p[1]+R*.16,-R*.1)+r()*R*.06;x.beginPath();x.moveTo(a,b);x.lineTo(a+(a<P[20][0]?-1:1)*R*(.05+r()*.08),b+R*(.1+r()*.12));x.stroke()}x.globalCompositeOperation='source-over'}
  else{x.lineWidth=R*.028;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}
  x.restore();
  if(on)['登','頂','記','念'].forEach((t,i)=>{const a=-Math.PI/2+(i-1.5)*.43;x.save();x.translate(Math.cos(a)*R*.7,Math.sin(a)*R*.7);x.rotate(a+Math.PI/2);x.font=UIF(R*.17);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,R*.115,0,7);x.fill();x.globalCompositeOperation='source-over';x.fillText(t,0,0);x.restore()});
  // 名前の帯
  if(on){x.save();x.beginPath();x.arc(0,0,R*.95,0,7);x.clip();x.globalCompositeOperation='destination-out';x.fillRect(-R,R*.2,R*2,R*.36);x.globalCompositeOperation='source-over';x.fillRect(-R,R*.2,R*2,R*.028);x.fillRect(-R,R*.53,R*2,R*.028);x.restore()}
  const nm=m.name.replace('／',' ／ '),L=nm.length>7&&nm.includes(' ／ ')?nm.split(' ／ '):[nm];let fs=R*.27;x.font=UIF(fs);const tw=x.measureText(L.length>1?L.join('／'):nm).width,mx=R*(on?1.62:1.5);if(tw>mx)x.font=UIF(fs*=mx/tw);x.fillText(L.length>1?L.join('／'):nm,0,R*.385);x.font=UIF(R*.175);x.fillText(pnN(m.h)+' m',0,R*(on?.675:.66));
  // インクのむら
  if(on){x.globalCompositeOperation='destination-out';for(let i=0;i<70;i++){x.globalAlpha=.25+r()*.5;x.beginPath();x.arc((r()-.5)*R*2,(r()-.5)*R*2,R*(.006+r()*.018),0,7);x.fill()}x.globalAlpha=1;const g1=x.createRadialGradient(R*.5,-R*.4,0,R*.5,-R*.4,R*.9);g1.addColorStop(0,'rgba(0,0,0,.3)');g1.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g1;x.fillRect(-d/2,-d/2,d,d);x.globalCompositeOperation='source-over'}
  return STC[key]=c}
// (x,y) をまん中に、大きさ s（1＝そのまま）・かたむき a でスタンプを押す
function stPut(x,k,X,Y,R,o){o=o||{};const c=stPic(k,R,o.on),d=R*2.2*(o.s||1);x.save();x.globalAlpha=o.a==null?1:o.a;x.translate(X,Y);x.rotate(o.rot||0);if(o.on)x.globalCompositeOperation='multiply';x.drawImage(c,-d/2,-d/2,d,d);x.restore()}
/* ================= 登頂の記念写真 ================= */
// 山頂で、登山者のまわりを切りぬいて残す（登っている画面 #cv から）
function phTake(s){const q=KS,w=430,h=Math.round(w*.72),X=wCl((CH.base.position.x-cam.x)*Z-w/2,0,LW-w),Y=wCl((CH.base.position.y-cam.y)*Z-h*.72,150,LH-h),c=mpCv(w*q,h*q);c.getContext('2d').drawImage(g.canvas,X*q,Y*q,w*q,h*q,0,0,c.width,c.height);s.photo=c;sndSyn('shutter',.8);s.pfl=T}
/* ================= 山行記録（結果の画面） ================= */
let RSV=null;   // {r 送った結果, res 返ってきた結果, err, sum, nw 新しい記録, tab, ans 答え合わせ, t0 はじめて出した時刻}
const rsLay=()=>{const nw=LW<1200?352:Math.min(450,Math.round(LW*.318)),w=LW-nw-48,yb=LH-72,th=176,ty=yb-th-6,y=74,h=ty-y-20,as=mapAs(NV.m),mw=Math.round(Math.min(h*as,w*(LW<1200?.55:.58)));return{nw,nx:LW-nw-14,yb,map:{x:18,y,w:mw,h},ph:{x:18+mw+18,y,w:w-mw-14,h},tm:{x:18,y:ty,w,h:th}}};
function resOpen(sum,r,res,err){const s=S,E=NV;s.res=1;PLN.mode='res';PLN.camp=null;RSV={sum,r,res,err,nw:logAdd(sum),tab:0,ans:null,t0:0,an:0};PLN.Q0=wPlan(Object.assign({},s.P0||E.P,{rt:E.P.rt}));resPaint();PLN.fit=LW+'x'+Math.round(KS*100);rsAns()}
// ポイントのうちわけ（ソーシャルトレイルの gameResult が返す detail）を、小さい札にする
function rsPt(d){if(!d||typeof d!=='object')return'';const f=v=>String(Math.round(Number(v)*100)/100),a=[];if(d.level!=null)a.push(`レベル${esc(d.level)} ×${f(d.levelRate)}`);if(d.nth!=null)a.push(`今日${esc(d.nth)}回目${Number(d.countRate)!==1?' ×'+f(d.countRate):''}`);if(Number(d.cargoPoints)>0)a.push(`物資 ＋${esc(d.cargoPoints)}`);if(Number(d.findPoints)>0)a.push(`落とし物 ＋${esc(d.findPoints)}`);return`<span class="ptc">${a.map(t=>`<i>${t}</i>`).join('')}</span>`}
function resPaint(){const s=S,E=NV,m=E.m,v=RSV,{sum,r,res,err}=v,D=rsLay(),wr=s.log.filter(l=>!l.ok),P=s.P0||E.P,tst=INIT.me.teacher||res.test,h1=sum?(VS&&VS.place?`${VS.place}着で登頂しました`:'登頂しました'):s.turned?'引き返して、無事に下山しました':s.fellBy==='time'?'時間切れで下山しました':'滑落しました';
  const z=sum?m.h:Math.round(nvAt((s.fellX||0)/10000*ROUTE_LEN).z),L=logOf(m.k)||{st:{},rt:{}},nx=[1,2,3].find(i=>!L.st[i]),row=(i,t,x,cl)=>`<div${cl?` class="${cl}"`:''}><dt>${uic(i,17)}${t}</dt><dd>${x}</dd></div>`;
  const rec=`<div class="rpt">${err?`<p class="small">記録できませんでした：${esc(err)}</p>`:tst?'<p class="small">先生のためしなので、ソーシャルトレイルには、記録とポイントが残りません（この端末の記録帳には残ります）。</p>':`<span><small>入ったポイント</small><b>${res.points}</b></span><span>${rsPt(res.detail)}${res.dayLeft?`<small>今日、ポイントが入る登山は<br>あと ${res.dayLeft.points} 回です</small>`:''}</span>`}</div>${res.newAch&&res.newAch.length?`<p class="ach">${uic('star')}新しい実績：${res.newAch.map(esc).join('、')}</p>`:''}
    ${VS?`<h3>この部屋の結果</h3><div id="vsres">${vsResHtml()}</div>`:''}
    ${v.nw.length?`<h3>新しい記録</h3><ul class="nws">${v.nw.map((q,i)=>`<li style="animation-delay:${(.5+i*.16).toFixed(2)}s">${uic(q[0],19)}<span>${esc(q[1])}</span></li>`).join('')}</ul>`:''}
    <h3>今回の登山</h3><dl class="eta g2">${row('check','正しい答え',`${s.correct}<i>／${s.answered}問</i>`)}${s.dodge?row('eye','よけた危険',`${s.dodge}<i>回</i>`):''}${s.rested?row('tent','休んだ回数',`${s.rested}<i>回</i>`):''}${s.cargoN?row('box','届けた物資',`${s.delivered||0}<i>／${s.cargoN}個</i>`):''}${s.findsN?row('lost','落とし物',`${s.finds||0}<i>／${s.findsN}個</i>`):''}${s.charmUsed?row('star','お守り',s.charmUsed+'<i>回</i>'):''}${s.helped?row('users','仲間を助けた',s.helped+'<i>回</i>'):''}${s.rescued?row('users','助けられた',s.rescued+'<i>回</i>'):''}</dl>
    ${VS?'':`<div class="tip3">${uic('flag',20)}<span><b>${nx?`${m.name}の、まだできていない課題`:`${m.name}の課題は、3つともできました`}</b>${nx?chTx(m.k,nx):pnNext()}</span></div>`}`;
  const qs=`<div class="wh"><h3>${s.log.length?'出た問題と正しい知識':'問題は出ませんでした'}</h3></div>${wr.length?`<button class="b s" id="rv">${uic('again')}まちがえた問題をもう一度解く</button>`:''}<div class="wr">${s.log.length?s.log.slice().sort((a,b)=>a.ok-b.ok).map(l=>`<div class="${l.ok?'okq':'ngq'}"><p>${esc(l.q.text)}</p><b>${uic('check',18)}${esc(l.q.choices[l.q.answer])}</b><small>${esc(l.q.note)}</small></div>`).join(''):'<p class="small">一度もミスをせずに登りました。</p>'}</div>`;
  ui.innerHTML=`<div class="scr plan desk resx ${sum?'win':s.turned?'turn':'lose'}"><header class="bar1"><h1>${h1}</h1><span class="sub"><b>${m.name}</b>　${E.R.name}　レベル${s.lvMin||C.lv}　${P.mon+1}月・${E.d.n}</span><span class="sp"></span><button class="b ic" data-set aria-label="設定">${uic('gear')}<span>設定</span></button></header>
    <section class="nbk resn" style="left:${D.nx}px;width:${D.nw}px"><nav class="stp" role="tablist">${[['flag','記録'],['compass','作戦の答え合わせ'],['book',`問題 ${s.log.length}`]].map((t,i)=>`<button data-rs="${i}" role="tab">${uic(t[0],17)}${t[1]}</button>`).join('')}</nav><div class="nbb" data-rp="0">${rec}</div><div class="nbb" data-rp="1" id="rsan"></div><div class="nbb" data-rp="2">${qs}</div></section>
    <footer class="bar2"><button class="b" id="again" data-esc>${uic('mt')}山を選ぶ画面にもどる</button><button class="b" id="lgb">${uic('book')}登山の記録帳</button><span class="sp"></span>${VS?'':`<button class="b main" id="re" data-af data-tip="同じ月の、同じ3日間の天気で、日・道・出発の時刻をえらび直します。">${uic('route')}作戦を立て直して、もう一度登る</button>`}</footer></div>`;
  wireTop();const tab=i=>{v.tab=i;ui.querySelectorAll('[data-rs]').forEach(b=>{const n=+b.dataset.rs===i;b.classList.toggle('on',n);b.setAttribute('aria-selected',n)});ui.querySelectorAll('[data-rp]').forEach(b=>{b.hidden=+b.dataset.rp!==i})};ui.querySelectorAll('[data-rs]').forEach(b=>b.onclick=()=>{tab(+b.dataset.rs);sndSyn('paper',.35)});tab(v.tab);rsAnsP();
  const back=()=>{vsQuit();if(res.best&&res.best.summit){const q=INIT.mountains.find(q=>q.unitId===r.unitId);if(q){q.best=q.best||{};q.best.summit=true;q.best.at=q.best.at||new Date().toISOString().slice(0,10)}}stopLoop();PLN.mode='';RSV=null;S=null};
  $('#again').onclick=()=>{back();showSelect()};$('#lgb').onclick=()=>logOpen(m.k,()=>{PLN.mode='res';resPaint()});const re=$('#re');if(re)re.onclick=()=>{const P1=Object.assign({},s.P0||E.P,{rt:E.P.rt,off:0}),u=INIT.mountains.find(q=>q.unitId===s.mtn.unitId)||s.mtn;back();PLN.u=u;PLN.P=P1;deskOpen()};const rv=$('#rv');if(rv)rv.onclick=()=>reviewOpen(wr.map(l=>l.q));
  v.an=0;pnDirty()}
// 次におすすめする山：まだ登頂していない山のうち、いちばんやさしい山
function pnNext(){const a=WMT.filter(m=>!(logOf(m.k)||{}).top).sort((a,b)=>wStd(a).lv-wStd(b).lv||a.h-b.h)[0];return a?`次は、まだ登頂していない${a.name}（${pnN(a.h)}m・${a.area}）に挑めます。`:`${WMT.length}の山すべてに登頂しました。道と月のしるしを集めます。`}
/* ---- 作戦の答え合わせ：同じ山・月・道で、3日×出発0〜14時の見通しをくらべる（ふつうの登山道では、夜中の出発はすすめない） ---- */
function rsAns(){const s=S,E=NV,P0=Object.assign({},s.P0||E.P,{rt:E.P.rt,off:0}),v=RSV,A=v.ans={P0,me:null,best:null,n:0,all:[]};let i=0;
  const step=()=>{if(!RSV||RSV!==v)return;for(let q=0;q<4&&i<45;q++,i++){const P=Object.assign({},P0,{day:i/15|0,st:i%15}),Q=wPlan(P);A.all.push({P,v:wRisk(Q)+(E.R.lv<4&&P.st<3?3:0),r:Q.rest,Q})}if(i<45){setTimeout(step,30);return}
    const Q=wPlan(P0);A.me={P:P0,v:wRisk(Q),r:Q.rest,Q};A.all.push(A.me);
    // いちばん安全な作戦（同じくらいなら、日の出のあと・余りの時間が長いほう）
    A.best=A.all.slice().sort((a,b)=>a.v-b.v||(a.P.st<4)-(b.P.st<4)||b.r-a.r)[0];A.ok=A.me.v<=A.best.v+1.5;A.gd=A.me.v<=A.best.v+6&&A.me.v<14;for(const a of A.all)if(a!==A.best&&a!==A.me)a.Q=null;A.n=1;rsAnsP()};setTimeout(step,700)}
const RSWY={rock:'日が当たって、こおっていた岩がゆるむ時刻に岩場を通ると、落石がふえます。',ava:'日が当たったあとや、雪がふったあとの急な斜面では、雪崩がふえます。',thun:'夏の午後は、尾根に雷が落ちます。昼までに山頂に着くと、さけられます。',wind:'強い風の日は、風下の斜面を通る道か、風の弱い日をえらびます。',cold:'気温は 100m 登るごとに約0.6℃下がり、風が強いほど寒く感じます。日中に高い所へ着くと、寒さが弱まります。',dark:'日の出より前や、日の入りのあとは、足もとが見えません。',rain:'しめった風が当たる側の斜面では、雨や雪が長くつづきます。雨の少ない日や時刻をえらびます。'};
function rsAnsP(){const el=$('#rsan');if(!el||!RSV)return;const v=RSV,A=v.ans,E=NV,m=E.m;if(!A||!A.n){el.innerHTML=`<p class="small">3日間の天気と、出発の時刻をくらべています…</p>`;return}
  const pl=(t,a,c)=>`<div class="pcm ${c}"><small>${t}</small><b>${a.P.day+1}日目・${pnH(a.P.st)} 出発</b><span>${wDays(m,a.P.mon,a.P.sd)[a.P.day].n}</span><span>山頂に着く見こみ ${pnH(a.Q.eta)}</span></div>`,H0=wHaz(A.me.Q),H1=wHaz(A.best.Q),lv=n=>`<i>${'●'.repeat(n)}${'○'.repeat(3-n)}</i>`;
  const D=H0.map((h,i)=>({h,b:H1[i],d:h.v-H1[i].v})).filter(q=>q.h.k!=='thin'&&(q.d>0||q.h.v>=2)).sort((a,b)=>b.d-a.d||b.h.v-a.h.v).slice(0,3),off=E.off,wd=wDown(A.me.Q),lt=A.me.r<wd?`<li class="h${A.me.r<0?3:2}"><b>${uic('clock',18)}日の入りまでの余り　${A.me.r<0?'なし':pnHr(A.me.r)}</b><span>山頂から下りるのに、約${pnHr(wd)}かかります。${A.best.r-A.me.r>.9?'出発を早くすると、明るいうちに下りられます。':'近い登山口をえらぶか、日の長い月に登ると、明るいうちに下りられます。'}</span></li>`:'';
  el.innerHTML=`<div class="pcs">${pl('あなたの作戦',A.me,'me')}${A.ok?`<div class="hana"><canvas id="hana" style="width:118px;height:104px"></canvas></div>`:pl('いちばん安全な作戦',A.best,'be')}</div>
    <p class="lead">${A.ok?(A.me.v<9?'地図と天気をよく読んだ、とても安全な作戦です。':'この月とこの道では、いちばん安全な作戦に近いものです。それでも危険の多い道なので、道具と休みでそなえます。'):A.gd?'おおむね安全な作戦です。下の所を直すと、もっと楽に登れます。':'危険の多い作戦でした。日や出発の時刻をかえると、危険をへらせます。'}</p>
    <ul class="anl">${lt}${D.map(q=>`<li class="h${q.h.v}"><b>${uic(q.h.ic,18)}${q.h.n}　あなた ${lv(q.h.v)}${A.ok?'':`　安全な作戦 ${lv(q.b.v)}`}</b><span>${q.d>0?RSWY[q.h.k]:'この月とこの道では、どの作戦でもさけにくい危険です。道具と、山小屋での休みでそなえます。'}</span></li>`).join('')||(lt?'':'<li class="h0"><b>'+uic('check',18)+'大きな危険は、ありませんでした</b></li>')}</ul>
    ${off?`<div class="tip3">${uic('cloud',20)}<span><b>天気のずれ</b>この日の天気は、予報より ${Math.abs(off)<1?Math.round(Math.abs(off)*60)+'分':pnHr(Math.abs(off))} ${off>0?'早く':'おそく'}変わりました。空の雲・風・腕時計の気圧の矢印に、その前ぶれが出ていました。</span></div>`:''}
    <p class="small">危なさは、地図の標高・斜面の向き・日当たり・天気から計算した、ゲームの数です。</p>`;
  const c=$('#hana');if(c){const q=KS*1.3;c.width=118*q;c.height=104*q;const x=c.getContext('2d');x.scale(q,q);hanaDraw(x,59,52,38)}}
// 花丸
function hanaDraw(x,X,Y,R){x.save();x.translate(X,Y);x.rotate(-.12);x.strokeStyle='#c8321f';x.lineWidth=R*.1;x.lineCap='round';x.lineJoin='round';x.beginPath();for(let a=0;a<=Math.PI*4.6;a+=.12){const r=R*(.1+.52*a/(Math.PI*4.6));a?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(r,0)}x.stroke();x.beginPath();for(let i=0;i<=96;i++){const a=i/96*6.283,r=R*(.86+.2*Math.abs(Math.sin(a*4)));i?x.lineTo(Math.cos(a)*r,Math.sin(a)*r):x.moveTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke();x.restore()}
/* ---- 机の上の絵：地図・写真・時間の図 ---- */
// engine/draw.js の draw から（t5_camp.js の cpDraw を通る）。かき直すのは、変わったときと、スタンプを押している間だけ
function rsDraw(){const v=RSV,now=performance.now();if(!v)return false;if(PLN.mode==='log'){if(PLN.dirty){PLN.dirty=0;const G0=G;pnDraw(0);G=G0}return true}if(!v.t0)v.t0=now;const t=(now-v.t0)/1000;if(!PLN.dirty&&(v.an||t<.05))return true;if(t>1.25)v.an=1;PLN.dirty=0;const G0=G;G=g;g.setTransform(KS,0,0,KS,0,0);g.globalAlpha=1;const c=pnC('res',LW,LH,()=>{});if(v.bk!==PLN.fit){v.bk=PLN.fit;const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);g.drawImage(dkBase(),0,0,LW,LH);rsMap();rsPhoto();rsTime();x.drawImage(g.canvas,0,0,c.width,c.height)}g.drawImage(c,0,0,LW,LH);
  // 登頂スタンプを押す
  if(v.sum&&v.st){const [X,Y,R]=v.st,f=wCl((t-.55)/.2,0,1);if(t>.55){if(f>=1&&!v.sn){v.sn=1;sndSyn('stamp',.9)}stPut(g,NV.m.k,X,Y,R,{on:1,rot:-.16,s:1+(1-f)*1.1,a:.25+.75*f})}}G=G0;return true}
function rsMap(){const D=rsLay().map,s=S,E=NV,m=E.m,v=RSV,tr=s.trk||[];dkSheet(g,D.x-7,D.y-7,D.w+14,D.h+14);const M=mapDraw(g,m,D,{P:E.P,V:null,ly:'top',hr:E.h,rt:E.P.rt,tr:tr.map(p=>[p[2],p[3]]),q:KS,fs:LW<1200?11:12,A:{},dt:0,rz:[[6,6,146,28]]});if(VS)vsMapDots(g,M);
  // 問題が出た所：○ 正しく答えた　× まちがえた
  const lg=s.log.filter(l=>!l.hut),U=[];(s.evs||[]).forEach((e,i)=>{if(e.gx==null||!lg[i])return;let x=M.X(e.gx),y=M.Y(e.gy);for(let q=0;q<6&&U.some(u=>Math.hypot(u[0]-x,u[1]-y)<15);q++){x+=13;y-=4}U.push([x,y]);rsOX(x,y,8,lg[i].ok)});
  if(!v.sum){const q=nvAt((s.fellX||0)/10000*ROUTE_LEN),x=M.X(q.x),y=M.Y(q.y);g.strokeStyle='#fff';g.lineWidth=7;g.lineCap='round';const X2=()=>{g.beginPath();g.moveTo(x-8,y-8);g.lineTo(x+8,y+8);g.moveTo(x+8,y-8);g.lineTo(x-8,y+8);g.stroke()};X2();g.strokeStyle=s.turned?'#1d5f8f':'#b3261a';g.lineWidth=4;X2();const t=s.turned?'ここで引き返しました':s.fellBy==='time'?'ここで時間切れになりました':'ここで滑落しました',c=s.turned?'#1d5f8f':'#b3261a';g.font=UIF(13);const w=g.measureText(t).width+18,rt=x>D.x+D.w*.6,bx=wCl(rt?x-14-w:x+14,D.x+4,D.x+D.w-w-4);g.fillStyle='#fffdf5';g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.roundRect(bx,y-13,w,26,5);g.fill();g.stroke();g.fillStyle=c;g.textAlign='left';g.textBaseline='middle';g.fillText(t,bx+9,y+1)}
  // 見出し
  g.save();g.fillStyle='rgba(247,240,220,.9)';g.strokeStyle='#22180d';g.lineWidth=1.4;const t='青い線＝歩いた道';g.font=UIF(12);const w=g.measureText(t).width+34;g.beginPath();g.roundRect(D.x+8,D.y+8,w,23,4);g.fill();g.stroke();g.strokeStyle='#1d5f8f';g.lineWidth=4;g.beginPath();g.moveTo(D.x+16,D.y+20);g.lineTo(D.x+32,D.y+20);g.stroke();g.fillStyle='#22180d';g.textAlign='left';g.textBaseline='middle';g.fillText(t,D.x+38,D.y+20);g.restore();
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])dkPin(g,D.x-1+a*(D.w+2),D.y-1+b*(D.h+2),'#c8321f')}
function rsOX(x,y,r,ok){g.save();g.fillStyle=ok?'#2f7a3c':'#b3261a';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.lineWidth=r*.26;g.lineCap='round';g.beginPath();if(ok)g.arc(x,y,r*.45,0,7);else{const a=r*.4;g.moveTo(x-a,y-a);g.lineTo(x+a,y+a);g.moveTo(x+a,y-a);g.lineTo(x-a,y+a)}g.stroke();g.restore()}
// 記念写真（登頂しなかったときは、次にめざす山の写真）と、時刻のメモ
function rsPhoto(){const D=rsLay().ph,s=S,E=NV,m=E.m,v=RSV,P=s.P0||E.P,mh=64,pw=Math.min(D.w-22,Math.round((D.h-mh-66)/.72)),ph=Math.round(pw*.72),cx=D.x+D.w/2,cy=D.y+ph/2+8;let im=v.sum&&s.photo;if(!im)im=mtView(m.k,{w:Math.round(pw*KS),h:Math.round(ph*KS),mon:P.mon,sky:1,sy:.24,...vwBest(m.k,vwFace(m,E.P.rt),pw/ph,.24)});
  g.save();g.translate(cx,cy);g.rotate(.022);g.fillStyle='rgba(12,7,4,.5)';g.fillRect(-pw/2-5,-ph/2-2,pw+16,ph+46);g.fillStyle='#fdfaf0';g.strokeStyle='#22170e';g.lineWidth=2;g.beginPath();g.rect(-pw/2-8,-ph/2-8,pw+16,ph+46);g.fill();g.stroke();g.drawImage(im,-pw/2,-ph/2,pw,ph);g.strokeRect(-pw/2,-ph/2,pw,ph);g.fillStyle='#3c2f1f';g.font=DHF(17);g.textAlign='left';g.textBaseline='middle';g.fillText(v.sum?`${m.name}の山頂`:'次は、この頂上へ',-pw/2+2,ph/2+19);
  g.fillStyle='rgba(238,226,170,.82)';g.rotate(-.05);g.fillRect(-36,-ph/2-18,72,20);g.restore();v.st=[cx+pw/2-Math.min(50,pw*.17),cy+ph/2-Math.min(12,ph*.06),Math.min(68,pw*.22)];
  // メモ：出発・到着・かかった時間
  const y=D.y+D.h-mh+2,w=D.w-8,x=D.x+2,h=E.h-P.st,z=v.sum?m.h:Math.round(nvAt((s.fellX||0)/10000*ROUTE_LEN).z),C3=[['出発',pnH(P.st)],[v.sum?'登頂':'おわり',pnH(E.h)],['かかった時間',durT(h)],['着いた標高',pnN(z)+'m']];g.save();g.translate(x+w/2,y+mh/2);g.rotate(-.008);g.fillStyle='rgba(12,7,4,.45)';g.fillRect(-w/2+4,-mh/2+5,w,mh-4);g.fillStyle='#fff3b8';g.strokeStyle='#22170e';g.lineWidth=2;g.beginPath();g.rect(-w/2,-mh/2,w,mh-4);g.fill();g.stroke();const W4=[.17,.17,.36,.30];let X=-w/2;g.textAlign='center';g.textBaseline='middle';C3.forEach((c,i)=>{const cw=w*W4[i],mx=X+cw/2;g.font=UIF(11.5,0);g.fillStyle='#6b5a34';g.fillText(c[0],mx,-mh/2+15);let f=19;g.font=UIF(f);while(f>11&&g.measureText(c[1]).width>cw-8){f-=1;g.font=UIF(f)}g.fillStyle='#2c2214';g.fillText(c[1],mx,-mh/2+40);if(i){g.strokeStyle='rgba(107,90,52,.4)';g.lineWidth=1;g.beginPath();g.moveTo(X,-mh/2+9);g.lineTo(X,mh/2-13);g.stroke()}X+=cw});g.restore()}
// 時間の図：計画（赤い点線）と、実際に歩いた時刻と標高（青い線）
function rsTime(){const R0=rsLay().tm,s=S,E=NV,v=RSV,P=s.P0||E.P,Q0=PLN.Q0,tr=s.trk||[],A=Q0.A,lim=P.st+s.limit/E.sph,he=Math.max(E.h,Math.min(Q0.eta,lim+1)),h0=Math.max(0,Math.floor(P.st-.6)),h1=Math.min(47,Math.max(h0+6,Math.ceil(Math.max(he,Math.min(lim,he+2.5))+.6))),n=h1-h0,st=n<=11?1:n<=20?2:3,Qd=Object.assign({},Q0,{d:E.d}),{X,Y,x0,w,top,bot}=tmBase(R0,Qd,P,{h0,h1,st,z0:Math.min(...tr.map(p=>p[1])),lb:1});
  // 計画
  g.save();g.beginPath();g.rect(x0,R0.y+24,w,bot-R0.y-24);g.clip();g.beginPath();g.moveTo(X(A[0].h),bot);A.forEach(a=>g.lineTo(X(a.h),Y(a.z)));g.lineTo(X(A[A.length-1].h),bot);g.closePath();g.fillStyle='rgba(198,150,96,.22)';g.fill();g.setLineDash([7,5]);g.strokeStyle='#c8321f';g.lineWidth=2.2;g.lineJoin='round';g.beginPath();A.forEach((a,i)=>i?g.lineTo(X(a.h),Y(a.z)):g.moveTo(X(a.h),Y(a.z)));g.stroke();g.setLineDash([]);
  // 行動の終わり
  if(lim<=h1){g.strokeStyle='#b0301f';g.lineWidth=2;g.setLineDash([5,4]);g.beginPath();g.moveTo(X(lim),bot);g.lineTo(X(lim),R0.y+68);g.stroke();g.setLineDash([]);mapTag(g,X(lim)-6,R0.y+77,'行動の終わり',{fs:11,al:'right',b:1,c:'#b0301f'})}
  // 実際
  if(tr.length>1){const ln=(c,b)=>{g.strokeStyle=c;g.lineWidth=b;g.lineJoin='round';g.lineCap='round';g.beginPath();tr.forEach((p,i)=>i?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));if(v.sum)g.lineTo(X(E.h),Y(E.m.h));g.stroke()};ln('#f8f1dd',7.5);ln('#1d5f8f',4)}
  g.restore();
  // 山小屋・出来事・着いた所
  const zAt=h=>{for(let i=1;i<tr.length;i++)if(tr[i][0]>=h)return tr[i][1];return tr.length?tr[tr.length-1][1]:A[0].z};mapNode(g,X(P.st),Y(A[0].z),'gate',1,.9);for(const h of C.huts||[]){if(!h.done&&!h.seen)continue;const p=tr.find(q=>q[1]>=h.h-6);if(p)mapNode(g,X(p[0]),Y(h.h),h.kind==='camp'?'camp':'hut',1,.8)}
  const lg=s.log.filter(l=>!l.hut);let lx=-99,lo=0;(s.evs||[]).forEach((e,i)=>{if(e.h==null||!lg[i])return;const x=X(e.h);lo=x-lx<15?lo+1:0;lx=x;rsOX(x,Y(zAt(e.h))-14-lo*14,7,lg[i].ok)});if(v.sum)mapNode(g,X(E.h),Y(E.m.h),'top',1,1.05);
  // 見出し
  g.font=UIF(12.5);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#4a3b26';g.fillText('時刻と標高',R0.x+8,R0.y+13);let X1=R0.x+96;for(const [c,t,d] of [['#c8321f','計画',1],['#1d5f8f','実際',0]]){g.strokeStyle=c;g.lineWidth=d?2.4:4;g.setLineDash(d?[6,4]:[]);g.beginPath();g.moveTo(X1,R0.y+13);g.lineTo(X1+24,R0.y+13);g.stroke();g.setLineDash([]);g.font=UIF(12,0);g.fillStyle='#4a3b26';g.fillText(t,X1+30,R0.y+13);X1+=74}
  rsOX(X1+6,R0.y+13,6.5,1);g.font=UIF(12,0);g.fillStyle='#4a3b26';g.textAlign='left';g.fillText('正しく答えた',X1+17,R0.y+13);X1+=106;rsOX(X1+6,R0.y+13,6.5,0);g.textAlign='left';g.font=UIF(12,0);g.fillStyle='#4a3b26';g.fillText('まちがえた',X1+17,R0.y+13);g.restore()}
/* ================= 記録帳 ================= */
const LGV={k:'fuji',back:null};
// k＝はじめに開く山、back＝とじたときにもどる画面
function logOpen(k,back){LGV.k=k||LGV.k;LGV.back=back;const pl=!S;PLN.mode='log';if(pl)pnStart('log');logPaint();PLN.fit=LW+'x'+Math.round(KS*100);pnDirty();sndSyn('paper',.6)}
function logPaint(){const n=logSc(),r=rankOf(n),f=r.b?(n-r.a)/(r.b-r.a):1,btn=(k,t)=>{const l=logOf(k),m=wM(k),on=l&&l.top;return`<button class="stb${on?' on':''}" data-lm="${k}" aria-label="${m.name}　${on?`登頂 ${l.top}回`:'まだ登頂していません'}"><canvas data-stp="${k}"></canvas><span>${t}</span><i>${[1,2,3].map(i=>`<u class="${l&&l.st[i]?'on':''}"></u>`).join('')}</i></button>`},sv=WCT.map(q=>q[0]),ot=WMT.filter(m=>!sv.includes(m.k));
  ui.innerHTML=`<div class="scr plan bookv">${topBar('登山の記録帳',{back:'lgbk',sub:'この端末に残っている記録です'})}<div class="book"><section class="pg l">
    <div class="rnk"><span class="rnm">${uic('star',24)}<b>${r.n}</b></span><span class="rnb"><i><em style="width:${Math.round(f*100)}%"></em></i><small>${r.b?`しるし ${n}　「${r.nx}」まで、あと ${r.b-n}`:`しるし ${n}　いちばん上の段位です`}</small></span></div>
    <h3>七大陸最高峰<b>${logSev()}<i>／7</i></b></h3><div class="sts s7">${WCT.map(q=>btn(q[0],q[1])).join('')}</div><h3>日本と世界の名峰<b>${ot.filter(m=>(logOf(m.k)||{}).top).length}<i>／${ot.length}</i></b></h3><div class="sts s5">${ot.map(m=>btn(m.k,m.area.replace('日本・','').split('・')[0])).join('')}</div>
    <p class="small">大陸の分け方には、いくつかの考え方があります。ここでは、登山でよく使われる分け方で数えています。</p></section><section class="pg r" id="lgr"></section></div></div>`;
  wireTop();$('#lgbk').onclick=()=>{const b=LGV.back;PLN.mode='';if(b)b();else showSelect()};ui.querySelectorAll('[data-stp]').forEach(c=>{const k=c.dataset.stp,l=logOf(k),R=60,q=Math.max(1,KS*1.15);c.width=c.height=Math.round(R*2.2*q);const x=c.getContext('2d');x.scale(q,q);stPut(x,k,R*1.1,R*1.1,R,{on:l&&l.top,rot:l&&l.top?((hashStr(k)%9)-4)*.03:0})});
  ui.querySelectorAll('[data-lm]').forEach(b=>b.onclick=()=>{LGV.k=b.dataset.lm;logPage();sndSyn('paper',.3)});logPage()}
// 右のページ：えらんだ山の、課題・道・月
function logPage(){const k=LGV.k,m=wM(k),l=logOf(k)||{t:0,top:0,b:0,hi:0,rt:{},mo:0,st:{}},el=$('#lgr');if(!el)return;ui.querySelectorAll('[data-lm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lm===k));const rs=wRoutes(m),nr=rs.filter(r=>l.rt[r.key]).length;
  el.innerHTML=`<div class="lgh"><canvas id="lgp"></canvas><div><h2>${m.name}</h2><b>${pnN(m.h)}<small> m</small></b><p>${m.area}</p><p class="lgc"><span>登頂 <b>${l.top}</b>回</span><span>挑んだ <b>${l.t}</b>回</span>${l.b?`<span>引き返した <b>${l.b}</b>回</span>`:''}</p>${!l.top&&l.hi?`<p class="lgc"><span>いちばん高く着いた所 <b>${pnN(l.hi)}</b>m</span></p>`:''}</div></div>
    <h3>課題<b>${Object.keys(l.st).length}<i>／3</i></b></h3><ul class="chl">${[1,2,3].map(i=>`<li class="${l.st[i]?'on':''}">${l.st[i]?uic('check',20):'<s></s>'}${chTx(k,i)}</li>`).join('')}</ul>
    <h3>道のしるし<b>${nr}<i>／${rs.length}</i></b></h3><div class="rtl">${rs.map(r=>{const o=l.rt[r.key];return`<div class="${o?'on':''}">${o?uic('flag',18):'<s></s>'}<span>${r.name}</span>${pips(r.lv)}<em>${o?`${o.n}回・最短 ${durT(o.h)}`:'まだ'}</em></div>`}).join('')}</div>
    <h3>月のしるし<b>${[...Array(12)].filter((_,i)=>l.mo>>i&1).length}<i>／12</i></b></h3><div class="mol12">${[...Array(12)].map((_,i)=>`<span class="${l.mo>>i&1?'on':''}" style="--c:${PSE[m.season[i]][1]}" data-tip="${i+1}月：${PSE[m.season[i]][0]}">${i+1}</span>`).join('')}</div>`;
  const c=$('#lgp'),q=Math.max(1,KS),W1=212,H1=142;c.width=Math.round(W1*q);c.height=Math.round(H1*q);setTimeout(()=>{if(!c.isConnected)return;c.getContext('2d').drawImage(mtView(k,{w:c.width,h:c.height,mon:7,sky:1}),0,0)},20)}
// 世界地図の画面の下に置く、全部の山の小さいスタンプの帯（おすと記録帳が開く）
function logBand(x,y,w){const n=logSc(),r=rankOf(n);return`<button class="lgb" id="lgb" style="left:${x}px;top:${y}px;width:${w}px"><span class="lgt">${uic('book',24)}<span><b>登山の記録帳</b><small>${r.n}・七大陸最高峰 ${logSev()}／7</small></span></span><canvas id="lgbc"></canvas></button>`}
function logBandDraw(){const c=$('#lgbc');if(!c)return;const w=c.clientWidth||c.offsetWidth,n=WMT.length,h=52,q=Math.max(1,KS*1.1),R=Math.min(22,w/n*.49);if(!w)return;c.width=Math.round(w*q);c.height=Math.round(h*q);const x=c.getContext('2d');x.scale(q,q);const st=Math.min(R*2.3,(w-R*2.2)/(n-1));WMT.slice().sort((a,b)=>a.h-b.h).forEach((m,i)=>stPut(x,m.k,w-R*1.1-st*(n-1-i),h/2,R,{on:(logOf(m.k)||{}).top,rot:0}))}
