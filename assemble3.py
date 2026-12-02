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
"""    <p class="small">← →：歩く　スペース：ジャンプ　Shift（押しながら歩く）：ダッシュ（スタミナが減る）　リュック（I）：道具を出す・しまう（1〜8）　1〜4：答えを選ぶ<br>
    岩壁：光っている手がかりをクリック（タッチ画面ならタップ）すると、手がそこへのびて体を引き上げます。左右の手を交互に。キーは左手（F）・右手（J）。ひびの入った石は浮き石です。<br>
    一枚岩：ロープを手に持って近づくと、ロープを張ります。左手（F）・右手（J）を交互に押して、たぐって登ります。ロープがゆれている間は待ちます。<br>
    道具：アイゼン＝凍った斜面　酸素ボンベ＝空気がうすい所　ピッケル＝雪ですべっても止まれる　ストック＝坂でつかれにくい　ヘッドランプ＝日ぐれ　雨具＝雨や雪で体が冷えない　食料＝座って休む（1回）<br>
    道をふみはずしたり、転んだり、浮き石をつかんだり、強い風の中で手をのばしたりすると、問題が出ます。正しく答えると命拾いします。落石・雪崩・落雷では、かならず問題が出ます。山の形は、登るたびに変わります。<br>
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
loop=R(loop,"window.YAMA={get S(){return S},K,step,trailY,groundY,offH,hasTrail,setJump(){jumpEdge=1},MOCKOPT};","window.TR=window.YAMA={get S(){return S},get C(){return C},get CH(){return CH},KEY,step,MOCKOPT,TUNE,TT,LEVELS,get LV(){return LV},get wind(){return WIND.v},cmd,keyTarget,pickLimb,canMove,bestMove,ropePull,useItem,setChar,jump(){jumpQ=1},X0,X1,surf,PL,WL};")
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
reuse='\n'.join([fn(NP,'phrase'),fn(NP,'toast'),fn(NP,'renderToast'),'let Q=null;',fn(NP,'askQuiz'),fn(NP,'quizTick'),fn(NP,'pick'),fn(NP,'showNote'),fn(NP,'askMark'),fn(NP,'summit'),fin,
  fn(NW,'grayAvatar'),ln(ND,'const BG={'),ln(ND,'const BGL={'),fn(ND,'loadBg')])
import subprocess;subprocess.run(['python3','build.py'],cwd='engine',check=True,stdout=subprocess.DEVNULL)
out='\n'.join(["'use strict';",open('src/n_tune.js').read(),keep_mock,sel,reuse,'const BGINFO='+open('bg/info.json').read()+';',
  open('engine/gen.js').read(),open('engine/core.js').read(),open('engine/engine_draw.js').read(),open('src/t3_main.js').read(),open('engine/input.js').read(),loop])
open('src/main.js','w').write(out)
print('ok')
