// アフリカ州：ザンビア・カッパーベルトの銅山
export default {
 id:'af-copper',area:'アフリカ州',name:'ザンビア・銅山の町',mapTitle:'カッパーベルトの鉱山（架空の地図）',
 intro:['ザンビアやコンゴ民主共和国にまたがるカッパーベルトは、世界有数の銅の産地です。ザンビアの輸出の多くは銅がしめていて、特定の鉱産資源の輸出にたよるモノカルチャー経済の例とされます。',
  '大きく掘り下げた露天掘りの穴から鉱石を運び出し、工場で銅を取り出します。銅は鉄道で港まで運ばれます。'],
 arrive:'鉱山の町に着きました。M キーで紙の地図を開き、露天掘りの穴への道をたしかめましょう。',
 biome:'savanna',elev:1300,contour:5,seed:171,
 terrain:{base:10,amp:7,scale:.006,detail:2,rough:.3,pits:[{x:80,z:-110,r:95,d:40,step:5}],peaks:[{x:-160,z:-150,h:18,r:70},{x:-170,z:140,h:16,r:70}]},
 rivers:[{name:'カフエ川',pts:[[-250,40],[-150,70],[-50,50],[40,110],[140,90],[250,120]],width:14,depth:1.8,valley:4,valleyW:34}],
 roads:[
  {id:'A',name:'町の道',kind:'asphalt',pts:[[-248,-20],[-140,-10],[-40,-30],[40,-15],[160,-30],[248,-20]]},
  {id:'B',name:'穴の底への道',kind:'gravel',pts:[[160,-30],[170,-80],[150,-170],[60,-195],{zig:[[50,-190],[85,-115],4,22]},[80,-108]],smooth:true},
  {id:'C',name:'南の村への道',kind:'dirt',pts:[[-40,-30],[-48,0],[-48,20],[-47,40],[-44,60],[-40,80],[-20,120],[-60,200]],bridgeLimit:10,bridgeStyle:'steel'},
  {id:'D',name:'精錬所への道',kind:'gravel',pts:[[-140,-10],[-160,-80],[-130,-160],[-90,-210]]}],
 places:[
  {id:'pit',name:'露天掘りの穴の底',x:80,z:-108,type:'factory',n:0},
  {id:'smelter',name:'銅の精錬所',x:-95,z:-225,type:'factory',n:0,landmarks:[{type:'factory',dx:24,dz:4},{type:'orepile',dx:-20,dz:-8,r:9,h:6,color:0x6a8a6a}]},
  {id:'town',name:'鉱山の町',x:-130,z:15,type:'town',style:'tin',n:12,landmarks:[{type:'headframe',dx:30,dz:-30},{type:'church',dx:-26,dz:6}]},
  {id:'village',name:'南の村',x:-60,z:212,type:'village',style:'hut',n:8}],
 rails:[{pts:[[-250,-245],[-100,-240],[250,-245]]}],
 fields:[{crop:'corn',x0:-120,x1:-60,z0:160,z1:200,cell:2.5}],
 items:{food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a},copper:{name:'銅の板（カソード）',kg:900,size:[1.1,.5,1.1],color:0xc0703a}},
 jobs:[
  {name:'銅の鉱石を精錬所へ',from:'pit',to:'smelter',bulk:1,t:14,bulkName:'銅鉱石',color:0x5a7a5a,pay:1400,text:'露天掘りの穴の底で鉱石を積み、段々になった急な道を登って精錬所へ運びます。重いダンプでは坂を登るのに時間がかかります。'},
  {name:'銅の板を町の駅へ',from:'smelter',to:'town',item:'copper',n:6,pay:1000,text:'精錬所でできた銅の板を町へ運びます。銅は鉄道で港へ運ばれ、外国へ輸出されます。'},
  {name:'食料を南の村へ',from:'town',to:'village',item:'food',n:6,pay:900,text:'町から南の村へ食料を届けます。川の鉄の橋は重さ10tまでです。'}],
 traffic:[{road:'A',kind:'npctruck',v:10},{road:'B',kind:'npctruck',v:6}],
 radio:[{id:'sunny',text:'乾季の晴れの日です。鉱山の道は土ぼこりが舞っています。'},{id:'rain',text:'雨季の大雨で、土の道がぬかるんでいます。'}],
 start:{x:-240,z:-20,yaw:0}};
