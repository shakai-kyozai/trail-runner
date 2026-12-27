L=open('src/main_v1.js').read().split('\n')
seg=lambda a,b:'\n'.join(L[a-1:b])
keep_mock=seg(13,125); loop=seg(510,len(L))
# 起動（gameInit を呼んで、山を選ぶ画面を出す）。画面そのものは src/t4_ui.js
sel=seg(172,207);sel=sel[:sel.index('function showSelect(')]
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
#walk=R(walk,"const mv=Math.abs(s.vxNow||0)/TUNE.speed,air=s.on==='air'||!!s.hang;","const mv=Math.abs(s.vxNow||0)/TUNE.speed,air=s.on==='air'||!!s.chainUp;")
#walk=R(walk,"if(s.hang)tgt=sgn*.15+Math.sin(s.t*6+i*1.7)*.5;","if(s.chainUp)tgt=sgn*.15+Math.sin(s.t*6+i*1.7)*.5;")
#walk=R(walk,"else if(s.hang){sway=Math.sin(s.walk*6)*.08;","else if(s.chainUp){sway=Math.sin(s.walk*6)*.08;")
#walk=R(walk,"  g.translate(50,100+bob);g.rotate(sway);g.translate(-50,-100);","  sway+=(s.lean||0);bob+=(s.crouch||0)*6;\n  g.translate(50,100+bob);g.rotate(sway);g.translate(-50,-100);")
#walk=R(walk,"  g.save();g.translate(x,y);","  g.save();g.translate(x,y);if(s.crouch&&!s.hide)g.scale(1,1-.28*s.crouch);")
#walk=R(walk,"function drawClimber(s,x,y){","function drawClimber(s,x,y){\n  if(rigFront(s,x,y))return;")
loop=R(loop,"if(st==='run'||st==='quiz')step(d);","if(st==='run'||st==='quiz'||st==='event')step(d);")
loop=R(loop,"  if(S){let rest=dt;","  raf=requestAnimationFrame(f);\n  try{stageMeasure(now);if(S){let rest=dt;")
loop=R(loop,"draw();renderToast()}\n  raf=requestAnimationFrame(f)};","draw();padTick();figTick(now);renderToast()}}catch(err){showErr(err)}\n  };")
loop=R(loop,"function stopLoop(){","function showErr(err){if(window.__errShown)return;window.__errShown=1;console.error(err);const d=document.createElement('div');d.className='toast';d.style.cssText+='top:auto;bottom:4%;background:#fde8e6;border-color:#b3261e;pointer-events:auto';\n  d.innerHTML='<b>ゲームの中でエラーが起きました。</b><br><span class=\"small\">'+esc(String(err&&err.stack||err).slice(0,300))+'</span>';$('#lay').appendChild(d)}\nfunction stopLoop(){")
loop=R(loop,"let rest=dt;while(rest>1e-6&&S){","let rest=dt;while(rest>1e-6&&S){if(S.d===0&&S.state==='run')S.axe=0;")
loop=R(loop,"window.YAMA={get S(){return S},K,step,trailY,groundY,offH,hasTrail,setJump(){jumpEdge=1},MOCKOPT};","window.TR=window.YAMA={get S(){return S},get NV(){return NV},get T(){return T},get C(){return C},get CH(){return CH},KEY,step,MOCKOPT,TUNE,TT,LEVELS,get LV(){return LV},get wind(){return WIND.v},get PLN(){return PLN},cmd,keyTarget,pickLimb,canMove,bestMove,alpGrip,ropePull,useItem,setChar,jump(){jumpQ=1},X0,X1,surf,PL,WL,chooseBridge,startTrav,travPress,waterAt,get DRT(){return DRT},RIV};")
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
# 試しのページ：#fb=（Firebase のアドレス）と #uid= で、みんなで登るを試す
keep_mock=R(keep_mock,"me:{uid:'test01',","me:{uid:(location.hash.match(/uid=(\\w+)/)||[])[1]||'test01',")
keep_mock=R(keep_mock,"firebase:''}","firebase:decodeURIComponent((location.hash.match(/fb=([^&]+)/)||[])[1]||''),chooseLevel:true,levels:[{level:1,name:'ハイキング',mix:{easy:70,normal:30,hard:0}},{level:2,name:'山歩き',mix:{easy:50,normal:40,hard:10}},{level:3,name:'登山',mix:{easy:30,normal:45,hard:25}},{level:4,name:'険しい山',mix:{easy:15,normal:40,hard:45}},{level:5,name:'吹雪の山',mix:{easy:5,normal:35,hard:60}}]}")
fin='''
// ポイントのうちわけ（ソーシャルトレイルの gameResult が返す detail）。例：（レベル5 ×1.6・今日4回目 ×0.5・物資 +2）
let MOCKN=0;
function ptDetail(d){if(!d||typeof d!=='object')return'';const f=v=>String(Math.round(Number(v)*100)/100),a=[];
  if(d.level!=null)a.push(`レベル${esc(d.level)} ×${f(d.levelRate)}`);if(d.nth!=null)a.push(`今日${esc(d.nth)}回目${Number(d.countRate)!==1?' ×'+f(d.countRate):''}`);if(Number(d.cargoPoints)>0)a.push(`物資 ＋${esc(d.cargoPoints)}`);if(Number(d.findPoints)>0)a.push(`落とし物 ＋${esc(d.findPoints)}`);
  return a.length?`<span class="small">（${a.join('・')}）</span>`:''}'''
keep_mock=R(keep_mock,"return{points:r.summit?10:0,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:1}};","MOCKN=(typeof MOCKN==='number'?MOCKN:0)+1;{const lv=+r.level||3,lr=[.5,.75,1,1.3,1.6][lv-1]||1,cr=MOCKN>3?.5:1;const fp=MOCKN>5?0:(r.finds|0)*1;return{points:(r.summit?Math.round(10*lr*cr):0)+fp,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:Math.max(0,5-MOCKN)},detail:r.summit||fp?{level:lv,levelRate:r.summit?lr:0,nth:MOCKN,countRate:cr,cargoPoints:0,findPoints:fp}:null}}")
loop=R(loop,"if(st==='run'||st==='quiz'||st==='event')step(d);","if(st==='done'){T+=d;fxTick(d)}else if(!S.paused||VS){if(st==='run'||st==='quiz'||st==='event'||st==='hut')step(d)}")
reuse='\n'.join([fn(NP,'phrase'),R(fn(NP,'toast'),"S.toast={html,","S.toast={html:tchTx(html),"),R(R(R(fn(NP,'renderToast'),"$('#wrap').appendChild(el)","$('#lay').appendChild(el)"),"el.className='toast'","el.className='toast'+(S.practice?' prt':'')"),"S.state==='quiz'||S.state==='note'","S.state==='quiz'||S.state==='note'||S.state==='hut'||S.state==='hutres'||S.paused||(S.state==='done'&&ui.firstElementChild)"),fin,
  fn(NW,'grayAvatar'),ln(ND,'const BG={'),ln(ND,'const BGL={'),fn(ND,'loadBg')])
import subprocess;subprocess.run(['python3','build.py'],cwd='engine',check=True,stdout=subprocess.DEVNULL)
out='\n'.join(["'use strict';",open('src/n_tune.js').read(),keep_mock,sel,reuse,'const BGINFO='+open('bg/info.json').read()+';',
  open('engine/wdem.js').read(),open('engine/wdata.js').read(),open('engine/wland.js').read(),open('engine/gen.js').read(),open('engine/world.js').read(),open('engine/env.js').read(),open('engine/core.js').read(),open('engine/alp.js').read(),open('engine/river.js').read(),open('engine/lure.js').read(),open('engine/inv.js').read(),open('engine/sound.js').read(),open('engine/body.js').read(),open('engine/flat.js').read(),open('engine/nvbg.js').read(),open('engine/hud.js').read(),open('engine/dhud.js').read(),open('engine/alpart.js').read(),open('engine/veg.js').read(),open('engine/engine_draw.js').read(),open('src/t3_main.js').read(),open('src/t3_vs.js').read(),open('src/t3_hut.js').read(),open('src/t3_prep.js').read(),open('src/t4_stage.js').read(),open('src/t4_ui.js').read(),open('src/t5_map.js').read(),open('src/t5_view.js').read(),open('src/t5_log.js').read(),open('src/t5_plan.js').read(),open('src/t5_camp.js').read(),open('src/t5_title.js').read(),open('engine/input.js').read(),loop])
open('src/main.js','w').write(out)
print('ok')
