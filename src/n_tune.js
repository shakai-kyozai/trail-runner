/* ===== ゲームの中の調整値（教員が変える数値は rules に入れ、ここには入れない） ===== */
const TUNE={
  speed:165, dash:1.7, upV:70, downV:120, dMax:170, C:4, totalLen:10600,
  // スタミナ（回復しない。食料で1回だけ少し回復）
  st:{max:100,dash:9,up:5,down:2.5,move:.7,slip:5,food:20,rest:15,tiredSpeed:.55},
  // トレイルの外（手前の斜面）の地面
  terrain:{grass:{name:'草地',mul:.7},brush:{name:'雑木林',mul:.5},rock:{name:'岩場',mul:.4},scree:{name:'ガレ場',mul:.45},snow:{name:'雪の斜面',mul:.5},ash:{name:'火山れき',mul:.45}},
  // 地帯。ev＝その地帯で起きる危険、len＝長さの割合、rise＝のぼりの急さ
  zone:{
    forest:{name:'樹林帯',len:1200,off:'brush',ev:null,rise:.10,hint:'樹林帯です。倒れた木は、左足（D）と右足（K）を順に押してまたぎます。スペースを押している間はダッシュできますが、スタミナが減ります。'},
    rock:{name:'岩場',len:2500,off:'rock',ev:null,rise:.17,hint:'岩場です。トレイルに影が出たら、上から石が落ちてきます。崖は、岩のある側の手（左手（F）か右手（J））を出して登ります。'},
    scree:{name:'ガレ場',len:2100,off:'scree',ev:null,rise:.14,hint:'ガレ場です。ひびの入った足場の上は、ダッシュせずに歩きます。急な斜面は、左足（D）と右足（K）を交互に押して、一歩ずつ登ります。'},
    ash:{name:'火山れきの斜面',len:2100,off:'ash',ev:null,rise:.15,hint:'火山の斜面です。影が出たら、噴石が落ちてきます。急な斜面は、左足（D）と右足（K）を交互に押して登ります。'},
    snow:{name:'雪の斜面',len:2300,off:'snow',ev:null,rise:.12,hint:'雪の斜面です。ダッシュすると足をすべらせます。クレバス（雪のさけ目）の上の雪の橋は、ダッシュせず、止まらずに渡ります。'},
    ridge:{name:'稜線',len:2100,off:'grass',ev:null,rise:.07,hint:'稜線です。両側が切れ落ちています。岩を乗りこえるときに手足をまちがえると、滑落の危険があります。「風が来ます」と出たら、↓を押し続けてかがみます。'},
    top:{name:'山頂直下',len:900,off:'rock',ev:null,rise:.1,hint:'山頂直下の岩場です。けわしい岩を、手と足で乗りこえて登ります。'},
    crater:{name:'火口のふち',len:900,off:'ash',ev:null,rise:.08,hint:'火口のふちです。けわしい岩を乗りこえて、頂上をめざします。'}
  },
  // 山のレベル（ソーシャルトレイルから mountains[].level で受け取る。ないときは 3）
  // cliffs＝崖の数、cliffH＝崖の高さ、steep＝急斜面のある地帯、slab＝手と足を組み合わせて登る岩の数、
  // same＝崖で同じ手を2回続けて使う割合、loose＝もろい岩の割合、rock＝落石の多さ、big＝かならず問題が出る大きなできごと
  level:{
    1:{name:'晴れ',rugged:{n:1,h:[22,34],seq:2,crev:0},zones:['forest','rock','scree','ridge','top'],wx:{},cliffs:1,cliffH:[110,150],rope:0,ice:0,steep:[],slab:0,same:.1,loose:.1,rock:.6,big:['collapse']},
    2:{name:'雨',rugged:{n:1.3,h:[24,40],seq:3,crev:0},zones:['forest','rock','scree','ridge','top'],wx:{rain:{forest:1,rock:.7,scree:.4}},cliffs:2,cliffH:[130,170],rope:1,ice:0,steep:['scree'],slab:0,same:.15,loose:.15,rock:.8,big:['flood','collapse']},
    3:{name:'雨・雪',rugged:{n:1.6,h:[26,46],seq:3,crev:2},zones:['forest','rock','scree','snow','ridge','top'],wx:{rain:{forest:.7},snow:{snow:.8,ridge:.5,top:.3}},cliffs:2,cliffH:[140,190],rope:1,ice:1,steep:['scree','snow'],slab:0,same:.2,loose:.2,rock:.9,big:['collapse','avalanche']},
    4:{name:'雨・雪・雷',rugged:{n:2,h:[30,52],seq:4,crev:3},zones:['forest','rock','scree','snow','ridge','top'],wx:{rain:{forest:1,rock:.8},snow:{snow:.9},storm:{ridge:1,top:.6}},cliffs:2,cliffH:[150,210],rope:1,ice:1,steep:['scree','snow'],slab:1,same:.25,loose:.25,rock:1,big:['flood','collapse','avalanche','lightning'],thin:['ridge','top']},
    5:{name:'噴火・火山灰・雪',rugged:{n:2,h:[30,52],seq:4,crev:2},zones:['forest','rock','ash','snow','ridge','crater'],wx:{rain:{forest:.5},snow:{snow:.6},ash:{ash:1,ridge:.6,crater:1}},erupt:true,cliffs:2,cliffH:[150,210],rope:1,ice:1,steep:['ash','snow'],slab:1,same:.25,loose:.3,rock:1,big:['collapse','eruption','avalanche'],thin:['ridge','crater']}
  },
  bigZone:{collapse:'rock',flood:'forest',avalanche:'snow',lightning:'ridge',eruption:'ash'},
  // 危険。big:1 は地図に仕掛けた大きなできごと（かならず問題が出る）。それ以外は、自分のミスで起きる
  ev:{
    hypoxia:{name:'高山病',pre:.8,death:'slide',lead:'空気がうすく、目の前が暗くなりました！',ok:'深呼吸をして、意識を保ちました。酸素ボンベを使います。',head:'正しく答えると、意識を保てます。'},
    scramble:{name:'岩の乗りこえ',pre:.5,death:'slide',lead:'岩をつかみそこねて、体が宙に出ました！',ok:'岩にしがみつきました。',head:'正しく答えると、岩にしがみつけます。'},
    crevasse:{name:'クレバス',pre:.7,death:'drop',lead:'雪の橋がくずれて、クレバスに落ちかけました！',ok:'ピッケルで体を支えて、はい上がりました。',head:'正しく答えると、クレバスからはい上がれます。'},
    swing:{name:'ロープ',pre:.45,death:'drop',lead:'風でロープが大きく振られました！',ok:'岩をけって、ロープの揺れを止めました。',head:'正しく答えると、ロープの揺れを止められます。'},
    ice:{name:'凍った斜面',pre:.6,death:'slide',lead:'アイゼンなしで氷にのって、足がすべりました！',ok:'ピッケルを突きさして止まりました。アイゼンをつけてから進みます。',head:'正しく答えると、ピッケルを突きさして止まれます。'},
    handslip:{name:'崖',pre:.45,death:'drop',lead:'手がすべりました！',ok:'もう一度、岩をつかみました。',head:'正しく答えると、岩をつかみ直せます。'},
    loose:{name:'もろい岩',pre:.45,death:'drop',lead:'つかんでいた岩がくずれました！',ok:'となりの岩をつかみました。',head:'正しく答えると、となりの岩をつかめます。'},
    footslip:{name:'急な斜面',pre:.55,death:'slide',lead:'足がすべりました！',ok:'ふみとどまりました。',head:'正しく答えると、ふみとどまれます。'},
    rockhit:{name:'落石',pre:.2,death:'burst',lead:'岩が落ちてきます！',ok:'ぎりぎりで岩をよけました。',head:'正しく答えると、岩をよけられます。'},
    bombhit:{name:'噴石',pre:.2,death:'burst',lead:'噴石が飛んできます！',ok:'ぎりぎりで噴石をよけました。',head:'正しく答えると、噴石をよけられます。'},
    blow:{name:'強風',pre:.55,death:'blown',lead:'風にあおられました！',ok:'岩にしがみつきました。',head:'正しく答えると、岩にしがみつけます。'},
    crumble:{name:'くずれる足場',pre:.55,death:'slide',lead:'足場がくずれました！',ok:'岩にしがみついて、トレイルにもどりました。',head:'正しく答えると、岩にしがみつけます。'},
    slip:{name:'雪の斜面',pre:.8,death:'slide',lead:'雪で足をすべらせました！',ok:'ピッケルを雪に突きさして止まりました。↑を押して、トレイルまで登ります。',head:'正しく答えると、ピッケルを突きさして止まれます。'},
    collapse:{name:'岩場の崩落',big:1,pre:1.4,death:'burst',lead:'岩場がくずれます！大きな岩がなだれ落ちてきます！',ok:'岩のかげに飛びこんで、崩落をさけました。',head:'正しく答えると、岩のかげに飛びこめます。'},
    flood:{name:'鉄砲水',big:1,pre:1.0,death:'swept',lead:'沢の水が、いきなり増えてきました！',ok:'岩の上に跳びうつって、水をよけました。',head:'正しく答えると、岩の上に跳びうつれます。'},
    avalanche:{name:'雪崩',big:1,pre:1.4,death:'avalanche',lead:'雪崩です！雪が流れ落ちてきます！',ok:'ピッケルを突きさして、雪崩にたえました。',head:'正しく答えると、ピッケルを突きさしてたえられます。'},
    lightning:{name:'落雷',big:1,pre:1.0,death:'strike',lead:'雷が近づいています！',ok:'稜線から下りて、姿勢を低くしました。↑を押すと、トレイルにもどります。',head:'正しく答えると、稜線から下りて雷をさけられます。'},
    eruption:{name:'噴火',big:1,pre:1.4,death:'burst',lead:'山が噴火しました！噴石がふってきます！',ok:'大きな岩のかげにかくれました。',head:'正しく答えると、岩のかげにかくれられます。'}
  },
  items:[{id:'rope',name:'ロープ',slot:'手に持つ',eq:.5},{id:'cramp',name:'アイゼン',slot:'くつにつける',eq:1.2},{id:'oxy',name:'酸素ボンベ',slot:'マスクをつける',eq:.6},{id:'food',name:'食料',slot:'座って食べて休む（1回）',eq:0}],
  oxyUse:1.6, breathUp:6, breathDown:10,
  hold:24, step:22, slabStep:26, ropeStep:16, ropeH:[200,250],   // 崖の1手で登る高さ、急斜面の1歩、岩の1回
  icons:['旗','星','注意','しずく','矢印','花'],
  noteMin:3, playerW:56, playerH:67,
  walkStyle:'choko'   // 歩き方：'choko'＝体を左右にふって足もとだけ ちょこちょこ／'bura'＝脚だけ ぶらぶら
};
// 使うライブラリ：simplex-noise 2.4.0（MIT ライセンス、Jonas Wagner）。山の質感・雲・噴煙のもようを作る。読みこめないときは、中の簡単なノイズで代える
