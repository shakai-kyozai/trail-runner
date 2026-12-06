// 南アメリカ州：ブラジル・アマゾンの熱帯林と川
export default {
 id:'sa-amazon',area:'南アメリカ州',name:'ブラジル・アマゾンの川と森',mapTitle:'アマゾン川の支流ぞい（架空の地図）',
 intro:['アマゾン川の流域には、世界最大の熱帯林が広がっています。雨が多く、川は雨季になると水かさが増し、森が水につかる所もあります。',
  '森を切り開いた道路は、牧場や畑を広げることにも使われ、熱帯林の減少が問題になっています。人や物の移動には、川の船もよく使われます。'],
 arrive:'森の中の道に着きました。土の道は雨でぬかるみやすく、小さな川は浅瀬でわたります。M キーで紙の地図を開きましょう。',
 ground:{grass:'lp_grass_amazon'},/* 地面のテクスチャ：シダとこけ、黒い腐植土の林床 */biome:'rainforest',elev:60,contour:2,seed:251,treeMul:1.25,
 terrain:{base:5,amp:4,scale:.008,detail:2,rough:.3},
 rivers:[
  {name:'大きな支流',pts:[[-250,170],[-120,150],[0,180],[120,160],[250,190]],width:42,depth:3,valley:3,valleyW:60},
  {name:'森の小川',pts:[[-60,-250],[-80,-150],[-40,-60],[-70,40],[-40,160]],width:9,depth:1.1,valley:2,valleyW:16},
  {name:'東の小川',pts:[[150,-250],[130,-140],[160,-40],[130,60],[150,170]],width:10,depth:1.2,valley:2,valleyW:18}],
 roads:[
  {id:'A',name:'森を切り開いた道路',kind:'gravel',pts:[[-248,-120],[-150,-110],[-40,-130],[60,-110],[180,-120],[248,-100]],bridgeLimit:20,bridgeStyle:'concrete'},
  {id:'B',name:'川の港への道',kind:'dirt',pts:[[60,-110],[40,-20],[20,60],[30,120]]},
  {id:'C',name:'伐採地への道',kind:'dirt',pts:[[-150,-110],[-160,-20],[-120,40],[-30,80],[20,60]],ford:'ford'},
  {id:'D',name:'東の村への道',kind:'dirt',pts:[[180,-120],[200,-40],[100,40],[60,60],[40,70]],ford:'ford'},
  {id:'T1',name:'南の林道',kind:'trail',ford:'ford',pts:[[32,120],[44,108],[48,96],[68,76],[68,56]]},
  {id:'T2',name:'東の林道',kind:'trail',ford:'ford',pts:[[4,72],[24,72],[40,88],[68,88],[92,68],[100,68],[120,48],[116,40],[108,40],[120,28]]},
  {id:'T3',name:'東の林道2',kind:'trail',ford:'ford',pts:[[40,-28],[64,8],[64,16],[68,20],[68,56]]},
  {id:'T4',name:'東の林道3',kind:'trail',ford:'ford',pts:[[28,20],[44,20],[48,24],[88,24],[96,36],[100,36],[140,8],[152,12],[160,4],[160,-4]]}],
 blocks:[{x:73,z:-111}],
 places:[
  {id:'port',name:'川の港',x:40,z:130,type:'market',style:'stilt',n:6,landmarks:[{type:'crane',dx:-20,dz:6},{type:'warehouse',dx:18,dz:-6,w:16,d:10}]},
  {id:'logging',name:'森の伐採地',x:-170,z:-5,type:'camp',style:'tin',n:2},
  {id:'town',name:'道路ぞいの町',x:-160,z:-135,type:'town',style:'tin',n:10,landmarks:[{type:'church',dx:20,dz:-14},{type:'sawmill',dx:-22,dz:-10}]},
  {id:'east',name:'東の村',x:210,z:-30,type:'village',style:'stilt',n:7},
  {id:'ranch',name:'牧場',x:200,z:-140,type:'farm',style:'tin',n:3}],
 fields:[{crop:'soy',x0:80,x1:150,z0:-230,z1:-160,cell:2.5},{crop:'soy',x0:200,x1:245,z0:-230,z1:-160,cell:2.5}],
 items:{nuts:{name:'ブラジルナッツの袋',kg:400,size:[1.1,.8,1.1],color:0x8a6040},fuel:{name:'燃料のドラム缶',kg:220,size:[.9,1,.9],color:0xb03a2e},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'丸太を道路ぞいの町の製材所へ',from:'logging',to:'town',item:'logs',n:4,pay:1300,text:'森で切り出した丸太を製材所へ運びます。許可を受けた伐採だけが認められています。'},
  {name:'森でとれたナッツを川の港へ',from:'east',to:'port',item:'nuts',n:8,pay:1200,text:'村の人が森で集めたブラジルナッツを、船に積むため川の港へ運びます。森を切らずに収入を得る方法の一つです。'},
  {name:'燃料を東の村へ',from:'port',to:'east',item:'fuel',n:10,pay:1100,text:'船で運ばれてきた燃料を村へ届けます。小川は浅瀬でわたります。'},
  {name:'日用品を伐採地へ',from:'port',to:'logging',item:'supply',n:6,pay:1000,text:'森の小川をわたって、伐採地へ日用品を届けます。'}],
 traffic:[{road:'A',kind:'logtruck',v:10}],
 /* 地理ノートの見どころ（at＝その近くの地点の id） */
 sights:[{name:'熱帯林',at:'east',text:'アマゾン川の流域には、世界最大の熱帯林が広がっています。'},
  {name:'切り開かれた森',at:'logging',text:'道路をつくり、森を切り開いて牧場や畑を広げてきたため、熱帯林が減っています。'},
  {name:'川の港',at:'port',text:'道路が少ないアマゾンでは、川が大切な交通路で、船で人や物を運んでいます。'}],
 /* 土地の人の頼まれごと（at＝いる地点、to＝届け先の地点） */
 people:[{at:'port',who:'港の人',say:'船で届いた薬を、東の村へ届けてください。',item:'薬の箱',to:'east',thanks:'ありがとうございます。村から町の病院までは、船で何時間もかかります。'},
  {at:'east',who:'東の村の人',say:'森でとれたブラジルナッツを、川の港へ運んでください。',item:'ブラジルナッツの袋',to:'port',thanks:'助かりました。森を切らずにとれる作物は、村の大切な収入です。'}],
 radio:[{id:'rain',text:'雨季の大雨で、土の道がぬかるんでいます。小川の水かさも増えています。'},{id:'sunny',text:'雨のやんだ晴れ間です。むし暑い一日になります。'},{id:'fog',text:'川から霧が上がっています。'}],
 start:{x:-240,z:-120,yaw:0}};
