// ヨーロッパ州：ドイツ・ライン川の谷（ぶどう畑と工業）
export default {
 id:'eu-rhine',area:'ヨーロッパ州',name:'ドイツ・ライン川の谷',mapTitle:'ライン川の谷（架空の地図）',
 intro:['ライン川は、いくつもの国を流れる国際河川で、船による物資の輸送がさかんです。川ぞいには工業都市が発達し、日当たりのよい急な斜面ではぶどうが作られています。',
  '川の両岸はけわしい斜面で、上の台地へはつづら折りの道で登ります。港では船と鉄道、トラックが荷物を受けわたします。'],
 arrive:'川ぞいの道に着きました。M キーで紙の地図を開き、川の港と工場をたしかめましょう。',
 biome:'temperate',elev:80,contour:5,seed:121,
 terrain:{base:45,amp:8,scale:.006,detail:2,rough:.3,canyons:[{pts:[[-60,-250],[-20,-120],[-40,0],[10,120],[-10,250]],depth:42,w:150}]},
 rivers:[{name:'ライン川',pts:[[-60,-250],[-20,-120],[-40,0],[10,120],[-10,250]],width:34,depth:3,valley:0,valleyW:30}],
 roads:[
  {id:'A',name:'左岸の道',kind:'asphalt',pts:[[-70,248],[-55,120],[-85,0],[-65,-120],[-100,-248]]},
  {id:'B',name:'右岸の道',kind:'asphalt',pts:[[40,248],[55,120],[15,0],[30,-120],[0,-248]]},
  {id:'C',name:'大橋',kind:'asphalt',pts:[[-85,0],[-40,4],[15,0]]},
  {id:'D',name:'ぶどう畑の道',kind:'gravel',pts:[[55,120],{zig:[[60,110],[140,40],6,20]},[170,40],[200,-60]]},
  {id:'E',name:'西の台地の道',kind:'gravel',pts:[[-65,-120],{zig:[[-75,-120],[-160,-60],5,22]},[-200,-60],[-210,40]]}],
 places:[
  {id:'port',name:'川の港',x:-78,z:122,type:'port',n:2,style:'stone',landmarks:[{type:'crane',dx:20,dz:-6,rot:Math.PI/2}]},
  {id:'steel',name:'製鉄所',x:32,z:-205,type:'factory',n:0,landmarks:[{type:'factory',dx:20,dz:0},{type:'factory',dx:20,dz:-30},{type:'orepile',dx:-20,dz:20,r:9,h:6,color:0x5a4a44}]},
  {id:'winery',name:'ぶどう園の醸造所',x:200,z:-75,type:'farm',style:'stone',n:4},
  {id:'town',name:'台地の町',x:-215,z:55,type:'town',style:'stone',n:11,landmarks:[{type:'church',dx:20,dz:10}]}],
 fields:[{crop:'vine',x0:80,x1:140,z0:60,z1:110,cell:2.5,terrace:3},{crop:'vine',x0:140,x1:220,z0:-40,z1:20,cell:2.5},{crop:'wheat',x0:-240,x1:-150,z0:-200,z1:-120,cell:3}],
 items:{coal:{name:'石炭の袋',kg:700,size:[1.1,.8,1.1],color:0x3a3a3a},steel:{name:'鉄の板',kg:900,size:[4,.35,1.1],color:0x8a9096},grape:{name:'ぶどうの箱',kg:300,size:[1.1,.7,1.1],color:0x5a2a4a}},
 jobs:[
  {name:'港の石炭を製鉄所へ',from:'port',to:'steel',bulk:1,t:12,bulkName:'石炭',color:0x2e2e2e,pay:1100,text:'船で運ばれてきた石炭を製鉄所へ運びます。大橋で川をわたります。'},
  {name:'鉄の板を台地の町へ',from:'steel',to:'town',item:'steel',n:4,pay:1200,text:'製鉄所でできた鉄の板を、つづら折りの道で台地の町へ運びます。'},
  {name:'ぶどうを港へ',from:'winery',to:'port',item:'grape',n:8,pay:1000,text:'急な斜面のぶどう畑でとれたぶどうを、川の港へ運びます。'}],
 traffic:[{road:'A',kind:'npctruck',v:10},{road:'B',kind:'npctruck',v:10,s:200},{road:'B',kind:'pickup',v:11,s:400}],
 radio:[{id:'sunny',text:'くもりのち晴れ。川には多くの船が行き来しています。'},{id:'rain',text:'雨で、台地の砂利の道が滑りやすくなっています。'}],
 start:{x:-68,z:240,yaw:Math.PI/2}};
