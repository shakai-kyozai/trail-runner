// ヨーロッパ州：スイス・アルプスの峠道と酪農の村
export default {
 id:'eu-alps',area:'ヨーロッパ州',name:'スイス・アルプスの峠道',mapTitle:'アルプスの峠と谷（架空の地図）',
 intro:['ヨーロッパの中央にそびえるアルプス山脈では、夏に牛を山の上の牧草地へ連れていき、冬は谷の村で育てる酪農（移牧）が行われてきました。',
  '谷の村から峠へは、ヘアピンカーブが続く急な道を登ります。標高の高い所には、夏でも雪が残っています。'],
 arrive:'谷の村の入り口に着きました。峠の道は急で、ヘアピンカーブが続きます。M キーで紙の地図を開きましょう。',
 biome:'alpine',scale:1.5,elev:1200,contour:5,seed:81,
 terrain:{base:8,amp:8,scale:.007,detail:3,rough:.45,
  peaks:[{x:-170,z:-170,h:120,r:150,sharp:1},{x:170,z:-180,h:130,r:150,sharp:1},{x:0,z:-230,h:70,r:90},{x:-200,z:120,h:70,r:110,sharp:1},{x:200,z:110,h:80,r:110,sharp:1}],
  slopes:[{x:0,z:0,dx:0,dz:-1,g:.18,max:40}]},
 rivers:[{name:'谷の川',pts:[[-110,-120],[-80,-40],[-60,40],[-40,130],[-30,248]],width:7,depth:1.2,valley:6,valleyW:30}],
 roads:[
  {id:'A',name:'谷の道',kind:'asphalt',pts:[[40,248],[45,160],[55,90],[45,20]]},
  {id:'B',name:'峠の道',kind:'asphalt',pts:[[45,20],{zig:[[45,10],[0,-150],9,34]},[-10,-170],[-20,-210]]},
  {id:'C',name:'山の牧場への道',kind:'gravel',pts:[[55,90],[110,80],{zig:[[120,70],[160,-60],5,24]},[170,-70]]},
  {id:'D',name:'西の村への道',kind:'gravel',pts:[[45,160],[-40,150],[-110,140],[-150,60],[-140,0]],bridgeLimit:16,bridgeStyle:'stone'}],
 places:[
  {id:'village',name:'谷の村',x:30,z:200,type:'town',style:'chalet',n:11,landmarks:[{type:'church',dx:-25,dz:0}]},
  {id:'dairy',name:'チーズ工場',x:75,z:105,type:'factory',style:'chalet',n:2,landmarks:[{type:'warehouse',dx:14,dz:10,w:14,d:10}]},
  {id:'alp',name:'山の上の牧場',x:178,z:-80,type:'farm',style:'chalet',n:3},
  {id:'pass',name:'峠の山小屋',x:-20,z:-220,type:'camp',style:'chalet',n:2},
  {id:'west',name:'西の村',x:-150,z:-10,type:'village',style:'chalet',n:7,landmarks:[{type:'church',dx:20,dz:-15}]}],
 fields:[{crop:'pasture',x0:120,x1:220,z0:-150,z1:-90},{crop:'potato',x0:-110,x1:-60,z0:170,z1:210,cell:2.5}],
 items:{milk:{name:'牛乳のタンク',kg:500,size:[1,1.2,1],color:0xe8eef0},cheese:{name:'チーズの木箱',kg:400,size:[1.1,.8,1.1],color:0xd8b060},hay:{name:'干し草のロール',kg:450,size:[1.3,1.6,1.6],cyl:1,color:0xd9c27a}},
 jobs:[
  {name:'山の牧場の牛乳をチーズ工場へ',from:'alp',to:'dairy',item:'milk',n:6,pay:1000,text:'夏の牧場でしぼった牛乳を、谷のチーズ工場へ運びます。長い下り坂では、ブレーキのかけすぎに気をつけます。'},
  {name:'干し草を山の牧場へ',from:'dairy',to:'alp',item:'hay',n:4,pay:1100,text:'牛のえさにする干し草を、つづら折りの道で山の上へ運びます。丸い荷物なので、カーブで転がりやすくなります。'},
  {name:'チーズを峠の山小屋へ',from:'dairy',to:'pass',item:'cheese',n:6,pay:1200,text:'ヘアピンカーブが続く峠の道を登り、山小屋へチーズを届けます。'},
  {name:'西の村へチーズを届ける',from:'dairy',to:'west',item:'cheese',n:6,pay:800,text:'石の橋をわたって、西の村へ運びます。'}],
 traffic:[{road:'A',kind:'pickup',v:9},{road:'B',kind:'npctruck',v:6}],
 radio:[{id:'sunny',text:'よく晴れて、峠から遠くの山まで見わたせます。'},{id:'rain',text:'夜のあいだの雨で、砂利の道がぬかるんでいます。'}],
 start:{x:40,z:242,yaw:Math.PI/2}};
