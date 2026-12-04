// アジア州：インドネシア・バリ島の棚田と火山
export default {
 id:'as-bali',area:'アジア州',name:'インドネシア・火山のふもとの棚田',mapTitle:'火山のふもとの棚田（架空の地図）',
 intro:['インドネシアは、赤道の近くにある多くの島からなる国です。火山が多く、火山灰がつもった土は作物がよく育ちます。',
  '急な斜面には、水を引いた棚田が何段も続いています。一年中暑く雨が多いので、米を年に2回以上作る所もあります。'],
 arrive:'海ぞいの町に着きました。北には大きな火山があります。M キーで紙の地図を開きましょう。',
 biome:'tropicalisland',elev:0,contour:5,seed:31,
 terrain:{base:4,amp:6,scale:.008,detail:2,rough:.3,
  peaks:[{x:-30,z:-170,h:95,r:170,sharp:1,crater:22},{x:170,z:-120,h:35,r:80}],
  sea:{dir:'s',at:205,wave:10}},
 rivers:[{name:'西の川',pts:[[-140,-150],[-150,-60],[-120,40],[-150,130],[-130,248]],width:8,depth:1.4,valley:7,valleyW:30},{name:'東の川',pts:[[90,-130],[110,-40],[80,60],[120,150],[110,248]],width:7,depth:1.2,valley:6,valleyW:26}],
 roads:[
  {id:'A',name:'海ぞいの道',kind:'asphalt',pts:[[-248,180],[-150,175],[-40,182],[60,176],[160,184],[248,175]]},
  {id:'B',name:'棚田の道',kind:'gravel',pts:[[-40,182],[-60,120],[-20,60],{zig:[[-25,55],[-40,-60],5,24]},[-30,-75]]},
  {id:'C',name:'東の村への道',kind:'dirt',pts:[[160,184],[150,110],[170,40],[140,-30],[175,-60]],bridgeLimit:12,bridgeStyle:'wood'},
  {id:'D',name:'山すその道',kind:'dirt',pts:[[-20,60],[40,40],[100,20],[150,10],[170,40]],ford:'ford'}],
 places:[
  {id:'town',name:'海ぞいの町',x:-40,z:196,type:'town',style:'asian',n:10,landmarks:[{type:'temple',dx:30,dz:10}]},
  {id:'terrace',name:'棚田の村',x:-45,z:-88,type:'village',style:'asian',n:6,landmarks:[{type:'temple',dx:-18,dz:-10}]},
  {id:'east',name:'東の村',x:185,z:-70,type:'village',style:'stilt',n:6},
  {id:'mill',name:'精米所',x:105,z:5,type:'factory',n:1,landmarks:[{type:'warehouse',dx:8,dz:-16,w:16,d:10}]},
  {id:'port',name:'船着き場',x:160,z:196,type:'port',n:0,landmarks:[{type:'crane',dx:0,dz:22}]}],
 fields:[{crop:'rice',x0:-110,x1:-50,z0:-30,z1:40,terrace:2,cell:2.5},{crop:'rice',x0:0,x1:60,z0:-40,z1:15,terrace:2,cell:2.5},{crop:'rice',x0:-100,x1:-50,z0:90,z1:150,cell:2.5},{crop:'rice',x0:20,x1:80,z0:90,z1:150,cell:2.5},{crop:'coffee',x0:120,x1:165,z0:-130,z1:-90,cell:3}],
 items:{rice:{name:'もみ米の袋（パレット）',kg:500,size:[1.1,.7,1.1],color:0xd8c68a},coffee:{name:'コーヒー豆の袋',kg:450,size:[1.1,.7,1.1],color:0x8a6a48}},
 jobs:[
  {name:'棚田のもみ米を精米所へ',from:'terrace',to:'mill',item:'rice',n:6,pay:900,text:'棚田でとれたもみ米を精米所へ運びます。火山の斜面は急で、カーブが続きます。'},
  {name:'精米した米を町へ',from:'mill',to:'town',item:'rice',n:8,pay:700,text:'精米した米を海ぞいの町へ運びます。'},
  {name:'東の村のコーヒー豆を船着き場へ',from:'east',to:'port',item:'coffee',n:6,pay:900,text:'火山の東の斜面で育ったコーヒー豆を、船着き場へ運びます。木の橋は重さ12tまでです。'}],
 traffic:[{road:'A',kind:'pickup',v:9},{road:'A',kind:'pickup',v:8,s:350}],
 radio:[{id:'sunny',text:'朝のうちは晴れ、午後はにわか雨（スコール）がありそうです。'},{id:'rain',text:'夜のスコールで、山の道がぬかるんでいます。'}],
 start:{x:-240,z:180,yaw:0}};
