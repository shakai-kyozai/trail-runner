// ヨーロッパ州：スペイン・アンダルシアのオリーブの丘
export default {
 id:'eu-andalusia',area:'ヨーロッパ州',name:'スペイン・オリーブの丘',mapTitle:'アンダルシアの丘陵（架空の地図）',
 intro:['地中海に面したスペイン南部は、夏は暑く乾燥し、冬に雨が降る地中海性気候です。乾燥に強いオリーブやぶどうなどの栽培がさかんです。',
  '乾いた丘の斜面にオリーブの木がどこまでも並び、白いかべの家が集まった村が丘の上にあります。'],
 arrive:'丘のふもとの道に着きました。M キーで紙の地図を開き、オリーブ油の工場をさがしましょう。',
 biome:'mediterranean',elev:300,contour:2,seed:111,
 terrain:{base:8,amp:14,scale:.006,detail:2,rough:.35,peaks:[{x:-60,z:-140,h:38,r:90},{x:140,z:-60,h:30,r:80},{x:-160,z:80,h:26,r:80},{x:60,z:150,h:34,r:80}],
  canyons:[{pts:[[-250,-20],[-120,0],[0,-30],[100,10],[250,-10]],depth:5,w:40}]},
 rivers:[{name:'かれ川',pts:[[-250,-20],[-120,0],[0,-30],[100,10],[250,-10]],width:6,depth:.6,valley:0,valleyW:20}],
 roads:[
  {id:'A',name:'谷の道',kind:'asphalt',pts:[[-248,30],[-120,40],[0,20],[110,45],[248,30]]},
  {id:'B',name:'丘の村への道',kind:'gravel',pts:[[0,20],[10,-30],{zig:[[15,-40],[-40,-150],5,20]},[-55,-170]],ford:'ford'},
  {id:'C',name:'東のオリーブ畑の道',kind:'dirt',pts:[[110,45],[140,0],[170,-40],[160,-110],[190,-160]],ford:'ford'},
  {id:'D',name:'北の丘の道',kind:'dirt',pts:[[-120,40],[-120,100],{zig:[[-110,110],[-40,200],4,22]},[-20,215]]}],
 places:[
  {id:'village',name:'白い村',x:-60,z:-185,type:'village',style:'adobe',n:11,landmarks:[{type:'church',dx:22,dz:4}]},
  {id:'mill',name:'オリーブ油の工場',x:-110,z:55,type:'factory',n:1,landmarks:[{type:'factory',dx:-20,dz:12},{type:'tanks',dx:18,dz:14,n:2}]},
  {id:'east',name:'東の農園',x:190,z:-175,type:'farm',style:'adobe',n:3},
  {id:'north',name:'北の農園',x:-20,z:225,type:'farm',style:'adobe',n:3},
  {id:'town',name:'谷の町',x:180,z:50,type:'town',style:'adobe',n:10}],
 fields:[{crop:'olive',x0:-200,x1:-120,z0:-150,z1:-60,cell:5},{crop:'olive',x0:60,x1:140,z0:-160,z1:-80,cell:5},{crop:'olive',x0:180,x1:240,z0:-120,z1:-40,cell:5},{crop:'olive',x0:-200,x1:-130,z0:120,z1:200,cell:5},{crop:'olive',x0:30,x1:120,z0:90,z1:190,cell:5},{crop:'vine',x0:-60,x1:0,z0:100,z1:150,cell:2.5}],
 items:{olive:{name:'オリーブの実のかご',kg:300,size:[1.1,.8,1.1],color:0x4a5a2a},oil:{name:'オリーブ油の缶の箱',kg:400,size:[1.1,.9,1.1],color:0xc8b048}},
 jobs:[
  {name:'東の農園のオリーブを工場へ',from:'east',to:'mill',item:'olive',n:8,pay:1000,text:'つみとったオリーブの実を、すぐに工場へ運んで油をしぼります。かれ川の浅瀬をわたります。'},
  {name:'北の農園のオリーブを工場へ',from:'north',to:'mill',item:'olive',n:8,pay:800,text:'北の丘の農園から、つづら折りの道を下って運びます。'},
  {name:'オリーブ油を白い村へ',from:'mill',to:'village',item:'oil',n:6,pay:900,text:'できたオリーブ油を、丘の上の白い村へ届けます。'},
  {name:'オリーブ油を谷の町へ',from:'mill',to:'town',item:'oil',n:8,pay:700,text:'谷の町の市場へ運びます。'}],
 traffic:[{road:'A',kind:'pickup',v:10}],
 radio:[{id:'sunny',text:'雲ひとつない晴れで、気温がたいへん高くなります。'},{id:'rain',text:'冬のめずらしい雨で、土の道が滑りやすくなっています。'}],
 start:{x:-240,z:30,yaw:0}};
