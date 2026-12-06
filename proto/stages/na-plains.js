// 北アメリカ州：グレートプレーンズのセンターピボットと小麦
export default {
 id:'na-plains',area:'北アメリカ州',name:'グレートプレーンズの円い畑',mapTitle:'グレートプレーンズの農場（架空の地図）',
 intro:['ロッキー山脈の東に広がるグレートプレーンズは、雨が少ない乾燥した大平原です。地下水をくみ上げ、長いアームで円をえがくように水をまくセンターピボットで、小麦やとうもろこしを作っています。',
  '平らに見える大平原も、川がけずった谷や崖があり、雨のあとは土の道がぬかるみます。'],
 arrive:'大平原の道に着きました。M キーで紙の地図を開き、穀物エレベーターの場所をたしかめましょう。',
 biome:'prairie',elev:700,contour:2,seed:191,
 terrain:{base:12,amp:5,scale:.005,detail:1,rough:.2,canyons:[{pts:[[-250,-60],[-120,-30],[0,-70],[120,-40],[250,-80]],depth:16,w:60},{pts:[[60,250],[80,150],[40,60],[0,-70]],depth:10,w:40}]},
 rivers:[{name:'谷の川',pts:[[-250,-60],[-120,-30],[0,-70],[120,-40],[250,-80]],width:9,depth:1.2,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'州道',kind:'asphalt',pts:[[-248,150],[0,150],[248,150]]},
  {id:'B',name:'南北の道',kind:'gravel',pts:[[-120,150],[-120,-248]],smooth:false,bridgeLimit:12,bridgeStyle:'wood'},
  {id:'C',name:'東の道',kind:'gravel',pts:[[150,150],[150,-248]],smooth:false},
  {id:'D',name:'谷を下る道',kind:'dirt',pts:[[-120,-140],[-60,-140],[-10,-110],[0,-75],[20,-20],[40,40],[100,80],[150,80]],ford:'ford'},
  {id:'T1',name:'北のけもの道',kind:'trail',ford:'ford',pts:[[152,-180],[44,-180],[32,-168],[-56,-168],[-84,-144]]},
  {id:'T2',name:'北のけもの道2',kind:'trail',ford:'ford',pts:[[152,-212],[128,-212],[120,-208],[64,-152],[-36,-152],[-44,-144],[-52,-144],[-48,-140],[-48,-132],[-12,-108],[-4,-92]]},
  {id:'T3',name:'北のけもの道3',kind:'trail',ford:'ford',pts:[[0,152],[0,72],[4,68],[4,-8],[0,-12],[0,-32],[4,-32],[-12,-44],[-12,-52],[-28,-68],[-4,-92]]},
  {id:'T4',name:'北のけもの道4',kind:'trail',ford:'ford',pts:[[152,-120],[144,-108],[144,-80],[132,-68],[52,-68],[32,-76],[20,-88],[8,-88],[4,-92],[0,-88],[-4,-92]]}],
 blocks:[{x:69,z:63}],
 places:[
  {id:'elev',name:'穀物エレベーター',x:0,z:170,type:'factory',n:0,landmarks:[{type:'silo',dx:-10,dz:16,n:5},{type:'tower',dx:40,dz:18}]},
  {id:'farmw',name:'西の農場',x:-140,z:-200,type:'farm',style:'gable',n:3,landmarks:[{type:'silo',dx:-20,dz:0,n:2}]},
  {id:'farme',name:'東の農場',x:170,z:-180,type:'farm',style:'gable',n:3},
  {id:'town',name:'平原の町',x:-200,z:170,type:'town',style:'gable',n:10,landmarks:[{type:'church',dx:20,dz:12}]}],
 fields:[{crop:'wheat',x0:-240,x1:-140,z0:-140,z1:-80,cell:3},{crop:'wheat',x0:-100,x1:-20,z0:40,z1:120,cell:3},{crop:'corn',x0:170,x1:240,z0:-140,z1:-80,cell:3},{crop:'wheat',x0:170,x1:240,z0:0,z1:120,cell:3}],
 landmarks:[{type:'pivot',x:-60,z:-210,r:45},{type:'pivot',x:60,z:-200,r:45},{type:'pivot',x:-190,z:40,r:45},{type:'pivot',x:210,z:-230,r:30}],
 items:{wheat:{name:'小麦の袋（パレット）',kg:700,size:[1.1,.8,1.1],color:0xd8c080}},
 jobs:[
  {name:'西の農場の小麦をエレベーターへ',from:'farmw',to:'elev',bulk:1,t:12,bulkName:'小麦',color:0xd8c080,pay:1100,text:'収穫した小麦をダンプトラックで運びます。'},
  {name:'東の農場のとうもろこしをエレベーターへ',from:'farme',to:'elev',bulk:1,t:12,bulkName:'とうもろこし',color:0xe0b44e,pay:1100,text:'東の農場から、まっすぐな砂利道を北へ走ります。'},
  {name:'小麦の種を西の農場へ',from:'town',to:'farmw',item:'wheat',n:6,pay:900,text:'秋にまく小麦の種を、町から西の農場へ届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:12},{road:'A',kind:'pickup',v:12,s:300}],
 /* 地理ノートの見どころ（at＝その近くの地点の id） */
 sights:[{name:'円い畑',at:'farmw',text:'地下水をくみ上げ、長いアームを回転させて水をまくため、畑が円い形になります（センターピボット）。'},
  {name:'穀物エレベーター',at:'elev',text:'とれた小麦やとうもろこしは穀物エレベーターにたくわえられ、鉄道で港へ運ばれて世界中に輸出されます。アメリカは「世界の食料庫」ともよばれます。'},
  {name:'適地適作',at:'town',text:'アメリカでは、気候や土に合った作物を地域ごとに育てる適地適作が行われています。グレートプレーンズでは、小麦の栽培や牛の放牧がさかんです。'}],
 /* 土地の人の頼まれごと（at＝いる地点、to＝届け先の地点） */
 people:[{at:'farme',who:'東の農場の人',say:'センターピボットの部品を、西の農場へ届けてください。',item:'ピボットの部品',to:'farmw',thanks:'ありがとうございます。水がまけないと、雨の少ないこの土地では作物が育ちません。'},
  {at:'town',who:'町の人',say:'穀物エレベーターで働く人に、新聞を届けてください。',item:'新聞の束',to:'elev',thanks:'助かりました。小麦の値段が、毎日新聞にのっています。'}],
 radio:[{id:'sunny',text:'乾いた晴れの日です。風が強く吹いています。'},{id:'rain',text:'雷雨のあとで、土の道がぬかるんでいます。'},{id:'closed',text:'南北の道の木の橋は、点検のため通れません。',closed:'南北の道'},{id:'dust',text:'強い風で、畑の土ぼこりが舞っています。'},{id:'herd',text:'牛の群れが道をわたっています。止まって待ちます。',animal:'cow'}],
 start:{x:-240,z:150,yaw:0}};
