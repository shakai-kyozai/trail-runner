// アフリカ州：エジプト・ナイル川の灌漑農地と砂漠
export default {
 id:'af-nile',area:'アフリカ州',name:'エジプト・ナイル川の緑の帯',mapTitle:'ナイル川ぞいの農村（架空の地図）',
 intro:['エジプトは国土のほとんどが砂漠ですが、ナイル川の水を引いた灌漑によって、川ぞいの細長い土地で小麦や綿花、さとうきびなどが作られています。',
  '緑の農地と砂漠の境目ははっきりしていて、少し離れると岩と砂の高台になります。農地の中には水路が網の目のように通っています。'],
 arrive:'ナイル川ぞいの道に着きました。M キーで紙の地図を開き、砂漠の高台への道をたしかめましょう。',
 biome:'desert',elev:80,contour:2,seed:181,rocks:70,
 terrain:{base:20,amp:4,scale:.006,detail:1.5,rough:.3,canyons:[{pts:[[-20,-250],[10,-120],[-10,0],[20,120],[0,250]],depth:17,w:190}],mesa:{h:8,th:.2,edge:.05,scale:.01}},
 rivers:[{name:'ナイル川',pts:[[-20,-250],[10,-120],[-10,0],[20,120],[0,250]],width:30,depth:2.5,valley:0,valleyW:30},{name:'用水路',pts:[[-80,-250],[-60,-120],[-75,0],[-55,120],[-70,250]],width:4,depth:.8,valley:0,valleyW:6}],
 roads:[
  {id:'A',name:'川ぞいの道',kind:'asphalt',pts:[[-100,248],[-95,120],[-115,0],[-100,-120],[-120,-248]],bridgeLimit:0},
  {id:'B',name:'砂漠の高台への道',kind:'gravel',pts:[[-115,0],[-160,-10],{zig:[[-170,-10],[-200,-100],4,18]},[-210,-120]]},
  {id:'C',name:'農地の道',kind:'dirt',pts:[[-95,120],[-40,110],[-20,60],[-40,-20],[-70,-80],[-100,-120]],ford:'ford'},
  {id:'D',name:'東岸への橋',kind:'asphalt',pts:[[-100,-120],[-30,-130],[50,-110],[110,-90],{zig:[[120,-90],[180,-40],4,16]},[200,-30]]},
  {id:'T1',name:'北のけもの道',kind:'trail',ford:'ford',pts:[[-208,-120],[-152,-176],[-144,-180],[-140,-176],[-124,-184],[-120,-192],[-116,-188],[-116,-196],[-112,-200]]},
  {id:'T2',name:'西のけもの道',kind:'trail',ford:'ford',pts:[[-208,-120],[-184,-120],[-176,-116],[-128,-64],[-128,-52],[-116,-60],[-112,-56],[-104,-56],[-92,-64],[-80,-48],[-80,-36],[-72,-40],[-64,-36],[-56,-48],[-40,-20]]},
  {id:'T3',name:'西のけもの道2',kind:'trail',ford:'ford',pts:[[-192,-92],[-172,-108],[-164,-108],[-148,-92],[-140,-100],[-136,-96],[-132,-104],[-120,-104],[-124,-112],[-116,-128],[-64,-128]]},
  {id:'T4',name:'西のけもの道3',kind:'trail',ford:'ford',pts:[[-24,28],[-36,12],[-44,16],[-56,0],[-56,-20],[-48,-28],[-44,-44],[-60,-76],[-12,-128]]}],
 blocks:[{x:-141,z:-3}],
 places:[
  {id:'village',name:'川ぞいの村',x:-130,z:130,type:'village',style:'adobe',n:11,landmarks:[{type:'mosque',dx:-20,dz:6}]},
  {id:'gin',name:'綿の工場',x:-130,z:-140,type:'factory',n:0,landmarks:[{type:'factory',dx:-18,dz:-10},{type:'warehouse',dx:14,dz:-16,w:16,d:10}]},
  {id:'quarry',name:'砂漠の石切り場',x:-215,z:-135,type:'factory',n:0,landmarks:[{type:'orepile',dx:-10,dz:-10,r:8,h:5,color:0xd8c8a0}]},
  {id:'east',name:'東岸の町',x:205,z:-15,type:'town',style:'adobe',n:10,landmarks:[{type:'mosque',dx:14,dz:20}]}],
 fields:[{crop:'cotton',x0:-60,x1:-10,z0:-90,z1:-30,cell:2.5},{crop:'cotton',x0:-60,x1:-20,z0:20,z1:90,cell:2.5},{crop:'wheat',x0:-90,x1:-75,z0:-200,z1:-150,cell:2.5},{crop:'sugarcane',x0:30,x1:80,z0:-60,z1:20,cell:2.5},{crop:'wheat',x0:40,x1:90,z0:60,z1:140,cell:2.5},{crop:'palmoil',x0:-90,x1:-75,z0:150,z1:230,cell:6}],
 items:{cotton:{name:'綿花の俵',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xf0eee6},stone:{name:'石材',kg:900,size:[1.2,.8,1],color:0xd8c8a0}},
 jobs:[
  {name:'綿花を綿の工場へ',from:'village',to:'gin',item:'cotton',n:6,pay:900,text:'つみとった綿花を、綿の工場へ運びます。農地の道は水路を浅瀬でわたります。'},
  {name:'石材を東岸の町へ',from:'quarry',to:'east',item:'stone',n:6,pay:1300,text:'砂漠の高台の石切り場から石材を積み、ナイル川の橋をわたって東岸の町へ運びます。高台からの下り坂は急です。'},
  {name:'綿の製品を東岸の町へ',from:'gin',to:'east',item:'cotton',n:6,pay:900,text:'工場で加工した綿を、東岸の町の市場へ運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:10},{road:'A',kind:'lighttruck',v:11,s:300}],
 radio:[{id:'sunny',text:'雨の降らない晴れの日です。日ざしが強くなります。'},{id:'rain',text:'めずらしい雨で、農地の土の道がぬかるんでいます。'}],
 start:{x:-100,z:240,yaw:Math.PI/2}};
