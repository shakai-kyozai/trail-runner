// アフリカ州：ケニア・大地溝帯の崖とサバナ（広いマップ：積む所と届け先が遠く、道の選び方で悩む）
export default {
 id:'af-kenya',area:'アフリカ州',name:'ケニア・大地溝帯の崖',mapTitle:'大地溝帯の東の崖（架空の地図）',
 intro:['アフリカ大陸の東部には、大地が南北に引きさかれてできた大きな谷、大地溝帯（グレート・リフト・バレー）が続いています。谷の両側は高い崖になっています。',
  '崖の上の高原は涼しく、茶の栽培がさかんです。谷底にはサバナが広がり、切り花の農園や野生動物の保護区があります。高原と谷底を結ぶ道は、遠回りの砂利道か、急な崖を下る近道です。'],
 arrive:'崖の上の高原に着きました。積む所と届け先は遠く、道によって距離も走りやすさもちがいます。M キーで紙の地図を開き、どの道で行くか考えましょう。',
 /* 地面のテクスチャ：ふつうの表（気候ごと）から、ここに書いた所だけ置きかえる */
  ground:{grass:'lp_drygrass_kenya'},
  biome:'savanna',scale:1.5,size:900,treeMul:.55,elev:1600,contour:5,seed:141,
 terrain:{base:8,amp:7,scale:.005,detail:2,rough:.35,slopes:[{x:40,z:0,dx:1,dz:.15,g:.5,max:48}],peaks:[{x:-260,z:250,h:16,r:70,crater:12},{x:200,z:380,h:10,r:60}]},
 rivers:[
  {name:'季節の川',pts:[[-450,-170],[-320,-210],[-200,-160],[-130,-260],[-70,-450]],width:9,depth:.8,valley:2,valleyW:22},
  {name:'高原の川',pts:[[450,60],[380,20],[300,30],[210,5],[120,40]],width:8,depth:1.1,valley:2.5,valleyW:18}],
 roads:[
  {id:'A',name:'高原の幹線道路',kind:'asphalt',pts:[[440,-450],[395,-335],[335,-205],[300,-60],[318,80],[292,200],[318,318],[262,450]],bridgeLimit:10,bridgeStyle:'wood'},
  {id:'B',name:'崖を下る砂利道',kind:'gravel',pts:[[300,-60],[200,-62],[150,-92],{serp:[[135,-100],[-60,-55],140,.085]},[-110,0],[-180,40]]},
  {id:'G',name:'保護区への土の道',kind:'dirt',pts:[[-180,40],[-262,170],[-330,262],[-378,326]]},
  {id:'C',name:'谷底の道',kind:'gravel',pts:[[-180,40],[-202,-80],[-262,-200],[-330,-338]],ford:'ford'},
  {id:'D',name:'花の農園への道',kind:'dirt',pts:[[-202,-80],[-140,-130],[-82,-200]]},
  {id:'E',name:'東の高原の土の道',kind:'dirt',pts:[[335,-205],[418,-110],[438,90],[392,240],[318,318]],ford:'ford'},
  {id:'F',name:'石切り場への道',kind:'dirt',pts:[[335,-205],[260,-280],[200,-320]]},
  {id:'T2',name:'高原の川の浅瀬の道1',kind:'trail',ford:'ford',pts:[[317,55],[349,55],[362,50],[426,50],[431,53],[429,50],[439,42]]},
  {id:'T3',name:'高原の川の浅瀬の道2',kind:'trail',ford:'ford',pts:[[314,109],[330,109],[333,106],[397,106],[399,103],[434,101],[437,98]]},
  {id:'T4',name:'高原の川の浅瀬の道3',kind:'trail',ford:'ford',pts:[[306,5],[378,5],[386,-3],[434,-3],[437,-6]]}],
 blocks:[{x:263,z:-61}],
 places:[
  {id:'tea',name:'高原の茶園',x:362,z:-338,type:'farm',style:'tin',n:5},
  {id:'quarry',name:'高原の石切り場',x:196,z:-326,type:'mine',style:'tin',n:2,landmarks:[{type:'orepile',dx:16,dz:-12}]},
  {id:'town',name:'高原の町',x:300,z:330,type:'town',style:'tin',n:12,landmarks:[{type:'church',dx:-26,dz:12},{type:'mosque',dx:28,dz:-8}]},
  {id:'market',name:'谷の市場町',x:-176,z:52,type:'market',style:'tin',n:8},
  {id:'flower',name:'谷の花の農園',x:-86,z:-206,type:'farm',style:'tin',n:3},
  {id:'lodge',name:'保護区のロッジ',x:-372,z:340,type:'camp',style:'lodge',n:4},
  {id:'village',name:'谷底の村',x:-330,z:-345,type:'village',style:'hut',n:9,landmarks:[{type:'well',dx:12,dz:10}]}],
 fields:[{crop:'tea',x0:370,x1:440,z0:-300,z1:-240,cell:2.5},{crop:'tea',x0:380,x1:440,z0:-420,z1:-360,cell:2.5},{crop:'corn',x0:-300,x1:-250,z0:-310,z1:-270,cell:2.5}],
 /* 地理ノートの見どころ（x・z は地図の上の位置、r＝気づく近さ m） */
 sights:[
  {name:'大地溝帯の崖',x:120,z:-95,r:45,text:'地面をつくる岩の板（プレート）が左右に引きはなされ、そのあいだの土地が落ちこんでできた大きな谷が、大地溝帯です。谷の両側は、高さ数百mにもなる崖になっています。'},
  {name:'切り花の農園',x:-86,z:-206,r:40,text:'谷の湖の近くでは、大きな温室でバラなどの切り花を育てています。切り花は飛行機でヨーロッパへ運ばれ、ケニアの大切な輸出品になっています。'},
  {name:'保護区のサバンナ',x:-300,z:290,r:60,text:'雨季と乾季があるサバンナでは、草原の中にアカシアなどの木がまばらに生えています。保護区では野生動物が守られ、サファリの観光が国の大切な収入になっています。'}],
 items:{tea:{name:'茶の袋（パレット）',kg:400,size:[1.1,.8,1.1],color:0x6a8a4a},flower:{name:'切り花の箱',kg:250,size:[1.1,.7,1.1],color:0xd86a8a},water:{name:'水のタンク',kg:500,size:[1.1,1.1,1.1],color:0x6aa0c8},food:{name:'食料の木箱',kg:400,size:[1.1,1,1.1],color:0xa8784a}},
 // once＝一度だけの大きな仕事（★）。ないものは、毎日少しずつ量が変わる「くり返しの依頼」
 jobs:[
  {name:'茶を高原の町へ',from:'tea',to:'town',item:'tea',n:8,pay:1000,once:1,text:'つみとった茶を、高原の町の工場へ運びます。茶はケニアの大切な輸出品です。幹線道路の木の橋は 10t までです。'},
  {name:'切り花を高原の町へ（空港へ）',from:'flower',to:'town',item:'flower',n:6,pay:2200,once:1,text:'ケニアのバラなどの切り花は、飛行機でヨーロッパへ輸出されます。谷底の農園から崖を上って、町の空港行きのトラックまで運びます。'},
  {name:'食料を保護区のロッジへ',from:'town',to:'lodge',item:'food',n:6,pay:2000,once:1,text:'高原の町から谷底の保護区まで、長い道のりです。崖を下る砂利道は遠回りですが走りやすく、近道は急で荒れています。'},
  {name:'砂利を高原の町へ',from:'quarry',to:'town',bulk:1,t:13,bulkName:'砂利',color:0x9a948a,pay:2400,once:1,text:'町の道路工事に使う砂利を運びます。ダンプと砂利を合わせると 20t をこえるので、幹線道路の木の橋（10t まで）はわたれません。東の土の道の浅瀬を通ります。'},
  {name:'水を谷底の村へ',from:'market',to:'village',item:'water',n:6,pay:1300,once:1,text:'乾季で井戸の水が少ない村へ、水を届けます。季節の川は浅瀬でわたります。'},
  {name:'茶を谷の市場町へ',from:'tea',to:'market',item:'tea',n:6,pay:1400,text:'高原の茶を、谷の市場町へ運びます。'},
  {name:'食料を谷底の村へ',from:'market',to:'village',item:'food',n:5,pay:700,text:'市場町で仕入れた食料を、谷底の村へ届けます。'},
  {name:'切り花を谷の市場町へ',from:'flower',to:'market',item:'flower',n:5,pay:600,text:'市場町へ切り花を届けます。'}],
 traffic:[{road:'A',kind:'npctruck',v:10},{road:'A',kind:'minibus',v:11,s:400},{road:'B',kind:'minibus',v:9,s:300}],
 radio:[{id:'sunny',text:'乾季の晴れの日です。谷底はたいへん暑くなります。'},{id:'rain',text:'雨季の雨で、谷底の土の道がぬかるんでいます。'}],
 start:{x:365,z:-270,yaw:-2.0}};
