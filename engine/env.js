/* ===== 世界の山：作戦から、山道・天気・時間をつくる =====
   作戦（src/t5_plan.js で選んだ 山・月・日・道・出発の時刻）の番号（w1. で始まる seed）から、
   ① 地図の道（区間と、道のようすの字）を、ゲームの山道の部品にならべる（envCourse。gen.js の genCourse から呼ばれる）
   ② 登っている間の時刻・標高・気温・風・雨・雪・日当たりを、地図の本当の場所から計算して、レベルの決まり（LV）に入れる（nvTick）
   同じ作戦なら、同じ山・同じ天気になる（みんなで登るときも同じ）。seed が w1. で始まらない山（練習の山など）では、NV は null で、ここの計算は使わない。
   画面のことは入れない（絵は flat.js・dhud.js）。 */
/* ---- 先生が変えられる数 ---- */
const NVT={
 par:[0,115,135,150,170,190],   // 標準の道を、ふつうに登ったときにかかる秒（道のむずかしさ 1〜5）
 min:85,max:230,                // 1つの道にかかる秒の、下限と上限（とても短い道・長い道は、この中におさめる）
 day:[190,500],                 // 行動できる時間（秒）の下限と上限（climbLimit が 240 のとき）
 slack:1.2,                     // 時計のゆとり：大きいほど、時計がゆっくり進む（人は、道の見こみより2割くらい時間がかかる）
 after:1.5,                     // 日の入りのあと、何時間まで行動できるか
 slip:1.5,                      // 天気の変わる時刻が、予報からずれる時間（最大。時間）
 quiz:.35,                      // 問題に答えている間の、時計の進み方（1＝ふつう）
 v:{flat:100,trail:78,sand:62,scree:66,snow:62,glac:80,ice:48,river:52,wall:26,rope:48},   // 部品ごとの、進む速さの見こみ（1秒に進む長さ）
 hut:240,pass:140,              // 山小屋・キャンプ・目印の所の、平らな道の長さ
 // 練習の山：区間ごとに、出てくる部品の順番（部品の名前は、下の説明と同じ。deep＝深い川、wall1＝低い岩壁、wall2＝手がかりの列が分かれる高い岩壁）
 prac:[['easy','trail','gap','wall1'],['slab','ford','deep'],['trail','wall2','easy']],
 air:{z0:3000,z1:7600,sp:.3,st:3.2,acc:.011}};   // うすい空気：z0 m から苦しくなり z1 m で最大。sp＝歩く速さがへる割合、st＝1秒にへるスタミナ、acc＝1秒に体がなれる割合
/* 道のようすの字 → 出てくる部品と、出やすさ。はじめの数が大きいほど、よく出る
   trail 坂道・easy ゆるい道・sw つづら折り・gap すき間・rhythm リズム崩し・crumble 崩れる足場・step 低い岩場・wall 岩壁・chain くさり・slab 一枚岩（ロープ）・
   scree ガレ場・sand 火山の砂・ridge やせ尾根・ford 浅い川・river 川（深い川もある）・snow 雪の坂・ice 凍った坂・glac 氷河・crev クレバス・bridge 雪の橋・iwall 氷の壁・down 下り */
const NVM={
 f:{trail:3,gap:.8,sw:.8,rhythm:.7},m:{easy:3,gap:.4,trail:.6},v:{easy:1.4,ford:1.2,trail:1},z:{sw:3,trail:.5},s:{scree:3,crumble:.8,trail:.4},a:{sand:3,sw:.5},
 r:{gap:1,rhythm:1.1,crumble:1,step:1.2,trail:.5},w:{wall:3,step:.5},W:{big:1},k:{chain:3,step:.4},b:{slab:3},n:{snow:3,ice:.7,sw:.4},i:{ice:2,iwall:1.2},
 g:{glac:1.6,crev:1.8,bridge:1.2},h:{crev:1.2,iwall:1.6,bridge:1},y:{ridge:3,gap:.7,crumble:.6},x:{river:1},d:{down:1}};
// 字が多すぎて1つずつが短くなるときに、残す順（先にある字ほど残す）
const NVK='WwhkbixgyrnsaZzvdmf';
const NVN={f:'樹林帯',m:'草原',v:'谷の道',z:'つづら折り',s:'ガレ場',a:'火山の砂',r:'岩場',w:'岩壁',W:'大岩壁',k:'くさり場',b:'一枚岩',n:'雪の斜面',i:'氷の斜面',g:'氷河',h:'氷の滝',y:'やせ尾根',x:'川',d:'下り'};
let NV=null;
/* ---- 作戦の計算（コースと環境の両方で使う） ---- */
function nvMake(seed,P){const Q=wPlan(P),{m,R,cp}=Q,S0=wStd(m);let sph=NVT.par[S0.lv]/(S0.hr*wCp(S0));const tot=R.hr*cp*sph;sph*=wCl(tot,NVT.min,NVT.max)/tot;
  // 天気の変わる時刻のずれ（空の雲・風・気圧の前ぶれを見て、読みなおす楽しみのため。よく晴れる日は、ずれない）
  const r=rng(hashStr(P.k+P.mon+P.day+P.sd+'slip')),off=Q.d.k==='high'||Q.d.k==='jet'?0:Math.round((r()*2-1)*NVT.slip*4)/4;
  const E={seed,P,m,Q,R,G:Q.G,d:Object.assign({},Q.d,{off}),sph:sph*NVT.slack,sp0:sph,cp,off,sr:Q.sr,ss:Q.ss,h:P.st,z:m.nodes[R.p[0]].h,acc:0,tk:0,w:null,T:0,wind:0,rain:0,snow:0,cloud:0,fog:0,thun:0,sun:0,feel:0,air:0,dark:0,rock:0,ava:0,high:m.high&&R.p[0]!==m.high[3]?m.high:null};
  // なれている高さ：登山口の高さから 600m 上まで（何日もかける山では、少しずつ上がっていくので 1200m 上まで）
  E.acc=E.z+(cp<.75?1200:600);return E}
// 引き返す時刻（行動できる終わりの時刻）と、行動できる秒
// 先生の設定（climbLimit）を短くすると、時計が速く進む。道の長さは変わらない
function nvLimit(E,climb){const K=(climb||240)/240;E.sph=E.sp0*NVT.slack*K;const st=E.P.st,a=E.ss>=24?st+14:st>E.ss?st+NVT.day[0]/E.sph:E.ss+NVT.after,s=wCl((a-st)*E.sph,NVT.day[0]*K,NVT.day[1]*K);E.turn=st+s/E.sph;return Math.round(s)}
// 練習の山：制限時間（秒）の間に、朝から夕方までの 8 時間が過ぎる
function nvPrac(E,s){E.sph=s/8;E.turn=E.P.st+8;return s}
/* ---- 作戦の道を、山道にする ---- B＝gen.js の部品の入れ物 */
function envCourse(B,P){const C=B.C,E=C.nv=nvMake(C.seed,P),{m,Q,cp,sp0:sph}=E,R=Q.R,lv=C.lv,cl=wCl;
  C.segs=[];C.marks=[];C.huts=[];C.H=1;C.thinY=-1e9;let ch='f',last=null,llv=lv,snow=false,wood=true,zk='forest';
  const G0=Object.assign({},GEN[lv],{thin:0,snowFrom:2,crev:1,branch:GEN[lv].branch}),setG=o=>{B.G=Object.assign({},GEN[llv],G0,{wallH:GEN[llv].wallH,ropeH:GEN[llv].ropeH,trav:GEN[llv].trav,slope:GEN[lv].slope,steep:GEN[lv].steep,river:Object.assign({},GEN[lv].river),fork:P.prac?0:.35},o||{})};setG();
  if(P.prac)B.once.fork=1;   // 練習の山には、岩壁をよける巻き道や近道を作らない（やることを、とばさないように）
  // 作った道の秒の見こみ（l0 番目の道から後ろ）
  const wet=R.legs.some(L=>L.k.includes('f'));
  const secs=l0=>{let t=0;for(let i=l0;i<C.legs.length;i++){const l=C.legs[i];if(l.w){const w=C.walls.find(q=>q.id===l.w),h=w.by-w.top;t+=h/(w.rope?NVT.v.rope:NVT.v.wall)+2}
      else{const p=C.plats.find(q=>q.id===l.p),v=NVT.v;t+=Math.abs(l.b-l.a)/(p.river?v.river:p.sand?v.sand:p.ice?v.ice:p.scree?v.scree:p.zk==='glac'?v.glac:p.zk==='snow'?v.snow:p.easy?v.flat:v.trail)}}
    return t+C.gaps.filter(g=>g.l0>=l0).length*.7};
  const tag=o=>Object.assign(last,{ch,wood},o||{}),
  tr=(a,b,o,q)=>{last=B.trail((o&&o.dir)||1,B.R(a,b),Object.assign({zone:zk},o));return tag(q)},
  after=(a,b)=>tr(a||170,b||250,{flat:zk==='glac'?1:0}),
  cut=f=>{const n=C.gaps.length,l=C.legs.length;f();for(let i=n;i<C.gaps.length;i++)C.gaps[i].l0=l},
  lo=()=>Math.min(last.pts[0][0],last.pts[last.pts.length-1][0]),wd=()=>Math.abs(last.pts[last.pts.length-1][0]-last.pts[0][0]);
  const PC={
   trail:()=>tr(260,400),easy:()=>tr(280,430,{flat:1},{easy:1}),
   scree:()=>{tr(260,390);if(!snow&&!last.scree)last.scree=[[lo()+wd()*.3,lo()+wd()*.7]]},
   sand:()=>tr(230,340,{},{sand:snow?0:1}),
   sw:t=>{const n=t>13?4:2;for(let i=0;i<n;i++)tr(200,290,{dir:i%2?1:-1,minRise:90});if(!B.once.sw){B.once.sw=1;B.hint(C.plats[C.plats.length-n-1],B.x+40,'つづら折りです。曲がり角で向きを変えて、上の道へ進みます。')}},
   gap:()=>{const c=B.G.crev;B.G=Object.assign({},B.G,{crev:0});cut(B.gap);B.G=Object.assign({},B.G,{crev:c});after()},
   rhythm:()=>{cut(B.rhythm);last=C.plats[C.plats.length-1];after()},
   crumble:()=>{cut(B.crumble);after()},bridge:()=>{cut(B.crumble);after()},crev:()=>{cut(B.gap);after()},
   step:()=>{B.wall(false,{h:B.R(92,128),zone:'低い岩場'});after()},
   wall:t=>{const [a,b]=B.G.wallH;B.wall(false,{h:cl((t-3)*NVT.v.wall*B.R(.85,1.1),Math.min(a,130),b)});after()},
   iwall:t=>{B.wall(false,{h:cl((t-3)*NVT.v.wall*B.R(.8,1),100,B.G.wallH[1]*.85),zone:'氷の壁',ice:1});after()},
   big:t=>{const h=cl((t-4)*NVT.v.wall,240,820),n=cl(Math.round(h/205),2,4);B.bigwall({big:[n,h/n*.92,h/n*1.08,0]});after()},
   chain:t=>{const l=B.rnd()<.35?'ladder':'chain';B.wall(true,{h:cl((t-3)*NVT.v.rope*.9,90,l==='ladder'?120:170),fixed:l,zone:l==='ladder'?'はしご':'くさり場'});after()},
   slab:t=>{B.wall(true,{h:cl((t-3)*NVT.v.rope*.9,110,B.G.ropeH[1])});after()},
   ridge:()=>tr(260,400,{flat:B.rnd()<.4?1:0},{ridge:1,exposed:true}),
   ford:()=>{setG({river:Object.assign({},GEN[lv].river,{deep:0,rise:E.melt})});B.river();setG();after(200,280)},
   river:()=>{setG({river:Object.assign({},GEN[lv].river,{deep:cl(.25+lv*.06+E.melt*.3,0,.8),rise:E.melt})});B.river();setG();after(200,280)},
   deep:()=>{setG({river:Object.assign({},GEN[lv].river,{deep:1,rise:0})});B.river();setG();after(200,280)},wall1:()=>{B.wall(false,{h:118});after()},wall2:()=>{B.wall(false,{h:232});after()},
   snow:()=>tr(250,380,{},{steepsn:1}),ice:()=>tr(280,380,{ice:1}),glac:()=>tr(240,380,{flat:1}),down:()=>tr(230,340,{down:1})};
  // 地帯：雪の線・森林限界と、道のようすの字で決める
  const setZ=(c,z,w)=>{const sn=/[nigh]/.test(c)||z>Q.sn,tree=z<m.tree&&!/[gih]/.test(c),bare=z>nvMead(m);snow=sn;wood=tree;
    zk=/[gh]/.test(c)?'glac':sn?'snow':/[rwWkb]/.test(c)?'rock':c==='s'?'scree':c==='a'?'sand':c==='y'?'ridge':tree?(m.dry&&!wet?'meadow':'forest'):bare?'scree':'meadow';
    if(c==='f'&&!sn)zk=tree?'forest':'meadow';B.zone=zk;B.snow=sn};
  const lz=(L,f)=>{const v=cl(f,0,1)*LEGN,i=Math.min(LEGN-1,v|0);return L.pts[i][2]+(L.pts[i+1][2]-L.pts[i][2])*(v-i)};
  const flatAt=(len,o,q)=>{last=B.trail(1,len,Object.assign({zone:zk,flat:1,flat2:1,logs:0},o));return tag(q)};
  let h=P.st,prevC='',nRhy=0,nCr=0,nRiv=0,secAll=0;const totAll=R.hr*cp*sph;
  R.legs.forEach((L,li)=>{const T=L.hr*cp*sph,g={li,L,l0:C.legs.length,y0:B.y,z0:L.A.h,z1:L.B.h},end=L.B.t,node=end==='hut'||end==='camp'?NVT.hut:end==='top'?0:NVT.pass;B.seed(P.rn+'|'+L.id);llv=cl(L.o.lv||R.lv,1,5);
    const hm=(h+L.hr*cp/2)%24,at=L.pts[LEGN>>1],w=wAt(m,E.G,E.d,P.mon,hm,at[0],at[1],at[2]);
    // 川の水：雨のときと、午後（日が高くなって、雪や氷河の氷がとけるとき）にふえる
    E.melt=cl((w.rain>.25&&!w.snow?.7:0)+(Q.sn<m.h&&hm>12&&hm<20&&w.T>0?.6:0)+(hm<9?0:.08),0,1);setG();
    let ks=[...L.k],nm=Math.max(1,Math.round((T-node/NVT.v.flat)/6.5));
    while(ks.length>nm){let bi=0,bv=-1;ks.forEach((c,i)=>{const v=NVK.indexOf(c)*10+(ks.indexOf(c)!==i?3:0);if(v>bv){bv=v;bi=i}});ks.splice(bi,1)}
    setZ(ks[0],L.A.h);ch=ks[0];
    if(!li){flatAt(300,null,{easy:1});C.marks.push({t:'gate',p:last.id,x:last.pts[0][0]+70,n:L.A.n,h:L.A.h,node:L.a,li:-1})}
    const each=(T-node/NVT.v.flat-secs(g.l0))/ks.length;let need=secs(g.l0);g.ks=ks;g.kx=[];
    if(P.prac)for(const q of NVT.prac[Math.min(li,NVT.prac.length-1)]){const c={wall1:'w',wall2:'w',slab:'b',ford:'x',deep:'x'}[q]||'f';ch=c;setZ(c,lz(L,.5));g.kx.push([C.legs.length,c]);if((q==='ford'||q==='deep')&&last.dir<0)after();PC[q](9);last=C.plats.filter(p=>!p.det&&!p.br).pop();prevC=c}
    else ks.forEach((c,j)=>{const f=(j+.5)/ks.length,z=lz(L,f);ch=c;setZ(c,z);need+=Math.max(2.5,each);g.kx.push([C.legs.length,c]);let n=0,pv='';
      while((n===0||secs(g.l0)<need-2.2)&&n<14){const left=need-secs(g.l0),mix=NVM[c]||NVM.f;let ty='trail',tot=0;const o=[];
        for(const k in mix){let v=mix[k];if(k===pv&&k!=='trail'&&k!=='wall'&&k!=='ridge'&&k!=='snow'&&k!=='sand'&&k!=='scree'&&k!=='sw')v*=.15;if(!n&&/^(trail|easy)$/.test(k)&&'rv'.includes(c))v=0;if(k==='rhythm'&&(nRhy>=2||left<6.5))v=0;if((k==='crumble'||k==='bridge')&&nCr>=3)v=0;if((k==='ford'||k==='river')&&(nRiv>=5||left<4&&n))v=0;if(k==='sw'&&left<5&&n)v*=.2;o.push([k,v]);tot+=v}
        if(tot<=0)ty='trail';else{let q=B.rnd()*tot;for(const [k,v] of o){q-=v;if(v>0&&q<=0){ty=k;break}ty=v>0?k:ty}}
        // どの山にも、リズム崩しと崩れる足場（雪の橋）を、1つは出す（ミスから問題へつながる所）
        const pr=(secAll+secs(g.l0))/totAll;if(!nRhy&&pr>.3&&left>5&&!/[ghiW]/.test(c)&&pv!=='gap')ty='rhythm';else if(!nCr&&pr>.55&&left>3.5&&c!=='f'&&pv!=='gap'&&pv!=='crev')ty=snow?'bridge':'crumble';
        if((ty==='ford'||ty==='river')&&last.dir<0)after();
        if(ty==='rhythm')nRhy++;if(ty==='ford'||ty==='river')nRiv++;if(ty==='crumble'||ty==='bridge')nCr++;
        PC[ty](left);last=C.plats.filter(p=>!p.det&&!p.br).pop();pv=ty;n++}
      prevC=c});
    // 区間の終わり：山小屋・キャンプは平らな所、目印はケルン、山頂はさいごの尾根
    const zE=L.B.h;setZ(end==='top'?(/[ngih]/.test(prevC)?'n':'y'):prevC,zE);if(end==='top'){wood=wood&&zE<m.tree;if(wood)zk='forest'}ch=prevC;
    if(end==='top')flatAt(B.R(330,420),{flat:0,zone:zk},{exposed:!wood,top:1});
    else{flatAt(node,null,{easy:1,node:L.b});const x=(last.pts[0][0]+last.pts[last.pts.length-1][0])/2,o={p:last.id,x,node:L.b,n:L.B.n,h:zE,kind:end,li};
      if(end==='hut'||end==='camp')C.huts.push(Object.assign(o,{i:C.huts.length,d:1}));C.marks.push(Object.assign({t:end},o))}
    g.l1=C.legs.length;g.y1=B.y;g.sec=secs(g.l0);secAll+=g.sec;g.T=T;C.segs.push(g);h+=L.hr*cp});
  // 高さ（画面の y）と、本当の標高の対応（区間ごと。下りの区間はとばす）
  const ya=[[0,R.legs[0].A.h]];let ym=0;for(const g of C.segs){if(g.y1<ym-30){ya.push([g.y1,g.z1]);ym=g.y1}}C.ya=ya;C.H=Math.max(300,-B.y);C.snow=false;
  // 近道・巻き道：高さで地帯を決める
  B.snow=null;const zOf=yy=>{const z=nvAltY(C,yy);return z>Q.sn?'snow':z<m.tree?(m.dry&&!wet?'meadow':'forest'):'rock'};B.zone=zOf;setG({branch:P.prac?0:GEN[lv].branch});
  B.seed(P.rn+'|br');for(const p of C.plats)if(p.wood==null){p.wood=nvAltY(C,(p.pts[0][1]+p.pts[p.pts.length-1][1])/2)<m.tree;p.ch=p.ch||''}
  // 山はだの色の、さかい目（標高 → y）
  const yOf=z=>nvYAlt(C,z),cuts=[];const add=(z,k)=>{if(z<m.h-20)cuts.push([Math.min(40,yOf(z)),k])};const z0=C.ya[0][1],md=nvMead(m),bz=/a/.test(R.legs.map(l=>l.k).join(''))?'sand':'scree',base=Q.sn<=z0?'snow':z0<m.tree?(m.dry&&!wet?'meadow':'forest'):z0<md?'meadow':bz;cuts.push([1e4,base]);
  if(m.tree>z0&&m.tree<Q.sn)add(m.tree,'meadow');if(md>z0&&md<Q.sn)add(md,bz);C.vegT=yOf(md);if(Q.sn>z0&&Q.sn<m.h)add(Q.sn,'snow');C.cuts=cuts;C.treeY=Q.sn<m.tree&&z0<m.tree||z0<m.tree?yOf(Math.min(m.tree,m.h)):null;
  return last}
// 草や低い木が生える、いちばん高い所（m）：山の表の mead。なければ、森林限界から山頂までの3割
const nvMead=m=>m.mead!=null?m.mead:m.tree?m.tree+(m.h-m.tree)*.3:0;
// y → 標高、標高 → y（区間のさかい目の表 C.ya を、まっすぐつなぐ）
function nvAltY(C,y){const a=C.ya;if(y>=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(y>=a[i][0])return a[i-1][1]+(a[i][1]-a[i-1][1])*(y-a[i-1][0])/((a[i][0]-a[i-1][0])||1);return a[a.length-1][1]}
function nvYAlt(C,z){const a=C.ya;if(z<=a[0][1])return a[0][0]+60;for(let i=1;i<a.length;i++)if(z<=a[i][1]&&z>=a[i-1][1])return a[i-1][0]+(a[i][0]-a[i-1][0])*(z-a[i-1][1])/((a[i][1]-a[i-1][1])||1);return a[a.length-1][0]}
/* ---- 道のり（rx）→ 地図の上の場所 ---- */
// 道のりが決まったあとに呼ぶ：区間・山小屋・目印の道のりを入れる
function nvAfter(){NV=C.nv||null;if(!NV)return;for(const g of C.segs){const a=C.legs[g.l0],e=C.legs[g.l1-1];g.rx0=a.s;g.rx1=e.s+e.len}
  const rxOf=o=>{const l=C.legs.find(q=>q.p===o.p);return l?l.s+Math.abs(o.x-l.a):0};for(const h of C.huts)h.rx=rxOf(h);for(const q of C.marks)q.rx=rxOf(q)}
function nvSeg(rx){const s=C.segs;for(const g of s)if(rx<g.rx1)return g;return s[s.length-1]}
// 戻り値：g 区間・f 区間の中の割合・i 見通し（NV.Q.A）の番号・x,y 地図のマス・z 標高・hd 進む向き（東＋・南＋）
function nvAt(rx){const g=nvSeg(rx),f=wCl((rx-g.rx0)/((g.rx1-g.rx0)||1),0,1),v=f*LEGN,i=Math.min(LEGN-1,v|0),u=v-i,a=g.L.pts[i],b=g.L.pts[i+1];return{g,f,i:g.li*LEGN+Math.round(v),x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,z:a[2]+(b[2]-a[2])*u,dx:b[0]-a[0],dy:b[1]-a[1]}}
const nvRx=(li,f)=>{const g=C.segs[li];return g?g.rx0+(g.rx1-g.rx0)*f:0};
// いまの標高（m）。作戦の山では本当の標高、ほかの山では高さから決めた数
const altNow=()=>NV?NV.z:altM(CH.base.position.y);
const inThin=()=>NV?NV.air>.06:CH.base.position.y<C.thinY;
// 雪の上か（道 p・高さ y）
const snP=p=>!!p&&(p.zk==='snow'||p.zk==='glac'||(p.zk==='ridge'&&C.snow)),snY=y=>{const z=zoneAt(y);return z==='snow'||(z==='ridge'&&C.snow)};
/* ---- 登っている間の環境 ---- */
function nvStart(){if(!NV)return;const E=NV;LV=Object.assign({},LV);E.lv0=LEVELS[LV.n-1];E.tk=0;E.w=null;S.warm=100;S.wetb=0;S.acc=E.acc;if(!S.P0){S.P0=Object.assign({},E.P);S.trk=[];S.wmn=100}nvTick(0)}
function nvTick(dt){const E=NV,s=S;if(!E||!s)return;E.h=E.P.st+s.t/E.sph;E.tk-=dt;
  if(E.tk<=0||!E.w){E.tk=.4;const q=E.q=nvAt(rxNow()),w=wAt(E.m,E.G,E.d,E.P.mon,E.h,q.x,q.y,q.z),A=E.Q.A[Math.min(E.Q.A.length-1,q.i)];E.zt=q.z;const n0=!E.w;E.w=w;E.A=A;
    // 歩いた道の記録（結果の画面の地図と図に使う）：[時刻, 標高, 地図の x, y]
    if(s.trk&&(!s.trk.length||E.h-s.trk[s.trk.length-1][0]>=.07))s.trk.push([E.h,q.z,q.x,q.y]);
    // 風の向き：進む向きから見て、追い風（＋）か向かい風（−）か
    const L=Math.sqrt(q.dx*q.dx+q.dy*q.dy)||1,to=(w.wd+180)*Math.PI/180,c=(Math.sin(to)*q.dx-Math.cos(to)*q.dy)/L;E.tail=c;E.wdir=c>.15?1:c<-.15?-1:E.wdir||-1;
    // 落石：岩の急な所で、日が当たって、こおっていた岩がゆるむとき　雪崩：雪の急な所で、雪がゆるむとき・ふったあと
    const sl=wSlope(E.G,q.x,q.y),k=q.g.L.k,ice=q.z>E.Q.sn||(q.z>E.m.glac&&/[nigh]/.test(k));
    E.rk=/[rwWsbky]/.test(k)&&!(/[ng]/.test(k)&&ice)?wCl(wCl((sl.deg-22)/24,0,1)*(.3+.7*wCl(w.soft*1.6,0,1)*wCl(1-Math.abs(w.T-2)/9,.15,1)+(w.rain>.4?.3:0)),0,1):0;
    E.av=ice&&sl.deg>24?wCl(wCl((sl.deg-22)/16,0,1)*(.2+.5*wCl(w.soft*1.4,0,1)*wCl((w.T+12)/12,0,1)+.6*w.rain+(wSnowed(E.d,E.h)?.35:0)),0,1):0;
    if(n0){Object.assign(E,{z:q.z,T:w.T,wind:w.wind,rain:w.snow?0:w.rain,snow:w.snow?w.rain:0,cloud:w.cloud,fog:w.fog,thun:w.thun,sun:w.sun,feel:w.feel,rock:E.rk,ava:E.av})}
    // ならした天気は、レベルの決まりと同じ物に入れる（風・雨・雪・寒さの計算は、前からあるものを使う）
    const wi=E.wind,ra=E.rain,sn=E.snow,B0=E.lv0;LV.wind=wCl(wi/17,.06,1.3);LV.gust=wCl((wi-6)/12,0,1.1);LV.rain=ra<.1?0:ra>.55?1:ra;LV.snowf=sn<.08?0:sn;LV.blizzard=sn>.42&&wi>7||sn>.7?1:0;LV.sky=E.cloud*.5;
    LV.cold=wCl((4-E.feel)/60,0,.3);LV.stamK=.85+.13*LV.n+.12*wCl((E.h-E.P.st)/12,0,1);LV.name=nvName(E)}
  const k=Math.min(1,dt*.5);for(const [a,b] of [['T',E.w.T],['wind',E.w.wind],['rain',E.w.snow?0:E.w.rain],['snow',E.w.snow?E.w.rain:0],['cloud',E.w.cloud],['fog',E.w.fog],['thun',E.w.thun],['sun',E.w.sun],['feel',E.w.feel],['rock',E.rk],['ava',E.av]])E[a]+=(b-E[a])*k;E.z+=(E.zt-E.z)*Math.min(1,dt*3);
  // 暗さ：太陽が地平線の下にしずむほど暗い（−8度で真っ暗）。0＝昼、1＝夜
  if(!E.sk||(E.sk-=dt)<=0){E.sk=1;const u=wSun(E.m.lat,E.P.mon,E.h).alt*180/Math.PI;E.alt=u;E.dk=wCl((1-u)/9,0,1)}E.dark=E.dark==null?E.dk:E.dark+(E.dk-E.dark)*Math.min(1,dt);if(dt===0)E.dark=E.dk;
  nvBody(dt)}
const nvName=E=>E.snow>.42?'吹雪':E.snow>.08?'雪':E.rain>.55?'本降りの雨':E.rain>.1?'雨':E.fog>.3?'霧':E.wind>14?'強風':E.cloud>.75?'くもり':E.cloud>.35?'うす雲':'晴れ';
/* ---- 体：うすい空気・寒さ ---- */
function nvBody(dt){const E=NV,s=S,A=NVT.air,ex=wCl((E.z-A.z0)/(A.z1-A.z0),0,1),ac=wCl((s.acc-A.z0)/(A.z1-A.z0),0,1);
  // 体は、いまの高さに少しずつなれる（山小屋やキャンプで休むと、早くなれる）。なれた分だけ楽になる
  s.acc+=Math.max(0,E.z-s.acc)*A.acc*dt*(s.state==='hut'?3:1);E.air=wCl(ex*1.05-ac*.55,0,1);if(s.eq&&s.eq.oxy){E.air*=.25;s.oxU=1}
  LV.thinSt=E.air*A.st;LV.dizzyT=E.air>.3?9-E.air*4:0;LV.dizzy=E.air>.3?.1+E.air*.3:0;
  // 体のあたたかさ：寒いほど、ぬれているほど下がる。歩いたり登ったりすると、下がりにくい。雨具は風と雨をふせぐ
  const g=s.eq&&s.eq.rain;if(E.rain>.12&&!g)s.wetb=Math.min(1,s.wetb+dt*.05*E.rain);else s.wetb=Math.max(0,s.wetb-dt*.012*(1+E.sun*3));
  const mv=s.mode==='walk'&&Math.abs(CH?CH.base.velocity.x:0)>.4||s.mode==='climb'||s.mode==='rope'?1:0,f=E.feel*(g?.6:1)-(s.wetb*9),r=f<6?-(6-f)*.03*(mv?.55:1.25):(f-6)*.05+.4;
  if(s.state!=='hut')s.warm=wCl(s.warm+r*dt,0,100);if(s.warm<s.wmn)s.wmn=s.warm;
  // スタミナの上限：うすい空気と、寒さで下がる
  s.stCap=Math.round(TT.st.max*(1-.34*E.air-.3*wCl((45-s.warm)/45,0,1)));if(s.stam>s.stCap)s.stam=Math.max(s.stCap,s.stam-dt*6)}
const stCap=()=>NV&&S&&S.stCap?S.stCap:TT.st.max;
if(typeof module!=='undefined'&&module.exports)module.exports={nvMake,envCourse,nvLimit};
