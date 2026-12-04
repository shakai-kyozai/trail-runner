// 南アメリカ州：ブラジル・セラードの大豆畑と台地
export default {
 id:'sa-cerrado',area:'南アメリカ州',name:'ブラジル・セラードの大豆畑',mapTitle:'セラードの台地（架空の地図）',
 intro:['ブラジル中部のセラードは、もともと低い木と草の広がる地域でした。土を改良する技術が進み、今では大豆やとうもろこしの大きな畑が広がる、世界有数の穀物の産地になっています。',
  '平らな台地（シャパーダ）の上に畑が広がり、台地の縁は急な崖になっています。収穫した大豆はトラックで遠くの港まで運ばれます。'],
 arrive:'台地の上の道に着きました。M キーで紙の地図を開き、穀物倉庫の場所をたしかめましょう。',
 biome:'savanna',elev:800,contour:2,seed:291,
 terrain:{base:20,amp:4,scale:.005,detail:1,rough:.2,slopes:[{x:0,z:80,dx:0,dz:-1,g:.9,max:20}],canyons:[{pts:[[-250,170],[-100,150],[30,180],[150,160],[250,180]],depth:8,w:50}]},
 rivers:[{name:'台地の下の川',pts:[[-250,170],[-100,150],[30,180],[150,160],[250,180]],width:12,depth:1.5,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'穀物を運ぶ国道',kind:'asphalt',pts:[[-248,-150],[-100,-140],[50,-150],[248,-140]]},
  {id:'B',name:'畑の道',kind:'dirt',pts:[[-100,-140],[-100,-30],[-90,40],[-140,60]]},
  {id:'C',name:'崖を下る道',kind:'gravel',pts:[[50,-150],[60,-40],[50,40],{zig:[[50,50],[40,130],4,24]},[30,150],[-40,155],[-120,140]],bridgeLimit:20,bridgeStyle:'concrete'},
  {id:'D',name:'東の農場への道',kind:'dirt',pts:[[50,-40],[150,-40],[210,0]]}],
 places:[
  {id:'silo',name:'穀物倉庫',x:120,z:-165,type:'factory',n:0,landmarks:[{type:'silo',dx:-10,dz:-10,n:6},{type:'warehouse',dx:20,dz:-10,w:24,d:12}]},
  {id:'farmw',name:'西の大農場',x:-150,z:70,type:'farm',style:'tin',n:4,landmarks:[{type:'silo',dx:18,dz:10,n:2}]},
  {id:'farme',name:'東の大農場',x:215,z:15,type:'farm',style:'tin',n:3},
  {id:'town',name:'台地の町',x:-200,z:-160,type:'town',style:'tin',n:10,landmarks:[{type:'church',dx:16,dz:-12}]},
  {id:'river',name:'川ぞいの村',x:-130,z:125,type:'village',style:'tin',n:7}],
 fields:[{crop:'soy',x0:-230,x1:-110,z0:-110,z1:30,cell:3},{crop:'soy',x0:-70,x1:30,z0:-120,z1:20,cell:3},{crop:'corn',x0:80,x1:200,z0:-120,z1:-60,cell:3},{crop:'soy',x0:80,x1:230,z0:30,z1:100,cell:3}],
 items:{fert:{name:'肥料の袋（パレット）',kg:600,size:[1.1,.8,1.1],color:0xe8e4d8},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'大豆を穀物倉庫へ',from:'farmw',to:'silo',bulk:1,t:14,bulkName:'大豆',color:0xd8c27a,pay:1000,text:'収穫した大豆を、国道ぞいの穀物倉庫へ運びます。'},
  {name:'東の農場の大豆を穀物倉庫へ',from:'farme',to:'silo',bulk:1,t:14,bulkName:'大豆',color:0xd8c27a,pay:1000,text:'東の大農場から運びます。'},
  {name:'肥料を西の大農場へ',from:'town',to:'farmw',item:'fert',n:8,pay:900,text:'土を改良するための肥料を、町から農場へ運びます。'},
  {name:'日用品を川ぞいの村へ',from:'town',to:'river',item:'supply',n:6,pay:1200,text:'台地の崖を下って、川ぞいの村へ日用品を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:13},{road:'A',kind:'npctruck',v:12,s:250}],
 radio:[{id:'sunny',text:'乾季の晴れの日です。赤い土ぼこりが舞っています。'},{id:'rain',text:'雨季の雨で、赤い土の道がぬかるんでいます。'}],
 start:{x:-240,z:-150,yaw:0}};
