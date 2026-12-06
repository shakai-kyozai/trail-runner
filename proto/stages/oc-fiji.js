// オセアニア州：フィジーの島のさとうきびと観光
export default {
 id:'oc-fiji',area:'オセアニア州',name:'フィジーの島',mapTitle:'火山の島の海ぞい（架空の地図）',
 intro:['南太平洋のフィジーは、火山の島とさんご礁の島からなる国です。島の乾いた側ではさとうきびが作られ、砂糖が大切な輸出品になっています。',
  '海ぞいにはリゾートホテルがあり、観光も大きな産業です。島の中央は火山の山で、海ぞいから山の村へは急な坂を登ります。'],
 arrive:'島の海ぞいの道に着きました。M キーで紙の地図を開き、製糖工場と港の場所をたしかめましょう。',
 biome:'tropicalisland',elev:0,contour:5,seed:351,
 terrain:{base:8,amp:5,scale:.007,detail:2,rough:.35,peaks:[{x:-20,z:-150,h:80,r:140,crater:14},{x:180,z:-180,h:40,r:80,sharp:1}],sea:{dir:'s',at:200,wave:12}},
 rivers:[{name:'島の川',pts:[[-60,-80],[-120,0],[-100,90],[-140,230]],width:10,depth:1.2,valley:3,valleyW:20}],
 roads:[
  {id:'A',name:'海ぞいの道',kind:'asphalt',pts:[[-248,150],[-140,140],[0,160],[120,145],[248,150]],bridgeLimit:20,bridgeStyle:'concrete'},
  {id:'B',name:'さとうきび畑の道',kind:'dirt',pts:[[-140,140],[-180,60],[-200,-20]]},
  {id:'C',name:'山の村への道',kind:'dirt',pts:[[0,160],[20,90],{zig:[[25,80],[60,-60],7,24]},[70,-75]]},
  {id:'D',name:'リゾートへの道',kind:'gravel',pts:[[120,145],[180,175],[220,180]]},
  {id:'T1',name:'西の林道',kind:'trail',ford:'ford',pts:[[-200,-20],[-172,-20],[-160,-32],[-112,-32],[-108,-36],[-100,-24],[-76,-4],[-20,-4],[-4,-16],[4,-16],[16,-28],[24,-28],[32,-44]]},
  {id:'T2',name:'東の林道',kind:'trail',ford:'ford',pts:[[72,-76],[100,-108],[100,-120],[108,-124],[124,-100],[124,-80],[140,-68],[140,-48],[144,-44],[144,104],[148,108],[148,128],[156,144]]},
  {id:'T3',name:'東の林道2',kind:'trail',ford:'ford',pts:[[220,180],[220,132],[116,28],[116,20],[92,-4],[92,-12],[84,-20],[76,-16],[72,-20]]},
  {id:'T4',name:'西の林道2',kind:'trail',ford:'ford',pts:[[-180,64],[-120,64],[-112,76],[-100,60],[-92,68],[-92,64],[-76,64],[-72,56],[-64,52],[0,-16],[16,-28],[24,-28],[32,-44]]}],
 blocks:[{x:51,z:65}],
 places:[
  {id:'mill',name:'製糖工場',x:-170,z:165,type:'factory',n:0,landmarks:[{type:'factory',dx:-12,dz:14},{type:'tanks',dx:16,dz:16}]},
  {id:'farm',name:'さとうきび農家',x:-210,z:-35,type:'farm',style:'tin',n:3},
  {id:'port',name:'島の港町',x:20,z:180,type:'town',style:'tin',n:11,landmarks:[{type:'crane',dx:-20,dz:16},{type:'church',dx:22,dz:-10}]},
  {id:'resort',name:'海ぞいのリゾート',x:220,z:195,type:'village',style:'bure',n:7},
  {id:'mountain',name:'山の村',x:75,z:-90,type:'village',style:'bure',n:7}],
 rails:[{pts:[[-170,160],[-215,100],[-235,0],[-230,-60]]}],
 fields:[{crop:'sugarcane',x0:-250,x1:-200,z0:20,z1:120,cell:2.5},{crop:'sugarcane',x0:-170,x1:-120,z0:-60,z1:80,cell:2.5},{crop:'sugarcane',x0:-250,x1:-190,z0:-110,z1:-50,cell:2.5}],
 items:{sugar:{name:'砂糖の袋（パレット）',kg:800,size:[1.1,.8,1.1],color:0xf0ece2},food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a},taro:{name:'タロいもの袋',kg:400,size:[1.1,.8,1.1],color:0x8a6a6a}},
 jobs:[
  {name:'さとうきびを製糖工場へ',from:'farm',to:'mill',bulk:1,t:12,bulkName:'さとうきび',color:0x7a9a4a,pay:900,text:'収穫したさとうきびを工場へ運びます。'},
  {name:'砂糖を島の港町へ',from:'mill',to:'port',item:'sugar',n:8,pay:1000,text:'砂糖を港へ運びます。砂糖は船で外国へ輸出されます。'},
  {name:'食料を海ぞいのリゾートへ',from:'port',to:'resort',item:'food',n:6,pay:1000,text:'観光客が泊まるリゾートへ、船で運ばれた食料を届けます。'},
  {name:'タロいもを島の港町へ',from:'mountain',to:'port',item:'taro',n:6,pay:1400,text:'山の村で作るタロいもは、島の人々の主食の一つです。急な坂を下って市場へ運びます。'}],
 traffic:[{road:'A',kind:'minibus',v:11},{road:'A',kind:'npctruck',v:10,s:300}],
 /* 地理ノートの見どころ（at＝その近くの地点の id） */
 sights:[{name:'さとうきび畑',at:'farm',text:'フィジーでは、さとうきびの栽培と砂糖づくりが大切な産業です。'},
  {name:'インド系の人びと',at:'mill',text:'さとうきび畑で働く人として、イギリスの植民地だった時代に、インドから多くの人が移り住みました。そのため、フィジーにはインド系の人びとも多くくらしています。'},
  {name:'サンゴ礁の海',at:'resort',text:'島のまわりにはサンゴ礁が広がり、観光が大切な収入源になっています。'}],
 /* 土地の人の頼まれごと（at＝いる地点、to＝届け先の地点） */
 people:[{at:'farm',who:'さとうきび農家',say:'刈ったさとうきびを、製糖工場へ運んでください。',item:'さとうきびの束',to:'mill',thanks:'ありがとうございます。さとうきびは刈ったらすぐにしぼらないと、あまみが減ってしまいます。'},
  {at:'port',who:'港町の人',say:'山の村の学校へ、ノートを届けてください。',item:'ノートの箱',to:'mountain',thanks:'助かりました。山の村へ行く道は、雨が降るとぬかるみます。'}],
 radio:[{id:'sunny',text:'よく晴れた南の島の一日です。'},{id:'rain',text:'スコールのあとで、山の土の道がぬかるんでいます。'},{id:'market',text:'今日は港町の市場の日です。町の道が混み合っています。'}],
 start:{x:-240,z:150,yaw:0}};
