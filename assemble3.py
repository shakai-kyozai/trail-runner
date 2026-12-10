L=open('src/main_v1.js').read().split('\n')
seg=lambda a,b:'\n'.join(L[a-1:b])
keep_mock=seg(13,125); sel=seg(172,207); fin=seg(375,395); walk=seg(396,435); loop=seg(510,len(L))
def R(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:70]); return t.replace(a,b)
keep_mock=R(keep_mock,"""note:'ビスマルクは軍備を強める政策で戦争に勝ち、1871年にドイツ帝国が成立しました。'}""","""note:'ビスマルクは軍備を強める政策で戦争に勝ち、1871年にドイツ帝国が成立しました。'},
 {id:'T11',level:1,text:'アメリカ独立戦争で総司令官をつとめ、初代大統領になった人物はだれですか。',choices:['リンカン','ワシントン','ジェファーソン','フランクリン'],answer:1,note:'ワシントンは独立戦争で植民地の軍を率い、のちに初代大統領になりました。'},
 {id:'T12',level:2,text:'フランス革命のあと皇帝となり、ヨーロッパの大部分を支配した人物はだれですか。',choices:['ルイ14世','ビスマルク','ナポレオン','クロムウェル'],answer:2,note:'ナポレオンは1804年に皇帝となり、ヨーロッパの大部分を支配しましたが、ロシア遠征に失敗して没落しました。'}""")
keep_mock=R(keep_mock,"""    mountains:[
      {unitId:'8歴05',name:'欧米諸国における近代化',field:'歴史',nen:'8',questions:10,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴04',name:'江戸時代の発展と変化（試し）',field:'歴史',nen:'8',questions:10,best:{summit:true,at:'2026-11-20',plays:3}}
    ],""","""    mountains:[
      {unitId:'8歴05',name:'欧米諸国における近代化',field:'歴史',nen:'8',level:3,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴01',name:'ためしの山 レベル1',field:'歴史',nen:'8',level:1,questions:12,best:{summit:true,at:'2026-11-20',plays:3}},
      {unitId:'8歴02',name:'ためしの山 レベル2',field:'歴史',nen:'8',level:2,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴03',name:'ためしの山 レベル4',field:'歴史',nen:'8',level:4,questions:12,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴04',name:'ためしの山 レベル5',field:'歴史',nen:'8',level:5,questions:12,best:{summit:false,at:'',plays:0}}
    ],""")
keep_mock=R(keep_mock,"let avatarImg=null,partImgs=[],walkImgs=null;","let avatarImg=null,partImgs=[],walkImgs=null;") if "let avatarImg=null,partImgs=[],walkImgs=null;" in keep_mock else keep_mock
sel=R(sel,"    <h1>山に挑む</h1>","    <h1>トレイルランナー</h1>")
sel=R(sel,"""    <p>授業で終えた単元が山になっています。危険に出会ったら、その単元の問題に答えて乗りこえます。まちがえると滑落します。</p>""",
"""    <p>授業で終えた単元が山になっています。つづら折りの道を歩き、岩壁をよじ登って頂上をめざします。体は物理エンジンで動くので、ぐらぐらします。危ない目にあうと、その単元の問題が出ます。正しく答えると助かり、まちがえると滑落します。</p>""")
sel=R(sel,"""    <p class="small">← →：移動　スペース または ↑：ジャンプ　↑を押し続ける：鎖や岩の段につかまって登る　1〜4：答えを選ぶ<br>
    登頂までの時間は、問題に答えている間も減ります。トレイルから落ちると、草地・雑木林・岩場を通るので遅くなります。<br>
    トレイルの下には、先に滑落した登山者の亡きがらが残っています。そこまで下りるとお守りを受け取れます。お守りは、まちがい1回の身代わりになります（持てるのは1つまで）。</p>""",
"""    <p class="small">← →：歩く　スペース：ジャンプ　Shift（押しながら歩く）：ダッシュ（スタミナが減る）　リュック（I）：道具を出す・しまう（1〜8）　1〜4：答えを選ぶ　M：音を出す・消す<br>
    岩壁：F（左手）と J（右手）を交互に押すと、手がかりへ手をのばして登ります。リズムよく交互に押すほど速く登れます。手が動き終わる前に押しすぎると、手をはなしてしまいます（三点支持）。強い風のときは、手をのばさずに待ちます。<br>
    一枚岩：ロープを手に持って近づくと、ロープを張ります。F・J を交互にリズムよく押して、たぐって登ります。ロープが大きくゆれている間は待ちます。<br>
    川：浅い川は歩いてわたります。水の中ではスタミナが急に減るので、止まらずに進みます。深い川は、岸で ↑ を押すと吊り橋、↓ を押すとロープでわたります。吊り橋は、板がぬけた穴を ↑（奥の列）・↓（手前の列）でよけます。ロープは F・J を交互に押して一歩ずつ進みます。雨の日などは、時間がたつほど川の水かさが増えます。<br>
    吹雪：ゴーグルに雪がついて前が見えにくくなったら、E キーを押して雪をぬぐいます。<br>
    道具：アイゼン＝凍った斜面　酸素ボンベ＝空気がうすい所　ピッケル＝雪ですべっても止まれる　ストック＝坂でつかれにくい　ヘッドランプ＝日ぐれ　雨具＝雨や雪で体が冷えない　食料＝歩きながら食べてスタミナをもどす（数に限りがある）<br>
    道をふみはずしたり、転んだり、浮き石をつかんだり、強い風の中で手をのばしたりすると、問題が出ます。正しく答えると命拾いします。落石・雪崩・落雷では、かならず問題が出ます。山の形は、登るたびに変わります。<br>
    山小屋：入り口の前で止まると入れます。正しく答えると、食料・お守りなどを1つもらえます。手前の看板に近づくと、山の知識が書いてあります。<br>
    道ばたには、先に滑落した登山者の亡きがらが残っています。そばを通るとお守りを受け取れます。お守りは、まちがい1回の身代わりになります（持てるのは1つまで）。</p>""")
sel=R(sel,"""${esc(m.field)}・${esc(m.nen)}年　""","""${esc(m.field)}・${esc(m.nen)}年　レベル${esc(m.level||3)}（${esc((TUNE.level[m.level||3]||TUNE.level[3]).name)}）　""")
#walk=R(walk,"const mv=Math.abs(s.vxNow||0)/TUNE.speed,air=s.on==='air'||!!s.hang;","const mv=Math.abs(s.vxNow||0)/TUNE.speed,air=s.on==='air'||!!s.chainUp;")
#walk=R(walk,"if(s.hang)tgt=sgn*.15+Math.sin(s.t*6+i*1.7)*.5;","if(s.chainUp)tgt=sgn*.15+Math.sin(s.t*6+i*1.7)*.5;")
#walk=R(walk,"else if(s.hang){sway=Math.sin(s.walk*6)*.08;","else if(s.chainUp){sway=Math.sin(s.walk*6)*.08;")
#walk=R(walk,"  g.translate(50,100+bob);g.rotate(sway);g.translate(-50,-100);","  sway+=(s.lean||0);bob+=(s.crouch||0)*6;\n  g.translate(50,100+bob);g.rotate(sway);g.translate(-50,-100);")
#walk=R(walk,"  g.save();g.translate(x,y);","  g.save();g.translate(x,y);if(s.crouch&&!s.hide)g.scale(1,1-.28*s.crouch);")
#walk=R(walk,"function drawClimber(s,x,y){","function drawClimber(s,x,y){\n  if(rigFront(s,x,y))return;")
loop=R(loop,"if(st==='run'||st==='quiz')step(d);","if(st==='run'||st==='quiz'||st==='event')step(d);")
loop=R(loop,"  if(S){let rest=dt;","  raf=requestAnimationFrame(f);\n  try{if(S){let rest=dt;")
loop=R(loop,"draw();renderToast()}\n  raf=requestAnimationFrame(f)};","draw();renderToast()}}catch(err){showErr(err)}\n  };")
loop=R(loop,"function stopLoop(){","function showErr(err){if(window.__errShown)return;window.__errShown=1;console.error(err);const d=document.createElement('div');d.className='toast';d.style.cssText+='top:auto;bottom:4%;background:#fde8e6;border-color:#b3261e;pointer-events:auto';\n  d.innerHTML='<b>ゲームの中でエラーが起きました。</b><br><span class=\"small\">'+esc(String(err&&err.stack||err).slice(0,300))+'</span>';$('#wrap').appendChild(d)}\nfunction stopLoop(){")
loop=R(loop,"let rest=dt;while(rest>1e-6&&S){","let rest=dt;while(rest>1e-6&&S){if(S.d===0&&S.state==='run')S.axe=0;")
loop=R(loop,"window.YAMA={get S(){return S},K,step,trailY,groundY,offH,hasTrail,setJump(){jumpEdge=1},MOCKOPT};","window.TR=window.YAMA={get S(){return S},get C(){return C},get CH(){return CH},KEY,step,MOCKOPT,TUNE,TT,LEVELS,get LV(){return LV},get wind(){return WIND.v},cmd,keyTarget,pickLimb,canMove,bestMove,ropePull,useItem,setChar,jump(){jumpQ=1},X0,X1,surf,PL,WL,chooseBridge,startTrav,travPress,waterAt,get DRT(){return DRT},RIV};")
keep_mock=R(keep_mock,"avatarImg=c;ok()};","avatarImg=c;BACK=null;ok()};")
import json as _j
_rig=_j.load(open('data/rig.json'))
_s=[{'name':q['name'],'avatar':q['avatar'],'svg':q['avatarSvg'],'rig':q['avatarRig']} for q in _rig['samples']]
_i=keep_mock.index('const SAMPLES=');_k=keep_mock.index('\n',_i)
keep_mock=keep_mock[:_i]+'const SAMPLES='+_j.dumps(_s,ensure_ascii=False)+';'+keep_mock[_k:]
keep_mock=R(keep_mock,"avatar:sm?sm.avatar:{wear:2,pack:1,hat:2,skin:0,face:1,sex:1,eq:{}},avatarSvg:sm?sm.svg:''},","avatar:sm?sm.avatar:{wear:2,pack:1,hat:2,skin:0,face:1,sex:1,eq:{}},avatarSvg:sm?sm.svg:'',avatarRig:sm?sm.rig:null},")
keep_mock=R(keep_mock,"m.push(Object.assign({id:'m'+Date.now().toString(36),at:new Date().toISOString().slice(0,10)},r.mark));","m.push(Object.assign({id:'m'+Date.now().toString(36),at:new Date().toISOString().slice(0,10),avatarSvg:(INIT&&INIT.me.avatarSvg)||''},r.mark));")
# boot: wait for library, make textures
sel=R(sel,"""  R=INIT.rules;await makeAvatar(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar));""","""  R=INIT.rules;await makeAvatar(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar));
  await makeRig(INIT.me.avatarRig);
""")
import re
def fn(src,name):
    m=re.search(r'^(async )?function '+name+r'\(',src,re.M);i=m.start();j=src.index('{',i);d=0
    for k in range(j,len(src)):
        if src[k]=='{':d+=1
        elif src[k]=='}':
            d-=1
            if d==0:return src[i:k+1]
def ln(src,start):
    i=src.index(start);return src[i:src.index('\n',i)]
NP=open('src/n_play.js').read();ND=open('src/n_draw.js').read();NW=open('src/n_world.js').read()
for _a,_b in [
  ("ui.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>startClimb(INIT.mountains[+b.dataset.i]));","ui.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const m=INIT.mountains[+b.dataset.i];askPractice(()=>prepSolo(m))});\n  ui.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const m=INIT.mountains[+b.dataset.v];askPractice(()=>vsLobby(m))});\n  {const pb=$('#prac');if(pb)pb.onclick=startPractice}")]:
  sel=R(sel,_a,_b)
# 試しのページ：#fb=（Firebase のアドレス）と #uid= で、みんなで登るを試す
keep_mock=R(keep_mock,"me:{uid:'test01',","me:{uid:(location.hash.match(/uid=(\\w+)/)||[])[1]||'test01',")
keep_mock=R(keep_mock,"firebase:''}","firebase:decodeURIComponent((location.hash.match(/fb=([^&]+)/)||[])[1]||''),chooseLevel:true,levels:[{level:1,name:'ハイキング',mix:{easy:70,normal:30,hard:0}},{level:2,name:'山歩き',mix:{easy:50,normal:40,hard:10}},{level:3,name:'登山',mix:{easy:30,normal:45,hard:25}},{level:4,name:'険しい山',mix:{easy:15,normal:40,hard:45}},{level:5,name:'吹雪の山',mix:{easy:5,normal:35,hard:60}}]}")
# みんなで登る：助け（選択肢を消す・時間をのばす・命綱）と、結果の送り方
_np=open('src/n_play.js').read()
def _fx(name,pairs):
    s=fn(_np,name)
    for a,b in pairs:
        assert s.count(a)==1,(name,a[:50]);s=s.replace(a,b)
    return s
_ask=_fx('askQuiz',[("${s.charm?'<span class=\"tag\">お守りあり</span>':''}","${s.charm?'<span class=\"tag\">お守りあり</span>':''}${s.rope?'<span class=\"tag rope\">命綱あり</span>':''}"),
  ("（登頂までの時間も減っています）</p></div></div>`;","（登頂までの時間も減っています）</p><p class=\"small vsq\" id=\"qh\"></p></div></div>`;")])
_qt=_fx('quizTick',[("Q.left/R.timeLimit","Q.left/(Q.max||R.timeLimit)")])
_pk=_fx('pick',[("if(!Q||Q.done||S.state!=='quiz')return;","if(!Q||Q.done||S.state!=='quiz')return;if(Q.cut&&Q.cut.includes(c))return;"),
  ("s.log.push({q,c,ok});","s.log.push({q,c,ok});if(VS)vsSend('a',s.qi-1,{ok});"),
  ("const saved=!!s.charm;","const saved=!!s.charm||!!s.rope;")])
_sn=_fx('showNote',[("${saved?'<p><b>お守りが身代わりになりました。</b>このまま登り続けられます。</p>'","${saved?(s.rope?'<p><b>仲間がくれた命綱に助けられました。</b>このまま登り続けられます。</p>':'<p><b>お守りが身代わりになりました。</b>このまま登り続けられます。</p>')"),
  ("if(saved){s.charmUsed++;if(s.charm.id)s.charmFrom.push(s.charm.id);s.charm=null;resolve(true)}","if(saved){if(s.rope)s.rope=false;else{s.charmUsed++;if(s.charm.id)s.charmFrom.push(s.charm.id);s.charm=null}resolve(true)}")])
_su=_fx('summit',[("function summit(){const s=S;","function summit(){const s=S;if(s.practice){toast('登頂しました！',3);practiceDone();return}"),("setTimeout(()=>finish(true,null),1400)","(VS?vsSummit():new Promise(r=>setTimeout(r,1400))).then(()=>finish(true,null))")])
fin=R(fin,"  const s=S;s.state='done';\n","  const s=S;s.state='done';if(VS)VS.stage='done';\n")
fin=fin+'''
// ポイントのうちわけ（ソーシャルトレイルの gameResult が返す detail）。例：（レベル5 ×1.6・今日4回目 ×0.5・物資 +2）
let MOCKN=0;
function ptDetail(d){if(!d||typeof d!=='object')return'';const f=v=>String(Math.round(Number(v)*100)/100),a=[];
  if(d.level!=null)a.push(`レベル${esc(d.level)} ×${f(d.levelRate)}`);if(d.nth!=null)a.push(`今日${esc(d.nth)}回目${Number(d.countRate)!==1?' ×'+f(d.countRate):''}`);if(Number(d.cargoPoints)>0)a.push(`物資 ＋${esc(d.cargoPoints)}`);if(Number(d.findPoints)>0)a.push(`落とし物 ＋${esc(d.findPoints)}`);
  return a.length?`<span class="small">（${a.join('・')}）</span>`:''}'''
fin=R(fin,"mode:'solo',players:1,place:sum?1:0,","mode:VS?'versus':'solo',players:VS?VS.n:1,place:sum?(VS?VS.place||1:1):0,")
fin=R(fin,"helped:0,rescuedBy:0,","helped:s.helped||0,rescuedBy:s.rescued||0,")
fin=R(fin,"${s.charmUsed?'　お守りに助けられた回数 '+s.charmUsed:''}</p>","${s.charmUsed?'　お守りに助けられた回数 '+s.charmUsed:''}${s.cargoN?'　山小屋に届けた物資 '+(s.delivered||0)+'／'+s.cargoN+' 個':''}${s.findsN?'<br>拾った落とし物 '+(s.finds||0)+'／'+s.findsN+' 個'+(s.finds?'（'+esc((C.lost||[]).filter(o=>o.got).map(o=>o.name).join('・'))+'）':''):''}</p>")
# 結果の画面：ソーシャルトレイルが返すポイントのうちわけ（detail）を出す
fin=R(fin,"<p>入ったポイント：${res.points}","<p>入ったポイント：${res.points}${ptDetail(res.detail)}")
keep_mock=R(keep_mock,"return{points:r.summit?10:0,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:1}};","MOCKN=(typeof MOCKN==='number'?MOCKN:0)+1;{const lv=+r.level||3,lr=[.5,.75,1,1.3,1.6][lv-1]||1,cr=MOCKN>3?.5:1;const fp=MOCKN>5?0:(r.finds|0)*1;return{points:(r.summit?Math.round(10*lr*cr):0)+fp,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:Math.max(0,5-MOCKN)},detail:r.summit||fp?{level:lv,levelRate:r.summit?lr:0,nth:MOCKN,countRate:cr,cargoPoints:0,findPoints:fp}:null}}")
fin=R(fin,"roomId:null,","roomId:VS?VS.room:null,level:C?C.lv:null,cargo:s.cargoN||0,delivered:s.delivered||0,finds:s.finds||0,findsMax:s.findsN||0,")
fin=R(fin,"    ${wr.length?`<h3>まちがえた問題と正しい知識</h3>","    ${VS?`<h3>この部屋の結果</h3><div id=\"vsres\">${vsResHtml()}</div>`:''}${s.helped?`<p class=\"small\">仲間を助けた回数：${s.helped}</p>`:''}${s.rescued?`<p class=\"small\">仲間に助けられた回数：${s.rescued}</p>`:''}\n    ${wr.length?`<h3>まちがえた問題と正しい知識</h3>")
fin=R(fin,"$('#again').onclick=()=>{S=null;","$('#again').onclick=()=>{vsQuit();S=null;")
loop=R(loop,"if(st==='run'||st==='quiz'||st==='event')step(d);","if(st==='run'||st==='quiz'||st==='event'||st==='hut')step(d);")
reuse='\n'.join([fn(NP,'phrase'),fn(NP,'toast'),fn(NP,'renderToast'),'let Q=null;',_ask,_qt,_pk,_sn,fn(NP,'askMark'),_su,fin,
  fn(NW,'grayAvatar'),ln(ND,'const BG={'),ln(ND,'const BGL={'),fn(ND,'loadBg')])
import subprocess;subprocess.run(['python3','build.py'],cwd='engine',check=True,stdout=subprocess.DEVNULL)
out='\n'.join(["'use strict';",open('src/n_tune.js').read(),keep_mock,sel,reuse,'const BGINFO='+open('bg/info.json').read()+';',
  open('engine/gen.js').read(),open('engine/core.js').read(),open('engine/river.js').read(),open('engine/lure.js').read(),open('engine/inv.js').read(),open('engine/sound.js').read(),open('engine/engine_draw.js').read(),open('src/t3_main.js').read(),open('src/t3_vs.js').read(),open('src/t3_hut.js').read(),open('src/t3_prep.js').read(),open('engine/input.js').read(),loop])
open('src/main.js','w').write(out)
print('ok')
