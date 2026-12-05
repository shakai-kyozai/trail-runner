// 北アメリカ州：カリフォルニアの果樹園と山道
export default {
 id:'na-california',area:'北アメリカ州',name:'カリフォルニアの果樹園',mapTitle:'カリフォルニアの盆地と山（架空の地図）',
 intro:['アメリカ合衆国の太平洋側にあるカリフォルニアは、夏に乾燥する地中海性気候で、果物や野菜の栽培がさかんです。山から引いた水で、乾いた土地にも果樹園やぶどう畑が広がっています。',
  '多くの農場では、メキシコなどから来た人々が働いています。盆地のまわりは乾いた山で、山道はけわしくなります。'],
 arrive:'盆地の道に着きました。M キーで紙の地図を開き、出荷場の場所をたしかめましょう。',
 biome:'mediterranean',elev:100,contour:2,seed:221,
 terrain:{base:6,amp:8,scale:.006,detail:2,rough:.3,peaks:[{x:-170,z:-170,h:60,r:120,sharp:1},{x:160,z:-180,h:55,r:110,sharp:1},{x:190,z:150,h:40,r:90}],ridges:[{pts:[[-250,-200],[0,-220],[250,-210]],h:20,w:50}]},
 rivers:[{name:'用水路',pts:[[-250,40],[-100,50],[40,30],[250,50]],width:6,depth:1,valley:0,valleyW:8}],
 roads:[
  {id:'A',name:'盆地の高速道路',kind:'asphalt',pts:[[-248,100],[0,110],[248,100]]},
  {id:'B',name:'果樹園の道',kind:'gravel',pts:[[-100,104],[-100,-20],[-60,-80]],bridgeLimit:20,bridgeStyle:'concrete'},
  {id:'C',name:'山の牧場への道',kind:'dirt',pts:[[-60,-80],{zig:[[-70,-90],[-120,-180],6,22]},[-130,-200]]},
  {id:'D',name:'東のぶどう畑の道',kind:'gravel',pts:[[60,108],[70,-10],[130,-60],{zig:[[140,-65],[160,-150],4,20]},[170,-160]]},
  {id:'T1',name:'東のけもの道',kind:'trail',ford:'ford',pts:[[172,-160],[184,-152],[204,-152],[212,-160],[212,-156],[216,-160],[216,-156],[224,-160],[216,-152],[216,-144],[224,-144],[224,-124],[212,-112],[212,-100],[164,-52],[156,-52],[148,-44],[136,-44],[112,-72],[-20,-72],[-60,-108]]},
  {id:'T2',name:'北のけもの道',kind:'trail',ford:'ford',pts:[[-68,-92],[-48,-92],[-44,-96],[48,-96],[72,-108],[88,-124],[100,-124],[108,-116],[116,-116],[120,-112],[132,-124],[168,-120],[172,-128],[168,-136]]},
  {id:'T3',name:'北のけもの道2',kind:'trail',ford:'ford',pts:[[-92,-160],[-92,-164],[-88,-160],[-84,-164],[-76,-164],[-72,-160],[-68,-164],[52,-164],[108,-108],[124,-108],[136,-120]]},
  {id:'T4',name:'北のけもの道3',kind:'trail',ford:'ford',pts:[[-92,-112],[-88,-112],[-88,-120],[-84,-120],[-84,-124],[-56,-148],[-48,-148],[28,-72],[36,-72],[80,-28],[84,-28]]}],
 blocks:[{x:63,z:91}],
 places:[
  {id:'packing',name:'果物の出荷場',x:20,z:125,type:'factory',n:1,landmarks:[{type:'warehouse',dx:0,dz:14,w:24,d:12}]},
  {id:'orchard',name:'果樹園の農場',x:-80,z:-95,type:'farm',style:'gable',n:4},
  {id:'ranch',name:'山の牧場',x:-135,z:-215,type:'farm',style:'gable',n:3},
  {id:'winery',name:'ぶどう園',x:175,z:-175,type:'farm',style:'adobe',n:3},
  {id:'town',name:'盆地の町',x:-200,z:125,type:'town',style:'gable',n:10,landmarks:[{type:'church',dx:-14,dz:14},{type:'tower',dx:28,dz:14}]}],
 fields:[{crop:'olive',x0:-200,x1:-120,z0:-60,z1:30,cell:4},{crop:'olive',x0:-90,x1:-20,z0:-60,z1:20,cell:4},{crop:'vine',x0:80,x1:160,z0:-40,z1:30,cell:2.5},{crop:'vine',x0:180,x1:240,z0:-60,z1:20,cell:2.5},{crop:'wheat',x0:-60,x1:40,z0:150,z1:220,cell:3},{crop:'cotton',x0:80,x1:200,z0:150,z1:220,cell:2.5}],
 items:{fruit:{name:'果物の箱',kg:350,size:[1.1,.8,1.1],color:0xe08a3a},grape:{name:'ぶどうの箱',kg:300,size:[1.1,.7,1.1],color:0x5a2a4a},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a}},
 jobs:[
  {name:'果物を出荷場へ',from:'orchard',to:'packing',item:'fruit',n:8,pay:900,text:'果樹園でとれた果物を出荷場へ運びます。箱は積み重なっていて、急ブレーキに弱い荷物です。'},
  {name:'ぶどうを出荷場へ',from:'winery',to:'packing',item:'grape',n:8,pay:1100,text:'山の斜面のぶどう畑から運びます。'},
  {name:'干し草を山の牧場へ',from:'town',to:'ranch',item:'hay',n:4,pay:1200,text:'乾いた夏に牛のえさにする干し草を、山の牧場へ運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:13},{road:'A',kind:'pickup',v:14,s:300},{road:'A',kind:'npctruck',v:12,s:150}],
 radio:[{id:'sunny',text:'雨の降らない夏の晴れの日です。'},{id:'rain',text:'冬の雨で、山の土の道がぬかるんでいます。'}],
 start:{x:-240,z:100,yaw:0}};
