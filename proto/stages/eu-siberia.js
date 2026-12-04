// ヨーロッパ州：ロシア・シベリアのタイガと凍土の道
export default {
 id:'eu-siberia',area:'ヨーロッパ州',name:'ロシア・シベリアのタイガ',mapTitle:'タイガの森と川（架空の地図）',
 intro:['ロシアのシベリアには、針葉樹の森（タイガ）がどこまでも広がっています。冬は気温が氷点下数十度まで下がり、地下には一年中こおったままの土（永久凍土）があります。',
  '夏になると地面の表面がとけて、土の道はひどいぬかるみになります。森で切り出した木材を、川の港へ運びます。'],
 arrive:'森の中の道に着きました。ぬかるみがひどい所は、速さを落として走ります。M キーで紙の地図を開きましょう。',
 biome:'taiga',elev:200,contour:2,seed:131,
 terrain:{base:6,amp:12,scale:.006,detail:2,rough:.3,peaks:[{x:-140,z:-140,h:26,r:100},{x:150,z:-120,h:22,r:90},{x:120,z:140,h:20,r:80}]},
 rivers:[{name:'大きな川',pts:[[-250,170],[-100,150],[0,190],[100,160],[250,190]],width:26,depth:2.5,valley:4,valleyW:40},{name:'森の小川',pts:[[-40,-250],[-60,-140],[-10,-40],[-30,60],[0,160]],width:7,depth:1,valley:4,valleyW:24},{name:'東の小川',pts:[[200,-250],[160,-120],[190,-20],[150,80],[140,165]],width:6,depth:.9,valley:3,valleyW:20}],
 roads:[
  {id:'A',name:'川港への道',kind:'gravel',pts:[[-248,100],[-140,95],[-40,110],[60,105],[160,115],[248,100]],bridgeLimit:20,bridgeStyle:'wood'},
  {id:'B',name:'伐採地への道',kind:'dirt',pts:[[-40,110],[-20,40],[-60,-40],[-80,-120],[-140,-190]],ford:'ford'},
  {id:'C',name:'東の伐採地への道',kind:'dirt',pts:[[60,105],[80,20],[120,-60],[170,-150],[200,-200]],ford:'ford'},
  {id:'D',name:'村への道',kind:'dirt',pts:[[-140,95],[-170,20],[-200,-40]]}],
 places:[
  {id:'cut1',name:'西の伐採地',x:-150,z:-205,type:'camp',style:'chalet',n:3,landmarks:[{type:'sawmill',dx:20,dz:-8}]},
  {id:'cut2',name:'東の伐採地',x:205,z:-215,type:'camp',style:'chalet',n:2},
  {id:'port',name:'川の港',x:0,z:135,type:'port',n:3,style:'chalet',landmarks:[{type:'crane',dx:0,dz:24}]},
  {id:'village',name:'森の村',x:-200,z:-55,type:'village',style:'chalet',n:7,landmarks:[{type:'church',dx:16,dz:8}]}],
 fields:[{crop:'potato',x0:-235,x1:-185,z0:-20,z1:20,cell:2.5}],
 items:{fuel:{name:'燃料のドラム缶',kg:220,size:[.9,1,.9],color:0x3a6a8a}},
 jobs:[
  {name:'西の伐採地の丸太を港へ',from:'cut1',to:'port',item:'logs',n:4,pay:1200,text:'切り出した丸太を川の港へ運びます。長くて重い荷物です。夏のタイガの道はぬかるみがひどく、小川は浅瀬でわたります。'},
  {name:'東の伐採地の丸太を港へ',from:'cut2',to:'port',item:'logs',n:4,pay:1300,text:'東の伐採地から、ぬかるんだ道を通って運びます。'},
  {name:'燃料を西の伐採地へ',from:'port',to:'cut1',item:'fuel',n:12,pay:900,text:'チェーンソーや機械に使う燃料を伐採地へ届けます。'},
  {name:'森の村へ燃料を届ける',from:'port',to:'village',item:'fuel',n:10,pay:800,text:'長い冬にそなえて、村へ燃料を運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:7}],
 radio:[{id:'rain',text:'夏の雨と、とけた凍土のせいで、土の道がひどくぬかるんでいます。'},{id:'sunny',text:'短い夏の晴れ間です。蚊が多いので窓は閉めておきましょう。'}],
 start:{x:-240,z:100,yaw:0}};
