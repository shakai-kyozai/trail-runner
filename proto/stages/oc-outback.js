// オセアニア州：オーストラリア内陸の羊の牧場
export default {
 id:'oc-outback',area:'オセアニア州',name:'オーストラリア内陸の羊の牧場',mapTitle:'内陸の大牧場（架空の地図）',
 intro:['オーストラリアの内陸は、雨が少なく乾燥した土地が広がっています。日本の県ほどの広さがある大きな牧場で、羊や牛を放牧しています。',
  '川の多くはふだん水のない「かれ川」で、地下水を風車でくみ上げて家畜に飲ませています。羊毛はオーストラリアの代表的な輸出品の一つです。'],
 arrive:'内陸の道に着きました。牧場の建物までは長い道のりです。M キーで紙の地図を開きましょう。',
 biome:'outback',elev:300,contour:2,seed:311,treeMul:.7,
 terrain:{base:6,amp:4,scale:.005,detail:1.5,rough:.3,peaks:[{x:-170,z:170,h:28,r:80,sharp:1},{x:-90,z:200,h:22,r:60,sharp:1},{x:180,z:-190,h:24,r:70,sharp:1}],
  canyons:[{pts:[[-250,40],[-130,20],[-40,60],[60,30],[160,70],[250,40]],depth:5,w:30},{pts:[[100,-250],[80,-130],[110,-40],[60,30]],depth:4,w:24}]},
 rivers:[{name:'かれ川',pts:[[-250,40],[-130,20],[-40,60],[60,30],[160,70],[250,40]],width:14,depth:.35,valley:0,valleyW:14}],
 roads:[
  {id:'A',name:'内陸の幹線道路',kind:'asphalt',pts:[[-248,-120],[-100,-110],[60,-130],[248,-120]],bridgeLimit:0},
  {id:'B',name:'牧場への道',kind:'dirt',pts:[[-100,-110],[-110,-30],[-90,40],[-60,110],[-30,170]],ford:'ford'},
  {id:'C',name:'放牧地の道',kind:'dirt',pts:[[-90,40],[0,80],[120,110],[200,150]],ford:'ford'},
  {id:'D',name:'線路の駅への道',kind:'gravel',pts:[[60,-130],[150,-80],[210,-40]],ford:'ford'},
  {id:'T1',name:'東のけもの道',kind:'trail',ford:'ford',pts:[[200,152],[200,128],[176,104],[168,104],[124,84],[116,84],[84,52],[64,40],[80,16],[128,-28],[200,-28],[212,-40]]},
  {id:'T2',name:'東のけもの道2',kind:'trail',ford:'ford',pts:[[212,-124],[212,-68],[228,-52],[228,-32],[208,-12],[200,-12],[152,36],[104,36],[92,48],[96,52],[96,60],[120,84],[132,88],[144,100],[144,120]]},
  {id:'T3',name:'南のけもの道',kind:'trail',ford:'ford',pts:[[-28,172],[24,172],[28,168],[168,168],[172,164],[188,164],[200,152]]},
  {id:'T4',name:'東のけもの道3',kind:'trail',ford:'ford',pts:[[40,92],[40,64],[44,60],[36,60],[80,20],[80,-20],[96,-40],[96,-88],[92,-92],[92,-112]]}],
 blocks:[{x:-109,z:-37}],
 places:[
  {id:'station',name:'大牧場の母屋',x:-25,z:190,type:'farm',style:'tin',n:5,landmarks:[{type:'windmill',dx:22,dz:-8},{type:'tanks',dx:-20,dz:-14}]},
  {id:'paddock',name:'東の放牧地の小屋',x:205,z:170,type:'camp',style:'tin',n:2,landmarks:[{type:'windmill',dx:-14,dz:-12}]},
  {id:'rail',name:'線路の駅',x:220,z:-20,type:'factory',n:1,landmarks:[{type:'station',dx:-4,dz:16},{type:'warehouse',dx:-20,dz:-10,w:16,d:10}]},
  {id:'town',name:'内陸の小さな町',x:-200,z:-130,type:'town',style:'tin',n:9,landmarks:[{type:'tower',dx:20,dz:-14}]}],
 rails:[{pts:[[100,-250],[180,-80],[240,0],[250,30]]}],
 landmarks:[{type:'windmill',x:-150,z:-20},{type:'windmill',x:60,z:-30},{type:'windmill',x:150,z:200}],
 fields:[],
 items:{wool:{name:'羊毛の俵',kg:200,size:[1.2,1,1.2],color:0xe8e0cc},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a},fuel:{name:'燃料のドラム缶',kg:220,size:[.9,1,.9],color:0xb03a2e}},
 jobs:[
  {name:'羊毛を線路の駅へ',from:'station',to:'rail',item:'wool',n:10,pay:1300,text:'刈り取った羊毛の俵を、線路の駅まで運びます。牧場から駅までは遠く、かれ川を何度もわたります。'},
  {name:'干し草を東の放牧地へ',from:'town',to:'paddock',item:'hay',n:4,pay:1300,text:'日照りで草が少ないので、羊のえさの干し草を届けます。'},
  {name:'燃料を大牧場の母屋へ',from:'town',to:'station',item:'fuel',n:10,pay:1100,text:'発電機や車に使う燃料を届けます。町までは遠いので、まとめて運びます。'},
  {name:'水を東の放牧地へ',from:'station',to:'paddock',item:'water',n:6,pay:900,text:'風車の井戸の水が少ない放牧地へ、水を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:14}],
 /* 地理ノートの見どころ（at＝その近くの地点の id） */
 sights:[{name:'内陸の大牧場',at:'station',text:'オーストラリアの内陸は雨が少なく、広い土地で羊や牛を放牧しています。羊毛は大切な輸出品です。'},
  {name:'地下水の井戸',at:'paddock',text:'地下深くの水をくみ上げる井戸（掘り抜き井戸）の水を、家畜に飲ませています。'},
  {name:'人の少ない内陸',at:'town',text:'オーストラリアの人口の多くは海岸ぞいの都市に集まり、内陸には人がほとんど住んでいません。'}],
 /* 土地の人の頼まれごと（at＝いる地点、to＝届け先の地点） */
 people:[{at:'station',who:'牧場の人',say:'放牧地の小屋へ、井戸のポンプの部品を届けてください。',item:'ポンプの部品',to:'paddock',thanks:'ありがとうございます。井戸が止まると、羊が水を飲めなくなります。'},
  {at:'rail',who:'駅の人',say:'羊毛の取り引きの書類を、大牧場の母屋へ届けてください。',item:'書類の封筒',to:'station',thanks:'助かりました。羊毛は鉄道で港へ運ばれます。'}],
 radio:[{id:'sunny',text:'雲ひとつない晴れ。日ざしが強く、乾いた風が吹いています。'},{id:'rain',text:'めずらしい大雨で、かれ川に水が流れ、赤い土の道がぬかるんでいます。'},{id:'dust',text:'乾いた風で、赤い砂ぼこりが舞っています。'},{id:'herd',text:'羊の群れが道をわたっています。止まって待ちます。',animal:'sheep'}],
 start:{x:-240,z:-120,yaw:0}};
