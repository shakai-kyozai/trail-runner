// オセアニア州：パプアニューギニア高地のコーヒー
export default {
 id:'oc-png',area:'オセアニア州',name:'パプアニューギニア高地',mapTitle:'ニューギニア島の高地（架空の地図）',
 intro:['パプアニューギニアのニューギニア島の中央には、けわしい山脈が連なっています。高地の谷では、多くの人が畑を耕して暮らしていて、コーヒーは現金収入を得る大切な作物です。',
  '山が深く道路が少ないため、村と町を結ぶ道はけわしく、雨が多いのですぐにぬかるみます。山の村へは、小さな飛行機で物を運ぶこともあります。'],
 arrive:'高地の谷の町に着きました。山の村への道は、とてもけわしい道です。M キーで紙の地図を開きましょう。',
 biome:'rainforest',scale:1.5,elev:1600,contour:5,seed:341,treeMul:1.1,
 terrain:{base:12,amp:10,scale:.008,detail:3.5,rough:.55,peaks:[{x:-160,z:-160,h:85,r:110,sharp:1},{x:150,z:-170,h:90,r:110,sharp:1},{x:-170,z:150,h:75,r:100,sharp:1},{x:170,z:170,h:80,r:100,sharp:1}],
  canyons:[{pts:[[-250,0],[-120,-20],[0,10],[120,-10],[250,10]],depth:18,w:46}]},
 rivers:[{name:'谷の急流',pts:[[-250,0],[-120,-20],[0,10],[120,-10],[250,10]],width:12,depth:1.6,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'高地の幹線道路',kind:'gravel',pts:[[-248,60],[-120,55],[0,70],[120,55],[248,60]]},
  {id:'B',name:'北の村への道',kind:'dirt',pts:[[0,70],{zig:[[0,60],[2,24],2,30]},[2,12],{zig:[[0,0],[-110,-120],8,26]},[-125,-125]],bridgeLimit:12,bridgeStyle:'rope'},
  {id:'C',name:'東の山の村への道',kind:'dirt',pts:[[120,55],{zig:[[130,70],[160,150],5,22]},[165,160]]},
  {id:'D',name:'飛行場への道',kind:'gravel',pts:[[-120,55],[-150,110],[-200,120]]}],
 places:[
  {id:'town',name:'高地の町',x:40,z:80,type:'town',style:'tin',n:11,landmarks:[{type:'church',dx:20,dz:14}]},
  {id:'north',name:'北の山の村',x:-135,z:-130,type:'village',style:'hut',n:8},
  {id:'east',name:'東の山の村',x:175,z:165,type:'village',style:'hut',n:7},
  {id:'air',name:'小さな飛行場',x:-205,z:100,type:'market',style:'tin',n:3,landmarks:[{type:'warehouse',dx:16,dz:16,w:14,d:10},{type:'bigsign',dx:-12,dz:14}]}],
 fields:[{crop:'coffee',x0:-200,x1:-150,z0:-90,z1:-40,cell:3},{crop:'coffee',x0:110,x1:170,z0:100,z1:140,cell:3},{crop:'potato',x0:-90,x1:-30,z0:90,z1:130,cell:2.5}],
 items:{coffee:{name:'コーヒー豆の袋（パレット）',kg:540,size:[1.1,.8,1.1],color:0x8a6a48},supply:{name:'日用品の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a},med:{name:'薬の箱',kg:150,size:[.8,.6,.8],color:0xe8e8e8}},
 jobs:[
  {name:'北の村のコーヒー豆を高地の町へ',from:'north',to:'town',item:'coffee',n:6,pay:1700,text:'急な山道を下り、谷の急流のつり橋（重さ12tまで）をわたって町へ運びます。'},
  {name:'東の村のコーヒー豆を飛行場へ',from:'east',to:'air',item:'coffee',n:6,pay:1600,text:'東の山の村から、飛行場まで運びます。コーヒーは小さな飛行機で港の町へ運ばれます。'},
  {name:'薬を北の山の村へ',from:'air',to:'north',item:'med',n:6,pay:1500,text:'飛行機で届いた薬を、山の村の診療所へ届けます。'}],
 traffic:[{road:'A',kind:'pickup',v:9}],
 radio:[{id:'rain',text:'毎日のように雨が降り、山の土の道がぬかるんでいます。'},{id:'sunny',text:'朝の霧が晴れて、山がよく見えます。'}],
 start:{x:-240,z:60,yaw:0}};
