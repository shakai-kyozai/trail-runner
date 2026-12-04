// オセアニア州：オーストラリア・ピルバラの鉄鉱石
export default {
 id:'oc-pilbara',area:'オセアニア州',name:'オーストラリア・ピルバラの鉄山',mapTitle:'ピルバラの台地と鉄山（架空の地図）',
 intro:['オーストラリア北西部のピルバラ地方は、赤い岩の台地が続く乾燥した地域で、世界有数の鉄鉱石の産地です。露天掘りで掘り出した鉄鉱石は、長い貨物列車で港へ運ばれ、日本や中国などへ輸出されます。',
  'この土地には、古くから先住民のアボリジニの人々が暮らしてきました。鉱山の開発では、先住民の土地や文化を守ることも課題になっています。'],
 arrive:'鉄山の町に着きました。赤い土の道は、雨のあとにはぬかるみます。M キーで紙の地図を開きましょう。',
 biome:'outback',elev:500,contour:5,seed:301,treeMul:.6,rocks:120,
 terrain:{base:12,amp:5,scale:.006,detail:2,rough:.35,mesa:{h:22,th:.22,edge:.035,scale:.008},pits:[{x:110,z:110,r:95,d:42,step:6}],
  canyons:[{pts:[[-250,-40],[-150,-60],[-60,-20],[20,-70],[120,-40],[250,-60]],depth:9,w:30}]},
 rivers:[{name:'かれ川',pts:[[-250,-40],[-150,-60],[-60,-20],[20,-70],[120,-40],[250,-60]],width:10,depth:.4,valley:0,valleyW:12}],
 roads:[
  {id:'A',name:'鉱山の幹線道路',kind:'gravel',pts:[[-248,-150],[-120,-140],[0,-160],[140,-150],[248,-160]]},
  {id:'B',name:'鉄山への道',kind:'gravel',pts:[[0,-160],[10,-60],[0,20],[20,60],[170,30],[215,60],[222,130],[212,180],[188,208],[160,215],{zig:[[145,212],[115,125],4,26]},[112,115]],ford:'ford'},
  {id:'C',name:'積みこみ駅への道',kind:'dirt',pts:[[0,20],[-90,40],[-170,30],[-205,80]]}],
 places:[
  {id:'pit',name:'露天掘りの穴の底',x:112,z:112,type:'factory',n:0},
  {id:'load',name:'鉄道の積みこみ駅',x:-210,z:95,type:'factory',n:0,landmarks:[{type:'station',dx:-10,dz:22},{type:'orepile',dx:16,dz:12,r:10,h:6,color:0x8a3a24},{type:'conveyor',dx:0,dz:20,len:24}]},
  {id:'town',name:'鉱山の町',x:-130,z:-160,type:'town',style:'tin',n:12,landmarks:[{type:'tower',dx:26,dz:-12}]},
  {id:'camp',name:'作業員の宿舎',x:150,z:-170,type:'camp',style:'tin',n:6}],
 rails:[{pts:[[-250,120],[-210,118],[-100,140],[60,250]]}],
 fields:[],
 items:{fuel:{name:'燃料のドラム缶',kg:220,size:[.9,1,.9],color:0xb03a2e},parts:{name:'機械の部品の箱',kg:800,size:[1.2,1,1.2],color:0x5a6a7a},food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'鉄鉱石を積みこみ駅へ',from:'pit',to:'load',bulk:1,t:16,bulkName:'鉄鉱石',color:0x8a3a24,pay:1500,text:'露天掘りの穴の底で鉄鉱石を積み、鉄道の駅へ運びます。鉄鉱石は列車で港へ運ばれ、船で輸出されます。'},
  {name:'機械の部品を穴の底へ',from:'town',to:'pit',item:'parts',n:4,pay:1300,text:'大きな採掘機械の部品を届けます。かれ川は浅瀬でわたります。'},
  {name:'食料を作業員の宿舎へ',from:'town',to:'camp',item:'food',n:6,pay:800,text:'鉱山で働く人の宿舎へ食料を届けます。遠くの都市から飛行機で通って働く人も多くいます。'},
  {name:'燃料を積みこみ駅へ',from:'town',to:'load',item:'fuel',n:10,pay:1000,text:'駅の機械に使う燃料を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:12},{road:'B',kind:'npctruck',v:8}],
 radio:[{id:'sunny',text:'晴れてとても暑い日です。赤い土ぼこりに気をつけます。'},{id:'rain',text:'熱帯低気圧の大雨のあとで、かれ川に水が流れ、道がぬかるんでいます。'}],
 start:{x:-240,z:-150,yaw:0}};
