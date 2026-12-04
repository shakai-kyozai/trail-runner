// ヨーロッパ州：フランス・パリ盆地の小麦畑
export default {
 id:'eu-paris',area:'ヨーロッパ州',name:'フランス・小麦畑の丘',mapTitle:'パリ盆地の農村（架空の地図）',
 intro:['フランスは、EUの中で最大の農業国です。パリの周りに広がる盆地には、大型機械を使う広い小麦畑が続き、とれた小麦は国内だけでなく外国へも輸出されます。',
  'ゆるやかな丘と、川がつくった谷がある地形です。収穫の時期には、畑から穀物倉庫へ小麦を運ぶトラックが行き来します。'],
 arrive:'丘の上の道に着きました。M キーで紙の地図を開き、穀物倉庫の場所をたしかめましょう。',
 biome:'temperate',elev:120,contour:2,seed:101,treeMul:.5,
 terrain:{base:8,amp:10,scale:.005,detail:1.5,rough:.2,ridges:[{pts:[[-250,-120],[0,-140],[250,-110]],h:14,w:60}]},
 rivers:[{name:'セーヌ川の支流',pts:[[-250,60],[-140,80],[-40,50],[60,90],[160,70],[250,100]],width:16,depth:2,valley:8,valleyW:50}],
 roads:[
  {id:'A',name:'国道',kind:'asphalt',pts:[[-248,-30],[-120,-20],[0,-10],[120,-20],[248,-10]]},
  {id:'B',name:'谷の村への道',kind:'gravel',pts:[[0,-10],[10,40],[-10,110],[-40,170],[-60,230]],bridgeLimit:14,bridgeStyle:'stone'},
  {id:'C',name:'東の農場の道',kind:'dirt',pts:[[120,-20],[140,-90],[180,-150],[200,-200]]},
  {id:'D',name:'西の農場の道',kind:'dirt',pts:[[-120,-20],[-130,-90],[-170,-160],[-180,-210]]}],
 places:[
  {id:'silo',name:'穀物倉庫',x:20,z:-30,type:'factory',n:0,landmarks:[{type:'silo',dx:10,dz:-20,n:4}]},
  {id:'east',name:'東の大農場',x:200,z:-215,type:'farm',style:'stone',n:4,landmarks:[{type:'warehouse',dx:-20,dz:6,w:18,d:10}]},
  {id:'west',name:'西の大農場',x:-180,z:-225,type:'farm',style:'stone',n:4},
  {id:'village',name:'谷の村',x:-50,z:220,type:'village',style:'stone',n:10,landmarks:[{type:'church',dx:20,dz:-10}]}],
 fields:[{crop:'wheat',x0:120,x1:240,z0:-140,z1:-60,cell:3},{crop:'wheat',x0:140,x1:240,z0:-230,z1:-170,cell:3},{crop:'wheat',x0:-240,x1:-140,z0:-150,z1:-60,cell:3},{crop:'wheat',x0:-110,x1:-20,z0:-120,z1:-50,cell:3},{crop:'wheat',x0:30,x1:110,z0:-140,z1:-60,cell:3},{crop:'corn',x0:40,x1:140,z0:130,z1:200,cell:3},{crop:'vine',x0:-160,x1:-80,z0:140,z1:190,cell:2.5,rowRot:0}],
 items:{wheat:{name:'小麦の袋（パレット）',kg:700,size:[1.1,.8,1.1],color:0xd8c080}},
 jobs:[
  {name:'東の大農場の小麦を倉庫へ',from:'east',to:'silo',bulk:1,t:12,bulkName:'小麦',color:0xd8c080,pay:1100,text:'収穫した小麦をダンプトラックに積み、穀物倉庫へ運びます。'},
  {name:'西の大農場の小麦を倉庫へ',from:'west',to:'silo',bulk:1,t:12,bulkName:'小麦',color:0xd8c080,pay:1100,text:'西の大農場から運びます。'},
  {name:'小麦粉の原料を谷の村のパン屋へ',from:'silo',to:'village',item:'wheat',n:6,pay:900,text:'谷へ下る道を通り、石の橋をわたって村へ運びます。橋は重さ14tまでです。'}],
 traffic:[{road:'A',kind:'npctruck',v:11},{road:'A',kind:'pickup',v:12,s:300}],
 radio:[{id:'sunny',text:'夏らしい晴れの日で、小麦の刈り取りが進んでいます。'},{id:'rain',text:'雨で畑の土の道がぬかるんでいます。'},{id:'closed',text:'谷の村への道の石の橋は、工事のため通れません。',closed:'谷の村への道'}],
 start:{x:-240,z:-30,yaw:0}};
