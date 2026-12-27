/* ===== 試しコースのページ（ソーシャルトレイルにはつながない） ===== */
const cv=document.getElementById('cv'),g=cv.getContext('2d');const KS=cv.width/1280;
let S=null,run=false,VS=null;   // VS＝みんなで登る（ここでは使わない）
const toastEl=document.getElementById('toast');function toast(h,s=2.6){toastEl.innerHTML=h;toastEl.classList.add('on');toastT=s}
function canControl(){return run&&!!S}
function drawIdle(){g.fillStyle='#2a3a4a';g.fillRect(0,0,cv.width,cv.height)}
function drawBg(){if(isFlat()){flatBg();return}g.setTransform(KS,0,0,KS,0,0);drawBgProc()}
function drawRemains(){}function drawBubbles(){}function onWalk(){}
loadRig(RIGDATA);
function start(lv,seed){startCourse(lv,seed);run=true;over.hidden=true;toastEl.classList.remove('on');
  toast(`レベル${LV.n}・${LV.name}　山の形は、登るたびに変わります。<br><span style="font-size:.85em">道具と食料は数字キー 1〜8 で使います（I でリュックを開きます）。</span>`,3.4)}
function onMiss(type,msg){if(document.getElementById('die').checked){die(type);return}
  toast(msg+'<br><small>本番では、ここで問題が出ます（まちがえると'+DIEMSG[type]+'）。</small>',3.4)}
function onTimeUp(){toast('日がくれて、これ以上登れなくなりました（本番では、ここで滑落と同じあつかいになります）。',5);run=false;finish(false)}
function onSummit(){run=false;finish(true)}
function onDeadDone(type){finish(false,type)}
function update(dt){if(toastT>0&&(toastT-=dt)<=0)toastEl.classList.remove('on');if(!run||!S)return;engineStep(dt)}
const over=document.getElementById('over');
function lvButtons(){return LEVELS.map(L=>`<button class="b" data-lv="${L.n}">レベル${L.n}<br><span style="font-weight:400;font-size:13px">${L.name}</span></button>`).join('')}
function bindLv(){over.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>start(+b.dataset.lv))}
function finish(sum,type){run=false;const t=Math.floor(S.t);
  over.innerHTML=`<div class="card"><h2>${sum?'山頂に着きました':type?'滑落しました':'日がくれました'}</h2><p>レベル${LV.n}・${LV.name}　経過 ${Math.floor(t/60)}分${t%60}秒　／　ミス ${S.mis}回${type?'<br>（'+DIEMSG[type]+'）':''}<br><span style="font-size:14px">本番では、ミスのたびに問題が出ます。${type?'滑落したあとは、標識を立てる画面になります。':''}</span></p>
  <p>もう一度登る（山の形は毎回変わります）</p><p class="lv">${lvButtons()}</p></div>`;over.hidden=false;bindLv();window.__last={sum,sec:t,mis:S.mis,lv:LV.n,type:type||null}}
over.querySelector('.lv').innerHTML=lvButtons();bindLv();
let last=performance.now(),acc=0;function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;acc+=dt*(window.__speed||1);
  let n=0;while(acc>=1/60&&n<12){acc-=1/60;n++;update(1/60)}if(window.__bot&&run&&S)window.__bot();draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.TR={die,setChar,get NV(){return NV},get T(){return T},get LV(){return LV},get E1(){return E1},get S(){return S},get C(){return C},get CH(){return CH},KEY,start,cmd,keyTarget,handPress,pickLimb,canMove,bestMove,alpGrip,ropePull,useItem,chooseBridge,startTrav,travPress,waterAt,lureBack,lurePick,invToggle,get INV(){return INV},get DRT(){return DRT},RIV,jump(){jumpQ=1},get wind(){return WIND.v},X0,X1,surf,PL,WL,get DECO(){return DECO},get TREES(){return TREES},get BACKD(){return BACKD},IMG,FX};
