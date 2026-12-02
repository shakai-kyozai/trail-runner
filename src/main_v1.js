'use strict';
/* ===== ゲームの中の調整値（教員が変える数値は rules に入れ、ここには入れない） ===== */
const TUNE={
  speed:165, jumpV:-360, grav:950, climbV:120,
  segLen:1700, rise:.24, decay:.12,
  terrain:{grass:{name:'草地',mul:.7,col:'#8fae5b'},brush:{name:'雑木林',mul:.5,col:'#5f8148'},rock:{name:'岩場',mul:.4,col:'#9a948a'}},
  hazards:['落石','強風','くずれる足場','雪の斜面'],
  icons:['旗','星','注意','しずく','矢印','花'],
  noteMin:3, playerW:56, playerH:67,
  walkStyle:'choko'   // 歩き方：'choko'＝体を左右にふって足もとだけ ちょこちょこ／'bura'＝脚だけ ぶらぶら
};

/* ===== ソーシャルトレイルの関数（試作では まねをする仮の関数） ===== */
/* 試しの設定（ソーシャルトレイルにつながっていないときだけ使う） */
const MOCKOPT={sample:0,blood:true,closed:false,teacher:false};
const SAMPLES=[{"name": "A：ヘルメット・男子・何も買っていない", "avatar": {"wear": 2, "pack": 1, "hat": 2, "skin": 0, "face": 1, "sex": 1, "eq": {}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#7a5230\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3b4650\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#e2b934\"/><path d=\"M50 61 v38\" stroke=\"rgba(0,0,0,.22)\" stroke-width=\"1.5\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#e2b934\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#f6d2b3\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M27 31 Q27 40 30 45 L33 32z M73 31 Q73 40 70 45 L67 32z\" fill=\"#3a2a20\"/><path d=\"M24 36 Q24 6 50 6 Q76 6 76 36z\" fill=\"#e2b934\" stroke=\"#1c252c\" stroke-width=\"1.4\"/><path d=\"M25 32 Q50 27 75 32 L76 36 L24 36z\" fill=\"rgba(0,0,0,.28)\"/><rect x=\"47\" y=\"10\" width=\"6\" height=\"11\" rx=\"3\" fill=\"rgba(0,0,0,.45)\"/><rect x=\"36\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(-20 38.5 18.5)\"/><rect x=\"59\" y=\"14\" width=\"5\" height=\"9\" rx=\"2.5\" fill=\"rgba(0,0,0,.4)\" transform=\"rotate(20 61.5 18.5)\"/><path d=\"M28 34 h4 M68 34 h4\" stroke=\"#ffd34a\" stroke-width=\"2.5\"/><circle cx=\"42\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><circle cx=\"58\" cy=\"40\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"57\" cy=\"41\" r=\"1.98\" fill=\"#1c252c\"/><path d=\"M36 33 l10 3 M64 33 l-10 3\" stroke=\"#1c252c\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 51 h10\" stroke=\"#1c252c\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"}, {"name": "B：ニット帽・女子・マウンテンパーカー", "avatar": {"wear": 5, "pack": 2, "hat": 1, "skin": 1, "face": 4, "sex": 2, "eq": {"body": "of_parka"}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#4a6b3a\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a4148\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#4a3424\"/><rect x=\"33\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><rect x=\"50\" y=\"115\" width=\"17\" height=\"2\" rx=\"1\" fill=\"#1c1f23\"/><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\" fill=\"#20262c\"/><clipPath id=\"stc1\"><path d=\"M28 62 Q50 55 72 62 L74 101 Q50 105 26 101z\"/></clipPath><g clip-path=\"url(#stc1)\"><path d=\"M20 50 H80 V76 L20 84z\" fill=\"#2b3e66\"/><path d=\"M20 84 L80 76\" stroke=\"#f2c230\" stroke-width=\"1.8\"/><path d=\"M50 58 V103\" stroke=\"#f2c230\" stroke-width=\"1.5\"/><path d=\"M56 69 L67 67\" stroke=\"#20262c\" stroke-width=\"1.6\"/><path d=\"M33 75 L36.5 69 L38 71.5 L40 68 L43 75z\" fill=\"#fff\"/></g><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#2b3e66\"/><rect x=\"20.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"/><rect x=\"70.5\" y=\"87\" width=\"9\" height=\"3\" rx=\"1.5\" fill=\"#20262c\"/><path d=\"M23 40 Q22 12 50 11 Q78 12 77 40 Q79 58 68 64 L32 64 Q21 58 23 40z\" fill=\"#3a2a20\"/><path d=\"M26 60 Q24 46 34 43 L66 43 Q76 46 74 60 Q50 72 26 60z\" fill=\"#20262c\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#e5b48a\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M26 30 Q27 44 31 51 L35 31z M74 30 Q73 44 69 51 L65 31z\" fill=\"#3a2a20\"/><path d=\"M36 35 l-2 -2 M64 35 l2 -2\" stroke=\"#1c252c\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 35 Q22 7 50 7 Q78 7 78 35z\" fill=\"#4a6b3a\"/><rect x=\"20\" y=\"28\" width=\"60\" height=\"10\" rx=\"4\" fill=\"#2b3e66\"/><circle cx=\"50\" cy=\"5\" r=\"6\" fill=\"#2b3e66\"/><circle cx=\"42\" cy=\"39\" r=\"5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"40\" r=\"2.2\" fill=\"#1c252c\"/><path d=\"M53 40 q5 -5 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M43 49 q7 7 14 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>"}, {"name": "C：バケットハット・えらばない・アンデスのポンチョ", "avatar": {"wear": 0, "pack": 3, "hat": 0, "skin": 2, "face": 8, "sex": 0, "eq": {"head": "bucket", "body": "y2_poncho"}}, "svg": "<g><ellipse cx=\"50\" cy=\"117\" rx=\"30\" ry=\"3.5\" fill=\"rgba(0,0,0,.14)\"/><rect x=\"22\" y=\"58\" width=\"56\" height=\"34\" rx=\"8\" fill=\"#9e3a2e\"/><path d=\"M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z\" fill=\"#3a3f45\"/><rect x=\"33\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><rect x=\"50\" y=\"110\" width=\"17\" height=\"7\" rx=\"3\" fill=\"#5a3b25\"/><path d=\"M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z\" fill=\"#3a2f5a\"/><circle cx=\"25\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><circle cx=\"75\" cy=\"84\" r=\"6.5\" fill=\"#c0392b\"/><clipPath id=\"stc2\"><path d=\"M21 61 Q50 53 79 61 L87 101 Q50 109 13 101z\"/></clipPath><g clip-path=\"url(#stc2)\"><rect x=\"8\" y=\"53\" width=\"84\" height=\"7\" fill=\"#c0392b\"/><rect x=\"8\" y=\"60\" width=\"84\" height=\"7\" fill=\"#e3812f\"/><rect x=\"8\" y=\"67\" width=\"84\" height=\"7\" fill=\"#f2c230\"/><rect x=\"8\" y=\"74\" width=\"84\" height=\"7\" fill=\"#2e8b7a\"/><rect x=\"8\" y=\"81\" width=\"84\" height=\"7\" fill=\"#6a3fa0\"/><rect x=\"8\" y=\"88\" width=\"84\" height=\"7\" fill=\"#c0392b\"/><rect x=\"8\" y=\"95\" width=\"84\" height=\"7\" fill=\"#2f6f99\"/><rect x=\"8\" y=\"102\" width=\"84\" height=\"7\" fill=\"#e3812f\"/><path d=\"M10 66 L13 68.4 L16 68.4 L19 68.4 L22 68.4 L25 68.4 L28 68.4 L31 68.4 L34 68.4 L37 68.4 L40 68.4 L43 68.4 L46 68.4 L49 68.4 L52 68.4 L55 68.4 L58 68.4 L61 68.4 L64 68.4 L67 68.4 L70 68.4 L73 68.4 L76 68.4 L79 68.4 L82 68.4 L85 68.4 L88 68.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"/><path d=\"M10 87 L13 89.4 L16 89.4 L19 89.4 L22 89.4 L25 89.4 L28 89.4 L31 89.4 L34 89.4 L37 89.4 L40 89.4 L43 89.4 L46 89.4 L49 89.4 L52 89.4 L55 89.4 L58 89.4 L61 89.4 L64 89.4 L67 89.4 L70 89.4 L73 89.4 L76 89.4 L79 89.4 L82 89.4 L85 89.4 L88 89.4\" stroke=\"#fff\" stroke-width=\"1\" fill=\"none\"/></g><path d=\"M15 101.63111760409058 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M18 102.51205259313367 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M21 103.31409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M24 104.03725346968591 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M27 104.68151935719503 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M30 105.24689554419284 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M33 105.73338203067932 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M36 106.1409788166545 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M39 106.46968590211833 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M42 106.71950328707085 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M45 106.89043097151205 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M48 106.98246895544193 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M51 106.99561723886049 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M54 106.92987582176771 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M57 106.78524470416362 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M60 106.56172388604821 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M63 106.25931336742147 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M66 105.87801314828342 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M69 105.41782322863403 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M72 104.87874360847334 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M75 104.26077428780131 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M78 103.56391526661797 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M81 102.7881665449233 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M84 101.9335281227173 v3.5\" stroke=\"#f2c230\" stroke-width=\"1.3\"/><path d=\"M44 57 Q50 64 56 57\" fill=\"#3a2f5a\"/><circle cx=\"50\" cy=\"38\" r=\"23\" fill=\"#c48b5f\"/><circle cx=\"37\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><circle cx=\"63\" cy=\"47\" r=\"3.5\" fill=\"#f19c8b\" opacity=\".55\"/><path d=\"M37 40 q5 -6 10 0 M53 40 q5 -6 10 0\" stroke=\"#1c252c\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M42 47 h16 q0 9 -8 9 q-8 0 -8 -9z\" fill=\"#1c252c\"/><path d=\"M45 52 q5 3 10 0 q-1 3 -5 3 q-4 0 -5 -3z\" fill=\"#e66a6a\"/><path d=\"M28 31 Q29 9 50 9 Q71 9 72 31z\" fill=\"#23272c\"/><path d=\"M26 30 Q50 26 74 30 L79 38 Q50 32 21 38z\" fill=\"#2e3338\"/><path d=\"M29 26 Q50 22 71 26\" stroke=\"#4a5058\" stroke-width=\".8\" stroke-dasharray=\"1.5 1.5\" fill=\"none\"/><path d=\"M45.5 20.7 L48.65 15.3 L50 17.55 L51.8 14.4 L54.5 20.7z\" fill=\"#e9ecee\"/></g>"}];
const MOCK={
  gameInit(){const sm=SAMPLES[MOCKOPT.sample]||null;return{
    me:{uid:'test01',label:MOCKOPT.teacher?'先生（ためし）':'8年A組の登山者',rank:'中堅',title:'岩場の案内人',teacher:MOCKOPT.teacher,
        avatar:sm?sm.avatar:{wear:2,pack:1,hat:2,skin:0,face:1,sex:1,eq:{}},avatarSvg:sm?sm.svg:''},
    open:MOCKOPT.teacher?{ok:true,msg:'先生は時間にかかわらず試せます（記録とポイントは残りません）。'}:{ok:!MOCKOPT.closed,msg:'今は授業の時間なので遊べません。15時30分から遊べます。'},
    mountains:[
      {unitId:'8歴05',name:'欧米諸国における近代化',field:'歴史',nen:'8',questions:10,best:{summit:false,at:'',plays:0}},
      {unitId:'8歴04',name:'江戸時代の発展と変化（試し）',field:'歴史',nen:'8',questions:10,best:{summit:true,at:'2026-11-20',plays:3}}
    ],
    rules:{timeLimit:20,questionsPerClimb:8,maxPlayers:4,climbLimit:240,helpPlus:10,charms:3,marksShow:15,marksScope:'学年',blood:MOCKOPT.blood,firebase:''},
    phrases:[
      {id:'p01',kind:'応援',text:'ここまで来れば、頂上は近いです。'},{id:'p02',kind:'応援',text:'落ち着いて問題を読めば、越えられます。'},
      {id:'p03',kind:'応援',text:'この先に登る人の健闘を祈ります。'},{id:'p04',kind:'応援',text:'ここを越えたら、ぜひ頂上まで。'},
      {id:'p05',kind:'無念',text:'ここで滑落しました。次は越えます。'},{id:'p06',kind:'無念',text:'時間が足りませんでした。'},
      {id:'p07',kind:'無念',text:'あと少しでした。'},{id:'p08',kind:'無念',text:'覚えなおして、また来ます。'},
      {id:'p09',kind:'注意',text:'この先、落石に注意してください。'},{id:'p10',kind:'注意',text:'ここの問題は、年代に気をつけてください。'},
      {id:'p11',kind:'注意',text:'人物の取りちがえに注意してください。'},{id:'p12',kind:'注意',text:'足場がくずれやすい場所です。'}
    ],
    dayLeft:{points:2}
  }},
  gameQuestions(unitId,n){
    if(MOCKOPT.closed&&!MOCKOPT.teacher)return{closed:true,msg:'今は授業の時間なので遊べません。15時30分から遊べます。'};
    if(!n)return[];
    const pool=QBANK.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    return pool.slice(0,n).sort((a,b)=>a.level-b.level);
  },
  gameMarks(unitId){let m=[];try{m=JSON.parse(localStorage.getItem('yama_marks_'+unitId)||'[]')}catch(e){}return m.reverse().slice(0,15)},
  gameResult(r){
    if(r.mark){try{const k='yama_marks_'+r.unitId;const m=JSON.parse(localStorage.getItem(k)||'[]');m.push(Object.assign({id:'m'+Date.now().toString(36),at:new Date().toISOString().slice(0,10)},r.mark));localStorage.setItem(k,JSON.stringify(m.slice(-30)))}catch(e){}}
    if(MOCKOPT.teacher)return{points:0,newAch:[],best:{summit:!!r.summit},test:true};
    return{points:r.summit?10:0,newAch:r.summit?['初登頂']:[],best:{summit:r.summit},dayLeft:{points:1}};
  }
};
const LIVE=!!(window.google&&google.script&&google.script.run);
function call(fn,...a){
  if(LIVE){
    return new Promise((ok,ng)=>google.script.run.withSuccessHandler(ok).withFailureHandler(ng)[fn](...a));
  }
  return new Promise(ok=>setTimeout(()=>ok(MOCK[fn](...a)),120));
}

/* 仮の問題（記憶から書いたもの。正式な問題はソーシャルトレイルの問題集から出す） */
const QBANK=[
 {id:'T01',level:1,text:'権利の章典が出された国はどこですか。',choices:['フランス','イギリス','アメリカ','ドイツ'],answer:1,note:'名誉革命のあと、1689年にイギリスで出され、議会が国王の権力を制限しました。'},
 {id:'T02',level:1,text:'産業革命が最初に始まった国はどこですか。',choices:['イギリス','フランス','アメリカ','ロシア'],answer:0,note:'18世紀後半のイギリスで、綿織物の工業から機械化が始まりました。'},
 {id:'T03',level:1,text:'蒸気機関を改良し、工場の動力として広めた人物はだれですか。',choices:['エジソン','ワット','ニュートン','ダーウィン'],answer:1,note:'ワットが改良した蒸気機関が、工場や鉄道・蒸気船の動力になりました。'},
 {id:'T04',level:2,text:'1688年、イギリスの議会が国王を追放し、新しい国王を迎えたできごとを何といいますか。',choices:['ピューリタン革命','名誉革命','フランス革命','産業革命'],answer:1,note:'血を流さずに国王が替わったので名誉革命とよばれます。翌年、権利の章典が出されました。'},
 {id:'T05',level:2,text:'『法の精神』を書き、三権分立を説いた人物はだれですか。',choices:['ロック','ルソー','モンテスキュー','ナポレオン'],answer:2,note:'モンテスキューは、立法・行政・司法の三つの権力を分けることを説きました。'},
 {id:'T06',level:2,text:'『社会契約論』を書き、人民主権を説いた人物はだれですか。',choices:['ルソー','ロック','モンテスキュー','リンカン'],answer:0,note:'ルソーは、国の主権は人民にあると説き、フランス革命に影響をあたえました。'},
 {id:'T07',level:2,text:'南北戦争の中で奴隷解放宣言を出したアメリカの大統領はだれですか。',choices:['ワシントン','リンカン','ジェファーソン','ルーズベルト'],answer:1,note:'リンカンは1863年に奴隷解放宣言を出し、北部が南北戦争に勝ちました。'},
 {id:'T08',level:3,text:'アメリカの独立宣言が出された年はいつですか。',choices:['1689年','1776年','1789年','1861年'],answer:1,note:'1776年、イギリスの植民地だった13の州が独立宣言を出しました。1789年はフランス革命が始まった年です。'},
 {id:'T09',level:3,text:'フランス革命の中で出された、人は生まれながらに自由で平等であるとうたった宣言を何といいますか。',choices:['権利の章典','独立宣言','人権宣言','奴隷解放宣言'],answer:2,note:'1789年、フランス革命が始まった年に人権宣言が出されました。'},
 {id:'T10',level:3,text:'プロイセンの首相として、ドイツの統一を進めた人物はだれですか。',choices:['ナポレオン','ビスマルク','クロムウェル','ルイ16世'],answer:1,note:'ビスマルクは軍備を強める政策で戦争に勝ち、1871年にドイツ帝国が成立しました。'}
];


/* avatarSvg が空のとき：avatar の数字から代わりの姿を描く */
function avatarFromNums(a){
  a=a||{};const pick=(arr,i)=>arr[Math.abs(Math.floor(Number(i)||0))%arr.length];
  const wear=pick(['#c0392b','#2c6383','#e2b934','#4a6b3a','#6a3fa0','#2b3e66','#9e3a2e','#20262c'],a.wear),
        pack=pick(['#7a5230','#4a6b3a','#9e3a2e','#2f5d50'],a.pack),skin=pick(['#f6d2b3','#e5b48a','#c48b5f','#8d5a3b'],a.skin),
        hat=pick(['#23272c','#4a6b3a','#e2b934','#2b3e66'],a.hat);
  return `<ellipse cx="50" cy="117" rx="30" ry="3.5" fill="rgba(0,0,0,.14)"/><rect x="22" y="58" width="56" height="34" rx="8" fill="${pack}"/>
<path d="M37 97 h11 v14 h-11z M52 97 h11 v14 h-11z" fill="#3b4650"/><rect x="33" y="110" width="17" height="7" rx="3" fill="#5a3b25"/><rect x="50" y="110" width="17" height="7" rx="3" fill="#5a3b25"/>
<path d="M30 62 Q50 56 70 62 L72 99 Q50 103 28 99z" fill="${wear}"/><circle cx="25" cy="84" r="6.5" fill="${wear}"/><circle cx="75" cy="84" r="6.5" fill="${wear}"/>
<circle cx="50" cy="38" r="23" fill="${skin}"/><path d="M24 36 Q24 6 50 6 Q76 6 76 36z" fill="${hat}" stroke="#1c252c" stroke-width="1.4"/>
<circle cx="42" cy="40" r="4.5" fill="#fff"/><circle cx="43" cy="41" r="2" fill="#1c252c"/><circle cx="58" cy="40" r="4.5" fill="#fff"/><circle cx="57" cy="41" r="2" fill="#1c252c"/>
<path d="M45 51 h10" stroke="#1c252c" stroke-width="2.4" stroke-linecap="round"/>`;
}
/* 滑落のときに切り分ける範囲（仕様書の図より：x,y,w,h） */
const PARTS=[[17,0,67,63],[19,57,63,42],[13,74,20,22],[67,74,20,22],[28,96,44,24]];

/* ===== 共通 ===== */
const $=s=>document.querySelector(s);const ui=$('#ui');const cv=$('#cv');const g=cv.getContext('2d');
const VW=960,VH=540;
function rng(seed){let h=1779033703^seed.length;for(const c of seed){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}
  return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function iconSvg(i,sz=34){
  const c='#222';const P=[
    `<line x1="10" y1="4" x2="10" y2="30" stroke="${c}" stroke-width="2.5"/><path d="M11 5 L28 10 L11 16 Z" fill="#c8541e" stroke="${c}"/>`,
    `<path d="M17 3 L21 13 L32 13 L23 20 L26 31 L17 24 L8 31 L11 20 L2 13 L13 13 Z" fill="#f2c230" stroke="${c}"/>`,
    `<path d="M17 3 L32 30 L2 30 Z" fill="#f2c230" stroke="${c}" stroke-width="1.5"/><rect x="15.5" y="12" width="3" height="10" fill="${c}"/><rect x="15.5" y="24" width="3" height="3" fill="${c}"/>`,
    `<path d="M17 3 C24 14 28 18 28 23 A11 9 0 0 1 6 23 C6 18 10 14 17 3 Z" fill="#6fa8dc" stroke="${c}"/>`,
    `<path d="M17 2 L31 17 L22 17 L22 32 L12 32 L12 17 L3 17 Z" fill="#7cbf6a" stroke="${c}"/>`,
    `<circle cx="17" cy="9" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="9" cy="17" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="25" cy="17" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="17" cy="24" r="6" fill="#e9a0b5" stroke="${c}"/><circle cx="17" cy="17" r="4" fill="#f2c230"/>`];
  return `<svg viewBox="0 0 34 34" width="${sz}" height="${sz}" aria-hidden="true">${P[i]||''}</svg>`}
const ICONIMG=[];function loadIcons(){for(let i=0;i<6;i++){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34">${iconSvg(i).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`);ICONIMG[i]=im}}
loadIcons();

/* ===== 状態 ===== */
let INIT=null,R=null,S=null;   // INIT=gameInit の値、R=rules、S=1回の登山
let avatarImg=null,partImgs=[],walkImgs=null;
function makeAvatar(svg){return new Promise(ok=>{
  const im=new Image();im.onload=()=>{
    const c=document.createElement('canvas');c.width=200;c.height=240;const x=c.getContext('2d');x.drawImage(im,0,0,200,240);
    partImgs=PARTS.map(([px,py,pw,ph],k)=>{const p=document.createElement('canvas');p.width=pw*2;p.height=ph*2;const q=p.getContext('2d');q.drawImage(c,px*2,py*2,pw*2,ph*2,0,0,pw*2,ph*2);
      if(k===1){[PARTS[2],PARTS[3]].forEach(([ax,ay,aw,ah])=>q.clearRect((ax-px)*2,(ay-py)*2,aw*2,ah*2))}
      if(k===0)q.clearRect(0,(57-py)*2,pw*2,12);
      return{c:p,x:px,y:py,w:pw,h:ph,k}});
    // 歩くときに動かす部品：上半身（脚を消したもの）と、左右の脚
    const up=document.createElement('canvas');up.width=200;up.height=240;const u=up.getContext('2d');u.drawImage(c,0,0);u.clearRect(54,206,92,34);
    const leg=(lx)=>{const p=document.createElement('canvas');p.width=44;p.height=48;p.getContext('2d').drawImage(c,lx*2,96*2,44,48,0,0,44,48);return p};
    walkImgs={up,legL:leg(28),legR:leg(50)};
    avatarImg=c;ok()};
  im.onerror=()=>ok();
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" width="200" height="240">${svg}</svg>`);
})}

/* ===== 山をつくる（単元IDから、いつも同じ形） ===== */
function buildMountain(unitId,nHaz){
  const rnd=rng(unitId),L=TUNE.segLen,N=nHaz,C=4;          // C=1マスの幅(px)
  const len=L*N+500,n=Math.ceil(len/C)+1;
  const G=new Float32Array(n),H=new Float32Array(n),gap=new Uint8Array(n),ter=new Uint8Array(n);
  const steps=[],gaps=[],haz=[];const idxOf=x=>Math.min(n-1,Math.floor(x/C));
  let y=0;for(let i=0;i<n;i++){y-=TUNE.rise*C*(0.8+0.4*Math.sin(i*C/700+rnd()*0.02));G[i]=y+12*Math.sin(i*C/230)}
  for(let k=0;k<N;k++){
    const a=200+k*L;haz.push(a+L-40);
    const st=[a+120+rnd()*120,a+450+rnd()*150];if(rnd()<.5)st.pop();
    st.forEach(sx=>steps.push({x:sx,h:80+rnd()*14}));
    let tt=['grass','brush','rock'];
    for(let z=a;z<a+L;z+=420){const t=tt[Math.floor(rnd()*3)];for(let i=Math.floor(z/C);i<Math.min(n,Math.floor((z+420)/C));i++)ter[i]=['grass','brush','rock'].indexOf(t)}
  }
  let h=0,si=0;steps.sort((p,q)=>p.x-q.x);
  for(let i=0;i<n;i++){h=Math.max(0,h-TUNE.decay*C);while(si<steps.length&&steps[si].x<=i*C){h+=steps[si].h;si++}H[i]=h}
  haz.forEach(hx=>{for(let i=Math.max(0,idxOf(hx-900));i<=idxOf(hx);i++)H[i]=Math.min(H[i],Math.max(0,(hx-i*C)*0.2))});
  // 段のすぐ前は、つかまる場所（鎖）にする。すき間は、トレイルが高いところに置く
  for(let k=0;k<N;k++){
    const a=200+k*L;let x=a+260;
    while(x<a+L-260){
      x+=150+rnd()*260;const i=Math.floor(x/C);
      if(H[i]>45&&!steps.some(s=>Math.abs(s.x-x)<110)){const w=46+rnd()*22;gaps.push({x,w,seg:k});for(let j=i;j<Math.floor((x+w)/C);j++)gap[j]=1;x+=w}
    }
  }
  return{C,n,len,G,H,gap,ter,steps,gaps,haz,summit:200+N*L+120};
}
const M=()=>S.mt;
function idx(x){return Math.max(0,Math.min(M().n-1,Math.floor(x/M().C)))}
function groundY(x){return M().G[idx(x)]}
function trailY(x){const i=idx(x);return M().G[i]-M().H[i]}
function hasTrail(x){return !M().gap[idx(x)]}
function offH(x){return M().H[idx(x)]}

/* ===== 亡きがら（お守り）を置く ===== */
function placeRemains(marks){
  const mt=M(),list=[];const used={};
  const near=(x)=>{let b=null,bd=1e9;for(const gp of mt.gaps){if(gp.x>x)continue;const d=x-gp.x;const u=used[gp.x]||0;if(d+u*400<bd){bd=d+u*400;b=gp}}return b||mt.gaps[0]};
  marks.forEach(m=>{const gp=near(m.x-60);used[gp.x]=(used[gp.x]||0)+1;list.push({x:gp.x+gp.w/2+(used[gp.x]-1)*26,mark:m,taken:false})});
  const need=Math.max(0,(R.charms||0)-list.length);
  const segs=[1,3,5,2,6,4];
  for(let i=0;i<need;i++){const k=segs[i%segs.length]%mt.haz.length;const gs=mt.gaps.filter(q=>q.seg===k&&!used[q.x]);const gp=gs[Math.floor(gs.length/2)]||mt.gaps[i];used[gp.x]=1;
    list.push({x:gp.x+gp.w/2,mark:{id:null,icon:-1,phraseId:null,hazard:''},taken:false})}
  return list;
}

/* ===== 画面：山を選ぶ ===== */
async function boot(){
  ui.innerHTML=`<div class="ov"><div class="card"><p>読みこんでいます…</p></div></div>`;
  try{INIT=await call('gameInit')}catch(e){ui.innerHTML=`<div class="ov"><div class="card"><h2>山の入口を開けませんでした</h2><p>${esc(e&&e.message||e)}</p><p>ソーシャルトレイルの画面にもどって、もう一度「山に挑む」を押してください。</p></div></div>`;return}
  R=INIT.rules;await makeAvatar(INIT.me.avatarSvg||avatarFromNums(INIT.me.avatar));
  showSelect();
}
function showSelect(){
  stopLoop();drawBackdrop();
  const o=INIT.open||{ok:true};
  ui.innerHTML=`<div class="ov"><div class="card">
    <h1>山に挑む</h1>
    ${INIT.me.teacher?'<p class="small"><b>先生のためしです。</b>記録とポイントは残りません。</p>':''}
    <p>授業で終えた単元が山になっています。危険に出会ったら、その単元の問題に答えて乗りこえます。まちがえると滑落します。</p>
    ${o.ok?'':`<div class="note"><b>${esc(o.msg)}</b></div>`}
    ${INIT.mountains.length?'':`<div class="note"><b>いま登れる山はありません。</b><br>山になるのは、単元の最後の授業が始まった単元と、自分が登頂した単元です。その単元の問題を先生が確かめ終わると、ここに山が出ます。</div>`}<div class="mt">${INIT.mountains.map((m,i)=>`<div class="m"><div class="n"><b>${esc(m.name)}</b><br><small>${esc(m.field)}・${esc(m.nen)}年　${m.best&&m.best.summit?'登頂ずみ（'+esc(m.best.at)+'）':'まだ登頂していません'}${m.best&&m.best.plays?'　挑んだ回数 '+m.best.plays+'回':''}</small></div>
      <button class="main" data-i="${i}" ${o.ok?'':'disabled'}>一人で登る</button><button data-v="${i}" ${o.ok&&R.firebase?'':'disabled'}>みんなで登る</button></div>`).join('')}</div>
    <div class="row"><button id="prac">練習の山（操作をためす・2分ほど）</button><span class="small">${(()=>{try{return localStorage.getItem('trailPracticed')}catch(e){return 1}})()?'問題は出ません。記録も残りません。':'はじめての人は、ここから始めます。問題は出ません。'}</span></div>${R.firebase?'':'<div class="row"><span class="small">「みんなで登る」（2〜4人の対戦）は、ソーシャルトレイルの設定に Firebase のアドレスが入ると使えます。</span></div>'}
    <h3>操作</h3>
    <p class="small">← →：移動　スペース または ↑：ジャンプ　↑を押し続ける：鎖や岩の段につかまって登る　1〜4：答えを選ぶ<br>
    登頂までの時間は、問題に答えている間も減ります。トレイルから落ちると、草地・雑木林・岩場を通るので遅くなります。<br>
    トレイルの下には、先に滑落した登山者の亡きがらが残っています。そこまで下りるとお守りを受け取れます。お守りは、まちがい1回の身代わりになります（持てるのは1つまで）。</p>
    <p class="small" style="opacity:.75">標識の絵記号：game-icons.net（CC BY 3.0）、Material Design Icons（Apache License 2.0）</p>
    ${LIVE?'':`<h3>試作の切りかえ（ソーシャルトレイルにつながっていないときだけ出ます）</h3>
    <div class="row small">姿：${SAMPLES.map((x,i)=>`<button data-sm="${i}" class="${MOCKOPT.sample===i?'main':''}">${'ABC'[i]}</button>`).join('')}<button data-sm="9" class="${MOCKOPT.sample===9?'main':''}">数字から</button>
    　血の表現：<button data-bl="1" class="${MOCKOPT.blood?'main':''}">あり</button><button data-bl="0" class="${MOCKOPT.blood?'':'main'}">なし</button>
    　歩き方：<button data-ws="choko" class="${TUNE.walkStyle==='choko'?'main':''}">ちょこちょこ</button><button data-ws="bura" class="${TUNE.walkStyle==='bura'?'main':''}">ぶらぶら</button>
    　<button data-cl>${MOCKOPT.closed?'遊べない時間（ためし中）':'遊べない時間をためす'}</button><button data-te>${MOCKOPT.teacher?'先生として（ためし中）':'先生として開く'}</button></div>`}
  </div></div>`;
  ui.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>startClimb(INIT.mountains[+b.dataset.i]));
  ui.querySelectorAll('[data-sm]').forEach(b=>b.onclick=()=>{MOCKOPT.sample=+b.dataset.sm;boot()});
  ui.querySelectorAll('[data-bl]').forEach(b=>b.onclick=()=>{MOCKOPT.blood=b.dataset.bl==='1';boot()});
  ui.querySelectorAll('[data-ws]').forEach(b=>b.onclick=()=>{TUNE.walkStyle=b.dataset.ws;showSelect()});
  const cl=ui.querySelector('[data-cl]');if(cl)cl.onclick=()=>{MOCKOPT.closed=!MOCKOPT.closed;boot()};
  const te=ui.querySelector('[data-te]');if(te)te.onclick=()=>{MOCKOPT.teacher=!MOCKOPT.teacher;boot()};
}

/* ===== 1回の登山 ===== */
async function startClimb(mtn){
  ui.innerHTML=`<div class="ov"><div class="card"><p>${esc(mtn.name)}の問題を用意しています…</p></div></div>`;
  let qs,marks;
  try{[qs,marks]=await Promise.all([call('gameQuestions',mtn.unitId,R.questionsPerClimb),call('gameMarks',mtn.unitId).catch(()=>[])])}
  catch(e){ui.innerHTML=`<div class="ov"><div class="card"><h2>山に入れませんでした</h2><p>${esc(e&&e.message||e)}</p><button class="main" id="bk">山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  if(qs&&qs.closed){INIT.open={ok:false,msg:qs.msg};showSelect();return}
  if(!qs||!qs.length){ui.innerHTML=`<div class="ov"><div class="card"><h2>この山の問題がまだありません</h2><button class="main" id="bk">山を選ぶ画面にもどる</button></div></div>`;$('#bk').onclick=showSelect;return}
  S={mtn,qs,mt:buildMountain(mtn.unitId,qs.length),x:60,y:0,vy:0,on:'trail',climb:false,face:1,walk:0,
     t:0,limit:R.climbLimit,hi:0,state:'run',charm:null,charmUsed:0,charmFrom:[],answered:0,correct:0,wrong:[],log:[],
     parts:[],toast:null,startAt:performance.now()};
  S.y=trailY(S.x);S.rem=placeRemains(marks);
  ui.innerHTML='';showPads();startLoop();
}

/* ===== 入力 ===== */
const K={L:0,R:0,J:0};let jumpEdge=0;
const KEYMAP={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'J',KeyW:'J',Space:'J'};
addEventListener('keydown',e=>{
  if(S&&S.state==='quiz'&&/^Digit[1-4]$/.test(e.code)){pick(+e.code.slice(5)-1);return}
  const k=KEYMAP[e.code];if(k){if(k==='J'&&!K.J)jumpEdge=1;K[k]=1;if(S&&S.state==='run')e.preventDefault()}});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k)K[k]=0});
document.querySelectorAll('.pad button').forEach(b=>{
  const k=b.dataset.k;
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(k==='J'&&!K.J)jumpEdge=1;K[k]=1;b.setPointerCapture(e.pointerId)});
  ['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>K[k]=0));
});
function showPads(){const t=matchMedia('(pointer:coarse)').matches||/pad/.test(location.hash);$('#padL').hidden=$('#padR').hidden=!t}
function hidePads(){$('#padL').hidden=$('#padR').hidden=true}

/* ===== 動き ===== */
function step(dt){
  const s=S;s.t+=dt;
  if(s.t>=s.limit){s.t=s.limit;fall('time');return}
  if(s.state!=='run')return;
  const bot=window.__bot&&window.__bot(s);const k=bot||K;let je=bot?bot.je:jumpEdge;jumpEdge=0;
  const onTrail=s.on==='trail',offT=s.on==='ground'&&offH(s.x)>3;
  const mul=offT?TUNE.terrain[['grass','brush','rock'][M().ter[idx(s.x)]]].mul:1;
  let vx=(k.R?1:0)-(k.L?1:0);if(vx)s.face=vx;vx*=TUNE.speed*mul;
  // 段（壁）：前が高すぎるときは、上キーを押し続けてつかまって登る
  if(s.hang){
    if(k.L&&!k.J){s.y=s.hang.bot;s.hang=null;s.climb=false}
    else{s.climb=!!k.J;if(k.J||s.y-s.hang.top<16){s.y-=TUNE.climbV*dt;if(s.y<=s.hang.top){s.y=s.hang.top;s.x=s.hang.x+12;s.hang=null;s.climb=false;s.on='trail'}}
      s.vy=0;return afterMove(dt,0)}
  }
  s.climb=false;
  if(s.on==='trail'&&vx>0){
    const ty=trailY(s.x+8);
    if(hasTrail(s.x+8)&&ty<s.y-14){vx=0;if(k.J){s.hang={top:ty,bot:s.y,x:s.x+8};s.climb=true;return afterMove(dt,0)}}
  }
  if(je&&s.on!=='air'){s.vy=TUNE.jumpV;s.on='air'}
  let nx=Math.max(20,s.x+vx*dt);
  if(s.on==='air'){
    s.vy+=TUNE.grav*dt;let ny=s.y+s.vy*dt;
    // 空中で段の壁にぶつかる
    if(vx>0&&hasTrail(nx)&&trailY(nx)<ny-14&&trailY(nx)>s.y-200&&s.y>trailY(nx)+2&&s.y<=trailY(s.x)+2){nx=s.x}
    const ty=trailY(nx),gy=groundY(nx);
    if(s.vy>=0&&hasTrail(nx)&&s.y<=ty+2&&ny>=ty){ny=ty;s.vy=0;s.on='trail'}
    else if(ny>=gy){ny=gy;s.vy=0;s.on=offH(nx)>3?'ground':'trail'}
    s.x=nx;s.y=ny;
  }else if(s.on==='trail'){
    if(!hasTrail(nx)){s.x=nx;s.on='air';s.vy=0}
    else{const ty=trailY(nx);if(ty<s.y-14){/*壁*/}else{s.x=nx;s.y=ty}}
  }else{ // 斜面
    s.x=nx;s.y=groundY(nx);if(offH(nx)<=3)s.on='trail';
  }
  afterMove(dt,vx);
}
function afterMove(dt,vx){
  const s=S;if(vx)s.walk+=dt*Math.abs(vx)/40;s.vxNow=vx;legTick(dt);
  if(s.x>=M().summit){summit();return}
  // 亡きがら
  for(const r of s.rem){if(!r.taken&&s.on!=='trail'&&Math.abs(s.x-r.x)<24&&Math.abs(s.y-groundY(r.x))<30){
    if(s.charm){if(!r.warned){r.warned=1;toast('お守りはもう持っています（持てるのは1つまで）。')}}
    else{r.taken=true;s.charm=r.mark;const ph=phrase(r.mark.phraseId);
      toast(r.mark.id?`お守りを受け取りました。<br>「${esc(ph||'')}」${r.mark.hazard?'<br><span class="small">（'+esc(r.mark.hazard)+'で滑落した登山者）</span>':''}`:'名前のわからない登山者の亡きがらから、お守りを受け取りました。',3.2)}
  }}
  // 危険
  if(s.hi<M().haz.length&&s.x>=M().haz[s.hi]-6){s.x=M().haz[s.hi]-6;s.y=trailY(s.x);s.on='trail';askQuiz()}
}
function phrase(id){const p=(INIT.phrases||[]).find(p=>p.id===id);return p?p.text:''}
function toast(html,sec=2.4){S.toast={html,until:S.t+sec};renderToast()}
function renderToast(){let el=$('#toast');const t=S&&S.toast;
  if(!t||S.t>t.until){if(el)el.remove();return}
  if(!el){el=document.createElement('div');el.id='toast';el.className='toast';$('#wrap').appendChild(el)}
  if(el._h!==t.html){el.innerHTML=t.html;el._h=t.html}}

/* ===== 4択 ===== */
let Q=null;
function askQuiz(){
  const s=S;s.state='quiz';const q=s.qs[s.hi];Q={q,left:R.timeLimit,done:false};
  ui.innerHTML=`<div class="ov"><div class="card">
    <div class="row"><span class="tag">危険 ${s.hi+1}／${s.qs.length}</span><b>${esc(TUNE.hazards[s.hi%4])}</b>${s.charm?'<span class="tag">お守りあり</span>':''}</div>
    <div class="bar"><i id="qb" style="width:100%"></i></div>
    <p class="q">${esc(q.text)}</p>
    <div class="ch">${q.choices.map((c,i)=>`<button data-c="${i}">${i+1}．${esc(c)}</button>`).join('')}</div>
    <p class="small" id="ql">残り ${R.timeLimit} 秒（登頂までの時間も減っています）</p></div></div>`;
  ui.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>pick(+b.dataset.c));
}
function quizTick(dt){
  if(!Q||Q.done)return;Q.left-=dt;
  const b=$('#qb');if(b)b.style.width=Math.max(0,Q.left/R.timeLimit*100)+'%';
  const l=$('#ql');if(l)l.textContent=`残り ${Math.max(0,Math.ceil(Q.left))} 秒（登頂までの時間も減っています）`;
  if(Q.left<=0)pick(-1);
}
function pick(c){
  if(!Q||Q.done||S.state!=='quiz')return;Q.done=true;const s=S,q=Q.q,ok=c===q.answer;
  s.answered++;if(ok)s.correct++;else s.wrong.push(q.id);s.log.push({q,c,ok});
  ui.querySelectorAll('[data-c]').forEach(b=>{const i=+b.dataset.c;b.disabled=true;if(i===q.answer)b.classList.add('ok');else if(i===c)b.classList.add('ng')});
  if(ok){toast('正解です。危険を乗りこえました。',1.2);setTimeout(()=>{ui.innerHTML='';s.hi++;s.state='run';Q=null},650);return}
  const saved=!!s.charm;
  setTimeout(()=>showNote(q,c,saved),500);
}
function showNote(q,c,saved){
  const s=S;s.state='note';let wait=TUNE.noteMin;
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>${c<0?'時間切れです':'まちがいです'}</h2>
    <p>正しい答えは「${esc(q.choices[q.answer])}」です。</p>
    <div class="note">${esc(q.note)}</div>
    ${saved?'<p><b>お守りが身代わりになりました。</b>このまま登り続けられます。</p>':'<p><b>足をすべらせました。</b></p>'}
    <button class="main" id="nb" disabled>読みました（${wait}）</button></div></div>`;
  const b=$('#nb');const iv=setInterval(()=>{wait--;if(wait>0)b.textContent=`読みました（${wait}）`;else{clearInterval(iv);b.textContent='読みました';b.disabled=false}},1000);
  b.onclick=()=>{ui.innerHTML='';Q=null;
    if(saved){s.charmUsed++;if(s.charm.id)s.charmFrom.push(s.charm.id);s.charm=null;s.hi++;s.state='run'}
    else{s.qTimeout=c<0;fall('wrong')}};
}

/* ===== 滑落 ===== */
function fall(by){
  const s=S;if(s.state==='fall'||s.state==='done')return;s.state='fall';s.fellBy=by;s.fellX=s.x;hidePads();
  if(Q){Q.done=true;Q=null}ui.innerHTML='';
  const px=s.x,py=s.y,sc=TUNE.playerW/100;
  s.parts=partImgs.map((p,i)=>({img:p.c,w:p.w*sc,h:p.h*sc,x:px-TUNE.playerW/2+(p.x+p.w/2)*sc,y:py-TUNE.playerH+(p.y+p.h/2)*sc,
    vx:-60-Math.random()*160+(i===0?-40:0),vy:-260-Math.random()*200,a:0,va:(Math.random()-.5)*14,rest:0,k:p.k}));
  s.fallT=0;s.drops=[];s.splats=[];
  // 血の表現（rules.blood）。出さないときは、土ぼこりにする
  const blood=!!R.blood,n=blood?34:22;
  const joints=[[0,-38],[ -14,-22],[14,-22],[0,-6]];
  for(let i=0;i<n;i++){const j=joints[i%joints.length];
    s.drops.push({x:px+j[0]*sc*2.2,y:py-TUNE.playerH*.5+j[1]*.4,vx:(Math.random()-.5)*320-40,vy:-120-Math.random()*300,r:blood?1.8+Math.random()*2.6:3+Math.random()*4,
      c:blood?(Math.random()<.5?'#b3121b':'#8e0d14'):'rgba(150,135,115,.75)',life:blood?9:1.4+Math.random()*.8,blood})}
}
function fallTick(dt){
  const s=S;s.fallT+=dt;
  for(const p of s.parts){if(p.rest>1)continue;p.vy+=TUNE.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
    const gy=groundY(p.x)-p.h/2;if(p.y>gy){p.y=gy;p.vy*=-.35;p.vx*=.6;p.va*=.6;if(Math.abs(p.vy)<40){p.vy=0;p.rest+=dt*3}}}
  for(const d of s.drops){if(d.dead)continue;d.life-=dt;if(!d.blood){d.x+=d.vx*dt*.5;d.y+=d.vy*dt*.4;d.vy+=200*dt;d.r+=dt*6;if(d.life<=0)d.dead=1;continue}
    d.vy+=TUNE.grav*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const gy=groundY(d.x);if(d.y>=gy){d.dead=1;if(s.splats.length<60)s.splats.push({x:d.x,y:gy,r:d.r*(1.3+Math.random()),c:d.c})}}
  if(s.fallT>2.6&&!s.markAsked){s.markAsked=1;askMark()}
}
function askMark(){
  const s=S;let ic=0,ph=null;
  const kinds=['応援','無念','注意'];
  ui.innerHTML=`<div class="ov"><div class="card">
    <h2>${s.fellBy==='time'?'登頂までの時間が切れました':'滑落しました'}</h2>
    <p>この地点に標識を立てます。あとから同じ山を登る人の画面に出ます。名前は出ません。標識のそばに残るあなたの亡きがらは、あとから来た人のお守りになります。</p>
    <h3>アイコンを1つ選んでください</h3>
    <div class="ic">${TUNE.icons.map((n,i)=>`<button data-ic="${i}" class="${i===0?'on':''}" title="${n}" aria-label="${n}">${iconSvg(i)}</button>`).join('')}</div>
    <h3>文を1つ選んでください</h3>
    ${kinds.map(k=>`<p class="small">${k}</p><div class="ph">${INIT.phrases.filter(p=>p.kind===k).map(p=>`<button data-ph="${p.id}">${esc(p.text)}</button>`).join('')}</div>`).join('')}
    <p class="row" style="margin-top:12px"><button class="main" id="mk" disabled>標識を立てる</button></p></div></div>`;
  ui.querySelectorAll('[data-ic]').forEach(b=>b.onclick=()=>{ic=+b.dataset.ic;ui.querySelectorAll('[data-ic]').forEach(x=>x.classList.toggle('on',x===b))});
  ui.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>{ph=b.dataset.ph;ui.querySelectorAll('[data-ph]').forEach(x=>x.classList.toggle('on',x===b));$('#mk').disabled=false});
  $('#mk').onclick=()=>finish(false,{x:Math.round(s.fellX),icon:ic,phraseId:ph,hazard:s.fellBy==='time'?'':TUNE.hazards[s.hi%TUNE.hazards.length]});
}
function summit(){const s=S;s.state='done';hidePads();toast('登頂しました！',3);setTimeout(()=>finish(true,null),1400)}

/* ===== 結果 ===== */
async function finish(sum,mark){
  const s=S;s.state='done';
  const r={unitId:s.mtn.unitId,mode:'solo',players:1,place:sum?1:0,summit:sum,fell:!sum,fellBy:sum?null:s.fellBy,
    answered:s.answered,correct:s.correct,helped:0,rescuedBy:0,wrong:s.wrong,seconds:Math.round(s.t),roomId:null,
    charmUsed:s.charmUsed,mark};
  if(!sum&&!mark)delete r.mark;
  ui.innerHTML=`<div class="ov"><div class="card"><p>記録しています…</p></div></div>`;
  let res,err='';
    try{res=await call('gameResult',r)}catch(e){err=String(e&&e.message||e);res={points:0,newAch:[]}}
  window.__last={r,res,err};
  const wr=s.log.filter(l=>!l.ok);
  ui.innerHTML=`<div class="ov"><div class="card">
    <h1>${sum?'登頂しました':'滑落しました'}</h1>
    <p>${esc(s.mtn.name)}　答えた問題 ${s.answered} 問（正しく答えた問題 ${s.correct} 問）　かかった時間 ${Math.floor(s.t/60)}分${Math.round(s.t%60)}秒${s.charmUsed?'　お守りに助けられた回数 '+s.charmUsed:''}</p>
    ${err?`<p class="small">記録できませんでした：${esc(err)}</p>`:INIT.me.teacher||res.test?'<p class="small">先生のためしなので、記録とポイントは残りません。</p>':`<p>入ったポイント：${res.points}${res.newAch&&res.newAch.length?'　新しい実績：'+res.newAch.map(esc).join('、'):''}${res.dayLeft?'　（今日、ポイントが入る登山はあと '+res.dayLeft.points+' 回です）':''}</p>`}
    ${wr.length?`<h3>まちがえた問題と正しい知識</h3><table class="res">${wr.map(l=>`<tr><td>${esc(l.q.text)}<br><b>答え：${esc(l.q.choices[l.q.answer])}</b></td><td>${esc(l.q.note)}</td></tr>`).join('')}</table>`:''}
    <p class="row" style="margin-top:12px"><button class="main" id="again">山を選ぶ画面にもどる</button></p></div></div>`;
  $('#again').onclick=()=>{S=null;if(res.best&&res.best.summit){const m=INIT.mountains.find(m=>m.unitId===r.unitId);if(m){m.best=m.best||{};m.best.summit=true;m.best.at=m.best.at||new Date().toISOString().slice(0,10)}}showSelect()};
}

/* ===== 歩く姿 ===== */
// 脚の角度（ぶらぶら）を、ばねとおもりのように動かす
function legTick(dt){
  const s=S;if(!s.leg)s.leg={a:[0,0],v:[0,0],pv:0};const L=s.leg;
  const mv=Math.abs(s.vxNow||0)/TUNE.speed,air=s.on==='air'||!!s.hang;
  const acc=((s.vxNow||0)-L.pv)/Math.max(dt,1e-3);L.pv=s.vxNow||0;
  for(let i=0;i<2;i++){
    const sgn=i?1:-1;
    let tgt=air?sgn*.35+Math.sin(s.t*9+i*2)*.5:mv>0.05?Math.sin(s.walk*1.7+i*Math.PI)*.75*Math.min(1,mv*1.3):0;
    if(s.hang)tgt=sgn*.15+Math.sin(s.t*6+i*1.7)*.5;
    L.v[i]+=(-(L.a[i]-tgt)*90-L.v[i]*6-acc*.004+(air?(s.vy||0)*.0:0))*dt;
    L.v[i]+=(Math.random()-.5)*(air?6:1.5)*dt*10;
    L.a[i]+=L.v[i]*dt;L.a[i]=Math.max(-1.3,Math.min(1.3,L.a[i]));
  }
}
function drawClimber(s,x,y){
  const sc=TUNE.playerW/100;
  if(!walkImgs){if(avatarImg)g.drawImage(avatarImg,x-TUNE.playerW/2,y-TUNE.playerH,TUNE.playerW,TUNE.playerH);return}
  const mv=Math.min(1,Math.abs(s.vxNow||0)/TUNE.speed),air=s.on==='air',ph=s.walk*1.7;
  g.save();g.translate(x,y);g.scale(TUNE.playerH/120,TUNE.playerH/120);g.translate(-50,-120);
  // 影
  g.fillStyle='rgba(0,0,0,.16)';g.beginPath();g.ellipse(50,118,26,3,0,0,7);g.fill();
  let sway=0,bob=0,lift=[0,0];
  if(TUNE.walkStyle==='choko'){
    // 体を左右にふりながら、足もとだけ ちょこちょこ動かす
    if(mv>0.05&&!air){sway=Math.sin(ph)*.17;lift=[Math.max(0,Math.sin(ph))*8,Math.max(0,-Math.sin(ph))*8];bob=-Math.abs(Math.sin(ph))*3}
    else if(air){sway=Math.sin(s.t*14)*.05;lift=[4,4]}
    else if(s.hang){sway=Math.sin(s.walk*6)*.08;lift=[Math.max(0,Math.sin(s.walk*6))*7,Math.max(0,-Math.sin(s.walk*6))*7]}
    g.drawImage(walkImgs.legL,28,96-lift[0],22,24);g.drawImage(walkImgs.legR,50,96-lift[1],22,24);
  }else{
    // 脚だけ ぶらぶら（腰を軸にして回す）
    const L=s.leg||{a:[0,0]};
    sway=(s.vxNow||0)/TUNE.speed*.06+(air?Math.sin(s.t*7)*.04:0);bob=mv>0.05&&!air?-Math.abs(Math.sin(ph))*2:0;
    [[walkImgs.legL,39,28],[walkImgs.legR,61,50]].forEach(([im,px,lx],i)=>{g.save();g.translate(px,99+bob);g.rotate(L.a[i]);g.drawImage(im,lx-px,-3,22,24);g.restore()});
  }
  g.translate(50,100+bob);g.rotate(sway);g.translate(-50,-100);
  g.drawImage(walkImgs.up,0,0,100,120);
  g.restore();
}

/* ===== 描画 ===== */
function drawBackdrop(){const gr=g.createLinearGradient(0,0,0,VH);gr.addColorStop(0,'#7fb0d6');gr.addColorStop(1,'#d9e8f0');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  g.fillStyle='#b5c9d6';g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=40)g.lineTo(x,330-90*Math.sin(x/170)-40*Math.sin(x/53));g.lineTo(VW,VH);g.fill()}
let cam={x:0,y:0};
function draw(){
  const s=S,mt=M();
  cam.x+=((s.x-VW*.36)-cam.x)*.15;cam.y+=((s.y-VH*.58)-cam.y)*.12;
  const cx=cam.x,cy=cam.y;
  // 空と遠くの山
  const gr=g.createLinearGradient(0,0,0,VH);const hgt=Math.min(1,s.x/mt.summit);gr.addColorStop(0,`hsl(205,${45+hgt*10}%,${62-hgt*12}%)`);gr.addColorStop(1,'#dde9f0');g.fillStyle=gr;g.fillRect(0,0,VW,VH);
  g.fillStyle='#b9cad6';g.beginPath();g.moveTo(0,VH);for(let x=0;x<=VW;x+=30){const wx=x+cx*.15;g.lineTo(x,300-80*Math.sin(wx/260)-35*Math.sin(wx/77)-cy*.05+60)}g.lineTo(VW,VH);g.fill();
  const i0=idx(cx-20),i1=idx(cx+VW+20);
  // 斜面（地面）
  for(let i=i0;i<i1;i++){const x=i*mt.C-cx;g.fillStyle=TUNE.terrain[['grass','brush','rock'][mt.ter[i]]].col;const y=mt.G[i]-cy;g.fillRect(x,y,mt.C+1,VH-y+10)}
  g.fillStyle='#0000001a';for(let i=i0;i<i1;i++){if(mt.ter[i]===1&&i%9===0){const x=i*mt.C-cx,y=mt.G[i]-cy;g.fillStyle='#3f5e30';g.beginPath();g.moveTo(x,y-26);g.lineTo(x-9,y+2);g.lineTo(x+9,y+2);g.fill()}
    if(mt.ter[i]===2&&i%7===0){const x=i*mt.C-cx,y=mt.G[i]-cy;g.fillStyle='#7d776e';g.beginPath();g.ellipse(x,y,9,6,0,0,7);g.fill()}}
  // 崖とトレイル
  for(let i=i0;i<i1;i++){if(mt.gap[i]||mt.H[i]<1)continue;const x=i*mt.C-cx,ty=mt.G[i]-mt.H[i]-cy,gy=mt.G[i]-cy;g.fillStyle='#6d6559';g.fillRect(x,ty,mt.C+1,gy-ty)}
  for(let i=i0;i<i1;i++){if(mt.gap[i])continue;const x=i*mt.C-cx,ty=mt.G[i]-mt.H[i]-cy;g.fillStyle='#a5773f';g.fillRect(x,ty-2,mt.C+1,7);g.fillStyle='#e7d3a6';g.fillRect(x,ty-3,mt.C+1,2)}
  // 鎖
  g.strokeStyle='#333';g.lineWidth=2;for(const st of mt.steps){const x=st.x-cx;if(x<-20||x>VW+20)continue;const top=trailY(st.x+6)-cy,bot=trailY(st.x-6)-cy;g.setLineDash([4,3]);g.beginPath();g.moveTo(x-3,top);g.lineTo(x-3,bot);g.stroke();g.setLineDash([])}
  // 亡きがらと標識
  for(const r of s.rem){const x=r.x-cx;if(x<-60||x>VW+60)continue;const y=groundY(r.x)-cy;
    if(R.blood&&r.mark.id){g.fillStyle='rgba(120,10,16,.55)';g.beginPath();g.ellipse(x+4,y+1,22,4,0,0,7);g.fill()}
    g.fillStyle='#4a4f55';g.fillRect(x-4,y-46,3,46);
    g.fillStyle='#fbfaf6';g.strokeStyle='#333';g.lineWidth=1.5;g.fillRect(x-17,y-66,34,24);g.strokeRect(x-17,y-66,34,24);
    if(r.mark.icon>=0&&ICONIMG[r.mark.icon].complete)g.drawImage(ICONIMG[r.mark.icon],x-11,y-65,22,22);else{g.fillStyle='#333';g.font='bold 14px "BIZ UDPGothic",sans-serif';g.textAlign='center';g.fillText('？',x,y-48)}
    // はじけたブロックのパーツ
    const cs=['#8a8f96','#a9adb3','#767b82'];for(let j=0;j<4;j++){g.fillStyle=cs[j%3];g.save();g.translate(x+10+j*7-14,y-5-(j%2)*3);g.rotate(j*.6);g.fillRect(-5,-4,10,8);g.restore()}
    if(!r.taken){const b=Math.sin(performance.now()/300)*3;g.fillStyle='#f2c230';g.strokeStyle='#7a5a00';g.beginPath();g.arc(x+20,y-24+b,7,0,7);g.fill();g.stroke()}
    if(Math.abs(s.x-r.x)<160&&r.mark.phraseId){g.font='14px "BIZ UDPGothic",sans-serif';const t=phrase(r.mark.phraseId);const w=g.measureText(t).width+14;g.fillStyle='#fbfaf6e6';g.fillRect(x-w/2,y-94,w,22);g.strokeStyle='#333';g.strokeRect(x-w/2,y-94,w,22);g.fillStyle='#222';g.textAlign='center';g.fillText(t,x,y-78)}
  }
  // 危険と頂上
  mt.haz.forEach((hx,k)=>{const x=hx-cx;if(x<-80||x>VW+80)return;const y=trailY(hx)-cy;
    g.fillStyle=k<s.hi?'#7a9a6a':'#c8541e';g.beginPath();g.moveTo(x+10,y-60);g.lineTo(x+34,y-52);g.lineTo(x+10,y-44);g.fill();g.fillStyle='#333';g.fillRect(x+8,y-62,3,62);
    g.font='bold 14px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillStyle='#222';g.fillText(`${k+1} ${TUNE.hazards[k%4]}`,x+14,y-66);
    if(k>=s.hi){drawHazard(k%4,x,y)}});
  {const x=mt.summit-cx,y=trailY(mt.summit)-cy;g.fillStyle='#333';g.fillRect(x,y-90,4,90);g.fillStyle='#d23';g.fillRect(x+4,y-90,40,26);g.font='bold 16px "BIZ UDPGothic",sans-serif';g.fillStyle='#222';g.textAlign='center';g.fillText('頂上',x+24,y-98)}
  // 登山者
  if(s.state!=='fall'&&s.state!=='done'||(s.state==='done'&&!s.fellBy)){
    if(s.climb)s.walk+=.05;
    drawClimber(s,s.x-cx,s.y-cy);
  }
  if(s.splats)for(const d of s.splats){g.fillStyle=d.c;g.beginPath();g.ellipse(d.x-cx,d.y-cy,d.r*1.6,d.r*.55,0,0,7);g.fill()}
  if(s.parts.length){const RIM={0:[0,.5,.55],1:[0,-.5,.5],2:[.5,0,.35],3:[-.5,0,.35],4:[0,-.5,.5]};
    for(const p of s.parts){g.save();g.translate(p.x-cx,p.y-cy);g.rotate(p.a);g.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);
      if(R.blood&&RIM[p.k]){const [ox,oy,rw]=RIM[p.k];g.fillStyle='#a3101a';g.beginPath();
        if(ox)g.ellipse(ox*p.w,0,2.2,p.h*rw,0,0,7);else g.ellipse(0,oy*p.h,p.w*rw,2.2,0,0,7);g.fill()}
      g.restore()}}
  if(s.drops)for(const d of s.drops){if(d.dead)continue;g.fillStyle=d.c;g.globalAlpha=d.blood?1:Math.max(0,d.life/1.4);g.beginPath();g.arc(d.x-cx,d.y-cy,d.r,0,7);g.fill();g.globalAlpha=1}
  drawHud();
}
function drawHazard(t,x,y){
  const tm=performance.now()/1000;
  if(t===0){g.fillStyle='#7d776e';for(let j=0;j<3;j++){g.beginPath();g.arc(x+40+j*14,y-110-((tm*40+j*30)%40),6+j,0,7);g.fill()}}
  else if(t===1){g.strokeStyle='#ffffffcc';g.lineWidth=2;for(let j=0;j<4;j++){const o=(tm*120+j*40)%120;g.beginPath();g.moveTo(x+60-o,y-30-j*12);g.lineTo(x+30-o,y-30-j*12);g.stroke()}}
  else if(t===2){g.strokeStyle='#222';g.lineWidth=1.5;g.beginPath();g.moveTo(x+18,y+1);g.lineTo(x+26,y+6);g.lineTo(x+22,y+12);g.moveTo(x+40,y+1);g.lineTo(x+36,y+8);g.stroke()}
  else{g.fillStyle='#f4f7fa';g.beginPath();g.moveTo(x-10,y+2);g.lineTo(x+70,y-18);g.lineTo(x+70,y+8);g.fill()}
}
function drawHud(){
  const s=S,left=Math.max(0,s.limit-s.t);
  g.fillStyle='#fbfaf6e6';g.fillRect(10,10,360,40);g.strokeStyle='#333';g.lineWidth=1.5;g.strokeRect(10,10,360,40);
  g.font='bold 20px "BIZ UDPGothic",sans-serif';g.textAlign='left';g.fillStyle=left<30?'#b3261e':'#222';
  g.fillText(`のこり ${Math.floor(left/60)}:${String(Math.floor(left%60)).padStart(2,'0')}`,22,37);
  g.fillStyle='#222';g.fillText(`危険 ${Math.min(s.hi+1,s.qs.length)}／${s.qs.length}`,160,37);
  if(s.charm){g.fillStyle='#f2c230';g.strokeStyle='#7a5a00';g.beginPath();g.arc(300,30,9,0,7);g.fill();g.stroke();g.fillStyle='#222';g.font='15px "BIZ UDPGothic",sans-serif';g.fillText('お守り',314,36)}
  if(s.on==='ground'&&offH(s.x)>3&&s.state==='run'){const t=TUNE.terrain[['grass','brush','rock'][M().ter[idx(s.x)]]];
    g.fillStyle='#fbfaf6e6';g.fillRect(10,56,300,30);g.strokeRect(10,56,300,30);g.fillStyle='#222';g.font='16px "BIZ UDPGothic",sans-serif';g.fillText(`トレイルの外：${t.name}（速さ ${Math.round(t.mul*10)}割）`,20,77)}
  // 高さの目盛り
  const hx=VW-26,top=70,bot=VH-70;g.fillStyle='#fbfaf6cc';g.fillRect(hx-8,top-6,16,bot-top+12);g.strokeStyle='#333';g.strokeRect(hx-8,top-6,16,bot-top+12);
  M().haz.forEach((h,k)=>{const yy=bot-(h/M().summit)*(bot-top);g.fillStyle=k<s.hi?'#7a9a6a':'#c8541e';g.fillRect(hx-6,yy-1,12,3)});
  const py=bot-(Math.min(s.x,M().summit)/M().summit)*(bot-top);g.fillStyle='#222';g.beginPath();g.arc(hx,py,6,0,7);g.fill();
}

/* ===== くり返し ===== */
let raf=0,last=0;
function startLoop(){stopLoop();last=performance.now();const f=now=>{const dt=Math.min(.05,(now-last)/1000)*(window.__speed||1);last=now;
  if(S){let rest=dt;while(rest>1e-6&&S){const d=Math.min(rest,1/60);rest-=d;const st=S.state;if(st==='run'||st==='quiz')step(d);if(S.state==='quiz')quizTick(d);if(S.state==='fall')fallTick(d)}draw();renderToast()}
  raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
function stopLoop(){cancelAnimationFrame(raf);const t=$('#toast');if(t)t.remove()}
window.YAMA={get S(){return S},K,step,trailY,groundY,offH,hasTrail,setJump(){jumpEdge=1},MOCKOPT};
boot();