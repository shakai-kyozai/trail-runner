// アジア州：サウジアラビアの砂漠と油田
export default {
 id:'as-arabia',area:'アジア州',name:'サウジアラビア・砂漠の油田',mapTitle:'砂漠の油田地帯（架空の地図）',
 intro:['西アジアのサウジアラビアは、国土の大部分が砂漠で、世界有数の石油の産出国です。地下からくみ上げた石油は、パイプラインで港へ送られ、世界へ輸出されます。',
  '砂丘の砂はやわらかく、車輪がしずみやすい道です。オアシスには、なつめやしの林があります。'],
 arrive:'砂漠の舗装道路に着きました。砂の道は滑りやすく、速さが出ません。M キーで紙の地図を開きましょう。',
 biome:'desert',elev:200,contour:2,seed:61,rocks:40,
 terrain:{base:6,amp:4,scale:.005,detail:1,rough:.15,dunes:{h:7,k:.035,dir:.5},peaks:[{x:-150,z:-150,h:16,r:60}]},
 roads:[
  {id:'A',name:'砂漠の高速道路',kind:'asphalt',pts:[[-248,0],[-120,10],[0,0],[120,-10],[248,0]]},
  {id:'B',name:'油田の道',kind:'gravel',pts:[[0,0],[10,-80],[40,-150],[120,-180]]},
  {id:'C',name:'オアシスへの砂の道',kind:'dirt',pts:[[-120,10],[-130,90],[-90,160],[-30,190]]},
  {id:'D',name:'砂丘ごえの道',kind:'dirt',pts:[[-30,190],[60,160],[140,120],[120,-10]]}],
 places:[
  {id:'field',name:'油田',x:120,z:-195,type:'factory',n:0,landmarks:[{type:'pumpjack',dx:-30,dz:-20},{type:'pumpjack',dx:10,dz:-28},{type:'pumpjack',dx:-10,dz:22},{type:'flare',dx:40,dz:10},{type:'tanks',dx:-60,dz:10,n:3}]},
  {id:'camp',name:'作業員の宿舎',x:-10,z:-90,type:'camp',style:'adobe',n:4},
  {id:'oasis',name:'オアシスの村',x:-30,z:200,type:'village',style:'adobe',n:8,landmarks:[{type:'mosque',dx:-24,dz:-10},{type:'well',dx:10,dz:-14}]},
  {id:'town',name:'砂漠の町',x:-150,z:-25,type:'town',style:'adobe',n:11,landmarks:[{type:'mosque',dx:20,dz:-20},{type:'tower',dx:-24,dz:-24}]}],
 fields:[{crop:'palmoil',x0:-90,x1:-40,z0:150,z1:185,cell:5}],
 items:{pipe:{name:'パイプライン用の鉄管',kg:900,size:[5,.5,1],color:0x8a9096},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},dates:{name:'なつめやしの実の箱',kg:300,size:[1,.7,1],color:0x8a5a3a}},
 jobs:[
  {name:'鉄管を油田へ',from:'town',to:'field',item:'pipe',n:4,pay:1200,text:'パイプラインを延ばすための鉄管を油田へ運びます。長い荷物なので、曲がり角で振られないように走ります。'},
  {name:'水を作業員の宿舎へ',from:'town',to:'camp',item:'water',n:6,pay:800,text:'雨がほとんど降らない砂漠では、水は大切な荷物です。'},
  {name:'オアシスのなつめやしの実を町へ',from:'oasis',to:'town',item:'dates',n:8,pay:900,text:'オアシスでとれたなつめやしの実を町の市場へ運びます。砂の道は車輪がしずみやすい道です。'}],
 traffic:[{road:'A',kind:'npctruck',v:12},{road:'A',kind:'pickup',v:13,s:300}],
 radio:[{id:'sunny',text:'雲ひとつない晴れで、たいへん暑くなります。'},{id:'sand',text:'砂あらしのあとで、道に砂が流れこんでいます。'}],
 start:{x:-240,z:2,yaw:0}};
