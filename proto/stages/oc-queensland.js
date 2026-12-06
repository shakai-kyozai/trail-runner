// オセアニア州：オーストラリア・クイーンズランドのさとうきび
export default {
 id:'oc-queensland',area:'オセアニア州',name:'クイーンズランドのさとうきび畑',mapTitle:'海ぞいのさとうきび地帯（架空の地図）',
 intro:['オーストラリア北東部のクイーンズランド州の海ぞいは、暖かく雨の多い気候で、さとうきびの栽培がさかんです。収穫したさとうきびは、畑の中を走る小さな鉄道で製糖工場へ運ばれます。',
  '海ぞいの平野のすぐ西には山脈があり、山の斜面には熱帯の森が残っています。沖には大きなさんご礁が広がり、観光も大切な産業です。'],
 arrive:'海ぞいの道に着きました。M キーで紙の地図を開き、製糖工場の場所をたしかめましょう。',
 biome:'tropicalisland',elev:20,contour:2,seed:331,
 terrain:{base:34,amp:4,scale:.006,detail:2,rough:.3,slopes:[{x:-170,z:0,dx:-1,dz:0,g:.7,max:30}],peaks:[{x:-210,z:-120,h:35,r:80,sharp:1},{x:-200,z:140,h:30,r:80,sharp:1}],sea:{dir:'e',at:200,wave:8}},
 rivers:[{name:'山から流れる川',pts:[[-250,100],[-150,90],[-50,40],[60,10],[200,30]],width:16,depth:1.6,valley:3,valleyW:30}],
 roads:[
  {id:'A',name:'海ぞいの国道',kind:'asphalt',pts:[[100,-248],[110,-120],[90,0],[110,120],[100,248]],bridgeLimit:30,bridgeStyle:'concrete'},
  {id:'B',name:'さとうきび畑の道',kind:'dirt',pts:[[110,-120],[0,-110],[-70,-100],[-90,-60],[-60,0],[-40,80],[110,120]],ford:'ford'},
  {id:'C',name:'山の森への道',kind:'gravel',pts:[[-90,-60],[-130,-50],{zig:[[-140,-40],[-200,40],5,24]},[-215,50]]},
  {id:'T1',name:'西の林道',kind:'trail',ford:'ford',pts:[[92,-8],[72,-24],[20,-24],[-16,-56],[-44,-56],[-68,-76],[-120,-76],[-124,-72],[-124,-60],[-144,-44],[-160,-44],[-168,-36],[-176,-36],[-176,-24],[-168,-16],[-156,-12],[-144,4]]},
  {id:'T2',name:'北の林道',kind:'trail',ford:'ford',pts:[[92,-8],[-20,-8],[-24,-4],[-60,-4]]},
  {id:'T3',name:'北の林道2',kind:'trail',ford:'ford',pts:[[76,-116],[-8,-28],[-36,-28],[-60,-4]]},
  {id:'T4',name:'南の林道',kind:'trail',ford:'ford',pts:[[100,56],[92,56],[80,64],[24,64],[8,72],[-8,72],[-28,88]]}],
 blocks:[{x:19,z:-111}],
 places:[
  {id:'mill',name:'製糖工場',x:125,z:-140,type:'factory',n:0,landmarks:[{type:'factory',dx:16,dz:-14},{type:'silo',dx:-14,dz:-18,n:2}]},
  {id:'farm',name:'さとうきび農家',x:-75,z:-125,type:'farm',style:'queenslander',n:3},
  {id:'town',name:'海ぞいの町',x:120,z:140,type:'town',style:'queenslander',n:11,landmarks:[{type:'church',dx:22,dz:12}]},
  {id:'port',name:'砂糖の積み出し港',x:125,z:230,type:'factory',n:0,landmarks:[{type:'warehouse',dx:12,dz:-6,w:24,d:12},{type:'crane',dx:24,dz:8}]},
  {id:'banana',name:'山すその果物農家',x:-215,z:30,type:'farm',style:'queenslander',n:3}],
 rails:[{pts:[[125,-160],[0,-150],[-120,-150],[-160,-140]]}],
 fields:[{crop:'sugarcane',x0:-60,x1:80,z0:-90,z1:-20,cell:2.5},{crop:'sugarcane',x0:-30,x1:80,z0:50,z1:100,cell:2.5},{crop:'sugarcane',x0:-110,x1:30,z0:-230,z1:-160,cell:2.5},{crop:'sugarcane',x0:-30,x1:70,z0:150,z1:230,cell:2.5}],
 items:{sugar:{name:'砂糖の袋（パレット）',kg:800,size:[1.1,.8,1.1],color:0xf0ece2},fruit:{name:'バナナの箱',kg:350,size:[1.1,.8,1.1],color:0xe0c040}},
 jobs:[
  {name:'さとうきびを製糖工場へ',from:'farm',to:'mill',bulk:1,t:12,bulkName:'さとうきび',color:0x7a9a4a,pay:1000,text:'収穫したさとうきびは、時間がたつと糖分が減るので、すぐに工場へ運びます。'},
  {name:'砂糖を積み出し港へ',from:'mill',to:'port',item:'sugar',n:8,pay:1200,text:'工場でできた砂糖を、海ぞいの国道を通って港へ運びます。砂糖は船で外国へ輸出されます。'},
  {name:'バナナを海ぞいの町へ',from:'banana',to:'town',item:'fruit',n:8,pay:1200,text:'山すその農家から、つづら折りを下ってバナナを運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:13},{road:'A',kind:'pickup',v:13,s:250}],
 /* 地理ノートの見どころ（at＝その近くの地点の id） */
 sights:[{name:'さとうきび畑',at:'farm',text:'オーストラリア北東部の、暖かく雨の多い海岸ぞいで、さとうきびが育てられています。'},
  {name:'製糖工場',at:'mill',text:'さとうきびは、とり入れたらすぐに工場で汁をしぼり、砂糖にします。畑と工場の間を、小さな鉄道が結んでいます。'},
  {name:'砂糖の積み出し港',at:'port',text:'つくられた砂糖は、港から日本などへ輸出されます。沖には、グレートバリアリーフとよばれる大きなサンゴ礁があります。'}],
 /* 土地の人の頼まれごと（at＝いる地点、to＝届け先の地点） */
 people:[{at:'farm',who:'さとうきび農家',say:'刈ったさとうきびを、製糖工場へ運んでください。',item:'さとうきびの束',to:'mill',thanks:'ありがとうございます。工場は、収穫の時期には昼も夜も動いています。'},
  {at:'banana',who:'果物農家',say:'とれたバナナの箱を、海ぞいの町へ運んでください。',item:'バナナの箱',to:'town',thanks:'助かりました。町からトラックで大きな都市へ運びます。'}],
 radio:[{id:'sunny',text:'晴れてむし暑い日です。'},{id:'rain',text:'雨季の大雨で、畑の土の道がぬかるみ、川の水かさが増えています。'},{id:'fog',text:'朝の山すそは霧が出ています。'}],
 start:{x:100,z:-240,yaw:-Math.PI/2}};
