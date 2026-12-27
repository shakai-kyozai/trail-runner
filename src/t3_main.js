/* ===== トレイルランナー：物理で登る山を、ソーシャルトレイルの山（単元）・問題・標識・お守り・結果とつなぐ ===== */
let KS=1;   // 絵の細かさ（論理の1が、絵の何画素か）。stageFit が決める
for(const L of LEVELS){if(!TUNE.level[L.n])TUNE.level[L.n]={};TUNE.level[L.n].name=L.name}
// このゲームで使う危険（TUNE.ev にないものを足し、ことばを合わせる）
Object.assign(TUNE.ev,{
  gap:{name:'岩のすき間',pre:.5,death:'drop',lead:'足をふみはずしました！',ok:'岩のふちにしがみついて、はい上がりました。',head:'正しく答えると、岩のふちにしがみつけます。'},
  threepoint:{name:'岩壁',pre:.45,death:'drop',lead:'両手が岩からはなれました！',ok:'足でふんばり、手がかりをつかみ直しました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  windhand:{name:'岩壁の突風',pre:.45,death:'blown',lead:'突風にあおられて、手がはずれました！',ok:'もう一度、手がかりをつかみました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  tired:{name:'力つき',pre:.45,death:'drop',lead:'力がつきて、手がすべりました！',ok:'最後の力で、手がかりをつかみ直しました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  rainslip:{name:'ぬれた道',pre:.5,death:'slide',lead:'ぬれた岩で足をすべらせました！',ok:'ふみとどまりました。',head:'正しく答えると、ふみとどまれます。'},
  snowslip:{name:'雪の斜面',pre:.5,death:'slide',lead:'雪で足をすべらせました！',ok:'ピッケルがなくても、なんとか止まれました。',head:'正しく答えると、止まれます。'},
  iceslip:{name:'凍った斜面',pre:.5,death:'slide',lead:'凍った斜面ですべりました！',ok:'岩にしがみついて止まりました。',head:'正しく答えると、止まれます。'},
  edge:{name:'踏みはずし',pre:.5,death:'drop',lead:'道のはしから足をふみはずし、縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえると手がはなれます。'},
  trip:{name:'つまずき',pre:.35,death:'slide',lead:'つかれて足がもつれ、転びました！',ok:'手をついて起き上がりました。食料でスタミナをもどします。',head:'正しく答えると、起き上がれます。まちがえると斜面を転げ落ちます。'},
  dizzy:{name:'高山病のめまい',pre:.35,death:'slide',lead:'目の前がぐるぐる回り、ひざをつきました！',ok:'深く息をして、めまいがおさまるのを待ちました。酸素ボンベを使います。',head:'正しく答えると、持ちなおせます。まちがえると斜面を転げ落ちます。'},
  ford:{name:'川の流れ',pre:.5,death:'drop',lead:'川の流れに足をとられそうです！',ok:'足をふんばって、流れにたえました。',head:'正しく答えると、ふんばれます。まちがえると流されます。'},
  bridge:{name:'吊り橋の穴',pre:.5,death:'drop',lead:'吊り橋の板がぬけて、板のはしにぶら下がりました！',ok:'板のはしからはい上がって、吊り橋にもどりました。',head:'正しく答えると、はい上がれます。まちがえると川へ落ちます。'},
  trav:{name:'ロープの渡河',pre:.45,death:'drop',lead:'ロープから手がすべりました！',ok:'ロープをつかみ直しました。',head:'正しく答えると、ロープをつかみ直せます。まちがえると川へ落ちます。'},
  wethold:{name:'ぬれた岩',pre:.45,death:'drop',lead:'ぬれた手がかりで、手がすべりました！',ok:'反対の手でふんばって、つかみ直しました。',head:'正しく答えると、手がかりをつかみ直せます。'},
  icehold:{name:'氷の壁',pre:.45,death:'drop',lead:'氷にかけた手が、すべりました！',ok:'反対の手でふんばって、つかみ直しました。',head:'正しく答えると、つかみ直せます。'},
  oldrope:{name:'残置ロープ',pre:.55,death:'drop',lead:'古いロープが、切れはじめました！',ok:'切れる前に、上の結び目をつかみました。',head:'正しく答えると、切れる前に、上の結び目をつかめます。'},
  cold:{name:'低体温',pre:.5,death:'slide',lead:'体が冷えきって、足が動かなくなりました！',ok:'手足を動かして温め、もう一度歩きだしました。',head:'正しく答えると、持ちなおせます。まちがえると、たおれて斜面を転げ落ちます。'},
  fallover:{name:'転倒',pre:.5,death:'slide',lead:'バランスをくずして、たおれました！',ok:'すぐに起き上がりました。',head:'正しく答えると、起き上がれます。'}});
TUNE.ev.blow.ok='姿勢を低くして、風にたえました。';TUNE.ev.lightning.ok='姿勢を低くして、雷をやりすごしました。';TUNE.ev.slip.ok='ピッケルを雪に突きさして止まりました。';
TUNE.ev.gap=Object.assign({},TUNE.ev.gap,{lead:'穴に落ちかけて、向こう側の縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえると穴の底へ落ちます。'});
TUNE.ev.crevasse=Object.assign({},TUNE.ev.crevasse,{lead:'クレバスに落ちかけて、向こう側の縁に手をかけました！',ok:'縁からはい上がって、道にもどりました。',head:'正しく答えると、縁からはい上がれます。まちがえるとクレバスの底へ落ちます。'});TUNE.ev.loose.ok='となりの手がかりにつかまりました。';
if(!TUNE.ev.hypoxia)TUNE.ev.hypoxia={name:'空気がうすい',pre:.5,death:'slide',lead:'息が苦しくなって、たおれそうです！',ok:'深く息をして、持ちなおしました。',head:'正しく答えると、持ちなおせます。'};
// まちがえたときに出す文（ない物は「（名前）で滑落します。」）
const FELLT={tired:'力がつきて、滑落します。',trip:'つまずいて、滑落します。',edge:'足をふみはずして、滑落します。',oldrope:'古いロープが切れて、滑落します。',trav:'ロープから手がはなれて、川に落ちます。',ford:'川の流れに足をとられて、流されます。',bridge:'吊り橋の穴から、川へ落ちます。',cold:'体が冷えきってたおれ、滑落します。',hypoxia:'高山病でたおれて、滑落します。',dizzy:'高山病でたおれて、滑落します。',swing:'ロープが大きく振られて、滑落します。',crevasse:'クレバスに落ちます。',gap:'岩のすき間に落ちます。',avalanche:'雪崩に流されて、滑落します。',flood:'鉄砲水に流されます。',collapse:'岩場の崩落にまきこまれて、滑落します。',eruption:'噴石に当たって、滑落します。',handslip:'手がすべって、滑落します。',footslip:'足がすべって、滑落します。',threepoint:'両手が岩からはなれて、滑落します。',windhand:'突風で手がはずれて、滑落します。',fallover:'バランスをくずして、滑落します。'};
let BACK=null;
async function makeRig(rig){await loadRig(rig)}
function canControl(){return !!S&&S.state==='run'&&!S.dead&&!S.paused}
function drawIdle(){homeDraw()}
// 写真の背景（あれば使う）。登るほど、遠くの山なみが下に沈んで見える
// （地域の絵 npterr・nphigh・npgorge は使わない。bg/ の絵はそのまま残す）
function drawBg(){if(isFlat()){flatBg();return}loadBg();const W0=cv.width,H0=cv.height,q0=H0/540;g.setTransform(1,0,0,1,0,0);
  if(BG.imgs.sky&&BG.imgs.far&&BG.imgs.mid){g.drawImage(BG.imgs.sky,0,0,W0,H0);const alt=Math.max(0,-(cam.y+200));
    // 絵は、1枚おきに左右を反転して並べる（つなぎ目で絵がとぎれないように）。いちばん手前の絵は、下のはしの色を画面の下までのばす
    const lay=(n,i,a)=>{const c=BG.imgs[n];if(!c||a<.01)return;const L=BGL[n],info=(BGINFO[n]||{sky:150}),w=c.width*q0,ch=c.height*q0;
      const y=H0*L.y-info.sky*L.sc*q0+alt*[.10,.17,.22,.26][i]*KS,sx=cam.x*KS*L.pf*2,k0=Math.floor(sx/w);g.globalAlpha=a;
      for(let k=k0,x=k0*w-sx;x<W0;k++,x+=w){if(k%2){g.save();g.translate(x+w,0);g.scale(-1,1);g.drawImage(c,0,y,w,ch);if(i===3&&y+ch<H0)g.drawImage(c,0,c.height-2,c.width,2,0,y+ch-1,w,H0-y-ch+1);g.restore()}
        else{g.drawImage(c,x,y,w,ch);if(i===3&&y+ch<H0)g.drawImage(c,0,c.height-2,c.width,2,x,y+ch-1,w,H0-y-ch+1)}}g.globalAlpha=1};
    // 地域の絵（段々畑の村・高地の村・谷）は、切りぬいたふちが不自然に見えるので使わない。遠い山なみ・中くらいの山・近い山の3枚の写真だけを重ねる（絵のタッチがちがう npfar も使わない）
    lay('far',0,1);lay('mid',1,1);lay('near',3,1);return}
  g.setTransform(KS,0,0,KS,0,0);drawBgProc()}
/* ---- 道のり（標識の位置は、ふもとから山頂までを 0〜10000 で記録する） ---- */
function posAt(rx){rx=Math.max(0,Math.min(ROUTE_LEN-1,rx));const L=C.legs;for(let i=0;i<L.length;i++){const l=L[i];if(rx<=l.s+l.len){
  if(l.p)return{plat:l.p,x:l.a+Math.sign(l.b-l.a)*(rx-l.s)};const pv=L[i-1];return{plat:pv.p,x:pv.b-Math.sign(pv.b-pv.a)*30}}}return{plat:C.plats[0].id,x:100}}
// 先に滑落した登山者の亡きがら（標識の位置に置く）。足りない分は、名前のわからない亡きがらを置く
function placeRem(marks){const list=[];
  marks.forEach(m=>{const p=posAt((Number(m.x)||0)/10000*ROUTE_LEN);let x=p.x;list.filter(r=>r.plat===p.plat).forEach(r=>{if(Math.abs(r.x-x)<30)x+=34});
    {const q=PL[p.plat],m=Math.min(56,(X1(q)-X0(q))*.35);x=Math.max(X0(q)+m,Math.min(X1(q)-m,x))}const r={plat:p.plat,x,mark:m,taken:false,img:null};list.push(r);grayAvatar(m.avatarSvg||avatarFromNums(m.avatar||{}),c=>r.img=c)});
  const need=Math.max(0,(R.charms||0)-list.length);
  for(let i=0;i<need;i++){const p=posAt(ROUTE_LEN*(.28+.22*i)),q=PL[p.plat],m=Math.min(56,(X1(q)-X0(q))*.35);const r={plat:p.plat,x:Math.max(X0(q)+m,Math.min(X1(q)-m,p.x)),mark:{id:null,icon:-1,phraseId:null,hazard:''},taken:false,img:null};list.push(r);grayAvatar(avatarFromNums({wear:i,pack:i,hat:i}),c=>r.img=c)}
  return list}
function onWalk(){const x=CH.base.position.x;for(const r of S.rem){if(r.taken||r.plat!==S.plat||Math.abs(x-r.x)>16)continue;
  if(S.charm){if(!r.warned){r.warned=1;toast('お守りはもう持っています（持てるのは1つまで）。')}continue}
  r.taken=true;S.charm=r.mark;const ph=phrase(r.mark.phraseId);
  toast(r.mark.id?`お守りを受け取りました。<br>「${esc(ph||'')}」${r.mark.hazard?'<br><span class="small">（'+esc(r.mark.hazard)+'で滑落した登山者）</span>':''}`:'名前のわからない登山者の亡きがらから、お守りを受け取りました。',3.2)}}
function drawRemains(){if(VS)vsDrawGhosts();W();for(const r of S.rem){if(!r.img)continue;const y=surf(PL[r.plat],r.x);
  g.save();g.translate(r.x,y-3);g.rotate(-Math.PI/2*.92);g.globalAlpha=r.taken?.55:1;g.drawImage(r.img,-60*PS,-50*PS,100*PS,120*PS);g.restore()}}
function drawBubbles(){g.setTransform(KS,0,0,KS,0,0);const placed=[];g.font='16px "BIZ UDPGothic",sans-serif';g.textAlign='center';
  for(const r of S.rem){if(!r.mark.phraseId)continue;const t=phrase(r.mark.phraseId);if(!t)continue;const wy=surf(PL[r.plat],r.x);
    const x=(r.x-cam.x)*Z,y=(wy-cam.y)*Z;if(x<-100||x>LW+100||y<-60||y>LH+80)continue;
    const w=g.measureText(t).width+48,h=30;let bx=Math.max(w/2+8,Math.min(LW-w/2-60,x)),by=Math.max(190,Math.min(LH-150,y-140));
    for(const p of placed){if(Math.abs(p.x-bx)<(p.w+w)/2+4&&Math.abs(p.y-by)<h+4)by=p.y-h-6}placed.push({x:bx,y:by,w});
    g.strokeStyle='rgba(40,40,40,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(bx,by+h/2);g.lineTo(x,Math.max(by+h/2,y-12));g.stroke();
    g.fillStyle='rgba(251,250,246,.97)';g.strokeStyle='#333';g.beginPath();g.roundRect(bx-w/2,by-h/2,w,h,8);g.fill();g.stroke();
    if(r.mark.icon>=0&&ICONIMG[r.mark.icon]&&ICONIMG[r.mark.icon].complete)g.drawImage(ICONIMG[r.mark.icon],bx-w/2+6,by-11,22,22);
    g.fillStyle='#222';g.fillText(t,bx+12,by+6)}g.textAlign='left';if(VS)vsDrawBar();if(S.practice)drawPractice()}
/* ---- 1回の登山 ---- */
async function startClimb(mtn,seed,pack){
  vsQuit();
  ui.innerHTML=`<div class="ov"><div class="card sm load"><p>${esc(mtn.name)}の問題を用意しています…</p></div></div>`;
  let qs,marks;
  try{[qs,marks]=await Promise.all([call('gameQuestions',mtn.unitId,R.questionsPerClimb,Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)))),call('gameMarks',mtn.unitId).catch(()=>[]),window.__yamaLibs||Promise.resolve()])}
  catch(e){ui.innerHTML=`<div class="ov"><div class="card md"><h2>山に入れませんでした</h2><p>${esc(e&&e.message||e)}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  // closed は「遊べない時間」と「問題を先生が確かめているところ」の両方で返る。文をそのまま出し、もどるときは gameInit から読みなおす（登れる山と遊べるかを新しくする）
  if(qs&&qs.closed){ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山には、いまは登れません</h2><p>${esc(qs.msg||'')}</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=boot;return}
  if(!qs||!qs.length){ui.innerHTML=`<div class="ov"><div class="card md"><h2>この山の問題がまだありません</h2><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  beginClimb(mtn,qs,marks,seed||null,pack?packExtra(pack,Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)))):null)}
// 山を作って登りはじめる（一人でも、みんなでも同じ）。seed が同じなら同じ形の山になる
function beginClimb(mtn,qs,marks,seed,extra){
  if(!window.Matter){ui.innerHTML=`<div class="ov"><div class="card md"><h2>ゲームの部品を読みこめませんでした</h2><p>通信を確かめて、もう一度開いてください。</p><button class="b main" id="bk" data-esc>山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return false}
  const lv=Math.max(1,Math.min(5,Math.round(Number(mtn.level)||3)));
  startCourse(lv,seed,Object.assign({mtn,qs,qi:0,state:'run',limit:R.climbLimit,answered:0,correct:0,wrong:[],log:[],charm:null,charmUsed:0,charmFrom:[],fellHaz:'',toast:null,ev:null,helped:0,rescued:0,rope:false},extra||{}));
  scrCut(700);setupHuts();S.marks0=marks||[];S.rem=placeRem(S.marks0);ui.innerHTML='';showPads();startLoop();
  try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();window.focus()}catch(e){}
  if(!NV)toast(`<b>${esc(mtn.name)}</b>　レベル${LV.n}・${esc(LV.name)}<br><span class="small">${VS?'全員が同じ形の山を登ります。':'山の形は、登るたびに変わります。'}</span>`,3.4);return true}
/* ---- ミスと問題 ---- */
// ミス：問題が残っていれば問題を出す。残っていなければ、問題は出さずに時間とスタミナを失うだけ
function onMiss(type,msg,big){const s=S;if(s.state!=='run')return;cargoMiss(type);
  if(s.qi<s.qs.length){trigger(type,big?'':msg);return}
  // 問題をすべて使ったあとのミス：問題は出ないが、立て直すのに時間とスタミナを使う
  if(s.practice){toast((msg||esc((TUNE.ev[type]||{}).lead||''))+'<br><span class="small">練習なので、問題は出ません。本番の山では、ここで問題が出ます。</span>',3);onMissOk(type);return}
  s.t=Math.min(s.limit-.5,s.t+HUTC.missSec);onMissOk(type);useSt(HUTC.missSt);
  toast((big?esc((TUNE.ev[type]||{}).lead||'')+'<br>すばやく身をかわしました。':msg)+`<br><span class="small">立て直すのに${HUTC.missSec}秒かかりました。</span>`,2.8)}
function trigger(type,msg){const s=S,E=TUNE.ev[type]||TUNE.ev.fallover;const q=s.qs[s.qi++];s.halt=true;s.hurt=1;(s.evs=s.evs||[]).push(Object.assign({x:CH.base.position.x,y:CH.base.position.y,n:s.log.length},NV?(q0=>({li:q0.g.li,f:q0.f,ty:type,h:NV.h,z:q0.z,gx:q0.x,gy:q0.y}))(nvAt(rxNow())):{}));s.shake=Math.max(s.shake||0,.35);if(VS)vsSend('q',s.qi-1);
  s.state='event';s.ev={type,q,phase:'pre',t:0,msg};s.fellHaz=E.name;toast(`<b>${esc(E.lead)}</b>`,E.pre+.3)}
function evTick(dt){const s=S,e=s.ev,E=TUNE.ev[e.type]||TUNE.ev.fallover;e.t+=dt;physStep(dt,true);
  if(e.phase==='pre'){if(e.t>=E.pre){e.phase='q';askQuiz()}}
  else if(e.phase==='res'&&e.t>=.6){if(e.ok)onMissOk(e.type);{const pit=e.pit;s.ev=null;s.state='run';s.halt=false;if(pit){toast('支点のロープが、落ちる体を止めました。支点を1つ失いました。',3);return}}toast(esc(E.ok)+(e.msg?'<br><span class="small">'+e.msg+'</span>':''),3)}}
function resolve(ok){const e=S.ev;e.phase='res';e.t=0;e.ok=ok;S.state='event'}
/* ---- 滑落 ---- */
function fall(by){const s=S;if(s.state==='fall'||s.state==='done')return;const type=s.ev&&s.ev.type;
  s.state='fall';s.fellBy=by;s.fellY=CH.base.position.y;s.fellX=Math.round(rxNow()/ROUTE_LEN*10000);if(VS)vsSend('f',s.fellX);hidePads();HQ=null;if(by==='time')s.fellHaz='';if(Q){Q.done=true;Q=null}ui.innerHTML='';s.halt=false;
  if(by==='time'){const o=overTx();toast(`${o[0]}。${o[1]}`,4)}die(by==='time'?'dusk':(type||'fallover'))}
function fallTick(dt){engineStep(dt)}
function onDeadDone(){if(!S.markAsked){S.markAsked=1;askMark()}}
function onTimeUp(){if(S.practice){practiceDone(1);return}fall('time')}
// 時間切れのわけ：日がくれたか、（白夜などで）行動の終わりの時刻になったか
function overTx(){return NV&&NV.h<NV.ss-.1?[`行動の終わりの時刻（${pnH(NV.turn)}）になりました`,'これより先へ進むと、下山する時間と体力がなくなります。']:['日がくれて、これ以上登れなくなりました','']}
function onSummit(){summit()}
/* ---- 1こま ---- */
const qK=()=>NV?NVT.quiz:1;
function step(dt){const s=S;if(!s)return;if(VS)vsTick(dt);if(s.practice)practiceTick(dt);
  if(s.state==='run'){s.halt=false;engineStep(dt)}
  // 世界の山では、問題を読んで答える間、時計はゆっくり進む（NVT.quiz）
  else if(s.state==='event'){s.t+=dt*qK();T+=dt;evTick(dt)}
  else if(s.state==='quiz'){s.t+=dt*qK();T+=dt;physStep(dt,true)}
  else if(s.state==='hut'){if(CP)cpTick(dt);if(!CP||VS||HQ&&HQ.stage==='q')s.t+=dt*qK();T+=dt;physStep(dt,true);hutTickQ(dt);if(s.t>=s.limit)fall('time')}}
addEventListener('keydown',e=>{if(S&&S.state==='quiz'&&/^(Digit|Numpad)[1-4]$/.test(e.code)){pick(+e.code.slice(-1)-1);e.preventDefault()}});
