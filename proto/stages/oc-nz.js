// オセアニア州：ニュージーランド南島の山と羊の牧場
export default {
 id:'oc-nz',area:'オセアニア州',name:'ニュージーランド南島の高原牧場',mapTitle:'南島の山と網の目の川（架空の地図）',
 intro:['ニュージーランドの南島には、雪をかぶった山脈が南北に連なっています。山から流れ出る川は、石の河原の上で何本にも分かれて流れています。',
  '山のふもとの草地では羊の放牧がさかんで、羊の数は人口よりも多いといわれます。山の上の牧場へは、河原をわたり、急な坂を登っていきます。'],
 arrive:'山のふもとの道に着きました。石の河原は浅瀬でわたります。M キーで紙の地図を開きましょう。',
 biome:'alpine',scale:1.5,elev:400,contour:5,seed:321,treeMul:.6,
 terrain:{base:8,amp:7,scale:.007,detail:2.5,rough:.45,peaks:[{x:-170,z:-180,h:110,r:140,sharp:1},{x:0,z:-230,h:95,r:120,sharp:1},{x:170,z:-180,h:100,r:130,sharp:1},{x:180,z:160,h:45,r:100}],
  canyons:[{pts:[[-250,40],[-120,30],[0,60],[120,30],[250,50]],depth:4,w:90}]},
 rivers:[
  {name:'網の目の川（北の流れ）',pts:[[-250,25],[-120,15],[0,45],[120,15],[250,35]],width:16,depth:.55,valley:0,valleyW:10},
  {name:'網の目の川（南の流れ）',pts:[[-250,55],[-120,50],[0,78],[120,48],[250,65]],width:14,depth:.5,valley:0,valleyW:10}],
 roads:[
  {id:'A',name:'ふもとの道',kind:'asphalt',pts:[[-248,170],[-100,160],[40,175],[160,160],[248,170]]},
  {id:'B',name:'河原をわたる道',kind:'gravel',pts:[[-100,160],[-90,110],[-80,60],[-90,0],[-100,-50]],ford:'ford'},
  {id:'C',name:'山の牧場への道',kind:'dirt',pts:[[-100,-50],{zig:[[-110,-60],[-60,-140],5,28]},[-50,-150]]},
  {id:'D',name:'東の谷の道',kind:'gravel',pts:[[-90,0],[20,-10],[100,-20],{zig:[[110,-25],[150,-110],5,22]},[160,-120]]}],
 places:[
  {id:'high',name:'山の上の牧場',x:-40,z:-165,type:'farm',style:'gable',n:3},
  {id:'east',name:'東の谷の牧場',x:165,z:-135,type:'farm',style:'gable',n:3},
  {id:'town',name:'ふもとの町',x:40,z:195,type:'town',style:'gable',n:10,landmarks:[{type:'church',dx:-22,dz:8}]},
  {id:'dairy',name:'乳製品の工場',x:-200,z:190,type:'factory',n:0,landmarks:[{type:'factory',dx:0,dz:10},{type:'tanks',dx:22,dz:4}]}],
 fields:[{crop:'wheat',x0:-60,x1:20,z0:110,z1:150,cell:3}],
 items:{wool:{name:'羊毛の俵',kg:200,size:[1.2,1,1.2],color:0xe8e0cc},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a},milk:{name:'牛乳のタンク',kg:700,size:[1.1,1.2,1.1],color:0xe8eef0},fence:{name:'さくの柱の束',kg:500,size:[4,.5,1],color:0x9a7a52}},
 jobs:[
  {name:'羊毛をふもとの町へ',from:'high',to:'town',item:'wool',n:10,pay:1400,text:'山の上の牧場で刈った羊毛を運びます。急な下り坂のあと、石の河原を浅瀬でわたります。'},
  {name:'干し草を山の上の牧場へ',from:'town',to:'high',item:'hay',n:4,pay:1500,text:'冬に雪が積もる前に、羊のえさの干し草を山の上へ運びます。'},
  {name:'さくの柱を東の谷の牧場へ',from:'town',to:'east',item:'fence',n:4,pay:1300,text:'放牧地のさくを直すための柱を届けます。長い荷物なので、カーブで荷台からはみ出さないように気をつけます。'},
  {name:'牛乳を乳製品の工場へ',from:'east',to:'dairy',item:'milk',n:4,pay:1200,text:'牛乳は重い荷物です。乳製品もニュージーランドの大切な輸出品です。'}],
 traffic:[{road:'A',kind:'pickup',v:12},{road:'A',kind:'npctruck',v:11,s:300}],
 radio:[{id:'sunny',text:'晴れて、山の雪がよく見えます。'},{id:'rain',text:'雨で川の水かさが増え、河原の道がぬかるんでいます。'}],
 start:{x:-240,z:170,yaw:0}};
