// 北アメリカ州：カナダ・ロッキー山脈の林業
export default {
 id:'na-rockies',area:'北アメリカ州',name:'カナダ・ロッキー山脈の林業',mapTitle:'ロッキー山脈の森林（架空の地図）',
 intro:['カナダは国土の多くが森林で、木材やパルプ（紙の原料）の生産がさかんです。ロッキー山脈の急な斜面に広がる針葉樹の森で、木を切り出しています。',
  '切り出した丸太は、山道を下って製材所へ運ばれます。谷の川には、古い木の橋がかかっています。'],
 arrive:'谷の道に着きました。山道は急で、丸太を積んだトラックには重さ制限のある橋があります。M キーで紙の地図を開きましょう。',
 biome:'taiga',scale:1.5,elev:900,contour:5,seed:201,treeMul:1.1,
 terrain:{base:10,amp:9,scale:.007,detail:3,rough:.45,peaks:[{x:-170,z:-150,h:95,r:140,sharp:1},{x:160,z:-160,h:105,r:140,sharp:1},{x:180,z:140,h:70,r:110,sharp:1},{x:-160,z:160,h:60,r:100}]},
 rivers:[{name:'谷の川',pts:[[0,-250],[-20,-140],[15,-40],[-10,60],[20,160],[0,250]],width:12,depth:1.6,valley:8,valleyW:44}],
 roads:[
  {id:'A',name:'谷の道',kind:'asphalt',pts:[[-40,248],[-45,150],[-50,60],[-35,-40],[-55,-140],[-45,-248]]},
  {id:'B',name:'東の伐採地への道',kind:'dirt',pts:[[-50,60],[10,50],[60,40],{zig:[[70,35],[150,-60],6,24]},[165,-75]],bridgeLimit:15,bridgeStyle:'wood'},
  {id:'C',name:'西の伐採地への道',kind:'dirt',pts:[[-55,-140],{zig:[[-65,-140],[-150,-60],5,22]},[-165,-50]]},
  {id:'D',name:'製材所への道',kind:'gravel',pts:[[-45,150],[30,170],[100,190],[160,215]],bridgeLimit:30,bridgeStyle:'steel'}],
 places:[
  {id:'east',name:'東の伐採地',x:172,z:-85,type:'camp',style:'chalet',n:2},
  {id:'west',name:'西の伐採地',x:-172,z:-40,type:'camp',style:'chalet',n:2},
  {id:'mill',name:'製材所',x:170,z:220,type:'factory',n:1,landmarks:[{type:'sawmill',dx:-16,dz:-6},{type:'sawmill',dx:-40,dz:4}]},
  {id:'town',name:'谷の町',x:-75,z:220,type:'town',style:'chalet',n:10,landmarks:[{type:'church',dx:20,dz:-6}]}],
 fields:[],
 items:{fuel:{name:'燃料のドラム缶',kg:220,size:[.9,1,.9],color:0xb03a2e},lumber:{name:'板材の束',kg:900,size:[4.4,.5,1.1],color:0xd2a46a}},
 jobs:[
  {name:'東の伐採地の丸太を製材所へ',from:'east',to:'mill',item:'logs',n:4,pay:1400,text:'急な山道を下り、谷の川の木の橋（重さ15tまで）をわたって製材所へ運びます。'},
  {name:'西の伐採地の丸太を製材所へ',from:'west',to:'mill',item:'logs',n:4,pay:1300,text:'西の斜面のつづら折りを下りて、谷の道を北へ運びます。'},
  {name:'板材を谷の町へ',from:'mill',to:'town',item:'lumber',n:4,pay:900,text:'製材所でできた板材を町へ運びます。'},
  {name:'燃料を東の伐採地へ',from:'town',to:'east',item:'fuel',n:10,pay:1000,text:'機械に使う燃料を伐採地へ届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:9}],
 radio:[{id:'sunny',text:'すっきり晴れて、山の雪がよく見えます。'},{id:'rain',text:'雨で山の土の道が滑りやすくなっています。'}],
 start:{x:-40,z:240,yaw:Math.PI/2}};
