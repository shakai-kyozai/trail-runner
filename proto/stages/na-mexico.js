// 北アメリカ州：メキシコ高原の鉱山町とサボテンの荒れ地
export default {
 id:'na-mexico',area:'北アメリカ州',name:'メキシコ高原の鉱山町',mapTitle:'メキシコ高原の谷（架空の地図）',
 intro:['メキシコの国土の中央には、標高の高い高原が広がっています。乾燥した高原にはサボテンが生え、古くから銀などの鉱山が開かれてきました。',
  '山あいの鉱山町は、坂の多い石の道でつながっています。とうもろこしは、この地域でむかしから作られてきた大切な作物です。'],
 arrive:'高原の道に着きました。M キーで紙の地図を開き、鉱山町への山道をたしかめましょう。',
 biome:'desert',scale:1.5,elev:2000,contour:5,seed:231,treeMul:1.5,rocks:110,
 terrain:{base:10,amp:9,scale:.007,detail:2.5,rough:.4,peaks:[{x:-150,z:-150,h:70,r:120,sharp:1},{x:140,z:-170,h:60,r:110,sharp:1},{x:0,z:-80,h:30,r:70}]},
 rivers:[{name:'かれ川',pts:[[-250,60],[-120,40],[0,80],[120,50],[250,80]],width:8,depth:.6,valley:3,valleyW:22}],
 roads:[
  {id:'A',name:'高原の幹線道路',kind:'asphalt',pts:[[-248,150],[-100,140],[50,160],[248,150]]},
  {id:'B',name:'鉱山町への道',kind:'gravel',pts:[[-100,140],[-80,80],{zig:[[-80,60],[-140,-110],7,24]},[-150,-130]],ford:'ford'},
  {id:'C',name:'東の村への道',kind:'dirt',pts:[[50,160],[80,90],[100,20],{zig:[[105,10],[150,-110],5,22]},[160,-125]],ford:'ford'}],
 places:[
  {id:'mine',name:'山の鉱山町',x:-155,z:-140,type:'town',style:'adobe',n:10,landmarks:[{type:'headframe',dx:-22,dz:-14},{type:'church',dx:18,dz:-18},{type:'orepile',dx:24,dz:14,r:7,h:5,color:0x8a8a8a}]},
  {id:'east',name:'東の山の村',x:165,z:-135,type:'village',style:'adobe',n:7,landmarks:[{type:'church',dx:-16,dz:-12}]},
  {id:'city',name:'高原の町',x:50,z:175,type:'town',style:'adobe',n:12,landmarks:[{type:'church',dx:-26,dz:8},{type:'factory',dx:40,dz:16}]},
  {id:'farm',name:'とうもろこし農家',x:-190,z:165,type:'farm',style:'adobe',n:3}],
 fields:[{crop:'corn',x0:-240,x1:-170,z0:180,z1:235,cell:2.5},{crop:'corn',x0:90,x1:160,z0:190,z1:235,cell:2.5}],
 landmarks:[],
 items:{ore:{name:'銀鉱石の袋',kg:800,size:[1.1,.8,1.1],color:0x8a8a8a},corn:{name:'とうもろこしの袋',kg:600,size:[1.1,.8,1.1],color:0xe0c060},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'銀鉱石を高原の町の工場へ',from:'mine',to:'city',item:'ore',n:6,pay:1300,text:'山の鉱山町から、つづら折りの道を下って鉱石を運びます。重い荷物なので、下り坂ではスピードを出しすぎないようにします。'},
  {name:'とうもろこしを高原の町へ',from:'farm',to:'city',item:'corn',n:6,pay:800,text:'とうもろこし農家から町の市場へ運びます。'},
  {name:'日用品を東の山の村へ',from:'city',to:'east',item:'supply',n:6,pay:1200,text:'かれ川の浅瀬をわたり、山の村へ日用品を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:11},{road:'A',kind:'pickup',v:11,s:300}],
 radio:[{id:'sunny',text:'高原は朝は冷えますが、昼は晴れて暖かくなります。'},{id:'rain',text:'夏の雨で、かれ川に水が流れ、土の道がぬかるんでいます。'}],
 start:{x:-240,z:150,yaw:0}};
