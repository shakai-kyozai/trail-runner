/* ===== 山小屋と看板 =====
   山小屋（C.huts）と看板（C.boards）の場所は engine/core.js の placeHuts が山の形の番号（seed）から決める。みんなで登るときも、全員の山の同じ場所に出る。
   山小屋の問題は、配られた問題の最後のほうから使う（ミスで出る問題とは分ける）。ミスの問題は HUTC.minMiss 問より少なくしない。
   看板には、問題の解説（note）を出す。「hut」の看板はその先の山小屋の問題、「next」の看板は次にミスをしたときに出る問題の解説。
   正しく答えると、食料・酸素・お守りから1つ選んでもらえる。まちがえても滑落はしない。問題に答えている間も、登頂までの時計は進む。 */
const HUTC={minMiss:4,foodMax:5,missSec:8,missSt:12};
let HQ=null;
function setupHuts(){const s=S,hs=C.huts||[];const n=Math.min(hs.length,Math.max(0,s.qs.length-HUTC.minMiss));
  C.huts=hs.slice(0,n);C.boards=(C.boards||[]).filter(b=>b.hut<n);
  C.huts.forEach((h,i)=>{h.q=s.qs[s.qs.length-n+i]});if(n)s.qs=s.qs.slice(0,s.qs.length-n);s.hutUsed=0}
function boardText(b){const s=S;if(!s)return'';
  if(b.k==='hut'){const h=(C.huts||[])[b.hut];return h&&h.q?h.q.note:''}
  const q=s.qs[s.qi];return q?q.note:'この先も、足もとと天気に気をつけて進みます。'}
function onHut(h){const s=S;if(!s||s.state!=='run'||!h.q)return;s.state='hut';s.halt=true;KEY.L=KEY.R=KEY.S=0;s.bag=false;
  // 背負ってきた物資をわたす（問題に答えなくても受け取ってもらえる）
  let dm='';if(s.cargo>0){const n=s.cargo,f=Math.min(Math.max(0,HUTC.foodMax-s.food),n*RIV.cargo.food);s.delivered=(s.delivered||0)+n;s.cargo=0;s.packK=Math.max(1,(s.packK||1)-PACK.k*n*RIV.cargo.kg/PACK.cap);s.food+=f;
    dm=`<p class="note">背負ってきた物資を${n}つ、山小屋にわたしました。${f?`お礼に食料を${f}つもらいました（いま ${s.food}こ）。`:'食料はもう持ちきれないので、お礼は気持ちだけ受け取りました。'}背負子が軽くなり、スタミナが減りにくくなります。</p>`}
  HQ={h,q:h.q,stage:'ask',left:R.timeLimit,done:false};
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>山小屋</h2>${dm}
    <p>山小屋の人が、問題を1つ出してくれます。正しく答えると、登山に役立つものを1つもらえます。</p>
    <p>まちがえても滑落はしません。ただし、ここにいる間も、登頂までの時計は進みます。</p>
    <p class="row"><button class="main" id="hutq">問題に答える（1）</button><button id="hutno">寄らずに先へ進む（2）</button></p></div></div>`;
  $('#hutq').onclick=hutAsk;$('#hutno').onclick=()=>hutLeave('山小屋には寄らずに、先へ進みます。')}
function hutAsk(){if(!HQ||HQ.stage!=='ask')return;HQ.stage='q';const q=HQ.q;
  ui.innerHTML=`<div class="ov top"><div class="card qcard">
    <div class="row"><span class="tag">山小屋</span><b>正しく答えると、登山に役立つものを1つもらえます。</b></div>
    <div class="bar"><i id="hb" style="width:100%"></i></div>
    <p class="q">${esc(q.text)}</p>
    <div class="ch">${q.choices.map((c,i)=>`<button data-hc="${i}">${i+1}．${esc(c)}</button>`).join('')}</div>
    <p class="small" id="hl">残り ${R.timeLimit} 秒（登頂までの時間も減っています）</p></div></div>`;
  ui.querySelectorAll('[data-hc]').forEach(b=>b.onclick=()=>hutPick(+b.dataset.hc))}
function hutTickQ(dt){if(!HQ||HQ.stage!=='q')return;HQ.left-=dt;const b=$('#hb');if(b)b.style.width=Math.max(0,HQ.left/R.timeLimit*100)+'%';
  const l=$('#hl');if(l)l.textContent=`残り ${Math.max(0,Math.ceil(HQ.left))} 秒（登頂までの時間も減っています）`;if(HQ.left<=0)hutPick(-1)}
function hutPick(c){const s=S;if(!HQ||HQ.stage!=='q')return;HQ.stage='res';const q=HQ.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok,hut:1});s.hutUsed++;s.state='hutres';
  ui.querySelectorAll('[data-hc]').forEach(b=>{const i=+b.dataset.hc;b.disabled=true;if(i===q.answer)b.classList.add('ok');else if(i===c)b.classList.add('ng')});
  setTimeout(()=>ok?hutReward():hutWrong(q,c),550)}
function hutReward(){const s=S;const R2=[
    {k:'food',t:'食料を1つもらう',d:`行動食が1つふえます（いま ${s.food}こ）。`,ok:s.food<HUTC.foodMax,no:`食料は${HUTC.foodMax}こまでしか持てません。`},
    {k:'oxy',t:'酸素ボンベを満タンにする',d:`酸素が100％になります（いま ${Math.round(s.oxy)}％）。`,ok:s.oxy<99,no:'酸素ボンベは満タンです。'},
    {k:'charm',t:'お守りをもらう',d:'まちがえて滑落しそうなときに、1回だけ身代わりになります。',ok:!s.charm,no:'お守りは、もう持っています。'}].filter(r=>r.k!=='oxy'||(C.thinY>-1e9&&(!s.carry||s.carry.oxy)));
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>正解です</h2><div class="note">${esc(HQ.q.note)}</div>
    <p>山小屋の人が、登山に役立つものを1つくれます。どれにしますか。</p>
    <div class="vsl">${R2.map((r,i)=>`<button class="${i?'':'main'}" data-rw="${r.k}" ${r.ok?'':'disabled'} style="text-align:left">${i+1}．${r.t}<br><small>${esc(r.ok?r.d:r.no)}</small></button>`).join('')}</div>
    ${R2.some(r=>r.ok)?'':'<p class="row"><button class="main" id="hutok">先へ進む</button></p>'}</div></div>`;
  ui.querySelectorAll('[data-rw]').forEach(b=>b.onclick=()=>{const k=b.dataset.rw;
    if(k==='food'){s.food++;hutLeave('食料を1つもらいました。')}
    else if(k==='oxy'){s.oxy=100;hutLeave('酸素ボンベを満タンにしてもらいました。')}
    else{s.charm={name:'山小屋のお守り',id:null};hutLeave('お守りをもらいました。')}});
  const k2=$('#hutok');if(k2)k2.onclick=()=>hutLeave('')}
function hutWrong(q,c){let wait=TUNE.noteMin;
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>${c<0?'時間切れです':'まちがいです'}</h2>
    <p>正しい答えは「${esc(q.choices[q.answer])}」です。</p>
    <div class="note">${esc(q.note)}</div>
    <p>山小屋では、何ももらえませんでした。このまま先へ進みます。</p>
    <button class="main" id="hutok" disabled>読みました（${wait}）</button></div></div>`;
  const b=$('#hutok');const iv=setInterval(()=>{wait--;if(!b.isConnected){clearInterval(iv);return}if(wait>0)b.textContent=`読みました（${wait}）`;else{clearInterval(iv);b.textContent='読みました';b.disabled=false}},1000);
  b.onclick=()=>hutLeave('')}
function hutLeave(msg){const s=S;HQ=null;ui.innerHTML='';if(!s||s.state==='fall'||s.state==='done')return;s.state='run';s.halt=false;S.hutWait=0;if(msg)toast(msg,2.2)}
addEventListener('keydown',e=>{if(!S||!HQ)return;const m=/^(Digit|Numpad)([1-4])$/.exec(e.code);if(!m)return;const n=+m[2];
  if(HQ.stage==='ask'){e.preventDefault();if(n===1)hutAsk();else if(n===2)hutLeave('山小屋には寄らずに、先へ進みます。')}
  else if(HQ.stage==='q'){e.preventDefault();hutPick(n-1)}
  else if(S.state==='hutres'){const b=ui.querySelectorAll('[data-rw]')[n-1];if(b&&!b.disabled){e.preventDefault();b.click()}}});
