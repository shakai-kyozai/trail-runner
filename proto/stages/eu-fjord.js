// ヨーロッパ州：ノルウェーのフィヨルド
export default {
 id:'eu-fjord',area:'ヨーロッパ州',name:'ノルウェー・フィヨルドの崖道',mapTitle:'フィヨルドの入り江（架空の地図）',
 intro:['ノルウェーの海岸には、氷河にけずられた深い谷に海水が入りこんだ入り江、フィヨルドが続いています。両側は切り立った崖で、平らな土地はわずかです。',
  '村と村は、崖の中ほどを通る細い道と、フェリーでつながっています。北の海でとれる魚の加工がさかんです。'],
 arrive:'フィヨルドの奥の村に着きました。崖ぞいの道は細く、落ちないように注意します。M キーで紙の地図を開きましょう。',
 biome:'alpine',scale:1.5,elev:0,contour:5,seed:91,treeMul:.8,look:{mist:{c:0xdfe6ea,a:.65,h:22},haze:[90,450],cloud:.28},
 terrain:{base:20,amp:10,scale:.006,detail:3,rough:.5,
  canyons:[{pts:[[-250,25],[-150,15],[-60,30],[40,15],[120,30]],depth:40,w:62}],
  peaks:[{x:-120,z:-150,h:80,r:120,sharp:1},{x:60,z:-170,h:90,r:120,sharp:1},{x:-100,z:180,h:70,r:110,sharp:1},{x:100,z:170,h:75,r:110,sharp:1},{x:220,z:0,h:60,r:90,sharp:1}],
  sea:{dir:'w',at:400,wave:0}},
 rivers:[{name:'氷河の川',pts:[[200,-60],[160,0],[130,25],[110,30]],width:8,depth:1.2,valley:4,valleyW:24}],
 roads:[
  {id:'A',name:'崖ぞいの道',kind:'asphalt',pts:[[-160,-42],[-80,-38],[-20,-28],[40,-42],[100,-28],[140,-5],[160,40],[130,85],[60,72],[0,82],[-80,88],[-160,72]]},
  {id:'B',name:'山の上の村への道',kind:'gravel',pts:[[60,70],{zig:[[60,80],[80,180],6,22]},[85,200]]},
  {id:'C',name:'南の崖の村への道',kind:'gravel',pts:[[40,-40],{zig:[[40,-50],[-40,-150],6,22]},[-50,-170]]},
  {id:'D',name:'谷の奥の道',kind:'dirt',pts:[[150,40],[190,20],[215,-30],[200,-110]],ford:'ford'}],
 places:[
  {id:'harbor',name:'フェリー乗り場',x:-155,z:-52,type:'port',n:4,style:'nordic',landmarks:[{type:'crane',dx:-10,dz:-20}]},
  {id:'fish',name:'魚の加工場',x:-150,z:100,type:'factory',style:'nordic',n:4,landmarks:[{type:'warehouse',dx:15,dz:10,w:18,d:10}]},
  {id:'north',name:'山の上の村',x:88,z:212,type:'village',style:'nordic',n:7,landmarks:[{type:'church',dx:-18,dz:6}]},
  {id:'south',name:'南の崖の村',x:-55,z:-185,type:'village',style:'nordic',n:6},
  {id:'farm',name:'谷の奥の農場',x:205,z:-125,type:'farm',style:'nordic',n:3}],
 fields:[{crop:'pasture',x0:180,x1:240,z0:-180,z1:-140},{crop:'potato',x0:50,x1:110,z0:225,z1:245,cell:2.5}],
 items:{fish:{name:'魚の箱（氷づめ）',kg:400,size:[1.1,.7,1.1],color:0x9ab8c8},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a}},
 jobs:[
  {name:'フェリーで届いた魚を加工場へ',from:'harbor',to:'fish',item:'fish',n:6,pay:1000,text:'沖でとれた魚を、フィヨルドを回りこんで加工場へ運びます。崖ぞいの道は細く、カーブが続きます。'},
  {name:'日用品を山の上の村へ',from:'harbor',to:'north',item:'supply',n:6,pay:1100,text:'フェリーで届いた日用品を、つづら折りの道で山の上の村へ運びます。'},
  {name:'日用品を南の崖の村へ',from:'harbor',to:'south',item:'supply',n:6,pay:1100,text:'崖を登る道で、南の村へ運びます。'},
  {name:'干し草を谷の奥の農場へ',from:'fish',to:'farm',item:'hay',n:4,pay:900,text:'谷の奥の農場へ、冬にそなえた干し草を運びます。川は浅瀬でわたります。'}],
 traffic:[{road:'A',kind:'pickup',v:8}],
 radio:[{id:'sunny',text:'めずらしく晴れて、フィヨルドの水面が青く光っています。'},{id:'rain',text:'冷たい雨が続き、砂利の道がぬかるんでいます。'}],
 start:{x:-150,z:-41,yaw:0}};
