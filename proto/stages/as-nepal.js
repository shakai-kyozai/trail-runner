// アジア州：ネパール・ヒマラヤの山村（深い谷、段々畑、つり橋）
export default {
 id:'as-nepal',area:'アジア州',name:'ネパール・ヒマラヤの谷',mapTitle:'ヒマラヤの山間の谷（架空の地図）',
 intro:['ヒマラヤ山脈の南にあるネパールは、国土の多くが山地です。急な斜面を切り開いた段々畑で、米やとうもろこしを作っています。',
  '谷底の町と山の上の村は、つづら折りの山道でつながっています。谷を流れる川には、重さ制限のあるつり橋がかかっています。'],
 arrive:'谷底の道に着きました。M キーで紙の地図を開き、山の上の村への道をたしかめましょう。',
 biome:'highland',scale:1.5,elev:1500,contour:5,seed:21,treeMul:1.1,
 terrain:{base:10,amp:8,scale:.008,detail:3,rough:.5,
  peaks:[{x:-160,z:-90,h:75,r:130,sharp:1},{x:170,z:30,h:85,r:135,sharp:1},{x:-140,z:180,h:60,r:110,sharp:1},{x:160,z:-190,h:70,r:110,sharp:1}]},
 rivers:[{name:'谷の川',pts:[[0,-250],[20,-160],[-5,-80],[15,0],[-10,80],[10,160],[0,250]],width:11,depth:2,valley:10,valleyW:55}],
 roads:[
  {id:'A',name:'谷ぞいの道',kind:'gravel',pts:[[45,248],[40,160],[30,80],[45,0],[38,-80],[48,-160],[42,-248]]},
  {id:'B',name:'東の村への山道',kind:'dirt',pts:[[45,0],{zig:[[60,-5],[150,-55],6,22]},[158,-62]]},
  {id:'C',name:'西の村への道',kind:'dirt',pts:[[30,80],[0,75],[-25,72],{zig:[[-35,70],[-140,62],6,20]},[-150,60]],bridgeLimit:10,bridgeStyle:'rope'},
  {id:'D',name:'寺への道',kind:'dirt',pts:[[-150,60],{zig:[[-160,50],[-150,-60],5,22]},[-120,-120],[-110,-170]]}],
 places:[
  {id:'bazaar',name:'谷のバザールの町',x:62,z:-120,type:'town',style:'stone',n:10},
  {id:'east',name:'東の山の村',x:165,z:-70,type:'village',style:'stone',n:7},
  {id:'west',name:'西の山の村',x:-158,z:72,type:'village',style:'stone',n:7},
  {id:'gompa',name:'山の上の寺',x:-110,z:-182,type:'camp',n:2,style:'stone',landmarks:[{type:'stupa',dx:-14,dz:-8}]}],
 fields:[{crop:'rice',x0:110,x1:150,z0:-110,z1:-78,terrace:1.6,cell:2.5},{crop:'rice',x0:180,x1:225,z0:-50,z1:0,terrace:1.6,cell:2.5},{crop:'corn',x0:-210,x1:-170,z0:20,z1:55,terrace:1.8,cell:2.5},{crop:'rice',x0:-135,x1:-95,z0:85,z1:120,terrace:1.6,cell:2.5}],
 items:{rice:{name:'米の袋（パレット）',kg:500,size:[1.1,.7,1.1],color:0xe6dcc0},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a},cement:{name:'セメントの袋',kg:800,size:[1.1,.8,1.1],color:0xb9b6ae}},
 jobs:[
  {name:'東の村の米を谷の町へ',from:'east',to:'bazaar',item:'rice',n:6,pay:900,text:'段々畑でとれた米を、谷底のバザールへ運びます。下り坂が長いので、ブレーキをかけながら下ります。'},
  {name:'日用品を西の村へ',from:'bazaar',to:'west',item:'supply',n:6,pay:1000,text:'町で仕入れた日用品を、西の山の村へ届けます。つり橋は重さ10tまでなので、荷物の重さに気をつけます。'},
  {name:'寺へ食料を届ける',from:'west',to:'gompa',item:'rice',n:4,pay:900,text:'西の村から、さらに山の上の寺へ米を運びます。'},
  {name:'西の村の学校の工事（1）セメント',from:'bazaar',to:'west',item:'cement',n:2,pay:900,stage:1,text:'学校の土台のセメントを運びます。つり橋の重さ制限があるので、1回に2袋までにしています。'},
  {name:'西の村の学校の工事（2）木材',from:'bazaar',to:'west',item:'logs',n:2,pay:1000,stage:2,text:'柱にする木材を運びます。'},
  {name:'西の村の学校の工事（3）屋根',from:'bazaar',to:'west',item:'pipe',n:2,pay:1000,stage:3,text:'屋根の材料を運びます。これで学校ができあがります。'}],
 project:{at:'west',name:'山の村の学校',dx:20,dz:-14,w:14,d:8,wall:0xd8cfc0,roof:0x6a4a3a},
 traffic:[{road:'A',kind:'npctruck',v:7}],
 radio:[{id:'sunny',text:'晴れて、遠くの雪山までよく見えます。'},{id:'rain',text:'モンスーンの雨で、山道がぬかるんでいます。'},{id:'closed',text:'西の村への道のつり橋は、修理のため、きょうは通れません。',closed:'西の村への道'}],
 start:{x:44,z:240,yaw:Math.PI/2}};
