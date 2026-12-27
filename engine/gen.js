/* ===== 山の形をつくる（レベルごとの決まりの中で、登るたびにちがう形にする） =====
   座標は上がマイナス。道（plat）は左から右の順に点を並べる。walls＝岩壁（rope:true は一枚岩）、gaps＝すき間・クレバス
   legs＝ふもとから山頂までの道のりの順番。
   branch＝右の折り返しから、さらに右へ進んで岩壁（ロープ）を登る近道の数（つくれる場所があるときだけ）。
   wallH＝岩壁の高さ、ropeH＝一枚岩（ロープ）の高さ、fork＝岩壁の手前に巻き道（遠回りだが安全な道）をつける割合。
   river＝川（樹林帯と岩場に出る。どのレベルにも出す）。w＝出やすさ、max＝1つの山に出る数の上限、deep＝深い川（吊り橋かロープでわたる）になる割合、
     rise＝雨がふっていない日にも、上流の雨や雪どけで水かさが増える川になる割合（雨の日は、すべての川の水かさが増える）
   big＝大岩壁（アルパインの大きな岩壁）。[ピッチの数, 1ピッチの高さの下限, 上限, 出はじめる高さの割合]。ピッチの間に、休める小さな岩だな（テラス）がある。
     空気がうすい所（thin）より下で登り終わるようにしてある。高さを変えるときは、出はじめる割合＋ピッチの高さの合計が thin をこえないようにする。
     巻き道はない。0 のレベルには出さない */
const GEN={
 1:{H:1100,big:0,w:{trail:3,sw:2,wall:1.3,gap:.8,slab:0,ice:0},wallH:[120,160],ropeH:[110,140],fork:.6,trav:[0,30],slope:[6,28],steep:.25,tiers:[2,2],thin:0,snowFrom:2,crev:0,branch:1,river:{w:1.3,max:2,deep:.35,rise:.2}},
 2:{H:1200,big:0,w:{trail:3,sw:2,wall:1.4,gap:1,slab:.8,ice:0},wallH:[150,200],ropeH:[130,170],fork:.6,trav:[0,50],slope:[8,32],steep:.35,tiers:[2,4],thin:0,snowFrom:.72,crev:0,branch:1,river:{w:1.3,max:3,deep:.45,rise:.3}},
 3:{H:1300,big:0,w:{trail:2.5,sw:2,wall:1.6,gap:1,slab:1,ice:.9},wallH:[190,250],ropeH:[170,220],fork:.55,trav:[0,70],slope:[10,36],steep:.45,tiers:[2,4],thin:0,snowFrom:.58,crev:1,branch:2,river:{w:1.2,max:3,deep:.5,rise:.4}},
 4:{H:1400,big:[2,200,250,.33],w:{trail:2.2,sw:2,wall:1.8,gap:1.1,slab:1,ice:1},wallH:[230,300],ropeH:[210,260],fork:.5,trav:[0,90],slope:[12,40],steep:.5,tiers:[2,4],thin:.74,snowFrom:.52,crev:1,branch:2,river:{w:1.1,max:3,deep:.55,rise:.5}},
 5:{H:1500,big:[3,170,220,.22],w:{trail:2,sw:2,wall:2,gap:1.2,slab:1.2,ice:1.2},wallH:[260,340],ropeH:[240,300],fork:.5,trav:[0,90],slope:[14,42],steep:.55,tiers:[2,4],thin:.68,snowFrom:.45,crev:1,branch:2,river:{w:1,max:3,deep:.6,rise:.6}}};
/* ===== ミスを誘うしかけ（レベルごと。先生が数値を変えられる） =====
   rhythm＝リズム崩し：同じ間かくの岩のすき間が n 個続き、最後の1つだけ間かくが短い。w＝出やすさ、n＝すき間の数、step＝ふつうの間かく、short＝最後の短い間かく、gapW＝すき間の幅
   crumble＝崩れる足場：乗ると delay 秒で崩れる足場が、谷の上に len の長さで続く（止まらずにわたれば落ちない）。w＝出やすさ
   lost＝1つの山に置く落とし物（遺失物）の数。危ない場所（崩れる足場の上・短い間かくの上・つづら折りの折り返しの道のはし・凍った斜面・ガレ場）の地面に置く。そばで立ち止まると拾える
   どの山にも、リズム崩しと崩れる足場を1つずつは出す（出せる場所があるとき） */
const LURE={
 1:{rhythm:{w:.7,n:3,step:[140,155],short:78,gapW:36},crumble:{w:.5,len:[110,140],delay:1.6},lost:3},
 2:{rhythm:{w:.8,n:3,step:[140,155],short:74,gapW:38},crumble:{w:.6,len:[130,160],delay:1.5},lost:3},
 3:{rhythm:{w:.9,n:4,step:[135,150],short:70,gapW:40},crumble:{w:.7,len:[140,180],delay:1.35},lost:4},
 4:{rhythm:{w:1,n:4,step:[135,150],short:66,gapW:42},crumble:{w:.8,len:[160,200],delay:1.2},lost:4},
 5:{rhythm:{w:1,n:4,step:[130,145],short:64,gapW:42},crumble:{w:.8,len:[160,210],delay:1.1},lost:5}};
// 落とし物の種類（名前は画面に出す。img＝assets の画像の名前。画像がないときは、ゲームの中でかんたんな絵をかく）
const LOST=[{k:'bottle',name:'水筒'},{k:'glove',name:'手袋'},{k:'map',name:'地図'},{k:'cap',name:'帽子'},{k:'compass',name:'方位磁針'},{k:'binoc',name:'双眼鏡'}];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
// opt.rivers＝出す川の種類を順に決める（練習の山で使う。例：['ford','deep']）
// opt.plan＝作戦（世界の山）。あるときは、山道の並べ方を engine/env.js の envCourse が決める（部品は、この中の関数を使う）
function genCourse(lv,seed,opt){const OR=opt&&opt.rivers||null;
  let G=GEN[lv],r=rng(hashStr(seed)),ZC=null,SNW=null,sn=null;try{sn=new SimplexNoise(opt&&opt.plan?opt.plan.k+opt.plan.rn:String(seed))}catch(e){}
  const N=(a,b)=>sn?sn.noise2D(a,b):Math.sin(a*2.3+b)*.6;
  const C={lv,seed,H:G.H,plats:[],walls:[],gaps:[],signs:[],hints:[],legs:[],bigs:{},thinY:G.thin?-G.H*G.thin:-1e9,snow:G.snowFrom<1};
  let x=0,y=0,pid=0,wid=0;const R=(a,b)=>a+(b-a)*r();
  const ZN={forest:['樹林帯','#9c7b52'],rock:['岩場','#a58c6c'],scree:['ガレ場','#9d978c'],snow:['雪の斜面','#e9eef4'],
    ridge:[G.snowFrom<1?'雪の稜線':'岩の稜線',G.snowFrom<1?'#eef2f7':'#b1a79a'],meadow:['草原','#a9b56a'],sand:['火山の砂','#8a6a58'],glac:['氷河','#dfeaf2']};
  const isSn=z=>SNW!=null?SNW:z==='snow'||z==='ridge'||z==='glac',zoneOf=yy=>{if(ZC)return typeof ZC==='function'?ZC(yy):ZC;const f=-yy/G.H;if(f<.2)return'forest';if(f<G.snowFrom)return f>.42?'scree':'rock';if(f<.9)return'snow';return'ridge'};
  const hint=(p,hx,t,k)=>C.hints.push({p:p.id,x:hx,t,k});
  const once={};
  function trail(dir,len,o={}){
    const z=o.zone||zoneOf(y),x0=x,y0=y;const pts=[[x,y]];let left=len,cx=x,cy=y,first=true,lastSteep=0;
    while(left>4){let run=Math.min(left,28+r()*44);
      if(!o.flat&&!first&&!lastSteep&&left>80&&r()<G.steep*.25){lastSteep=1;const sr=R(18,24),rise=R(24,32);cx+=dir*sr;cy-=rise;pts.push([cx,cy]);left-=sr;
        if(!once.steep){once.steep=1;o.steepAt=cx-dir*(sr+30)}continue}
      let ang=G.slope[0]+(G.slope[1]-G.slope[0])*(.5+.5*N(cx*.006,cy*.004+lv));ang=Math.min(ang,first?24:38);if(o.flat)ang*=.45;if(!first&&r()<.1)ang=-ang*.35;if(o.down)ang=-(7+r()*15);
      cx+=dir*run;cy-=Math.tan(ang*Math.PI/180)*run;pts.push([cx,cy]);left-=run;first=false;lastSteep=0}
    // つづら折りの段は、上下の道の間をあける（足りなければ、道をのばして高さをかせぐ）
    while(o.minRise&&y0-cy<o.minRise){const run=30+r()*20,ang=22+r()*12;cx+=dir*run;cy-=Math.tan(ang*Math.PI/180)*run;pts.push([cx,cy])}
    pts.sort((a,b)=>a[0]-b[0]);
    const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir,exposed:['scree','snow','ridge','glac','sand'].includes(z)};
    const lo=Math.min(x0,cx),hi=Math.max(x0,cx);
    if((o.logs==null?z==='forest':o.logs)&&len>200&&!o.flat2){p.logs=[];const n=1+Math.floor(r()*2);for(let i=0;i<n;i++)p.logs.push(lo+(hi-lo)*(.3+.4*i/Math.max(1,n-1)+r()*.08));
      // 急な段の上や、すぐ手前には、倒れた木を置かない（とびこえられない）
      const st=v=>{for(let i=1;i<pts.length;i++){const A=pts[i-1],B=pts[i];if(B[0]>v-38&&A[0]<v+38&&Math.abs(B[1]-A[1])>.84*(B[0]-A[0]))return true}return false};
      p.logs=p.logs.map(v=>{for(let d=0;d<=130;d+=6)for(const s of [1,-1]){const q=v+s*d;if(q>lo+50&&q<hi-50&&!st(q))return q}return null}).filter((v,i,a)=>v!=null&&(!i||a[i-1]==null||Math.abs(v-a[i-1])>60));if(!p.logs.length)delete p.logs}
    if(z==='scree'&&len>220&&r()<.7)p.scree=[[lo+(hi-lo)*.3,lo+(hi-lo)*.7]];
    if(o.ice){p.ice=[[lo+(hi-lo)*.3,lo+(hi-lo)*.75]];const sx=dir>0?p.ice[0][0]-60:p.ice[0][1]+60;C.signs.push({p:p.id,x:sx,icon:'cramp',t:['この先 凍った斜面','4 キーでアイゼン']});
      if(!once.ice){once.ice=1;hint(p,sx,'凍った斜面です。アイゼンをつけないとすべります。4 キーでアイゼンをつけます。')}}
    if(o.steepAt!=null)hint(p,o.steepAt,'急な段は歩いて登れません。ジャンプ（スペース）で上がります。');
    if(p.logs&&!once.log){once.log=1;hint(p,p.logs[0]-dir*45,'倒れた木は、ジャンプ（スペース）でこえます。')}
    if(p.scree&&!once.scree){once.scree=1;hint(p,dir>0?p.scree[0][0]:p.scree[0][1],'ガレ場です。止まると足もとがくずれて、ずり落ちます。')}
    if(C.thinY>-1e9&&cy<C.thinY&&!once.thin){once.thin=1;const tx=x0+dir*20;C.signs.push({p:p.id,x:tx,icon:'oxy',t:['この先 空気がうすい','5 キーで酸素ボンベ']});hint(p,tx,'空気がうすくなってきました。酸素ボンベを使わないと、すぐにつかれて動きがにぶります。5 キーで酸素ボンベを使います。')}
    C.plats.push(p);C.legs.push({p:p.id,a:x0,b:cx});x=cx;y=cy;return p}
  function wall(rope,o={}){const z=zoneOf(y),last=C.plats[C.plats.length-1];
    // 岩壁の下に、立てる小さな平らな所をつける
    last.pts.push([x+40,y]);if(last.dir>0)C.legs[C.legs.length-1].b=x+40;
    const h=o.h||(rope?R(G.ropeH[0],G.ropeH[1]):R(G.wallH[0],G.wallH[1])),trav=rope?0:R(G.trav[0],G.trav[1])*(r()<.55?1:0);
    const w={id:'w'+(wid++),rope:!!rope,fixed:o.fixed||0,ice:o.ice||0,bx:x+22,by:y,top:y-h,ex:x+40+trav,seed:Math.floor(r()*1e6),zone:o.zone||(rope?'一枚岩（ロープ）':trav>20?'岩壁（右へ横切る）':'岩壁'),snowy:isSn(z),big:o.big||0};
    last.wall=w.id;C.walls.push(w);C.legs.push({w:w.id});
    if(o.fixed){if(!once.fixed){once.fixed=1;hint(last,x-60,o.fixed==='ladder'?'はしごです。左手（F）と右手（J）を交互に押して登ります。ロープはいりません。':'くさり場です。左手（F）と右手（J）を交互に押し、くさりをたぐって登ります。ロープはいりません。')}}
    else if(rope){C.signs.push({p:last.id,x:x-30,icon:'rope',t:['この先 一枚岩','1 キーでロープ']});if(!once.rope){once.rope=1;hint(last,x-60,'手がかりのない一枚岩です。1 キーでロープを出してから進みます。','rope')}}
    else if(o.big){}
    else if(o.ice){if(!once.icew){once.icew=1;hint(last,x-20,'氷の壁です。ピッケル（2 キー）とアイゼン（4 キー）をつけると、すべりにくくなります。')}}
    else if(!once.wall){once.wall=1;hint(last,x-20,'岩壁です。光っている手がかりをクリック（タップ）すると、手がそこへのびます。')}
    // 巻き道：岩壁の手前で道が分かれ、左へ折り返して、ゆるい坂を2段登って岩壁の上に出る
    if(!o.big&&(r()<G.fork||!once.fork))detour(last,w);
    x=w.ex;y=w.top}
  function detour(last,w){const F=w.bx-22-70,yF=surfAt(last,F);if(yF==null)return;const D=yF-w.top,end=w.bx-12;
    for(const deg of [7,9,11,13]){const s=Math.tan(deg*Math.PI/180),L1=(D-(end-F)*s)/(2*s);if(L1<160)return;if(L1>1100)continue;
      const z=zoneOf(yF),A=F-L1,yA=yF-L1*s;
      const q1=[[A,yA]],q2=[[A,yA]];
      // 分かれ道のすぐ先は少し急にして、下の道と見分けやすくする
      for(let k=1;k<=8;k++){const xx=A+L1*k/8;q1.push([xx,yA+(xx-A)*s])}q1[q1.length-1]=[F,yF];q1[q1.length-2][1]-=4;
      for(let k=1;k<=10;k++){const xx=A+(end-A)*k/10;q2.push([xx,yA-(xx-A)*s])}q2[q2.length-1]=[end,w.top];q2.push([w.ex,w.top]);
      // ほかの道や岩壁とぶつからないか確かめる
      const bad=[q1,q2].some(pts=>{for(let i=1;i<pts.length;i++)for(let f=0;f<1;f+=.2){const xx=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,yy=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;
        for(const p of C.plats){if(p===last)continue;const sy=surfAt(p,xx);if(sy!=null&&Math.abs(sy-yy)<75)return true}
        for(const o of C.walls)if(o!==w&&xx>o.bx-30&&xx<o.ex+30&&yy>o.top-60&&yy<o.by+20)return true}return false});
      if(bad)continue;
      const mk=(pts,dir)=>{const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir,exposed:false,det:{w:w.id,y0:yF,y1:w.top}};C.plats.push(p);return p};
      const p1=mk(q1,-1);mk(q2,1);once.fork=1;w.det=p1.id;p1.fork={plat:last.id,x:F};

      return}}
  function surfAt(p,xx){const a=p.pts;if(xx<a[0][0]-.5||xx>a[a.length-1][0]+.5)return null;for(let i=1;i<a.length;i++)if(xx<=a[i][0]){const f=(xx-a[i-1][0])/((a[i][0]-a[i-1][0])||1);return a[i-1][1]+(a[i][1]-a[i-1][1])*f}return a[a.length-1][1]}
  function gap(){const z=zoneOf(y),crev=G.crev&&isSn(z);const wd=crev?R(70,78):R(40,47);const last=C.plats[C.plats.length-1];
    C.gaps.push({a:x,b:x+wd,kind:crev?'crev':'rock'});
    if(crev&&!once.crev){once.crev=1;hint(last,x-90,'クレバスです。幅が広いので、ダッシュ（Shift）しながらジャンプします。')}
    if(!crev&&!once.gap){once.gap=1;hint(last,x-40,'岩のすき間です。手前でジャンプします。')}
    x+=wd;y+=R(-4,2)}
  // リズム崩し：同じ間かくの岩のすき間が続き、最後の1つだけ間かくが短い（ジャンプのリズムがくずれる）
  C.crumbles=[];const LS=[];   // LS＝落とし物を置ける危ない場所
  // 大岩壁：岩壁を何ピッチも続けて登る。ピッチの間に、立って休める小さな岩だな（テラス）がある。巻き道はない
  function bigwall(o={}){const [n,h0,h1]=o.big||G.big,last=C.plats[C.plats.length-1];
    C.signs.push({p:last.id,x:x-40,icon:'',t:['この先 大岩壁',`${n}ピッチ・巻き道なし`]});
    hint(last,x-90,`大岩壁です。${n}つの岩壁が、小さな岩だなをはさんで続きます。岩だなで立ち止まると、スタミナが少しもどります。風が強い間は、手をのばさずに待ちます。`);
    for(let i=0;i<n;i++){wall(false,{h:R(h0,h1),big:i+1,ice:o.ice,zone:`大岩壁（${i+1}／${n}ピッチ）`});
      if(i<n-1){const t=trail(1,R(110,140),{flat:1});t.zone='岩だな（テラス）';t.terrace=1;t.exposed=true}}
    C.big={n:(C.big?C.big.n:0)+n}}
  function rhythm(){const L=LURE[lv].rhythm,st=R(L.step[0],L.step[1]);let last=C.plats[C.plats.length-1];
    // 最初のすき間の手前は、ふつうの間かくと同じ長さの平らな道にする（リズムをつくる）
    last=trail(1,st,{flat:1,flat2:1});
    for(let i=0;i<L.n;i++){C.gaps.push({a:x,b:x+L.gapW,kind:'rock',rhy:1});x+=L.gapW;y+=R(-2,1);
      if(i===0&&!once.gap){once.gap=1;hint(last,x-L.gapW-40,'岩のすき間です。手前でジャンプします。')}
      const len=i===L.n-2?L.short:st;last=trail(1,len,{flat:1,flat2:1});
      if(i===L.n-2)LS.push({p:last.id,x:x-len/2,at:'short'})}}
  // 崩れる足場：谷の上にかかった、もろい岩棚（雪の所では雪の橋）。乗ると少しして崩れる。足場は小さな板に分けて、1枚ずつ崩れる
  function crumble(){const L=LURE[lv].crumble,z=zoneOf(y),snow=isSn(z),len=R(L.len[0],L.len[1]),n=Math.max(3,Math.round(len/34)),pw=len/n,last=C.plats[C.plats.length-1],id='c'+C.crumbles.length;
    C.gaps.push({a:x,b:x+len,kind:'crumble',cr:id,snow});const ps=[];
    for(let i=0;i<n;i++){const x0=x+i*pw,p={id:'p'+(pid++),zk:z,zone:snow?'雪の橋':'もろい岩棚',col:snow?'#e9eef4':'#a58c6c',pts:[[x0,y],[x0+pw,y]],dir:1,exposed:false,cr:id,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x0,b:x0+pw});ps.push(p.id)}
    C.crumbles.push({id,a:x,b:x+len,y,ps,snow,delay:L.delay});
    // 崩れる足場の前には、立て看板を置かない（先生の希望）。はじめての1つ目だけ、近づいたときに知らせの文が出る
    if(!once.crumble){once.crumble=1;hint(last,x-70,snow?'雪の橋です。乗ると少しして雪がくずれます。止まらずに、ひと続きにわたります。':'もろい岩棚です。乗ると少しして岩がくずれます。止まらずに、ひと続きにわたります。')}
    LS.push({p:ps[Math.floor(n/2)],x:x+(Math.floor(n/2)+.5)*pw,at:'crumble'});x+=len}
  // 川：浅い川（ford）は道を川底まで下げて、歩いてわたる。深い川（deep）は谷にして、吊り橋（板の列が2つ）と、わたるためのロープをかける
  C.rivers=[];
  function river(){const z=zoneOf(y),dr=r()<G.river.deep,deep=OR&&OR[C.rivers.length]?OR[C.rivers.length]==='deep':dr,id='r'+C.rivers.length,last=C.plats[C.plats.length-1];
    const rise=r()<G.river.rise;
    if(!deep){const D=R(32,40),bank=D*1.7,W=R(150,190),pts=[];   // 岸の坂は 41度より急にしない（歩いて下りて、上がれるように）
      for(let xx=0;xx<=W+.1;xx+=8){const t=Math.min(1,xx/bank,(W-xx)/bank),e=t*t*(3-2*t);pts.push([x+xx,y+D*e+(t>=1?Math.sin(xx*.09)*2:0)])}
      const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir:1,exposed:false,river:id,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x,b:x+W});
      C.rivers.push({id,kind:'ford',a:x,b:x+W,y,wy:y+R(10,14),D,p:p.id,rise});
      C.signs.push({p:last.id,x:x-50,icon:'',t:['この先 川','歩いてわたる']});
      if(!once.ford){once.ford=1;hint(last,x-70,'川です。水の中ではスタミナが急に減ります。食料を食べてスタミナをもどしてから、止まらずにわたります。')}
      x+=W;return}
    const W=R(150,190),pts=[];for(let xx=0;xx<=W+.1;xx+=6){const t=xx/W;pts.push([x+xx,y+12*4*t*(1-t)])}
    const p={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts,dir:1,exposed:true,river:id,bridge:1,keep:1};C.plats.push(p);C.legs.push({p:p.id,a:x,b:x+W});
    // 板がぬけた穴：奥（0）と手前（1）の列に、同じ所で両方ぬけないように置く
    const holes=[];let hx=x+R(26,40),ln=r()<.5?0:1;while(hx<x+W-34){const w=R(16,22);holes.push({lane:ln,x0:hx,x1:hx+w});hx+=w+R(26,44);ln=r()<.7?1-ln:ln}
    C.rivers.push({id,kind:'deep',a:x,b:x+W,y,wy:y+R(72,88),holes,p:p.id,bank:last.id,rise});
    if(!once.deep){once.deep=1;hint(last,x-60,'深い川です。歩いてはわたれません。岸で → を押してロープにつかまり、F・J を交互に押してわたります。')}
    x+=W}
  let last;
  if(opt&&opt.plan){last=envCourse({C,ZN,R,once,LS,hint,trail,wall,detour,gap,bigwall,rhythm,crumble,river,surfAt,get x(){return x},set x(v){x=v},get y(){return y},set y(v){y=v},rnd:()=>r(),seed(v){r=rng(hashStr(v))},set G(v){G=v},get G(){return G},set zone(v){ZC=v},set snow(v){SNW=v}},opt.plan);C.summit=x-70;C.summitPlat=last.id}
  else{
  trail(1,R(480,620),{flat:1});
  let prev='',nRiv=0,nRhy=0,nBig=0;const firstRiv=G.H*R(.04,.12);
  while(-y<G.H*.88){const z=zoneOf(y);
    const opts=[['trail',G.w.trail],['sw',z!=='ridge'?G.w.sw:0],['wall',z!=='forest'&&prev!=='wall'?G.w.wall:0],['gap',prev!=='gap'?G.w.gap:0],
      ['slab',z!=='forest'&&prev!=='slab'?G.w.slab:0],['ice',(z==='snow'||z==='ridge')&&prev!=='ice'?G.w.ice:0],
      ['river',G.river&&(z==='forest'||z==='rock')&&prev!=='river'&&prev!=='sw'&&nRiv<G.river.max?G.river.w:0],
      ['rhythm',z!=='ridge'&&prev!=='gap'&&prev!=='rhythm'&&nRhy<2?LURE[lv].rhythm.w:0],['crumble',z!=='forest'&&prev!=='gap'&&prev!=='crumble'&&C.crumbles.length<2?LURE[lv].crumble.w:0]];
    let tot=opts.reduce((a,o)=>a+o[1],0),k=r()*tot,ty='trail';for(const o of opts){if((k-=o[1])<=0){ty=o[0];break}}
    // どの山にも川を1つは出す（ふもとから少し登った所）
    if(G.river&&nRiv<(OR?OR.length:1)&&G.river.max>0&&-y>firstRiv&&(z==='forest'||z==='rock'||z==='scree')&&prev!=='sw')ty='river';
    // リズム崩しと崩れる足場も、どの山にも1つは出す
    if(ty!=='river'&&!nRhy&&-y>G.H*.12&&z!=='ridge'&&prev!=='gap')ty='rhythm';
    else if(ty!=='river'&&!C.crumbles.length&&-y>G.H*.38&&z!=='forest'&&prev!=='gap')ty='crumble';
    // 大岩壁（高いレベルだけ）：決めた高さをこえたら、1つ出す
    if(G.big&&!nBig&&-y>G.H*G.big[3]){bigwall();nBig++;trail(1,R(220,320));prev='wall';continue}
    if(ty==='river'){river();nRiv++;trail(1,R(220,320));prev=ty;continue}
    if(ty==='rhythm'){rhythm();nRhy++;trail(1,R(200,300));prev=ty;continue}
    if(ty==='crumble'){crumble();trail(1,R(200,300));prev=ty;continue}
    if(ty==='trail')trail(1,R(260,420));
    else if(ty==='sw'){const n=G.tiers[0]+2*Math.floor(r()*((G.tiers[1]-G.tiers[0])/2+1));
      for(let i=0;i<n;i++){const p=trail(i%2?1:-1,R(210,320),{minRise:90});if(i===0&&!once.sw){once.sw=1;hint(C.plats[C.plats.length-2],x+40,'つづら折りです。曲がり角で向きを変えて、上の道へ進みます。')}}}
    else if(ty==='wall'){wall(false);trail(1,R(180,300))}
    else if(ty==='slab'){wall(true);trail(1,R(180,300))}
    else if(ty==='gap'){gap();trail(1,R(200,320))}
    else if(ty==='ice'){trail(1,R(300,420),{ice:1})}
    prev=ty}
  last=trail(1,R(320,420),{zone:'ridge'});C.summit=x-70;C.summitPlat=last.id;
  // 大きなできごとの場所
  const pick=(zs,fr)=>{const c=C.plats.filter(p=>!p.det&&!p.river&&zs.includes(p.zk)&&Math.abs(p.pts[p.pts.length-1][0]-p.pts[0][0])>200);if(!c.length)return null;const p=c[Math.floor(r()*c.length)];
    const a=p.pts[0][0],b=p.pts[p.pts.length-1][0];return{p:p.id,x:a+(b-a)*fr}};
  C.bigs={collapse:pick(['rock','scree'],.5),avalanche:pick(['snow'],.5),lightning:pick(['ridge','snow'],.45)};
  for(const k in C.bigs)if(!C.bigs[k])delete C.bigs[k]}
  // 道を曲線にする（角を少しずつ削る）。両はし・急な段・分かれ道の点は動かさない
  for(const p of C.plats)if(!p.keep)p.pts=smoothPts(p.pts);
  for(const p of C.plats)if(p.fork){const q=PLf(p.fork.plat),y=surfAt(q,p.fork.x);if(y!=null)p.pts[p.pts.length-1]=[p.fork.x,y]}
  // 近道：つづら折りの右の折り返しから、さらに右へ進み、岩壁（一枚岩）を登って上の道に出る
  makeBranches();
  placeLost();
  return C
  // 落とし物：危ない場所の候補から、山ごとに決まった数を選ぶ。つづら折りの道のはし（曲がり角の外側の、道が切れる所）も候補にする
  function placeLost(){const main=new Set(C.legs.filter(l=>l.p).map(l=>l.p));
    for(const p of C.plats)for(const q of C.plats){if(p===q||!main.has(p.id)||!main.has(q.id)||p.cr||q.cr)continue;const a=p.pts[p.pts.length-1],b=q.pts[q.pts.length-1];
      // つづら折りの右の折り返し（下の道が右へ進み、上の道が左へもどる所）の外側
      if(p.dir>0&&q.dir<0&&!p.wall&&!q.wall&&X1f(p)-X0f(p)>120&&X1f(q)-X0f(q)>120&&Math.hypot(a[0]-b[0],a[1]-b[1])<3&&!(C.brk||[]).some(k=>Math.abs(k.x-a[0])<3))LS.push({p:p.id,x:a[0]+5,at:'edge'})}
    // 凍った斜面（アイゼンなしで止まるとすべる）とガレ場（止まると足もとがくずれる）の上も候補にする
    for(const p of C.plats){if(!main.has(p.id))continue;for(const s of p.ice||[])LS.push({p:p.id,x:(s[0]+s[1])/2,at:'ice'});for(const s of p.scree||[])LS.push({p:p.id,x:(s[0]+s[1])/2,at:'scree'})}
    const pool=LS.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
    // 崩れる足場と短い間かくの上を先に使い、足りない分をほかの場所から選ぶ
    const rk={crumble:0,short:0,edge:1,ice:1,scree:2};pool.sort((u,v)=>rk[u.at]-rk[v.at]);
    C.lost=[];for(const s of pool){if(C.lost.length>=LURE[lv].lost)break;if(C.lost.some(o=>Math.abs(o.x-s.x)<120&&o.p===s.p))continue;
      const used=C.lost.map(o=>o.k),left=LOST.filter(o=>!used.includes(o.k)),k=(left.length?left:LOST)[Math.floor(r()*(left.length||LOST.length))];C.lost.push({i:C.lost.length,p:s.p,x:s.x,at:s.at,k:k.k,name:k.name})}}
  function makeBranches(){let made=0;const main=new Set(C.legs.filter(l=>l.p).map(l=>l.p));
    const cand=[];for(const p of C.plats)for(const q of C.plats){if(p===q||!main.has(p.id)||!main.has(q.id))continue;const a=p.pts[p.pts.length-1],b=q.pts[q.pts.length-1];
      if(p.dir>0&&q.dir<0&&!p.wall&&Math.hypot(a[0]-b[0],a[1]-b[1])<3&&a[1]>b[1]-1)cand.push({p,q,k:a})}
    for(let i=cand.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]]}
    for(const c of cand){if(made>=(G.branch||0))break;if(tryBranch(c))made++}}
  function tryBranch({p,q,k}){const [kx,ky]=k,s=Math.tan(R(6,11)*Math.PI/180),pmax=G.wallH[1]*1.05,hmin=90;
    const near=(xx,yy,skip)=>C.plats.some(o=>{if(skip.includes(o))return false;const sy=surfAt(o,xx);return sy!=null&&Math.abs(sy-yy)<70});
    for(let Lb=180;Lb<=600;Lb+=40){const x1=kx+Lb,y1=ky-Lb*s;
      // 上を通る道で、岩壁の上に出られるもの（いちばん低いもの）。高すぎるときは、とちゅうに小さな岩だなをはさんで2〜3段に分けて登る
      let T=null,top=0,n=1,ex=0;
      for(const o of C.plats){if(o===p||o===q||o.det||o.br)continue;for(let nn=1;nn<=3;nn++){const exx=x1+40+(nn-1)*90;if(!(X0f(o)<=exx-4&&X1f(o)>=exx+30))continue;const ty=surfAt(o,exx),h=y1-ty;
        if(h>=hmin*nn&&h<=pmax*nn){if(!T||ty>top){T=o;top=ty;n=nn;ex=exx}break}}}
      if(!T)continue;if(C.gaps.some(g=>g.a<ex+70&&g.b>x1-30))continue;
      let bad=false;for(let xx=kx+40;xx<=x1+40&&!bad;xx+=10)if(near(xx,ky-(Math.min(xx,x1)-kx)*s,[p,q]))bad=true;if(bad)continue;
      for(const o of C.plats){if(o===T)continue;for(let xx=x1-10;xx<=ex+30;xx+=10){const sy=surfAt(o,xx);if(sy!=null&&sy>top+20&&sy<y1+15){bad=true;break}}if(bad)break}if(bad)continue;
      if(C.walls.some(o=>o.bx<ex+60&&o.ex>x1-60&&o.top<y1+20&&o.by>top-20))continue;
      const br={r0:{p:p.id,x:kx},r1:{p:T.id,x:ex+8},y0:ky,y1:top},z=zoneOf(y1);
      const pts=[[kx,ky]];for(let xx=kx+12;xx<x1;xx+=12)pts.push([xx,ky-(xx-kx)*s]);pts.push([x1,y1]);pts.push([x1+40,y1]);
      let prev={id:'p'+(pid++),zk:z,zone:ZN[z][0],col:ZN[z][1],pts:smoothPts(pts),dir:1,exposed:true,br};C.plats.push(prev);
      const kinds=[];let by=y1,end=x1+40;
      for(let i=0;i<n;i++){const last=i===n-1,tp=last?top:by-(y1-top)/n,rope=lv>=2&&r()<.4,bx=end-18,wex=end;
        const w={id:'w'+(wid++),rope,bx,by,top:tp,ex:wex,seed:Math.floor(r()*1e6),zone:rope?'一枚岩（ロープ）':'岩壁',snowy:SNW==null?['snow','ridge'].includes(zoneOf(tp)):['snow','glac'].includes(zoneOf(tp)),br};
        if(last)w.land={plat:T.id,x:wex+8};prev.wall=w.id;C.walls.push(w);kinds.push(rope?'一枚岩':'岩壁');
        if(!last){const zz=zoneOf(tp);prev={id:'p'+(pid++),zk:zz,zone:ZN[zz][0],col:ZN[zz][1],pts:[[wex,tp],[wex+45,tp-3],[wex+90,tp-3]],dir:1,exposed:true,br};C.plats.push(prev);by=tp-3;end=wex+90}}
      C.brk=(C.brk||[]).concat([{x:kx,y:ky}]);

      return true}return false}
  function X0f(o){return o.pts[0][0]}function X1f(o){return o.pts[o.pts.length-1][0]}
  function PLf(id){return C.plats.find(q=>q.id===id)}}
function smoothPts(a){if(a.length<3)return a;const steep=(u,v)=>{const an=Math.abs(Math.atan2(v[1]-u[1],v[0]-u[0]))*180/Math.PI;return an>48&&an<132};
  // 急な段で道を区切り、区切りごとに角を削る
  const runs=[];let cur=[a[0]];for(let i=1;i<a.length;i++){if(steep(a[i-1],a[i])){runs.push(cur);runs.push(null);cur=[a[i]]}else cur.push(a[i])}runs.push(cur);
  // 点を通るなめらかな曲線（y を x の関数として、行き過ぎない3次曲線でつなぐ）。8 ごとに点を打つ
  const ch=r=>{const n=r.length;if(n<3)return r;const h=[],d=[];for(let i=0;i<n-1;i++){h.push(r[i+1][0]-r[i][0]);d.push((r[i+1][1]-r[i][1])/(h[i]||1e-6))}
    const m=[d[0]];for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:(3*(h[i-1]+h[i]))/((2*h[i]+h[i-1])/d[i-1]+(h[i]+2*h[i-1])/d[i]));m.push(d[n-2]);
    const out=[r[0]];for(let i=0;i<n-1;i++){const k=Math.max(1,Math.round(h[i]/8));for(let j=1;j<=k;j++){const s=j/k,s2=s*s,s3=s2*s,x=r[i][0]+h[i]*s;
      const y=(2*s3-3*s2+1)*r[i][1]+(s3-2*s2+s)*h[i]*m[i]+(-2*s3+3*s2)*r[i+1][1]+(s3-s2)*h[i]*m[i+1];out.push(j===k?r[i+1]:[x,y])}}return out};
  // ゆるやかなうねり（両はしでは0にして、つなぎ目の点は動かさない）
  const wav=s=>{if(s.length<3)return s;const x0=s[0][0],x1=s[s.length-1][0],ph=(x0*.013)%6.28,ph2=(x1*.021)%6.28;
    return s.map((q,i)=>{if(i===0||i===s.length-1)return q;const e=Math.min(q[0]-x0,x1-q[0]),tp=Math.min(1,e/50),tq=tp*tp*(3-2*tp);return [q[0],q[1]+tq*(Math.sin(q[0]*.019+ph)*4.5+Math.sin(q[0]*.051+ph2)*1.8)]})};
  const out=[];for(const r of runs){if(!r)continue;const s=wav(ch(r));for(const q of s)if(!out.length||Math.abs(out[out.length-1][0]-q[0])>.01||Math.abs(out[out.length-1][1]-q[1])>.01)out.push(q)}return out}
if(typeof module!=='undefined')module.exports={genCourse,GEN,LURE,LOST,rng,hashStr};
