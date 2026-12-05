// 北アメリカ州：アリゾナの峡谷と台地
export default {
 id:'na-canyon',area:'北アメリカ州',name:'アリゾナの峡谷',mapTitle:'峡谷と台地（架空の地図）',
 intro:['アメリカ合衆国の南西部は乾燥した地域で、川が長い時間をかけて台地をけずった深い峡谷があります。赤い岩の崖と、サボテンが生える荒れ地が続きます。',
  'この地域では、昔から暮らしてきた先住民の人々の土地や、銅などの鉱山があります。峡谷の底へは、崖をけずった細い道で下ります。'],
 arrive:'台地の上の道に着きました。峡谷へ下りる道は崖ぞいです。M キーで紙の地図を開きましょう。',
 biome:'desert',scale:1.5,elev:1500,contour:5,seed:211,rocks:120,
 terrain:{base:50,amp:5,scale:.006,detail:2,rough:.35,canyons:[{pts:[[-250,20],[-140,-20],[-40,40],[60,0],[160,50],[250,10]],depth:52,w:90}],mesa:{h:12,th:.25,edge:.04,scale:.009}},
 rivers:[{name:'峡谷の川',pts:[[-250,20],[-140,-20],[-40,40],[60,0],[160,50],[250,10]],width:12,depth:1.6,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'北の台地の道',kind:'asphalt',pts:[[-248,-150],[-100,-140],[40,-160],[248,-150]]},
  {id:'B',name:'峡谷へ下りる道',kind:'dirt',pts:[[40,-160],{zig:[[40,-150],[48,-40],7,28]},[51,-28],[55,-16],[59,-4],[63,8],[67,20],{zig:[[70,32],[80,160],8,28]},[90,175]],bridgeLimit:10,bridgeStyle:'steel'},
  {id:'C',name:'南の台地の道',kind:'gravel',pts:[[90,175],[0,180],[-120,170],[-200,190]]},
  {id:'D',name:'鉱山への道',kind:'dirt',pts:[[-100,-140],[-150,-90],[-200,-80]]}],
 places:[
  {id:'mine',name:'銅の鉱山',x:-205,z:-95,type:'factory',n:0,landmarks:[{type:'headframe',dx:-10,dz:-20},{type:'orepile',dx:18,dz:-14,r:8,h:6,color:0x6a7a6a}]},
  {id:'town',name:'台地の町',x:150,z:-170,type:'town',style:'adobe',n:10,landmarks:[{type:'church',dx:-20,dz:-14},{type:'tower',dx:24,dz:-20}]},
  {id:'south',name:'南の台地の村',x:-200,z:205,type:'village',style:'adobe',n:8},
  {id:'ranch',name:'牧場',x:100,z:190,type:'farm',style:'gable',n:3}],
 fields:[],
 items:{ore:{name:'鉱石の袋',kg:800,size:[1.1,.8,1.1],color:0x6a7a6a},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'鉱石を台地の町へ',from:'mine',to:'town',bulk:1,t:12,bulkName:'銅鉱石',color:0x6a7a6a,pay:1100,text:'銅の鉱山から、台地の町の工場へ鉱石を運びます。'},
  {name:'日用品を南の台地の村へ',from:'town',to:'south',item:'supply',n:6,pay:1500,text:'峡谷を下りて鉄の橋をわたり、南の台地へ登ります。崖ぞいの道は細く、橋は重さ10tまでです。'},
  {name:'水を牧場へ',from:'town',to:'ranch',item:'water',n:5,pay:1300,text:'乾いた牧場へ、水を届けます。峡谷ごえの道を通ります。'}],
 traffic:[{road:'A',kind:'pickup',v:12}],
 radio:[{id:'sunny',text:'晴れて乾いた一日です。峡谷の底はとても暑くなります。'},{id:'rain',text:'夏の夕立のあとで、低い所の土の道がぬかるんでいます。'}],
 start:{x:-240,z:-150,yaw:0}};
