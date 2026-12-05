// 南アメリカ州：ペルー・アンデスの高地の村
export default {
 id:'sa-andes',area:'南アメリカ州',name:'ペルー・アンデスの高地',mapTitle:'アンデスの高地と峠（架空の地図）',
 intro:['ペルーのアンデス山脈では、標高によって作物や家畜を使い分ける暮らしが続いています。低い谷ではとうもろこし、高い斜面ではじゃがいもを段々畑で作り、さらに高い草地ではリャマやアルパカを放牧します。',
  '谷をこえるには、雪の残る高い峠を通らなければなりません。空気がうすく、天気が変わりやすい道です。'],
 arrive:'谷の町に着きました。高い峠をこえる道があります。M キーで紙の地図を開きましょう。',
 biome:'highland',scale:1.5,elev:3400,contour:5,seed:281,treeMul:.5,
 terrain:{base:12,amp:8,scale:.007,detail:3,rough:.5,ridges:[{pts:[[-250,-10],[-120,20],[0,0],[120,30],[250,0]],h:80,w:90}],peaks:[{x:-60,z:10,h:40,r:60,sharp:1},{x:150,z:30,h:45,r:60,sharp:1}]},
 rivers:[{name:'南の谷の川',pts:[[-250,190],[-120,170],[0,200],[120,175],[250,200]],width:10,depth:1.2,valley:4,valleyW:26}],
 roads:[
  {id:'A',name:'北の谷の道',kind:'gravel',pts:[[-248,-200],[-120,-190],[0,-210],[120,-190],[248,-200]]},
  {id:'B',name:'峠の道',kind:'gravel',pts:[[40,-205],{zig:[[50,-190],[55,-50],8,30]},[58,-25],[60,0],[64,22],[74,34],{zig:[[64,45],[70,160],7,30]},[60,175]],bridgeLimit:10,bridgeStyle:'wood'},
  {id:'C',name:'南の谷の道',kind:'dirt',pts:[[60,175],[-40,160],[-150,150],[-220,140]]}],
 places:[
  {id:'town',name:'北の谷の町',x:-120,z:-210,type:'town',style:'stone',n:11,landmarks:[{type:'church',dx:-16,dz:-12}]},
  {id:'market',name:'北の谷の市場',x:140,z:-212,type:'market',style:'stone',n:5},
  {id:'village',name:'南の谷の村',x:-215,z:125,type:'village',style:'stone',n:8},
  {id:'pasture',name:'高原の放牧地',x:75,z:-50,type:'camp',style:'stone',n:2}],
 fields:[{crop:'potato',x0:-160,x1:-80,z0:-160,z1:-110,cell:2.5,terrace:2},{crop:'potato',x0:-200,x1:-120,z0:70,z1:120,cell:2.5,terrace:2},{crop:'corn',x0:-60,x1:10,z0:130,z1:150,cell:2.5},{crop:'corn',x0:150,x1:230,z0:-180,z1:-150,cell:2.5}],
 items:{potato:{name:'じゃがいもの袋',kg:500,size:[1.1,.8,1.1],color:0xb08a5a},wool:{name:'アルパカの毛の束',kg:200,size:[1.2,1,1.2],color:0xe8e0cc},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'じゃがいもを北の谷の市場へ',from:'village',to:'market',item:'potato',n:8,pay:1500,text:'南の谷の段々畑でとれたじゃがいもを、高い峠をこえて市場へ運びます。'},
  {name:'アルパカの毛を北の谷の町へ',from:'pasture',to:'town',item:'wool',n:8,pay:1000,text:'高原の放牧地で刈ったアルパカの毛を、町の工房へ運びます。毛は軽いので、くずれやすい荷物です。'},
  {name:'日用品を南の谷の村へ',from:'town',to:'village',item:'supply',n:6,pay:1400,text:'峠の道をこえて、南の谷の村へ日用品を届けます。木の橋は重さ10tまでです。'}],
 traffic:[{road:'A',kind:'pickup',v:9}],
 radio:[{id:'sunny',text:'晴れて日ざしが強い日です。峠は風が冷たくなります。'},{id:'rain',text:'雨季の雨で、峠の道がぬかるんでいます。'}],
 start:{x:-240,z:-200,yaw:0}};
