// アジア州：マレーシアの油やし農園と熱帯林
export default {
 id:'as-malaysia',area:'アジア州',name:'マレーシア・油やしの農園',mapTitle:'油やし農園の丘（架空の地図）',
 intro:['マレーシアでは、植民地の時代に開かれたプランテーションで、天然ゴムや油やしが作られてきました。油やしの実からとれるパーム油は、食用油やせっけんなどの原料になります。',
  '熱帯林を切り開いた丘に、油やしが規則正しく植えられています。実は重く、とったらすぐに工場へ運ぶ必要があります。'],
 arrive:'農園の入り口に着きました。M キーで紙の地図を開き、搾油工場の場所をたしかめましょう。',
 biome:'rainforest',elev:50,contour:2,seed:71,treeMul:.8,
 terrain:{base:6,amp:12,scale:.007,detail:2.5,rough:.35,peaks:[{x:-160,z:-150,h:30,r:90},{x:140,z:-140,h:26,r:80},{x:160,z:120,h:22,r:80}]},
 rivers:[{name:'茶色い川',pts:[[-250,40],[-140,60],[-40,30],[40,70],[140,40],[250,60]],width:12,depth:1.8,valley:5,valleyW:34}],
 roads:[
  {id:'A',name:'州の道路',kind:'asphalt',pts:[[-30,248],[-20,160],[0,100],[-10,20],[10,-80],[0,-160],[20,-248]]},
  {id:'B',name:'西の農園の道',kind:'dirt',pts:[[0,100],[-80,110],[-150,130],[-200,90],[-190,-30],[-130,-90]],bridgeLimit:15,bridgeStyle:'wood'},
  {id:'C',name:'東の農園の道',kind:'dirt',pts:[[10,-80],[80,-60],[150,-40],[190,40],[150,160]],ford:'ford'},
  {id:'D',name:'工場への道',kind:'gravel',pts:[[0,-160],[-60,-180],[-130,-190]]},
  {id:'T1',name:'北の林道',kind:'trail',ford:'ford',pts:[[-128,-188],[-116,-188],[-100,-180],[-88,-168],[-88,-120],[-112,-96],[-128,-88]]},
  {id:'T2',name:'南の林道',kind:'trail',ford:'ford',pts:[[152,160],[148,164],[108,168],[104,172],[100,168],[92,168],[80,180],[72,180],[48,204],[-28,212]]},
  {id:'T3',name:'北の林道2',kind:'trail',ford:'ford',pts:[[-128,-88],[-100,-88],[-36,-152],[-36,-168],[-32,-172]]},
  {id:'T4',name:'北の林道3',kind:'trail',ford:'ford',pts:[[-128,-88],[-88,-88],[-84,-84],[-68,-84],[-64,-80],[-32,-80],[-16,-64],[8,-64],[16,-56],[36,-52],[44,-44],[72,-44],[80,-52],[88,-52],[92,-56]]}],
 blocks:[{x:-35,z:105}],
 places:[
  {id:'mill',name:'搾油工場',x:-145,z:-205,type:'factory',n:0,landmarks:[{type:'factory',dx:10,dz:-14},{type:'tanks',dx:-30,dz:-6,n:2}]},
  {id:'west',name:'西の農園',x:-210,z:100,type:'farm',style:'stilt',n:5},
  {id:'east',name:'東の農園',x:160,z:175,type:'farm',style:'stilt',n:5},
  {id:'town',name:'町',x:-25,z:195,type:'town',style:'asian',n:10,landmarks:[{type:'mosque',dx:28,dz:-10}]}],
 fields:[{crop:'palmoil',x0:-230,x1:-160,z0:-20,z1:80,cell:6},{crop:'palmoil',x0:-120,x1:-40,z0:120,z1:180,cell:6},{crop:'palmoil',x0:60,x1:150,z0:-30,z1:20,cell:6},{crop:'palmoil',x0:180,x1:240,z0:60,z1:150,cell:6},{crop:'palmoil',x0:40,x1:120,z0:120,z1:200,cell:6}],
 items:{ffb:{name:'油やしの実の房',kg:700,size:[1.2,1,1.2],color:0xb04a2a},oil:{name:'パーム油のドラム缶',kg:220,size:[.9,1,.9],color:0xc87a2a}},
 jobs:[
  {name:'西の農園の実を工場へ',from:'west',to:'mill',item:'ffb',n:6,pay:1000,text:'とったばかりの油やしの実を、すぐに搾油工場へ運びます。実は1房が重く、荷台の上で転がりやすい荷物です。'},
  {name:'東の農園の実を工場へ',from:'east',to:'mill',item:'ffb',n:6,pay:1100,text:'東の農園から、川の浅瀬をわたって運びます。'},
  {name:'パーム油を町へ',from:'mill',to:'town',item:'oil',n:10,pay:800,text:'工場でしぼったパーム油を町へ運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:9},{road:'A',kind:'minibus',v:10,s:250}],
 radio:[{id:'sunny',text:'蒸し暑い晴れの日です。'},{id:'rain',text:'午後のスコールで、農園の土の道がぬかるんでいます。'}],
 start:{x:-28,z:240,yaw:Math.PI/2}};
