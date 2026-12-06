// アフリカ州：エチオピア高原のコーヒー
export default {
 id:'af-ethiopia',area:'アフリカ州',name:'エチオピア高原のコーヒー',mapTitle:'エチオピア高原の谷（架空の地図）',
 intro:['エチオピアは、コーヒーの木がもともと生えていた地域の一つとされ、今もコーヒーの栽培がさかんです。国土の多くが標高の高い高原で、赤道に近くても涼しい気候です。',
  '高原は深い谷で切りさかれていて、村から村へ行くには、谷を下りてまた登らなければなりません。'],
 arrive:'高原の道に着きました。M キーで紙の地図を開き、深い谷をこえる道をたしかめましょう。',
 ground:{grass:'lp_drygrass_ethiopia'},/* 地面のテクスチャ：黒っぽい火山性の土と草むら */biome:'highland',scale:1.5,elev:2000,contour:5,seed:151,
 terrain:{base:40,amp:8,scale:.006,detail:3,rough:.45,canyons:[{pts:[[-250,10],[-150,-10],[-60,30],[40,0],[140,40],[250,20]],depth:50,w:100}],peaks:[{x:-150,z:-170,h:20,r:80},{x:160,z:170,h:22,r:80}]},
 rivers:[{name:'谷の川',pts:[[-250,10],[-150,-10],[-60,30],[40,0],[140,40],[250,20]],width:10,depth:1.4,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'北の高原の道',kind:'gravel',pts:[[-248,-130],[-120,-110],[0,-120],[120,-110],[248,-130]]},
  {id:'B',name:'谷をこえる道',kind:'dirt',pts:[[0,-120],{zig:[[0,-110],[6,-32],5,30]},[8,-20],[11,-8],[14,4],[17,16],[19,28],{zig:[[20,38],[20,112],5,30]},[22,120],[30,130],[120,140],[200,150]],bridgeLimit:12,bridgeStyle:'steel'},
  {id:'C',name:'南の高原の道',kind:'dirt',pts:[[30,130],[-80,140],[-180,130]]}],
 places:[
  {id:'coop',name:'コーヒーの集荷所',x:-120,z:-125,type:'market',style:'tin',n:4,landmarks:[{type:'warehouse',dx:20,dz:-14,w:16,d:10}]},
  {id:'town',name:'北の町',x:130,z:-128,type:'town',style:'tin',n:10,landmarks:[{type:'church',dx:-22,dz:-12}]},
  {id:'south',name:'南の村',x:200,z:165,type:'village',style:'hut',n:8},
  {id:'west',name:'西の村',x:-185,z:145,type:'village',style:'hut',n:7}],
 fields:[{crop:'coffee',x0:150,x1:230,z0:80,z1:130,cell:3},{crop:'coffee',x0:-220,x1:-140,z0:80,z1:120,cell:3},{crop:'wheat',x0:-80,x1:-10,z0:150,z1:200,cell:2.5},{crop:'wheat',x0:30,x1:100,z0:-200,z1:-150,cell:2.5}],
 items:{coffee:{name:'コーヒー豆の袋（パレット）',kg:540,size:[1.1,.8,1.1],color:0x8a6a48},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'南の村のコーヒー豆を集荷所へ',from:'south',to:'coop',item:'coffee',n:6,pay:1300,text:'深い谷を下りて、鉄の橋をわたり、反対側の高原の集荷所まで運びます。橋は重さ12tまでです。'},
  {name:'西の村のコーヒー豆を集荷所へ',from:'west',to:'coop',item:'coffee',n:6,pay:1300,text:'西の村から、谷をこえて運びます。'},
  {name:'日用品を南の村へ',from:'town',to:'south',item:'supply',n:6,pay:1100,text:'町で仕入れた日用品を、谷の向こうの村へ届けます。'}],
 traffic:[{road:'A',kind:'lighttruck',v:8}],
 radio:[{id:'sunny',text:'高原は朝夕は涼しく、昼は晴れて暖かくなります。'},{id:'rain',text:'雨季の雨で、谷を下る土の道が滑りやすくなっています。'}],
 start:{x:-240,z:-130,yaw:0}};
