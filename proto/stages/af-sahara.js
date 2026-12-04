// アフリカ州：サハラ砂漠のオアシス（モロッコ南部）
export default {
 id:'af-sahara',area:'アフリカ州',name:'サハラ砂漠のオアシス',mapTitle:'砂漠のオアシスと涸れ川（架空の地図）',
 intro:['アフリカ大陸の北部には、世界最大の砂漠であるサハラ砂漠が広がっています。雨がほとんど降りませんが、地下水がわき出るオアシスでは、なつめやしや小麦が作られています。',
  '砂丘が続く砂の海と、石ころだらけの岩の砂漠があります。ふだんは水のない川（ワジ）も、まれな大雨のときには水が流れます。'],
 arrive:'砂漠の道に着きました。砂の道では車輪がしずみやすくなります。M キーで紙の地図を開きましょう。',
 biome:'desert',elev:700,contour:2,seed:161,rocks:110,
 terrain:{base:8,amp:5,scale:.006,detail:1.5,rough:.25,dunes:{h:9,k:.03,dir:2.2},mesa:{h:14,th:.15,edge:.06,scale:.008},
  canyons:[{pts:[[-250,60],[-140,40],[-40,80],[60,50],[160,80],[250,60]],depth:5,w:36}]},
 rivers:[],
 roads:[
  {id:'A',name:'砂漠の舗装道路',kind:'asphalt',pts:[[-248,-180],[-120,-170],[0,-185],[120,-170],[248,-180]]},
  {id:'B',name:'オアシスへの道',kind:'gravel',pts:[[0,-185],[10,-100],[-20,-20],[0,60],[20,140],[40,210]]},
  {id:'C',name:'砂丘をこえる道',kind:'dirt',pts:[[-20,-20],[-90,0],[-160,-30],[-210,20]]},
  {id:'D',name:'岩の砂漠の道',kind:'dirt',pts:[[0,60],[90,40],[170,0],[210,-60]]}],
 places:[
  {id:'oasis',name:'オアシスの村',x:40,z:220,type:'village',style:'adobe',n:11,landmarks:[{type:'mosque',dx:-24,dz:-8},{type:'well',dx:16,dz:-10}]},
  {id:'kasbah',name:'砂漠の町',x:-120,z:-195,type:'town',style:'adobe',n:12,landmarks:[{type:'mosque',dx:20,dz:-10}]},
  {id:'camp',name:'遊牧民のテント',x:-215,z:30,type:'camp',style:'hut',n:4},
  {id:'mine',name:'塩の採掘場',x:215,z:-75,type:'factory',n:0,landmarks:[{type:'orepile',dx:15,dz:10,r:8,h:5,color:0xf0ece0},{type:'warehouse',dx:-14,dz:14,w:14,d:8}]}],
 fields:[{crop:'palmoil',x0:-30,x1:30,z0:180,z1:240,cell:6},{crop:'wheat',x0:60,x1:110,z0:190,z1:230,cell:2.5}],
 items:{dates:{name:'なつめやしの実の箱',kg:300,size:[1,.7,1],color:0x8a5a3a},salt:{name:'岩塩の板',kg:500,size:[1.2,.4,1],color:0xf0ece0},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8}},
 jobs:[
  {name:'なつめやしの実を砂漠の町へ',from:'oasis',to:'kasbah',item:'dates',n:8,pay:1000,text:'オアシスでとれたなつめやしの実を、町の市場へ運びます。'},
  {name:'岩塩を砂漠の町へ',from:'mine',to:'kasbah',item:'salt',n:8,pay:1100,text:'砂漠でとれる岩塩を運びます。岩の砂漠の道は、石が多くでこぼこです。'},
  {name:'水を遊牧民のテントへ',from:'kasbah',to:'camp',item:'water',n:6,pay:1200,text:'家畜を連れて移動する遊牧民のテントへ、水を届けます。砂丘の道は砂がやわらかく、進みにくい道です。'}],
 traffic:[{road:'A',kind:'npctruck',v:11}],
 radio:[{id:'sunny',text:'雲ひとつない晴れ。昼はたいへん暑く、夜は冷えこみます。'},{id:'rain',text:'めずらしい大雨のあとで、低い所の土の道がぬかるんでいます。'}],
 start:{x:-240,z:-180,yaw:0}};
