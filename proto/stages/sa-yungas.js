// 南アメリカ州：ボリビア・ユンガスの崖の道
export default {
 id:'sa-yungas',area:'南アメリカ州',name:'ボリビア・ユンガスの崖の道',mapTitle:'アンデスの東の斜面（架空の地図）',
 intro:['ボリビアでは、標高の高いアンデスの高原から、アマゾンの低地へ向かって急な斜面が続いています。この斜面の地域はユンガスとよばれ、霧が多く、コーヒーや果物が作られています。',
  '高原の町と斜面の村をつなぐ道は、崖をけずって作った細い道です。片側は深い谷で、ガードレールのない場所もあります。'],
 arrive:'高原の町の近くに着きました。崖の道は細く、すれちがいがむずかしい道です。M キーで紙の地図を開きましょう。',
 biome:'rainforest',scale:1.5,elev:1800,contour:5,seed:241,treeMul:.8,
 terrain:{base:60,amp:5,scale:.007,detail:3,rough:.5,slopes:[{x:0,z:0,dx:0,dz:-1,g:1.25,max:62}],peaks:[{x:-140,z:-190,h:40,r:90,sharp:1},{x:150,z:-200,h:45,r:90,sharp:1}],
  canyons:[{pts:[[-150,-80],[-140,0],[-150,80]],depth:14,w:40},{pts:[[-30,-80],[-20,0],[-35,80]],depth:16,w:44},{pts:[[110,-80],[120,0],[105,80]],depth:14,w:40}]},
 rivers:[{name:'谷底の川',pts:[[-250,120],[-150,105],[-40,125],[60,110],[160,130],[250,115]],width:12,depth:1.5,valley:3,valleyW:30}],
 roads:[
  {id:'A',name:'崖の道',kind:'dirt',pts:[[248,-125],[200,-110],[150,-80],[60,-55],[-80,-38],[-190,-22],[-222,-16],[-238,-2],[-230,13],[-205,21],[-100,26],[40,37],[195,46],[226,52],[238,66],[228,82],[200,88],[120,92],[60,95]]},
  {id:'B',name:'谷底の道',kind:'dirt',pts:[[60,95],[0,92],[-100,88],[-190,85],[-215,140],[-200,200]],ford:'ford'},
  {id:'C',name:'高原の道',kind:'gravel',pts:[[200,-110],[120,-150],[0,-140],[-80,-160],[-200,-230]]}],
 places:[
  {id:'town',name:'高原の町',x:215,z:-140,type:'town',style:'stone',n:11,landmarks:[{type:'church',dx:-14,dz:-18}]},
  {id:'market',name:'高原の市場',x:-195,z:-210,type:'market',style:'stone',n:5},
  {id:'village',name:'斜面の村',x:70,z:115,type:'village',style:'tin',n:8,landmarks:[{type:'church',dx:20,dz:6}]},
  {id:'farm',name:'コーヒー農家',x:-220,z:190,type:'farm',style:'tin',n:3}],
 fields:[{crop:'coffee',x0:-190,x1:-120,z0:150,z1:220,cell:3},{crop:'coffee',x0:110,x1:200,z0:150,z1:210,cell:3},{crop:'potato',x0:-60,x1:60,z0:-230,z1:-180,cell:2.5}],
 items:{coffee:{name:'コーヒー豆の袋（パレット）',kg:540,size:[1.1,.8,1.1],color:0x8a6a48},fruit:{name:'果物の箱',kg:350,size:[1.1,.8,1.1],color:0xe0a03a},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'コーヒー豆を高原の町へ',from:'farm',to:'town',item:'coffee',n:6,pay:1600,text:'谷底のコーヒー農家から、崖の道を登って高原の町へ運びます。道は細く、片側は深い谷です。'},
  {name:'果物を高原の市場へ',from:'village',to:'market',item:'fruit',n:8,pay:1500,text:'斜面の村でとれた果物を、標高の高い市場へ運びます。高原では果物が育ちにくいので、低い土地から運ばれます。'},
  {name:'日用品を斜面の村へ',from:'town',to:'village',item:'supply',n:6,pay:1200,text:'崖の道を下りて、村へ日用品を届けます。長い下り坂でブレーキを使いすぎないようにします。'}],
 traffic:[{road:'A',kind:'pickup',v:6},{road:'C',kind:'npctruck',v:9}],
 radio:[{id:'sunny',text:'霧が晴れて、谷底まで見わたせます。'},{id:'rain',text:'雨で崖の道がぬかるみ、滑りやすくなっています。'}],
 start:{x:240,z:-122,yaw:Math.PI}};
