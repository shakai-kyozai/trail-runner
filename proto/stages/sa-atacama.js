// 南アメリカ州：チリ・アタカマ砂漠の銅山と海岸の崖
export default {
 id:'sa-atacama',area:'南アメリカ州',name:'チリ・アタカマ砂漠の銅山',mapTitle:'アタカマ砂漠と海岸の崖（架空の地図）',
 intro:['チリ北部のアタカマ砂漠は、世界でもっとも乾燥した地域の一つです。雨はほとんど降りませんが、地下には銅などの鉱産資源が多く、チリは世界最大の銅の産出国です。',
  '海岸のすぐ近くまで高い崖がせまっていて、鉱山でとれた銅は、崖を下る道で港へ運ばれます。'],
 arrive:'砂漠の高台の道に着きました。露天掘りの穴と、海岸の港へ下る崖の道があります。M キーで紙の地図を開きましょう。',
 biome:'desert',scale:1.5,elev:1000,contour:5,seed:271,treeMul:.1,rocks:140,
 terrain:{base:20,amp:6,scale:.006,detail:2,rough:.4,slopes:[{x:-130,z:0,dx:1,dz:0,g:1.4,max:40}],
  pits:[{x:120,z:-90,r:100,d:48,step:6}],peaks:[{x:200,z:170,h:55,r:100,sharp:1},{x:40,z:200,h:35,r:80,sharp:1}],sea:{dir:'w',at:215,wave:5}},
 rivers:[],
 roads:[
  {id:'A',name:'砂漠の幹線道路',kind:'asphalt',pts:[[0,-248],[-20,-120],[0,0],[20,100],[0,248]]},
  {id:'B',name:'港へ下る崖の道',kind:'gravel',pts:[[0,0],[-60,10],{zig:[[-80,15],[-185,-40],7,24]},[-195,-60],[-190,-120]]},
  {id:'C',name:'穴の底への道',kind:'gravel',pts:[[20,100],[110,60],[210,10],[220,-60],[200,-150],[110,-195],{zig:[[100,-190],[125,-95],4,24]},[122,-88]]},
  {id:'D',name:'オアシスの村への道',kind:'dirt',pts:[[20,100],[80,150],[130,210]]}],
 places:[
  {id:'pit',name:'露天掘りの穴の底',x:122,z:-88,type:'factory',n:0},
  {id:'plant',name:'銅の選鉱場',x:-30,z:-130,type:'factory',n:0,landmarks:[{type:'factory',dx:-18,dz:-6},{type:'conveyor',dx:12,dz:-14,len:30},{type:'orepile',dx:20,dz:14,r:9,h:6,color:0x6a7a6a}]},
  {id:'port',name:'海岸の港町',x:-190,z:-140,type:'town',style:'adobe',n:10,landmarks:[{type:'crane',dx:-18,dz:-14},{type:'church',dx:14,dz:18}]},
  {id:'camp',name:'鉱山の宿舎',x:25,z:20,type:'camp',style:'tin',n:5},
  {id:'oasis',name:'オアシスの村',x:140,z:225,type:'village',style:'adobe',n:7}],
 fields:[{crop:'olive',x0:150,x1:220,z0:210,z1:245,cell:4}],
 items:{copper:{name:'銅の板（カソード）',kg:900,size:[1.1,.5,1.1],color:0xc0703a},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'銅鉱石を選鉱場へ',from:'pit',to:'plant',bulk:1,t:16,bulkName:'銅鉱石',color:0x5a6a5a,pay:1500,text:'深い露天掘りの穴の底で鉱石を積み、段々の道を登って選鉱場へ運びます。'},
  {name:'銅の板を港町へ',from:'plant',to:'port',item:'copper',n:6,pay:1500,text:'選鉱・精錬した銅を、海岸の崖を下って港へ運びます。急な下り坂が続きます。'},
  {name:'水を鉱山の宿舎へ',from:'port',to:'camp',item:'water',n:6,pay:1200,text:'雨の降らない砂漠では、水を運ばなければなりません。崖の道を登って届けます。'},
  {name:'食料をオアシスの村へ',from:'port',to:'oasis',item:'food',n:6,pay:1300,text:'海岸の港から、砂漠の奥のオアシスの村へ食料を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:12},{road:'C',kind:'npctruck',v:7}],
 radio:[{id:'sunny',text:'雲ひとつない晴れです。海岸には朝だけ霧がかかります。'}],
 start:{x:0,z:-240,yaw:-Math.PI/2}};
