/* ===== 山小屋と看板 =====
   山小屋（C.huts）と看板（C.boards）の場所は engine/core.js の placeHuts が山の形の番号（seed）から決める。みんなで登るときも、全員の山の同じ場所に出る。
   山小屋の問題は、配られた問題の最後のほうから使う（ミスで出る問題とは分ける）。ミスの問題は HUTC.minMiss 問より少なくしない。
   看板には、問題の解説（note）を出す。「hut」の看板はその先の山小屋の問題、「next」の看板は次にミスをしたときに出る問題の解説。
   正しく答えると、食料・酸素・お守りから1つ選んでもらえる。まちがえても滑落はしない。問題に答えている間も、登頂までの時計は進む。 */
const HUTC={minMiss:4,foodMax:5,missSec:8,missSt:12};
let HQ=null;
function setupHuts(){const s=S,hs=C.huts||[];const n=Math.min(hs.length,Math.max(0,s.qs.length-HUTC.minMiss));
  // 世界の山：小屋やキャンプは全部そのまま使い、問題は多くて CPS.qmax か所に散らす（中のことは src/t5_camp.js）
  if(NV){const k=Math.min(n,CPS.qmax);C.boards=[];for(let i=0;i<k;i++)hs[Math.floor((i+.5)*hs.length/k)].q=s.qs[s.qs.length-k+i];if(k)s.qs=s.qs.slice(0,s.qs.length-k);s.hutUsed=0;return}
  C.huts=hs.slice(0,n);C.boards=(C.boards||[]).filter(b=>b.hut<n);
  C.huts.forEach((h,i)=>{h.q=s.qs[s.qs.length-n+i]});if(n)s.qs=s.qs.slice(0,s.qs.length-n);s.hutUsed=0}
function boardText(b){const s=S;if(!s)return'';
  if(b.k==='hut'){const h=(C.huts||[])[b.hut];return h&&h.q?h.q.note:''}
  const q=s.qs[s.qi];return q?q.note:'この先も、足もとと天気に気をつけて進みます。'}
function onHut(h){const s=S;if(NV){cpOpen(h);return}if(!s||s.state!=='run'||!h.q)return;s.state='hut';s.halt=true;KEY.L=KEY.R=KEY.S=0;s.bag=false;
  // 背負ってきた物資をわたす（問題に答えなくても受け取ってもらえる）
  let dm='';if(s.cargo>0){const n=s.cargo,f=Math.min(Math.max(0,HUTC.foodMax-s.food),n*RIV.cargo.food);s.delivered=(s.delivered||0)+n;invCargoOut(n);s.food+=f;
    dm=`<p class="note">リュックに入れてきた物資を${n}つ、山小屋にわたしました。${f?`お礼に食料を${f}つもらいました（いま ${s.food}こ）。`:'食料はもう持ちきれないので、お礼は気持ちだけ受け取りました。'}リュックが軽くなり、スタミナが減りにくくなります。</p>`}
  HQ={h,q:h.q,stage:'ask',left:R.timeLimit,done:false};
  ui.innerHTML=`<div class="ov"><div class="card md"><h2>${uic('house',26)}山小屋</h2>${dm}
    <p>山小屋の人が、問題を1つ出してくれます。正しく答えると、登山に役立つものを1つもらえます。</p>
    <p class="small">まちがえても滑落はしません。ここにいる間も、登頂までの時計は進みます。</p>
    <p class="row end"><button class="b" id="hutno" data-esc>${ukey(2)}寄らずに先へ進む</button><button class="b main" id="hutq">${ukey(1)}問題に答える</button></p></div></div>`;navRoot.t=performance.now();
  $('#hutq').onclick=hutAsk;$('#hutno').onclick=()=>hutLeave('山小屋には寄らずに、先へ進みます。')}
function hutAsk(){if(!HQ||HQ.stage!=='ask')return;HQ.stage='q';quizCard({q:HQ.q,hut:1,tag:CP&&CP.h.kind==='camp'?'キャンプ':'山小屋',head:'正しく答えると、登山に役立つものを1つもらえます。',bid:'hb',tid:'hl',at:'data-hc',pick:hutPick})}
function hutTickQ(dt){if(!HQ||HQ.stage!=='q')return;HQ.left-=dt;quizTime('hb','hl',HQ.left,R.timeLimit);if(HQ.left<=0)hutPick(-1)}
function hutPick(c){const s=S;if(!HQ||HQ.stage!=='q')return;HQ.stage='res';const q=HQ.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok,hut:1});s.hutUsed++;s.state='hutres';
  quizMark('data-hc',q,c);setTimeout(()=>{if(S===s&&HQ)ok?hutReward():hutWrong(q,c)},800)}
function hutReward(){const s=S;const R2=[
    {k:'food',t:'食料を1つもらう',d:`行動食が1つふえます（いま ${s.food}こ）。`,ok:s.food<HUTC.foodMax,no:`食料は${HUTC.foodMax}こまでしか持てません。`},
    {k:'oxy',t:'酸素ボンベを満タンにする',d:`酸素が100％になります（いま ${Math.round(s.oxy)}％）。`,ok:s.oxy<99,no:'酸素ボンベは満タンです。'},
    {k:'charm',t:'お守りをもらう',d:'まちがえて滑落しそうなときに、1回だけ身代わりになります。',ok:!s.charm,no:'お守りは、もう持っています。'},
    {k:'wx',t:'くわしい天気を聞く',d:'予報とずれる時間がわかります。地図と時間の図の天気が、本当の時刻に直ります。',ok:!s.fc,no:'天気は、もう聞きました。'}].filter(r=>r.k==='wx'?!!CP:r.k!=='oxy'||((NV?NV.m.h>NVT.air.z0+400:C.thinY>-1e9)&&(!s.carry||s.carry.oxy)));
  const im=k=>k==='charm'?uic('star',40):k==='wx'?uic('cloud',40):iconSrc(k)?`<img src="${iconSrc(k)}" alt="">`:'';
  ui.innerHTML=`<div class="ov"><div class="card md"><h2 class="ok">正解です</h2><div class="note">${uic('book')}<span>${esc(HQ.q.note)}</span></div>
    <p>${CP&&CP.h.kind==='camp'?'キャンプの仲間':'山小屋の人'}が、登山に役立つものを1つくれます。どれにしますか。</p>
    <div class="rw">${R2.map((r,i)=>`<button class="b" data-rw="${r.k}" ${r.ok?'':'disabled'}>${ukey(i+1)}<span class="im">${im(r.k)}</span><b>${r.t}</b><small>${esc(r.ok?r.d:r.no)}</small></button>`).join('')}</div>
    ${R2.some(r=>r.ok)?'':'<p class="row end"><button class="b main" id="hutok">先へ進む</button></p>'}</div></div>`;
  ui.querySelectorAll('[data-rw]').forEach(b=>b.onclick=()=>{const k=b.dataset.rw;if(CP)CP.h.gain=k;
    if(k==='food'){s.food++;hutLeave('食料を1つもらいました。')}
    else if(k==='oxy'){s.oxy=100;hutLeave('酸素ボンベを満タンにしてもらいました。')}
    else if(k==='wx'){s.fc=1;hutLeave(cpWx())}
    else{s.charm={name:'山小屋のお守り',id:null};hutLeave('お守りをもらいました。')}});
  const k2=$('#hutok');if(k2)k2.onclick=()=>hutLeave('')}
function hutWrong(q,c){noteCard({q,c,id:'hutok',msg:'<p class="res">ここでは、何ももらえませんでした。</p>',go:()=>hutLeave('')})}
function hutLeave(msg){const s=S;HQ=null;if(CP){cpBack(msg);return}ui.innerHTML='';if(!s||s.state==='fall'||s.state==='done')return;s.state='run';s.halt=false;S.hutWait=0;if(msg)toast(msg,2.2)}
addEventListener('keydown',e=>{if(!S||!HQ)return;const m=/^(Digit|Numpad)([1-4])$/.exec(e.code);if(!m)return;const n=+m[2];
  if(HQ.stage==='ask'){e.preventDefault();if(n===1)hutAsk();else if(n===2)hutLeave('山小屋には寄らずに、先へ進みます。')}
  else if(HQ.stage==='q'){e.preventDefault();hutPick(n-1)}
  else if(S.state==='hutres'){const b=ui.querySelectorAll('[data-rw]')[n-1];if(b&&!b.disabled){e.preventDefault();b.click()}}});
