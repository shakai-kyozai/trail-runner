// 南アメリカ州：アルゼンチン・パンパの牧場と小麦
export default {
 id:'sa-pampa',area:'南アメリカ州',name:'アルゼンチン・パンパの牧場',mapTitle:'パンパと丘陵（架空の地図）',
 intro:['アルゼンチンのラプラタ川の周りには、パンパとよばれる草原が広がっています。土が肥えていて、小麦や大豆の栽培と、牛の放牧がさかんです。',
  '広い牧場はエスタンシアとよばれます。平らな草原の南には、岩の多い丘陵があり、石切り場があります。'],
 arrive:'パンパの道に着きました。M キーで紙の地図を開き、港の穀物倉庫の場所をたしかめましょう。',
 biome:'prairie',elev:50,contour:2,seed:261,
 terrain:{base:5,amp:3,scale:.005,detail:1,rough:.2,peaks:[{x:-140,z:180,h:38,r:110,sharp:1},{x:60,z:220,h:30,r:90,sharp:1},{x:200,z:170,h:26,r:80}],
  sea:{dir:'e',at:215,wave:4}},
 rivers:[{name:'牧場の小川',pts:[[-250,-60],[-150,-40],[-40,-80],[60,-50],[180,-70]],width:7,depth:1,valley:2,valleyW:16}],
 roads:[
  {id:'A',name:'国道',kind:'asphalt',pts:[[-248,0],[-100,10],[40,0],[160,10]],bridgeLimit:0},
  {id:'B',name:'港への道',kind:'asphalt',pts:[[160,10],[180,-60],[175,-150],[170,-200]]},
  {id:'C',name:'牧場の道',kind:'dirt',pts:[[-100,10],[-110,-80],[-140,-170]],ford:'ford'},
  {id:'D',name:'丘陵の道',kind:'gravel',pts:[[40,0],[30,80],{zig:[[25,95],[-60,150],5,22]},[-80,160]]}],
 places:[
  {id:'port',name:'港の穀物倉庫',x:175,z:-210,type:'factory',n:0,landmarks:[{type:'silo',dx:-18,dz:6,n:6},{type:'crane',dx:16,dz:-8}]},
  {id:'estancia',name:'エスタンシア（大牧場）',x:-140,z:-185,type:'farm',style:'gable',n:4,landmarks:[{type:'windmill',dx:-20,dz:12},{type:'silo',dx:18,dz:10,n:2}]},
  {id:'quarry',name:'丘陵の石切り場',x:-90,z:165,type:'factory',n:0,landmarks:[{type:'orepile',dx:-10,dz:12,r:7,h:5,color:0xb0aaa0}]},
  {id:'town',name:'平原の町',x:-200,z:15,type:'town',style:'gable',n:11,landmarks:[{type:'church',dx:14,dz:16}]},
  {id:'farm',name:'大豆農家',x:60,z:-20,type:'farm',style:'gable',n:3,landmarks:[{type:'silo',dx:-18,dz:-10,n:3}]}],
 fields:[{crop:'wheat',x0:-80,x1:20,z0:-150,z1:-60,cell:3},{crop:'soy',x0:40,x1:150,z0:-160,z1:-40,cell:3},{crop:'wheat',x0:-240,x1:-130,z0:30,z1:110,cell:3},{crop:'soy',x0:60,x1:150,z0:30,z1:110,cell:3}],
 landmarks:[{type:'windmill',x:-30,z:-180},{type:'windmill',x:-220,z:-100}],
 items:{beef:{name:'冷凍牛肉の箱',kg:500,size:[1.1,1,1.1],color:0xc84a3a},stone:{name:'石材',kg:900,size:[1.2,.8,1],color:0xb0aaa0},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a}},
 jobs:[
  {name:'大豆を港の穀物倉庫へ',from:'farm',to:'port',bulk:1,t:14,bulkName:'大豆',color:0xd8c27a,pay:1100,text:'収穫した大豆を港へ運びます。大豆は船で外国へ輸出されます。'},
  {name:'牛肉を港へ',from:'estancia',to:'port',item:'beef',n:6,pay:1300,text:'大牧場で育てた牛の肉を、冷凍して港へ運びます。牧場の道は小川を浅瀬でわたります。'},
  {name:'干し草をエスタンシアへ',from:'town',to:'estancia',item:'hay',n:4,pay:900,text:'冬に牛のえさにする干し草を運びます。'},
  {name:'石材を平原の町へ',from:'quarry',to:'town',item:'stone',n:6,pay:1200,text:'丘陵の石切り場から、つづら折りを下って石材を運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:13},{road:'A',kind:'pickup',v:13,s:200},{road:'B',kind:'npctruck',v:11}],
 radio:[{id:'sunny',text:'晴れて風のおだやかな日です。'},{id:'rain',text:'雨のあとで、牧場の土の道がぬかるんでいます。'}],
 start:{x:-240,z:0,yaw:0}};
