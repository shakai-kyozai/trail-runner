// アフリカ州：ケニア・大地溝帯の崖とサバナ
export default {
 id:'af-kenya',area:'アフリカ州',name:'ケニア・大地溝帯の崖',mapTitle:'大地溝帯の東の崖（架空の地図）',
 intro:['アフリカ大陸の東部には、大地が南北に引きさかれてできた大きな谷、大地溝帯（グレート・リフト・バレー）が続いています。谷の両側は高い崖になっています。',
  '崖の上の高原は涼しく、茶や花の栽培がさかんです。谷底にはサバナが広がり、野生動物の保護区があります。崖を下る道は、つづら折りの急な坂です。'],
 arrive:'崖の上の高原に着きました。谷底へ下りる道は急なので、ブレーキに気をつけます。M キーで紙の地図を開きましょう。',
 biome:'savanna',scale:1.5,elev:1600,contour:5,seed:141,
 terrain:{base:8,amp:6,scale:.006,detail:2,rough:.35,slopes:[{x:30,z:0,dx:1,dz:.15,g:.9,max:45}],peaks:[{x:-150,z:150,h:14,r:60,crater:12}]},
 rivers:[{name:'季節の川',pts:[[-250,-120],[-160,-90],[-100,-140],[-30,-110],[-10,-250]],width:8,depth:.8,valley:2,valleyW:20}],
 roads:[
  {id:'A',name:'高原の幹線道路',kind:'asphalt',pts:[[248,-240],[150,-160],[130,-40],[140,60],[160,160],[200,248]]},
  {id:'B',name:'崖を下る道',kind:'gravel',pts:[[130,-40],[100,-35],{zig:[[90,-30],[-20,10],6,32]},[-19,19],[-28,27],[-50,31],[-110,30],[-170,60],[-200,120]]},
  {id:'C',name:'谷底の道',kind:'dirt',pts:[[-110,30],[-120,-40],[-90,-120],[-60,-190],[-30,-230]],ford:'ford'},
  {id:'D',name:'茶畑の道',kind:'dirt',pts:[[140,60],[190,40],[220,-20]]}],
 places:[
  {id:'tea',name:'高原の茶園',x:215,z:-35,type:'farm',style:'tin',n:5},
  {id:'town',name:'高原の町',x:160,z:185,type:'town',style:'tin',n:11,landmarks:[{type:'church',dx:-24,dz:10},{type:'mosque',dx:26,dz:-6}]},
  {id:'lodge',name:'保護区のロッジ',x:-210,z:135,type:'camp',style:'hut',n:5},
  {id:'village',name:'谷底の村',x:-40,z:-235,type:'village',style:'hut',n:8,landmarks:[{type:'well',dx:12,dz:10}]}],
 fields:[{crop:'tea',x0:170,x1:240,z0:-110,z1:-55,cell:2.5},{crop:'tea',x0:180,x1:240,z0:-10,z1:40,cell:2.5},{crop:'corn',x0:-90,x1:-40,z0:-210,z1:-170,cell:2.5}],
 items:{tea:{name:'茶の袋（パレット）',kg:400,size:[1.1,.8,1.1],color:0x6a8a4a},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 jobs:[
  {name:'茶を高原の町へ',from:'tea',to:'town',item:'tea',n:8,pay:800,text:'つみとった茶を、高原の町の工場へ運びます。茶はケニアの大切な輸出品です。'},
  {name:'食料を保護区のロッジへ',from:'town',to:'lodge',item:'food',n:6,pay:1200,text:'崖を下る急な道を通って、谷底のロッジへ食料を届けます。長い下り坂では荷物が前にすべりやすくなります。'},
  {name:'水を谷底の村へ',from:'town',to:'village',item:'water',n:6,pay:1300,text:'乾季で井戸の水が少ない村へ、水を届けます。季節の川は浅瀬でわたります。'}],
 traffic:[{road:'A',kind:'npctruck',v:10},{road:'A',kind:'pickup',v:11,s:250}],
 radio:[{id:'sunny',text:'乾季の晴れの日です。谷底はたいへん暑くなります。'},{id:'rain',text:'雨季の雨で、谷底の土の道がぬかるんでいます。'}],
 start:{x:240,z:-232,yaw:Math.PI*.75}};
