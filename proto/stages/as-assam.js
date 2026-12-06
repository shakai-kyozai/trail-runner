// アジア州：インド・アッサム地方の茶畑（丘陵と大きな川）
export default {
 id:'as-assam',area:'アジア州',name:'インド・アッサムの茶畑',mapTitle:'アッサムの茶園（架空の地図）',
 intro:['インド北東部のアッサム地方は、雨が多く、茶の栽培がさかんです。ゆるやかな丘の斜面に、きれいにかりこまれた茶畑が広がっています。',
  'つみとった茶葉は、その日のうちに茶園の工場で加工されます。大きな川の近くでは、雨季に道が水につかることがあります。'],
 arrive:'川ぞいの道に着きました。丘の上には茶園の工場があります。M キーで紙の地図を開きましょう。',
 biome:'rainforest',elev:100,contour:2,seed:41,treeMul:.6,
 terrain:{base:6,amp:12,scale:.006,detail:2,rough:.3,peaks:[{x:-120,z:-120,h:26,r:90},{x:100,z:-150,h:30,r:100},{x:150,z:40,h:20,r:70},{x:-170,z:60,h:18,r:70}]},
 rivers:[{name:'大きな川',pts:[[-250,200],[-120,185],[0,205],[120,190],[250,210]],width:22,depth:2,valley:4,valleyW:40},{name:'丘の小川',pts:[[10,-250],[0,-150],[30,-60],[-10,40],[20,120],[0,196]],width:6,depth:1.2,valley:5,valleyW:22}],
 roads:[
  {id:'A',name:'川ぞいの道',kind:'asphalt',pts:[[-248,150],[-120,140],[0,152],[120,140],[248,150]]},
  {id:'B',name:'茶園の道',kind:'gravel',pts:[[-120,140],[-110,60],[-80,0],[-60,-60],[-30,-110],[30,-130],[90,-110]]},
  {id:'C',name:'東の丘の道',kind:'dirt',pts:[[120,140],[110,80],[140,20],[160,-40],[90,-110]],ford:'ford'},
  {id:'D',name:'小川ぞいの道',kind:'dirt',pts:[[0,152],[15,80],[-15,20],[-60,-60]],bridgeLimit:10,bridgeStyle:'wood'},
  {id:'T1',name:'東の林道',kind:'trail',ford:'ford',pts:[[-76,-12],[-40,-8],[-40,-12],[-20,-16],[-12,-24],[0,-24],[8,-32],[16,-32],[108,68],[116,56],[120,56]]},
  {id:'T2',name:'東の林道2',kind:'trail',ford:'ford',pts:[[156,-48],[116,-44],[92,-28],[68,-28],[44,-8],[32,-8],[20,0],[8,-8],[0,-8],[-16,16]]},
  {id:'T3',name:'東の林道3',kind:'trail',ford:'ford',pts:[[84,-112],[84,-100],[80,-100],[84,-92],[72,-80],[64,-80],[68,-72],[64,-68],[68,-64],[60,-60],[64,-56],[56,-56],[56,-44],[16,-4],[0,-8],[-12,8],[-12,20],[-24,32],[-24,68],[-8,84],[-8,92],[8,108],[8,116]]},
  {id:'T4',name:'東の林道4',kind:'trail',ford:'ford',pts:[[160,-36],[156,-40],[132,-28],[80,24],[56,24],[12,64]]}],
 blocks:[{x:-47,z:149}],
 places:[
  {id:'factory',name:'茶園の工場',x:90,z:-125,type:'factory',n:0,landmarks:[{type:'teafactory',dx:12,dz:-14}]},
  {id:'labor',name:'茶園の村',x:-80,z:-15,type:'village',style:'tin',n:8},
  {id:'east',name:'東の茶園',x:160,z:-50,type:'farm',style:'tin',n:3},
  {id:'town',name:'川ぞいの町',x:-120,z:160,type:'town',style:'tin',n:10,landmarks:[{type:'station',dx:30,dz:12}]}],
 fields:[{crop:'tea',x0:-60,x1:20,z0:-90,z1:-40,cell:2.5},{crop:'tea',x0:-170,x1:-110,z0:-60,z1:0,cell:2.5},{crop:'tea',x0:20,x1:80,z0:-60,z1:-10,cell:2.5},{crop:'tea',x0:170,x1:230,z0:-100,z1:-30,cell:2.5},{crop:'tea',x0:60,x1:120,z0:20,z1:80,cell:2.5},{crop:'rice',x0:-60,x1:0,z0:90,z1:130,cell:2.5}],
 items:{tealeaf:{name:'つみとった茶葉のかご',kg:250,size:[1.2,1,1.2],color:0x6a8a4a},tea:{name:'茶の箱',kg:350,size:[1,.8,1],color:0xb48a5a}},
 jobs:[
  {name:'つみとった茶葉を工場へ',from:'labor',to:'factory',item:'tealeaf',n:8,pay:800,text:'村でつみとった茶葉を、新しいうちに工場へ運びます。茶葉は軽いけれど、かごが高く積まれていて揺れやすい荷物です。'},
  {name:'東の茶園の茶葉を工場へ',from:'east',to:'factory',item:'tealeaf',n:8,pay:900,text:'東の丘の茶園から運びます。小川は浅瀬でわたります。'},
  {name:'できた茶を駅へ',from:'factory',to:'town',item:'tea',n:8,pay:900,text:'工場でできた茶を、川ぞいの町の駅へ運びます。茶はインド国内や外国へ送られます。'}],
 traffic:[{road:'A',kind:'decotruck',v:8},{road:'A',kind:'lighttruck',v:9,s:300},{road:'A',kind:'threewheel',v:7,s:150}],
 radio:[{id:'sunny',text:'くもりですが、雨は降らない見こみです。'},{id:'rain',text:'雨季の大雨で、丘の道がぬかるんでいます。'},{id:'closed',text:'小川ぞいの道の木の橋は、増水のため通れません。',closed:'小川ぞいの道'}],
 start:{x:-240,z:150,yaw:0}};
