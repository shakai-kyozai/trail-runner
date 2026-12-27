/* ===== 登っている間の表示（HUD） =====
   画面のかたすみにまとめる：左上＝登山者のようす（時間・スタミナ・持っているもの）、右＝道のりと標高、下＝道具の列（1〜8・I）と、いま押すキー。
   色は山の道しるべ（深い緑の板・生成り色の文字・ロープのだいだい色）。大きさは、画面の高さを 720 としたときの数。横幅 LW は窓の形で変わる */
// UI.navy＝板の地（深い緑）　UI.ink＝外のふち　UI.yel＝生成り色　UI.cy＝空色（風・水）　UI.pk＝注意の赤　UI.gr＝スタミナの若葉色　UI.or＝ロープのだいだい色
const UI={navy:'rgba(30,50,38,.92)',ink:'#18231c',yel:'#f3ead2',cy:'#8cc3df',pk:'#d4492d',gr:'#9ccf62',or:'#e8792f',txt:'#fbf6e8',sub:'#c9d6c4',wood:'#7a5233'};
const UIF=(px,b)=>`${b===0?'':'bold '}${px}px "BIZ UDPGothic","BIZ UDPゴシック",sans-serif`;
function uiPanel(x,y,w,h,r=10,col=UI.navy){G.fillStyle='rgba(10,16,12,.3)';G.beginPath();G.roundRect(x+1,y+3,w,h,r);G.fill();
  G.fillStyle=col;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(x,y,w,h,r);G.fill();G.stroke()}
// ゲージ（f＝0〜1）
function uiBar(x,y,w,h,f,col){G.fillStyle='rgba(8,14,10,.7)';G.beginPath();G.roundRect(x,y,w,h,h/2);G.fill();const ww=Math.max(0,(w-4)*Math.min(1,Math.max(0,f)));
  if(ww>1){G.save();G.beginPath();G.roundRect(x+2,y+2,w-4,h-4,(h-4)/2);G.clip();G.fillStyle=col;G.fillRect(x+2,y+2,ww,h-4);G.fillStyle='rgba(255,255,255,.28)';G.fillRect(x+2,y+2,ww,(h-4)*.38);G.restore()}}
// キーの札（キーボードのキーの形）。on＝いま押すキー（だいだい色）
function uiKey(k,x,y,s,on,dim){const w=Math.max(s,G.measureText?(()=>{G.font=UIF(s*.56);return G.measureText(k).width+s*.5})():s);G.globalAlpha=dim?.5:1;G.fillStyle=on?'#8a3f12':'#b9ad8c';G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(x,y+3,w,s,s*.2);G.fill();G.stroke();
  G.fillStyle=on?UI.or:'#fffaf0';G.beginPath();G.roundRect(x,y,w,s,s*.2);G.fill();G.stroke();G.fillStyle=on?'#fff':UI.ink;G.font=UIF(s*.56);const a=G.textAlign;G.textAlign='center';G.fillText(k,x+w/2,y+s*.7);G.textAlign=a;G.globalAlpha=1;return w}
// 案内の1行：文と、キーの札（{k:'F'}）をならべる。(cx,y)＝まん中・上
function uiLine(parts,cx,y,warn){const kw=k=>{G.font=UIF(15);return Math.max(26,G.measureText(k).width+13)};let w=0;for(const q of parts){if(q.k)w+=kw(q.k)+6;else{G.font=UIF(18);w+=G.measureText(q).width+4}}
  uiPanel(cx-w/2-20,y,w+40,42,21,warn?'rgba(122,34,20,.94)':UI.navy);let x=cx-w/2;G.textAlign='left';for(const q of parts){if(q.k)x+=uiKey(q.k,x,y+6,26)+6;else{G.font=UIF(18);G.fillStyle=UI.txt;G.fillText(q,x,y+28);x+=G.measureText(q).width+4}}}
/* ---- 指で遊んでいるか、キーボードで遊んでいるか（最後に使ったほう）。画面のボタンは、指で遊ぶときだけ出す ---- */
const INM={touch:(()=>{try{return matchMedia('(any-pointer:coarse)').matches&&!matchMedia('(any-hover:hover)').matches||/pad/.test(location.hash)}catch(e){return false}})()};
/* ---- 道具の列（数字キー 1〜8 と、リュック I） ---- */
const QB={w:58,h:58,gap:5,get x(){return LW/2-(9*this.w+8*this.gap)/2},get y(){return LH-this.h-10},
  hit(sx,sy){if(dhOn())return DB.hit(sx,sy);if(!S||typeof quickWhere!=='function'||sy<this.y||sy>this.y+this.h)return null;for(let i=0;i<=ITEMS.length;i++){const x=this.x+i*(this.w+this.gap);if(sx>x&&sx<x+this.w)return i<ITEMS.length?ITEMS[i].k:'bag'}return null}};
function drawQuick(){if(typeof quickWhere!=='function'||S.bag)return;const can=S.mode==='walk';G.textAlign='center';
  for(let i=0;i<=ITEMS.length;i++){const d=ITEMS[i],x=QB.x+i*(QB.w+QB.gap),y=QB.y,bag=!d,wh=bag?'body':quickWhere(d.k),n=d&&d.k==='food'?S.food:0,have=bag||!!wh,on=d&&(wh==='body'||(d.k==='food'&&S.eat)||(d.k==='oxy'&&S.eq.oxy));
    G.globalAlpha=have?(can?1:.6):.42;G.fillStyle=on?'rgba(126,66,24,.95)':'rgba(24,38,30,.88)';G.strokeStyle=on?UI.or:have?'rgba(243,234,210,.6)':'rgba(243,234,210,.25)';G.lineWidth=on?3:1.5;G.beginPath();G.roundRect(x,y,QB.w,QB.h,8);G.fill();G.stroke();
    const im=d&&typeof aimg==='function'?aimg('icon_'+d.k,0):null;if(bag)uiPack(x+QB.w/2,y+25,1);else if(im){const s=34;G.globalAlpha*=wh==='pack'?.8:1;G.drawImage(im,x+QB.w/2-s/2+4,y+5,s,s)}
    G.globalAlpha=have?(can?1:.6):.42;G.fillStyle=UI.txt;G.font=UIF(12);G.fillText(bag?'リュック':QNAME[d.k],x+QB.w/2,y+QB.h-6);
    G.fillStyle=on?UI.or:UI.yel;G.beginPath();G.roundRect(x+3,y+3,16,16,4);G.fill();G.fillStyle=on?'#fff':UI.ink;G.font=UIF(12.5);G.fillText(bag?'I':String(i+1),x+11,y+15.6);
    if(d&&d.k==='food'&&n){G.fillStyle=UI.or;G.strokeStyle=UI.ink;G.lineWidth=1.5;G.beginPath();G.arc(x+QB.w-11,y+12,9,0,7);G.fill();G.stroke();G.fillStyle='#fff';G.font=UIF(13);G.fillText(n,x+QB.w-11,y+16.6)}
    if(d&&d.k==='oxy'&&have){const f=S.oxy/100;G.fillStyle='rgba(8,14,10,.7)';G.fillRect(x+QB.w-9,y+6,5,34);G.fillStyle=f<.25?UI.pk:UI.cy;G.fillRect(x+QB.w-9,y+6+34*(1-f),5,34*f)}
    if(d&&wh==='pack'&&d.k!=='food'){uiPack(x+QB.w-11,y+11,.42)}
    if(d&&S.dig&&S.dig.k===d.k){const f=Math.min(1,S.dig.t/QUICK.pack);G.fillStyle='rgba(232,121,47,.55)';G.beginPath();G.roundRect(x,y+QB.h*(1-f),QB.w,QB.h*f,6);G.fill()}
    G.globalAlpha=1}G.textAlign='left'}
function uiPack(x,y,s){G.save();G.translate(x,y);G.scale(s,s);G.lineJoin='round';G.strokeStyle=UI.ink;G.lineWidth=s<.6?3.4:2;G.fillStyle='#c98a3f';G.beginPath();G.roundRect(-11,-12,22,26,7);G.fill();G.stroke();G.fillStyle='#a3682a';G.beginPath();G.roundRect(-8,0,16,11,3);G.fill();G.stroke();G.beginPath();G.moveTo(-11,-3);G.lineTo(11,-3);G.stroke();G.beginPath();G.arc(0,-13,5,Math.PI,0);G.stroke();G.restore()}
/* ---- 小さな札（持っているもの・まわりのようす）。x から右へならべ、次の x を返す ---- */
function uiPill(x,y,t,col,dot){G.font=UIF(15);const w=G.measureText(t).width+(dot?30:20);uiPanel(x,y,w,28,14,col||UI.navy);if(dot){G.fillStyle=dot;G.beginPath();G.arc(x+15,y+14,5,0,7);G.fill();G.strokeStyle=UI.ink;G.lineWidth=1.2;G.stroke()}G.fillStyle=UI.txt;G.textAlign='left';G.fillText(t,x+(dot?25:10),y+19.5);return x+w+6}
// 風：向きと強さ（やじりの数）
function uiWind(x,y){const v=WIND.v,a=Math.abs(v),n=a>.8?3:a>.5?2:a>.2?1:0,s=v<0?-1:1,col=a>.8?UI.pk:a>.5?UI.or:UI.cy,t=['風 弱い','風 ふつう','風 強い','風 とても強い'][n];G.font=UIF(15);const w=G.measureText(t).width+66;uiPanel(x,y,w,28,14);
  G.lineCap='round';G.lineJoin='round';for(let k=0;k<3;k++){const q=s>0?k:2-k,X=x+15+q*12;G.strokeStyle=k<Math.max(1,n)?col:'rgba(243,234,210,.22)';G.lineWidth=3.4;G.beginPath();G.moveTo(X-3*s,y+8);G.lineTo(X+3*s,y+14);G.lineTo(X-3*s,y+20);G.stroke()}G.lineCap='butt';G.fillStyle=UI.txt;G.textAlign='left';G.fillText(t,x+55,y+19.5);return x+w+6}
const altM=y=>Math.round(1650-y*1.25),altS=m=>String(m).replace(/\B(?=(\d{3})+$)/g,',');
/* ---- 左上：登山者の顔・のこり時間・スタミナ ---- */
function drawHudMe(){const left=Math.max(0,Math.ceil(S.limit-S.t)),hot=left<=60,sf=S.stam/TT.st.max,low=sf<.25,cx=52,cy=52;
  uiPanel(52,16,340,72,14);
  // 顔。スタミナが少ないと、まわりが赤く光る
  G.fillStyle='#8cc2df';G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.arc(cx,cy,38,0,7);G.fill();G.stroke();const F=RIG.front&&RIG.front.head;if(F){G.save();G.beginPath();G.arc(cx,cy,36.5,0,7);G.clip();G.fillStyle=S.eq&&S.eq.rain?RAINC:RC.arm;G.beginPath();G.roundRect(cx-24,cy+22,48,40,12);G.fill();const k=1.12;G.drawImage(F,cx-50*k,cy-36*k,100*k,120*k);if(S.eq.oxy){G.fillStyle='rgba(120,190,220,.35)';G.fillRect(cx-40,cy-2,80,14)}G.restore()}
  G.strokeStyle=low?UI.pk:S.dashing?UI.or:UI.yel;G.lineWidth=low?4+Math.sin(T*8)*1.4:3;G.beginPath();G.arc(cx,cy,37,0,7);G.stroke();
  const x=100;G.textAlign='left';G.font=UIF(29);const tx=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;G.fillStyle=hot?(Math.sin(T*8)>0?'#ff8f74':'#fff'):UI.txt;G.fillText(tx,x,50);const tw=G.measureText(tx).width;
  const w=S.cl?S.cl.w:S.rp?S.rp.w:null,z=w?w.zone:(PL[S.plat]||{}).zone||'';let zw=0;if(z){G.font=UIF(15);zw=G.measureText(z).width;G.textAlign='right';G.fillStyle=UI.yel;G.fillText(z,380,49);G.textAlign='left'}
  G.font=UIF(13);if(x+tw+82+zw<380){G.fillStyle=UI.sub;G.fillText('日ぐれまで',x+tw+8,49)}   // 場所の名前が長いときは、重ならないように出さない
  uiBar(x,60,280,17,sf,low?UI.pk:S.dashing?UI.or:UI.gr);G.font=UIF(11.5);G.fillStyle=sf>.24?'#1c2a18':UI.txt;G.fillText('スタミナ',x+8,72.6);
  // 札：風と、いま関係のあるものだけ
  let px=16;const py=100;px=uiWind(px,py);if(S.charm)px=uiPill(px,py,'お守り',null,'#f2c53d');if(S.rope)px=uiPill(px,py,'命綱',null,UI.or);if(inThin())px=uiPill(px,py,S.eq.oxy?`酸素 ${Math.round(S.oxy)}％`:'空気がうすい',S.eq.oxy?null:'rgba(122,34,20,.94)',S.eq.oxy?UI.cy:'#ffb39c');
  px=16;const p2=py+34;if(S.findsN)px=uiPill(px,p2,`落とし物 ${S.finds}／${S.findsN}`,null,'#f2c53d');if(S.cargo>0)px=uiPill(px,p2,`届ける物資 ${S.cargo}`,null,'#c98a3f')}
/* ---- 右：ふもとから山頂までの道のり。家＝山小屋、波＝川、壁＝岩壁 ---- */
const RTB={top:112,get bot(){return LH-(INM.touch?168:96)},get x(){return LW-34}};
function rtMarks(){if(C.rtm)return C.rtm;const M=[],at=(p,x)=>{const l=C.legs.find(q=>q.p===p);return l?(l.s+Math.abs(x-l.a))/ROUTE_LEN:null};
  for(const h of C.huts||[]){const f=at(h.p,h.x);if(f!=null)M.push([f,'hut'])}for(const r of C.rivers||[]){const f=at(r.p,(r.a+r.b)/2);if(f!=null)M.push([f,'riv'])}
  for(const w of C.walls){const l=C.legs.find(q=>q.w===w.id);if(l&&l.len>90)M.push([(l.s+l.len/2)/ROUTE_LEN,'wall',l.len/ROUTE_LEN])}return C.rtm=M}
function drawRoute(){const mx=RTB.x,top=RTB.top,bot=RTB.bot,H=bot-top,f=Math.min(1,Math.max(0,rxNow()/ROUTE_LEN)),my=bot-H*f;
  G.fillStyle='rgba(24,38,30,.88)';G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.roundRect(mx-6,top,12,H,6);G.fill();G.stroke();
  for(const [q,k,L] of rtMarks())if(k==='wall'){const h=Math.max(6,H*L);G.fillStyle='rgba(243,234,210,.35)';G.fillRect(mx-4,bot-H*q-h/2,8,h)}
  G.fillStyle=UI.or;G.beginPath();G.roundRect(mx-3.5,my,7,bot-my,3.5);G.fill();
  for(const [q,k] of rtMarks()){const y=bot-H*q,dn=q<f;if(k==='wall')continue;G.save();G.translate(mx,y);G.globalAlpha=dn?.65:1;G.fillStyle=k==='hut'?UI.yel:'#cfe8f5';G.strokeStyle=UI.ink;G.lineWidth=1.8;G.beginPath();G.arc(0,0,10,0,7);G.fill();G.stroke();
    if(k==='hut'){G.fillStyle=UI.pk;G.beginPath();G.moveTo(-6.5,0);G.lineTo(0,-6.5);G.lineTo(6.5,0);G.closePath();G.fill();G.fillStyle=UI.wood;G.fillRect(-4,0,8,5)}else{G.strokeStyle='#2f7fb0';G.lineWidth=2;G.beginPath();for(const dy of [-2.6,2.6]){G.moveTo(-6,dy);G.quadraticCurveTo(-3,dy-3.4,0,dy);G.quadraticCurveTo(3,dy+3.4,6,dy)}G.stroke()}G.restore()}
  // 山頂の旗と標高
  G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.moveTo(mx,top);G.lineTo(mx,top-24);G.stroke();G.fillStyle=UI.pk;G.lineWidth=1.6;G.beginPath();G.moveTo(mx,top-24);G.lineTo(mx+17,top-18);G.lineTo(mx,top-12);G.closePath();G.fill();G.stroke();
  // いまの位置と標高
  const t=altS(Math.round(altNow()))+' m';G.font=UIF(15);const w=G.measureText(t).width+18;G.fillStyle=UI.yel;G.strokeStyle=UI.ink;G.lineWidth=2;G.beginPath();G.moveTo(mx-9,my);G.lineTo(mx-18,my-6);G.lineTo(mx-18,my-13);G.lineTo(mx-18-w,my-13);G.lineTo(mx-18-w,my+13);G.lineTo(mx-18,my+13);G.lineTo(mx-18,my+6);G.closePath();G.fill();G.stroke();G.fillStyle=UI.ink;G.textAlign='center';G.fillText(t,mx-18-w/2,my+5.4);G.textAlign='left'}
/* ---- 下：いま押すキーと、案内 ---- */
function hudMsg(){const sw=Math.abs(WIND.v),x=CH.base.position.x,W2=1,F={k:'F'},J={k:'J'},tch=INM.touch;
  if(S.mode==='climb'&&sw>.72)return{w:W2,p:['強い風です。手をのばさずに、弱まるのを待ちます']};
  if(S.mode==='walk'&&(PL[S.plat]||{}).exposed&&sw>.8)return{w:W2,p:tch?['強い風です。止まってたえ、弱まってから進みます']:['強い風です。',{k:'↓'},'でしゃがんでたえ、弱まってから進みます']};
  if(S.mode==='walk'&&(S.gustW||S.burst)&&!S.brace)return{w:W2,p:tch?['突風です。「しゃがむ」を押している間は、流されにくくなります']:[{k:'↓'},'を押している間、しゃがんで突風にたえます']};
  if(S.mode==='rest')return{p:[`休けい中（あと ${Math.ceil(S.rest)} 秒）`]};if(S.mode==='trip')return{p:['転びました。起き上がっています']};
  if(S.dizzy)return{w:W2,p:tch?['めまいがしています。酸素ボンベを使います']:['めまいがしています。',{k:'5'},'で酸素ボンベを使います']};
  if(S.mode==='walk'&&S.lostNear&&!S.pick)return{p:tch?['落とし物があります。「拾う」を押します']:[F,'で落とし物を拾います']};
  if(S.eat)return{p:['行動食を食べています']};
  if(LV.dizzyT&&S.hyp>LV.dizzyT*.5&&!S.eq.oxy)return{w:W2,p:tch?['息が苦しくなってきました。酸素ボンベを使います']:['息が苦しくなってきました。',{k:'5'},'で酸素ボンベを使います']};
  if(S.slide)return{p:['足もとがくずれています。止まらずに進みます']};
  if(S.choose)return{p:tch?['深い川です。画面を押すと、ロープにつかまります']:['深い川です。',{k:'→'},'でロープにつかまります']};
  if(S.mode==='walk'&&C.rivers){const r=C.rivers.find(r=>r.rising&&r.p===S.plat&&x>r.a-260&&x<r.b+40);if(r){const cm=Math.round(riseNow(r)/WPX*100);return{p:[cm<3?'これから水かさが増える川です。早めにわたります':`水かさが増えている川です（＋${cm} cm）。早めにわたります`]}}}
  if(S.mode==='walk'&&S.stam<TT.st.max*.25&&!S.eat)return{w:W2,p:S.food>0?(tch?['スタミナが少なくなりました。食料を食べます']:['スタミナが少なくなりました。',{k:'8'},'で食料を食べます']):['スタミナが少なくなりました。立ち止まって休みます']};
  return null}
// 手を動かすキー（F・J）。次に押す手がだいだい色になる。押してよい時間は、まわりの輪がいっぱいになって光る
// 指で遊ぶときは、画面の左下と右下に出す（l・r・b＝画面のはしから輪のまん中まで、R＝大きさ。style.css の #padR.hands と同じ所）
const HNDP={l:84,get r(){return dhOn()&&!VS?84:150},b:76,R:52};
function drawHands(){const o=S.mode==='climb'?S.cl:S.mode==='rope'?S.rp:S.mode==='trav'?S.tv:null;if(!o||S.bag)return;const mv=o.mv,lt=o.lastL||o.last||(mv&&mv.l),nx=lt==='LH'?'RH':lt==='RH'?'LH':null,tch=INM.touch,cy=LH-190,ready=!mv||mv.t>=CLIMB.early,gap=S.t-(o.endT==null?-9:o.endT),hotW=!mv&&nx&&gap<CLIMB.win;
  for(const [l,k,s] of [['LH','F',-1],['RH','J',1]]){const on=nx===l||!nx,x=tch?(s<0?HNDP.l:LW-HNDP.r):LW/2+s*56,cy=tch?LH-HNDP.b:LH-190,r=tch?HNDP.R:33,dh=dhOn();G.fillStyle=dh?'#543619':'rgba(24,38,30,.88)';G.strokeStyle=dh?DHI:UI.ink;G.lineWidth=dh?3:2;G.beginPath();G.arc(x,cy,r+5,0,7);G.fill();G.stroke();
    if(on&&nx){const f=mv?Math.min(1,mv.t):1;G.strokeStyle=hotW?'#ffd25a':UI.or;G.lineWidth=5;G.beginPath();G.arc(x,cy,r+1,-Math.PI/2,-Math.PI/2+Math.PI*2*f);G.stroke();if(hotW){G.globalAlpha=1-gap/CLIMB.win;G.lineWidth=4;G.beginPath();G.arc(x,cy,r+7+gap*40,0,7);G.stroke();G.globalAlpha=1}}
    const lit=on&&ready;G.fillStyle=lit?UI.or:dh?'#7d5532':'rgba(70,92,78,.95)';G.beginPath();G.arc(x,cy,r-6,0,7);G.fill();if(dh){G.setLineDash([5,4]);G.strokeStyle='rgba(255,236,196,.65)';G.lineWidth=1.8;G.beginPath();G.arc(x,cy,r-11,0,7);G.stroke();G.setLineDash([])}G.textAlign='center';G.fillStyle=UI.txt;if(tch){G.font=UIF(22);G.fillText(l==='LH'?'左手':'右手',x,cy+8)}else{G.font=UIF(25);G.fillText(k,x,cy+4);G.font=UIF(11);G.fillText(l==='LH'?'左手':'右手',x,cy+18)}}
  if(dhOn()){G.textAlign='left';return}
  const n=o.combo||0;if(n>=1){for(let i=0;i<CLIMB.max;i++){G.fillStyle=i<n?'#ffd25a':'rgba(24,38,30,.8)';G.strokeStyle=UI.ink;G.lineWidth=1.6;G.beginPath();G.arc(LW/2,cy+22-i*11,4.4,0,7);G.fill();G.stroke()}
    const rh=S.rhythm;if(rh&&S.t-rh.t<1&&n>=2){const q=(S.t-rh.t);G.globalAlpha=1-q;G.font=UIF(22+n*1.5);G.lineWidth=6;G.lineJoin='round';G.strokeStyle=UI.ink;const y=cy-52-q*14,tx=n>=CLIMB.max?`最高のリズム ×${n}`:`リズム ×${n}`;G.strokeText(tx,LW/2,y);G.fillStyle='#ffd25a';G.fillText(tx,LW/2,y);G.globalAlpha=1}}
  G.textAlign='left'}
// 突風の前ぶれ：風上の画面のはしに、大きなやじりを出す（体が流される少し前）
function drawGustWarn(){const q=S.gustW;if(!q||S.dead)return;const s=q.s,y=LH*.4,a=.55+.45*Math.sin(T*16);G.lineCap='round';G.lineJoin='round';for(let k=0;k<3;k++){const X=(s>0?40+k*26:LW-196-k*26);for(const [w,c] of [[13,UI.ink],[8,'#ffd25a']]){G.globalAlpha=Math.max(.25,a-(k===2?0:(2-k)*.1));G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.moveTo(X-s*9,y-22);G.lineTo(X+s*9,y);G.lineTo(X-s*9,y+22);G.stroke()}}
  G.globalAlpha=1;G.lineCap='butt';G.font=UIF(20);G.textAlign=s>0?'left':'right';const tx='突風が来ます',X=s>0?26:LW-166;G.lineWidth=6;G.strokeStyle=UI.ink;G.strokeText(tx,X,y+54);G.fillStyle='#ffd25a';G.fillText(tx,X,y+54);G.textAlign='left'}
function drawBoardText(){if(!S.board||S.mode!=='walk'||typeof boardText!=='function')return false;const tx=boardText(S.board);if(!tx)return false;G.font=UIF(19,0);const lines=[];let ln='';for(const ch of tx){if(G.measureText(ln+ch).width>690){lines.push(ln);ln=ch}else ln+=ch}if(ln)lines.push(ln);
  const h=48+lines.length*28,y0=QB.y-14-h,x0=LW/2-370;G.fillStyle='rgba(10,16,12,.3)';G.beginPath();G.roundRect(x0+1,y0+4,740,h,12);G.fill();G.fillStyle='#f8f1df';G.strokeStyle=UI.ink;G.lineWidth=2.4;G.beginPath();G.roundRect(x0,y0,740,h,12);G.fill();G.stroke();
  G.fillStyle='#2a4434';G.beginPath();G.roundRect(x0+14,y0-12,112,28,6);G.fill();G.stroke();G.fillStyle=UI.yel;G.font=UIF(15);G.fillText('山の看板',x0+38,y0+7);G.fillStyle='#22301f';G.font=UIF(19,0);lines.forEach((l,i)=>G.fillText(l,x0+24,y0+44+i*28));return true}
function drawHud(){G.setTransform(KS,0,0,KS,0,0);
  // ミスをしたとき：画面のふちが赤く光って消える
  if(S.hurt>0){const a=S.hurt,g2=G.createRadialGradient(LW/2,LH/2,LH*.42,LW/2,LH/2,LW*.6);g2.addColorStop(0,'rgba(190,40,20,0)');g2.addColorStop(1,`rgba(190,40,20,${.6*a})`);G.fillStyle=g2;G.fillRect(0,0,LW,LH);S.hurt=Math.max(0,a-.035)}
  G.textAlign='left';G.textBaseline='alphabetic';if(S.state==='done'&&S.cheer&&NV){dhTitle();return}if(S.dead||S.state==='done')return;
  const ask=S.state==='quiz'||S.state==='note'||S.state==='hut'||S.state==='hutres';if(dhOn()){dhDraw(ask);return}if(!ask)drawHudMe();drawRoute();if(ask)return;
  drawQuick();drawGustWarn();if(S.bag)return;const bd=drawBoardText();drawHands();if(!bd&&S.state==='run'){const m=hudMsg();if(m)uiLine(m.p,LW/2,QB.y-54,m.w)}}
