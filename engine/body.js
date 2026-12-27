/* ===== 登山者の体と動き（バトルシップコマンダーの士官と同じ体のかき方・歩き方） =====
   体の座標：足もとの中央が (0,0)、上が負、高さ 120（PS をかけると山の世界の大きさ）。肩 −50、腰 −20、頭の中心 −80。
   頭と胴はソーシャルトレイルのアバターの絵を使い、手足は関節から毎こまかく（黒いふちの線）。
   bdPose() が「いまの状態の姿」を決め、bdSolve() が関節の位置にし、前の姿からなめらかにつないで bdPaint() がかく。
   姿の書き方：手 hA・hB と足 fA・fB は、進む向きの側が A、反対の側が B。x は進む向きが正。
   sw＝棒のまま付け根から振る手足の角度 [脚A,脚B,腕A,腕B]、bob＝上下のゆれ、crouch＝しゃがみ（0〜1）、lean＝前への傾き、tilt＝首の傾き */
const BINK='rgba(18,22,28,.94)',BD={arm:[10.5,10],leg:[10,9.5],sh:-49,hip:-20,head:-80,k:2.5};
// 歩き・走りの大きさ（先生が「完璧でした」とした士官の歩き方の数。w＝足の速さ、leg・arm＝振る角度、bob＝上下のゆれ）
const BSTEP={w:11,leg:.75,arm:.7,bob:3,lean:0},BRUN={w:15,leg:.95,arm:.95,bob:4.5,lean:.12};
const bEase=u=>u<=0?0:u>=1?1:u<.5?2*u*u:1-2*(1-u)*(1-u),bLerp=(a,b,u)=>a+(b-a)*u,bClamp=(v,a,b)=>v<a?a:v>b?b:v;
// 区間ごとのなめらかな動き。K＝[[時刻, 値または[x,y]], …]
function bKey(K,u){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const [t0,v0]=K[i],[t1,v1]=K[i+1];if(u<=t1){const e=bEase((u-t0)/Math.max(1e-6,t1-t0));return Array.isArray(v0)?[bLerp(v0[0],v1[0],e),bLerp(v0[1],v1[1],e)]:bLerp(v0,v1,e)}}return K[K.length-1][1]}
// 2本の骨：付け根 a から目標 t へ。届かないときは st 倍までのばす（岩をつかむ腕）。bend＝曲がる向き
function bIK(ax,ay,tx,ty,l1,l2,bend,st){let dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy)||.001;if(d>l1+l2&&st>1){const k=Math.min(st,d/(l1+l2)+.001);l1*=k;l2*=k}const mx=l1+l2-.01;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx}
  const a=Math.atan2(dy,dx),c=bClamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),e=a+bend*Math.acos(c);return[ax+Math.cos(e)*l1,ay+Math.sin(e)*l1,ax+dx,ay+dy]}

/* ---- 頭と胴の絵：黒いふちをつけ、横へ少し回した形もあらかじめ作っておく ---- */
// 回し方（正面の絵を、まん中ほど大きく横へずらす）：[動かないはしまでの半分のはば, まん中のずらし]
const BTURN={head:[[31,0],[31,6.5],[31,11.5]],body:[[31,0],[31,4.5],[31,8]]};
let BPC={};
function bdReset(){BPC={}}
function bdFwd(part,tn,v){const q=BTURN[part][Math.abs(tn)],R=q[0],D=q[1]*Math.sign(tn);return Math.abs(v)<R?v+D*(1-v*v/(R*R)):v}
function bdPart(view,part,tn,rain){const im=RIG[view]&&RIG[view][part];if(!im)return null;if(view==='back')tn=0;const key=view+part+tn+(rain?'r':'')+(DIRTK?DIRTK.k:'');const hit=BPC[key];if(hit&&hit.im===im)return hit.c;
  if(DIRTK){const c=dirtTex(bdPartRaw(view,part,tn,rain),DIRTK.k);BPC[key]={im,c};return c}
  const c=bdPartRaw(view,part,tn,rain);BPC[key]={im,c};return c}
const RAINC='#2f7fae';
function bdPartRaw(view,part,tn,rain){const im=RIG[view][part],k=BD.k,W=100*k,H=126*k,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c};
  let s=mk(),x=s.getContext('2d');x.drawImage(im,0,3*k,100*k,120*k);
  if(rain&&part==='body'){x.globalCompositeOperation='source-atop';x.fillStyle=RAINC;x.globalAlpha=view==='back'?.3:.93;x.fillRect(0,0,W,H);x.globalAlpha=1;if(view==='front'){x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.6*k;x.beginPath();x.moveTo(50*k,60*k);x.lineTo(50*k,104*k);x.stroke()}x.globalCompositeOperation='source-over'}
  if(tn&&view==='front'){const t=mk(),y=t.getContext('2d'),[R,D0]=BTURN[part][Math.abs(tn)],D=D0*Math.sign(tn),a=D/(R*R);
    for(let px=0;px<W;px++){const u=(px+.5)/k-50;let v=u;if(Math.abs(u)<R)v=(1-Math.sqrt(Math.max(0,1-4*a*(u-D))))/(2*a);y.drawImage(s,Math.max(0,Math.min(W-1,(v+50)*k-.5)),0,1,H,px,0,1,H)}s=t}
  // ふち
  const o=mk(),z=o.getContext('2d'),q=mk(),w=q.getContext('2d');w.drawImage(s,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#14181e';w.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){const g2=i*Math.PI/7;z.drawImage(q,Math.cos(g2)*1.35*k,Math.sin(g2)*1.35*k)}z.drawImage(s,0,0);return o}
const BSKIN={c:null,im:null};
// 肌の色・手の色（アバターの絵の文字から読む）
function bdSkin(){if(BSKIN.im!==RIGD){BSKIN.im=RIGD;const h=String(RIGD&&RIGD.front&&RIGD.front.head||''),m=h.match(/<circle[^>]*r="23"[^>]*fill="(#[0-9a-fA-F]{3,6})"/);BSKIN.c=m?m[1]:'#f6d2b3'}return BSKIN.c}
const BSHC={};function bdShade(c,k){const key=c+k;if(BSHC[key])return BSHC[key];let h=String(c).replace('#','');if(h.length===3)h=h.split('').map(v=>v+v).join('');const n=parseInt(h,16);if(isNaN(n))return c;const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return BSHC[key]=`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}

/* ---- 姿 → 関節 ---- */
function bdSolve(st){const d=st.d||1,back=st.f==='B',cr=st.crouch||0,lean=(st.lean||0)*d,hipX=(st.hipX||0)*d,hipY=BD.hip+cr*9+(st.sit||0)*12,s=st.str||1,sn=Math.sin(lean),cs=Math.cos(lean);
  const rot=(px,py)=>{const dx=px-hipX,dy=py-BD.hip;return[hipX+dx*cs-dy*sn,hipY+dx*sn+dy*cs]};
  const P={d,back,hipX,hipY,lean,tilt:(st.tilt||0)*d,bob:st.bob||0,head:rot((st.headX||0)*d,BD.head+(st.headY||0))},sw=st.sw;
  // 画面の右側（r）と左側（l）の手足。A＝進む向きの側
  const A=d>0?'r':'l',B=d>0?'l':'r',shx={r:16,l:-16},lgx={r:7,l:-7};
  const leg=(side,ft,a,i)=>{const hx=hipX+lgx[side],y0=hipY-1;if(ft){const fx=ft[0]*d,fy=ft[1]-3+(st.slope?bClamp(fx*st.slope,-7,7):0),D=Math.hypot(fx-hx,fy-hipY),L=Math.min(19.5,D+4.5*bClamp((16.5-D)/6,0,1)+.15)/19.5,k=bIK(hx,hipY,fx,fy,BD.leg[0]*L,BD.leg[1]*L,ft[2]!=null?ft[2]*d:(side==='r'?-1:1),st.sit?1.4:1.25);k.push(ft[3]!=null?ft[3]*d:Math.atan(st.slope||0)*(ft[1]>-3?1:.3));return k}
    const c=-Math.sin(a),n=Math.cos(a),dy=st.slope?bClamp(c*17*st.slope,-5,5):0,fx=hx+c*17,fy=y0+n*17+dy;return[(hx+fx)/2,(y0+fy)/2,fx,fy,a+Math.atan(st.slope||0)*.6]};
  const arm=(side,h,a)=>{const [ax,ay]=rot(shx[side],BD.sh);if(h){const k=bIK(ax,ay,h[2]==='w'?h[0]:h[0]*d,h[1],BD.arm[0],BD.arm[1],(h[3]!=null?h[3]:side==='r'?1:-1),h[2]==='w'?2.2:st.str||1.35);k.push(ax,ay);return k}
    const b=a-Math.sign(shx[side])*.34,hx=ax-Math.sin(b)*18,hy=ay+Math.cos(b)*18;return[(ax+hx)/2,(ay+hy)/2,hx,hy,ax,ay]};
  // 腕と脚を振る向き：士官の歩きと同じ（脚A と 腕A が反対に動く）
  P['L'+A]=leg(A,st.fA,sw?sw[0]*d:0);P['L'+B]=leg(B,st.fB,sw?sw[1]*d:0);P['A'+A]=arm(A,st.hA,sw?sw[2]*d:0);P['A'+B]=arm(B,st.hB,sw?sw[3]*d:0);return P}
function bdMix(p,q,u){const o=Object.assign({},q);for(const k of ['hipX','hipY','lean','tilt','bob'])o[k]=bLerp(p[k],q[k],u);for(const k of ['head','Lr','Ll','Ar','Al'])o[k]=q[k].map((v,i)=>bLerp(p[k][i],v,u));return o}

/* ---- かく ---- */
function bdLine(k,w,col,x0,y0){G.strokeStyle=col;G.lineWidth=w;G.beginPath();G.moveTo(x0,y0);G.lineTo(k[0],k[1]);G.lineTo(k[2],k[3]);G.stroke()}
function bdLeg(P,s,o){const k=P['L'+s],hx=P.hipX+(s==='r'?7:-7),hy=P.hipY-1,dk=DIRTK;if(dk){bdLine(k,10,dk.col,hx,hy);G.fillStyle=dk.col;G.save();G.translate(k[2],k[3]);G.rotate(k[4]);G.beginPath();G.roundRect(-8,-1,16,7,3);G.fill();G.restore();return}
  bdLine(k,13,BINK,hx,hy);bdLine(k,10,o.leg,hx,hy);G.save();G.translate(k[2],k[3]);G.rotate(k[4]);const t=(o.tn||0)*1.5;
  G.fillStyle=BINK;G.beginPath();G.roundRect(-9.4+t,-2.4,18.8,9.8,4);G.fill();G.fillStyle=o.boot;G.beginPath();G.roundRect(-8+t,-1,16,7,3);G.fill();G.fillStyle='rgba(255,255,255,.22)';G.fillRect(-6+t,-.2,9,1.6);G.fillStyle='rgba(0,0,0,.4)';G.fillRect(-8+t,4.4,16,1.6);
  if(o.cramp){G.fillStyle='#aeb8c0';G.strokeStyle=BINK;G.lineWidth=.8;G.beginPath();for(let i=0;i<4;i++){const x=-7+t+i*4;G.moveTo(x,6);G.lineTo(x+1.6,9.6);G.lineTo(x+3.2,6)}G.fill();G.stroke();G.strokeStyle='#d0483a';G.lineWidth=1.8;G.beginPath();G.moveTo(-6+t,2);G.lineTo(6+t,2);G.stroke()}G.restore()}
function bdArm(P,s,o,hand){const k=P['A'+s],dk=DIRTK;if(dk){bdLine(k,8,dk.col,k[4],k[5]);return}
  bdLine(k,11.5,BINK,k[4],k[5]);bdLine(k,8,o.arm,k[4],k[5]);
  if(hand!==false){G.fillStyle=o.hand;G.strokeStyle=BINK;G.lineWidth=1.8;G.beginPath();G.arc(k[2],k[3],5.6,0,7);G.fill();G.stroke()}}
function bdImg(view,part,tn,rain){const c=bdPart(view,part,tn,rain);if(c)G.drawImage(c,-50,-121,100,126)}   // 絵の y＝118 が足もと
function bdFace(o,tn){const fx=v=>bdFwd('head',tn,v),sk=bdSkin();
  if(o.blink){for(const e of [-8,8]){const x=fx(e*.95);G.fillStyle=sk;G.beginPath();G.ellipse(x,2.4,5.2,5.2,0,0,7);G.fill();G.strokeStyle='#1c252c';G.lineWidth=2.1;G.lineCap='round';G.beginPath();if(o.blink===2){G.moveTo(x-3.4,.4);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x-3.4,5);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x+3.4,.4);G.lineTo(x+1.6*Math.sign(-e),2.8);G.moveTo(x+3.4,5);G.lineTo(x+1.6*Math.sign(-e),2.8)}else{G.moveTo(x-3.6,2.4);G.quadraticCurveTo(x,o.blink===3?-.6:4.8,x+3.6,2.4)}G.stroke()}}
  if(o.mouth){const x=fx(0);G.fillStyle=sk;G.beginPath();G.ellipse(x,13,7.6,3.6,0,0,7);G.fill();const r={o:[2.6,2.8],O:[4,5],pant:[3.4,1.8+Math.abs(Math.sin(T*7))*2.2],chew:[2.6,1+Math.abs(Math.sin(T*13))*1.6]}[o.mouth];
    if(r){G.fillStyle='#5a1c1c';G.strokeStyle='#1c252c';G.lineWidth=1.6;G.beginPath();G.ellipse(x,13,r[0],r[1],0,0,7);G.fill();G.stroke()}else if(o.mouth==='smile'){G.strokeStyle='#1c252c';G.fillStyle='#7a2424';G.lineWidth=2;G.beginPath();G.moveTo(x-6,11);G.quadraticCurveTo(x,19,x+6,11);G.closePath();G.fill();G.stroke()}}
  if(o.sweat){const y=(T*1.6%1);G.fillStyle='rgba(150,210,245,.95)';G.strokeStyle='rgba(40,90,130,.8)';G.lineWidth=.8;for(const [sx,q] of [[19,0],[-20,.5]]){const v=(y+q)%1;G.globalAlpha=1-v;G.beginPath();G.moveTo(sx,-8+v*16);G.quadraticCurveTo(sx+3.4,-3+v*16,sx,-1+v*16);G.quadraticCurveTo(sx-3.4,-3+v*16,sx,-8+v*16);G.fill();G.stroke()}G.globalAlpha=1}}
// 全身。o＝{arm,leg,boot,hand,rain,cramp,oxy,lamp,blink,mouth,noHead,noL,noR,front(s)＝頭の手前にかく腕,propBack,propMid,prop}
function bdPaint(P,o,tn){G.lineCap='round';G.lineJoin='round';const B=P.back,dk=DIRTK;o.tn=B?0:tn;
  G.save();G.translate(0,-P.bob);
  const tors=()=>{G.save();G.translate(P.hipX,P.hipY);G.rotate(P.lean);G.translate(-0,-BD.hip);if(o.oxy&&!dk&&!B)bdTank(-tn||-P.d);bdImg(B?'back':'front','body',tn,o.rain);if(o.oxy&&!dk&&B)bdTankB();G.restore()};
  if(o.propBack&&!dk)o.propBack(P);
  if(B){for(const s of ['l','r'])if(!o['no'+s])bdArm(P,s,o);bdLeg(P,'l',o);bdLeg(P,'r',o);tors()}
  else{const far=o.far;if(far)bdArm(P,far,o);bdLeg(P,'l',o);bdLeg(P,'r',o);tors();
    for(const s of ['l','r'])if(s!==far&&o.front!==s&&o.front!=='both'&&!o['no'+s]){bdArm(P,s,o);if(o.prop&&o.propS===s&&!dk)o.prop(P)}}
  if(!o.noHead){G.save();G.translate(P.head[0],P.head[1]);G.rotate(P.tilt+P.lean*.35);
    if(o.rain&&!dk){G.fillStyle=RAINC;G.strokeStyle=BINK;G.lineWidth=2.4;G.beginPath();G.arc(-tn*.8,2.5,26.5,-Math.PI*.12,Math.PI*1.12);G.closePath();G.fill();G.stroke()}
    G.save();G.translate(0,80);bdImg(B?'back':'front','head',tn);G.restore();
    if(!dk){if(!B&&!o.oxy)bdFace(o,tn);G.save();G.translate((B?0:bdFwd('head',tn,0)*.92)-50,-38);if(o.oxy)(B?drawOxyBack:drawOxyFace)();G.restore();
      if(o.lamp){const x=B?0:bdFwd('head',tn,0);G.strokeStyle='#23272c';G.lineWidth=3.4;G.beginPath();G.moveTo(-24,-11);G.quadraticCurveTo(0,-15,24,-11);G.stroke();if(!B){G.fillStyle='#e8ecef';G.strokeStyle=BINK;G.lineWidth=1.6;G.beginPath();G.roundRect(x-6,-19,12,9,3);G.fill();G.stroke();G.fillStyle='#fff3a8';G.beginPath();G.arc(x+tn*1.5,-14.5,3,0,7);G.fill();G.fillStyle='rgba(255,243,168,.28)';G.beginPath();G.arc(x+tn*1.5,-14.5,9,0,7);G.fill()}}}
    G.restore()}
  if(o.propMid&&!dk)o.propMid(P);
  if(!B)for(const s of ['l','r'])if((o.front===s||o.front==='both')&&s!==o.far&&!o['no'+s]){bdArm(P,s,o);if(o.prop&&o.propS===s&&!dk)o.prop(P)}
  if(o.over&&!dk)o.over(P);
  G.restore()}
function bdTank(s){G.save();G.translate(s*25,-46);G.rotate(s*.08);G.fillStyle='#3f8f62';G.strokeStyle=BINK;G.lineWidth=2.2;G.beginPath();G.roundRect(-6,-15,12,34,5);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.3)';G.fillRect(-3.5,-11,2.4,25);G.fillStyle='#c9ced3';G.beginPath();G.roundRect(-3,-21,6,7,1.5);G.fill();G.stroke();G.restore()}
function bdTankB(){G.save();G.translate(0,-40);G.fillStyle='#3f8f62';G.strokeStyle=BINK;G.lineWidth=2.2;G.beginPath();G.roundRect(-7,-17,14,36,6);G.fill();G.stroke();G.fillStyle='rgba(255,255,255,.3)';G.fillRect(-4,-13,2.6,27);G.fillStyle='#c9ced3';G.beginPath();G.roundRect(-3.5,-23,7,7,1.5);G.fill();G.stroke();G.restore()}
// 道具：手の点 (x,y)、向き d
const BGEAR={
  pole(x,y,d,gy,a){G.save();G.translate(x,y);G.rotate(a||0);const L=Math.max(10,gy-y);G.strokeStyle=BINK;G.lineWidth=4.4;G.beginPath();G.moveTo(0,-6);G.lineTo(0,L);G.stroke();G.strokeStyle='#d8dde1';G.lineWidth=2.2;G.beginPath();G.moveTo(0,-4);G.lineTo(0,L-1);G.stroke();G.strokeStyle='#e8792f';G.lineWidth=2.4;G.beginPath();G.moveTo(0,L*.45);G.lineTo(0,L*.6);G.stroke();
    G.strokeStyle=BINK;G.lineWidth=2.6;G.beginPath();G.moveTo(-4,L-5);G.lineTo(4,L-5);G.stroke();G.fillStyle='#2b2f34';G.beginPath();G.roundRect(-2.8,-9,5.6,13,2.6);G.fill();G.restore()},
  axe(x,y,d,a){G.save();G.translate(x,y);G.rotate((a==null?.25:a)*d);G.scale(d,1);G.strokeStyle=BINK;G.lineWidth=5;G.beginPath();G.moveTo(0,-9);G.lineTo(0,22);G.stroke();G.strokeStyle='#c98f4a';G.lineWidth=2.8;G.beginPath();G.moveTo(0,-8);G.lineTo(0,18);G.stroke();
    G.fillStyle='#b9c3cb';G.strokeStyle=BINK;G.lineWidth=1.8;G.beginPath();G.moveTo(-9,-12);G.lineTo(3,-13.5);G.quadraticCurveTo(12,-12.5,17,-5);G.quadraticCurveTo(9,-9,3,-8.5);G.lineTo(-9,-7.5);G.closePath();G.fill();G.stroke();G.fillStyle='#8b959d';G.beginPath();G.moveTo(-1.4,18);G.lineTo(1.4,18);G.lineTo(0,26);G.closePath();G.fill();G.stroke();G.restore()},
  rope(x,y,d){G.save();G.translate(x,y+7);for(const [w,c] of [[7.4,BINK],[4.4,'#e8792f']]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.ellipse(0,0,7,9.5,0,0,7);G.stroke()}G.strokeStyle='rgba(120,46,10,.75)';G.lineWidth=1.1;G.beginPath();for(let i=0;i<9;i++){const q=i*.7;G.moveTo(Math.cos(q)*5,Math.sin(q)*7.4);G.lineTo(Math.cos(q+.25)*9,Math.sin(q+.25)*11.6)}G.stroke();G.strokeStyle=BINK;G.lineWidth=5.4;G.beginPath();G.moveTo(-7,-1);G.lineTo(7,-1);G.stroke();G.strokeStyle='#f3b27c';G.lineWidth=2.8;G.stroke();G.restore()},
  bar(x,y,d,n){const len=[15,10.5,6,0][Math.min(3,n)];G.save();G.translate(x,y);G.rotate(-d*.5);G.scale(d,1);G.strokeStyle=BINK;G.lineWidth=1.8;if(len>0){G.fillStyle='#b07a3e';G.beginPath();G.roundRect(1,-4,len,8,2);G.fill();G.stroke();G.fillStyle='#e0b070';G.fillRect(3,-2,Math.max(0,len-5),1.8)}G.fillStyle='#c9452b';G.beginPath();G.moveTo(-6,-5);G.lineTo(3,-5);G.lineTo(1.4,-2);G.lineTo(3,1);G.lineTo(1.4,5);G.lineTo(-6,5);G.closePath();G.fill();G.stroke();G.restore()}};

/* ---- いまの状態の姿 ---- */
const BV={key:'',P:null,P0:null,t0:0,ph:0,tn:0,fs:0,lastT:0,air:0,land:-9,vy:0,act:null,eq:null,idle:0,x:0,look:0};
function bdNew(){Object.assign(BV,{key:'',P:null,P0:null,ph:0,tn:0,fs:0,land:-9,air:0,act:null,eq:null,idle:0,lastT:T})}
const bdCurl=(q,a)=>[q[0],q[1]-a];
// 世界の点 → 体の座標（体の向き root のとき）
function bdLocal(R0,p){const dx=p.x-R0.x,dy=p.y-R0.y,c=Math.cos(-R0.a),s=Math.sin(-R0.a);return[(dx*c-dy*s)/PS,(dx*s+dy*c)/PS,'w']}
// ぶら下がる・しがみつくとき：体を手の位置に合わせる（h＝手から足もとまで、dx＝手の中心から体のまん中まで）
function bdHang(R0,H,h,dx,dt){const x=(H.LH.x+H.RH.x)/2+dx,y=(H.LH.y+H.RH.y)/2+h*PS,q=BV.hg&&BV.key===S.mode?BV.hg:{x:R0.x,y:R0.y},k=Math.min(1,dt*13);if(Math.hypot(x-q.x,y-q.y)>90){q.x=x;q.y=y}q.x+=(x-q.x)*k;q.y+=(y-q.y)*k;BV.hg=q;R0.x=q.x;R0.y=q.y}
function bdIdle(t,o){const u=t%16,q=Math.sin(T*2)*.05;   // 立っている間：息をして、ときどきあたりを見る・のびをする・汗をぬぐう
  if(u>5&&u<7.2){o.look=u<6.1?-1:1}
  if(u>9&&u<11.2){const e=Math.min(1,(u-9)/.4,(11.2-u)/.4),k=bEase(e);return{hA:[bLerp(23,20,k),bLerp(-32,-72-Math.sin(T*3),k)],hB:[bLerp(-23,-20,k),bLerp(-32,-72-Math.sin(T*3),k)],fA:[7,0],fB:[-7,0],headY:-2*k,bob:k}}
  if(u>13&&u<14.8){const k=bEase(Math.min(1,(u-13)/.3,(14.8-u)/.3));o.front='A';return{sw:[0,0,q,q],hA:[bLerp(22,10+Math.sin(T*9)*7,k),bLerp(-32,-86,k)],tilt:.08*k}}
  return{sw:[0,0,q,q],bob:Math.max(0,Math.sin(T*2))*.8}}
function bdPose(o){const c=CH,b=c.base,vx=b.velocity.x,vy=b.velocity.y,gnd=T-S.gnd<.13,t=c.torso.angle,face=S.face||1,dir=(KEY.R?1:0)-(KEY.L?1:0),wv=WIND.v,act=BV.act;
  const R0={x:b.position.x,y:b.position.y+5,a:0};let st=null,key='';o.look=0;
  const run=S.dashing,still=!dir||(S.pick||S.dig);
  if(S.dead){const k=S.dead;R0.a=t;const m=c.torso.position,off=k.off||{};
    // 体の力がぬけて転げ落ちる：胴の物理の位置と角度に、体の絵を合わせる。手は物理の腕、足は遅れてついてくる
    const cx=(BD.sh+BD.hip)/2-6;R0.x=m.x+c.o0.x*Math.cos(t)-c.o0.y*Math.sin(t)-(-Math.sin(t)*cx*PS);R0.y=m.y+c.o0.x*Math.sin(t)+c.o0.y*Math.cos(t)-(Math.cos(t)*cx*PS);
    const f=bdLocal(R0,{x:b.position.x,y:b.position.y}),w=T*13,hl=bdLocal(R0,handPt('LH')),hr=bdLocal(R0,handPt('RH')),fall=k.type!=='ford'&&(!k.rock||k.rockHit),z=k.t>2?0:1;
    st={d:1,fA:[7+Math.sin(w)*6*z,bClamp(f[1]*.4-2-Math.max(0,Math.sin(w))*7*z,-14,4),-1],fB:[-7+Math.cos(w)*6*z,bClamp(f[1]*.4-2-Math.max(0,Math.cos(w))*7*z,-14,4),1],hA:hr,hB:hl};
    o.blink=k.t>1.2?2:0;o.mouth=k.t<1.2?'O':'o';if(k.off&&k.off.head)o.noHead=1;if(off.LH)o.nol=1;if(off.RH)o.nor=1;return{key:'dead',st,R0,d:1,turn:0,cut:1}}
  if(S.mode==='climb'){const cl=S.cl,mv=cl.mv,ll=mv?mv.l:cl.lastL;BV.fs+=((ll==='LH'?1:ll==='RH'?-1:0)-BV.fs)*Math.min(1,o.dt*9);const s=BV.fs,H={};
    // 手は、つかんでいる手がかりの上。動かしている手は、弧をかいて次の手がかりへ
    for(const l of LIMBS){const h=cl.H[l]||handPt(l);H[l]={x:h.x,y:h.y+1}}if(mv){const f=cl.H[mv.l],u=bEase(Math.min(1,mv.t*1.05)),q=Math.sin(u*Math.PI);H[mv.l]={x:bLerp(f.x,mv.to.x,u)+(mv.l==='LH'?-1:1)*q*5,y:bLerp(f.y,mv.to.y,u)+1-q*3}}
    bdHang(R0,H,64,0,o.dt);R0.a=bClamp(t*.4,-.22,.22);
    // 世界の山：支点を打つ・大きい手がかりで片手ずつ休める・岩に体をよせる
    let hug=0;if(NV&&!mv){if(S.pitT>0){H.RH={x:(cl.H.LH.x+cl.H.RH.x)/2+7,y:(cl.H.LH.y+cl.H.RH.y)/2+3-Math.abs(Math.sin(S.pitT*17.6))*10}}else if(KEY.D)hug=1;else if(cl.rest>.45){const l=Math.floor(T/1.5)%2?'LH':'RH',q=H[l];H[l]={x:q.x+(l==='LH'?-9:9)+Math.sin(T*22)*1.3,y:q.y+37}}}
    st={f:'B',d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[10,-Math.max(0,s)*13-1,-1],fB:[-10,-Math.max(0,-s)*13-1,1],tilt:s*.05+(mv?(mv.l==='RH'?.06:-.06):0),headY:mv?-1.5:0,bob:Math.sin(T*2.4)*.5};
    if(hug){st.crouch=.4;st.headY=5;st.tilt=0;st.bob=Math.sin(T*26)*.35}
    if(!mv&&Math.abs(wv)>.72){st.crouch=.25;st.headY=3;st.tilt=-Math.sign(wv)*.06}if(S.stam<TT.st.low)st.bob+=Math.sin(T*24)*.5;return{key:'climb',st,R0,d:1,turn:0}}
  if(S.mode==='rope'){const r=S.rp,mv=r.mv,ll=mv?mv.l:r.last;BV.fs+=((ll==='LH'?1:ll==='RH'?-1:0)-BV.fs)*Math.min(1,o.dt*9);const s=BV.fs,H={},sp=i=>{const q=r.segs[bClamp(Math.round(i),0,r.segs.length-1)].position;return{x:q.x,y:q.y}};
    for(const l of LIMBS)H[l]=sp(r.on[l]);if(mv){const u=bEase(Math.min(1,mv.t)),a=sp(r.on[mv.l]+3),z=H[mv.l];H[mv.l]={x:bLerp(a.x,z.x,u)+Math.sin(u*Math.PI)*4,y:bLerp(a.y,z.y,u)}}
    bdHang(R0,H,66,-12,o.dt);R0.a=bClamp(t*.4,-.2,.2)-.05;
    st={f:'B',d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[12,-Math.max(0,s)*13-1,-1],fB:[-7,-Math.max(0,-s)*13-1,1],tilt:.05+s*.04,bob:Math.sin(T*2.4)*.5};if(S.stam<TT.st.low)st.bob+=Math.sin(T*24)*.5;return{key:'rope',st,R0,d:1,turn:0}}
  if(S.mode==='drop'){const D=S.drop,w=T*12,hit=D.hit,u=hit?Math.min(1,(D.t-Math.sqrt(2*Math.max(12,D.y1-D.y0)/1000))/.5):0;R0.a=hit?Math.sin(T*5)*.12*(1-u*.6):D.sd*.18;o.front='both';o.mouth=hit?'o':'O';   // 落ちて、支点のロープで止まる
    st=hit?{d:1,sit:.7,hA:[7,-58],hB:[-4,-50],fA:[17+Math.sin(w*.4)*2,-9,-1],fB:[9,-3+Math.sin(w*.4+1)*2,-1],lean:-.22,headY:2}:{d:1,str:1.7,hA:[31,-70+Math.sin(w)*5],hB:[-31,-72+Math.cos(w)*5],fA:[11,-9+Math.sin(w)*4],fB:[-10,-5+Math.cos(w)*4],lean:-.1};return{key:'drop'+(hit?'h':''),st,R0,d:1,turn:0,fast:1}}
  if(S.mode==='trav'){const v=S.tv,mv=v.mv,xm=(v.on.LH+v.on.RH)/2;if(BV.key!=='trav')BV.hx=xm;BV.hx+=(xm-BV.hx)*Math.min(1,o.dt*7);const x0=BV.hx,H={LH:{x:x0-9},RH:{x:x0+9}};let k=0;
    if(mv){const u=Math.min(1,mv.t);k=Math.sin(u*Math.PI);H[mv.l].x+=(mv.l==='LH'?7:6)*Math.sin(u*Math.PI)}for(const l of LIMBS)H[l].y=ropeY(v.r,H[l].x)+1-(mv&&mv.l===l?k*5:0);
    R0.x=x0;R0.y=ropeY(v.r,x0)+94*PS;R0.a=bClamp(t*.5+vx*.05,-.2,.2);const w=Math.sin(T*2.2),L=mv&&mv.l==='LH'?1:-1;o.front='both';
    st={d:1,hA:bdLocal(R0,H.RH),hB:bdLocal(R0,H.LH),fA:[9+k*L*7,-3-k*5,-1],fB:[-8+k*L*7,-1-k*3,1],lean:w*.05,headY:3,tilt:w*.05};o.mouth=S.stam<20?'pant':null;return{key:'trav',st,R0,d:1,turn:1}}
  if(S.mode==='ledge'){const L=S.ledge,s=L.side,w=T*9;R0.a=bClamp(t*.3,-.2,.2);
    // 片手で縁をつかみ、もう片方の手をばたつかせてから、両手でしがみつく
    if(L.ph==='lunge'){const u=Math.min(1,L.t/.2);R0.x-=s*9*u;st={d:s,hA:[bLerp(28,36,u),bLerp(-60,-76,u)],hB:[-29,-60],fA:[10,-8],fB:[-8,-2],lean:.12,str:1.8}}
    else{const k=L.ph==='grab'?1:.45,up=L.ph==='hang'&&L.t>.35?bEase((L.t-.35)/.4):0,h=L.ph==='hang'?bEase(L.t/.25):0;R0.x-=s*(9-up*4);R0.y-=up*9;
      const e=bdLocal(R0,{x:L.rx+s*3,y:L.ry});st={d:s,hA:e,hB:[bLerp(-28+Math.sin(w*1.3)*4,21,h),bLerp(-60+Math.cos(w*1.3)*6,-58+up*8,h)],fA:[8+Math.sin(w)*7*k,-2-Math.max(0,Math.cos(w))*6*k-up*10,-1],fB:[-6-Math.sin(w*1.1+1)*7*k,-1-Math.max(0,-Math.cos(w))*6*k,1],lean:.05,tilt:.05+Math.sin(w*.5)*.04,str:2.1}}
    o.mouth=S.ledge.ph==='hang'?'o':'O';o.sweat=1;o.front=L.ph==='hang'?'B':null;return{key:'ledge'+(L.ph==='hang'?'h':''),st,R0,d:s,turn:1}}
  if(S.mode==='mant'){const m=S.mant,f=Math.min(1,m.t),to=m.to,s=to?to.face:1,ex=to?to.x-s*8:m.w.ex-2,ey=to?to.y:m.w.top,lk=f<.6;   // 上のはしに手をかけ、片足を上げて乗りこえる
    if(!m.o0){const q=BV.hg&&(BV.key==='climb'||BV.key==='rope')?{x:BV.hg.x-R0.x,y:BV.hg.y-R0.y}:{x:0,y:0};m.o0=Math.hypot(q.x,q.y)<90?q:{x:0,y:0}}const sm=Math.max(0,1-f/.4);R0.x+=m.o0.x*sm*sm;R0.y+=m.o0.y*sm*sm;   // ぶら下がっていた所から、なめらかにつなぐ
    const h1=bdLocal(R0,{x:ex+s*2,y:ey}),h2=bdLocal(R0,{x:ex+s*10,y:ey});
    if(!to&&f<.5){st={f:'B',d:1,hA:h2,hB:[bClamp(h1[0]-26,-26,-8),h1[1],'w'],fA:bKey([[0,[10,-2]],[.4,[15,-16]]],f),fB:[-9,-1],crouch:f*.6,headY:-1};return{key:'mantB',st,R0,d:1,turn:0}}
    if(lk)for(const h of [h1,h2])h[1]=Math.max(h[1],-58);
    st={d:s,crouch:Math.sin(Math.min(1,f*1.15)*Math.PI)*.85,lean:.34*Math.sin(f*Math.PI),fA:bKey([[0,[8,-2]],[.45,[17,-15]],[.8,[9,0]]],f),fB:bKey([[0,[-8,0]],[.6,[-9,-3]],[1,[-7,0]]],f),hA:lk?h2:bKey([[.6,[24,-20]],[1,[22,-32]]],f),hB:lk?h1:bKey([[.6,[0,-20]],[1,[-22,-32]]],f)};o.mouth='o';return{key:'mant',st,R0,d:s,turn:1}}
  if(S.mode==='trip'){const r=S.trip,d=r.d;let a;const u=r.t;
    if(r.ph==='down'){a=bKey([[0,0],[.22,.28],[.6,1.42],[.75,1.36]],u);st={d,crouch:bKey([[0,0],[.2,.5],[.6,.1]],u),hA:bKey([[0,[24,-40]],[.3,[30,-66]],[.6,[24,-74]]],u),hB:bKey([[0,[-24,-40]],[.3,[-4,-74]],[.6,[-20,-76]]],u),fA:bKey([[0,[10,-6]],[.6,[8,-2]]],u),fB:bKey([[0,[-14,-4]],[.35,[-14,-9]],[.6,[-7,-6]]],u)};o.mouth='O'}
    else if(r.ph==='lie'){a=1.36;st={d,hA:[22,-76],hB:[-21,-74],fA:[8,-2],fB:[-7,-6+Math.sin(T*4)]};o.blink=2;o.mouth='o'}
    else{const v=Math.min(1,u/.8);a=bKey([[0,1.36],[.45,.75],[1,0]],v);st={d,crouch:bKey([[0,.1],[.5,.95],[1,0]],v),hA:bKey([[0,[22,-70]],[.4,[25,-52]],[1,[22,-32]]],v),hB:bKey([[0,[-21,-70]],[.4,[6,-40]],[1,[-22,-32]]],v),fA:bKey([[0,[8,-2]],[.5,[14,-6]],[1,[7,0]]],v),fB:[-7,-2*(1-v)]};o.blink=v<.3?1:0}
    R0.a=a*d;const lift=Math.sin(Math.min(1.36,a))*15*PS;R0.y-=lift;R0.x-=d*Math.sin(a)*22*PS;return{key:'trip',st,R0,d,turn:1,fast:1}}
  if(S.mode==='rest'){const e=T*1.6,w=(T%6);st={d:face,sit:1,crouch:.05,lean:-.1+Math.sin(e)*.02,fA:[29,-1,-1],fB:[17,0,-1],hA:[25,-24],hB:[-19,-12],bob:Math.sin(e)*.5,headY:Math.sin(e)};
    if(w>3.4&&w<5.2){const k=bEase(Math.min(1,(w-3.4)/.4,(5.2-w)/.4));st.hA=[bLerp(20,9+Math.sin(T*8)*5*k,k),bLerp(-24,-70,k)];o.front='A'}o.blink=w<2.6?1:0;o.mouth=w>2.8&&w<3.4?'O':null;return{key:'rest',st,R0,d:face,turn:1}}
  // ここから下は、道に立っている・歩いている・跳んでいるとき
  const an=gnd&&Math.abs(S.gndAng||0)<1?S.gndAng||0:0,lb=bClamp(t*.18,-.12,.12);// 物理の体のゆれは、少しだけ絵に使う
  const mvx=dir&&!still&&Math.abs(vx)>.12,brace=S.brace||Math.abs(wv)>.72&&((PL[S.plat]||{}).exposed||S.burst),bs=S.burst?Math.sign(S.burst.s):Math.sign(wv);
  if(S.cheer){const u=T-S.cheer,j=Math.abs(Math.sin(u*6));st={d:face,str:1.7,hA:[31,-70-j*9],hB:[-31,-70-j*9],fA:[8,-j*4],fB:[-8,-j*2],bob:j*9,crouch:(1-j)*.25};o.mouth='smile';o.blink=3;return{key:'cheer',st,R0,d:face,turn:0}}
  if(S.slip){const s=S.gndAng&&Math.abs(S.gndAng)>.04?Math.sign(S.gndAng):Math.sign(wv||1),w=T*16,ax=S.eq.hand==='axe';R0.a=an*.6;st={d:s,crouch:ax?.75:.35,lean:ax?.1:-.32,fA:[17,-1],fB:[5,0],hA:ax?[-13,-10]:[22+Math.sin(w)*5,-58+Math.cos(w)*9],hB:ax?[-20,-14]:[-22+Math.cos(w)*5,-56+Math.sin(w)*9]};o.mouth='O';o.front=ax?null:null;if(ax)o.axeDig=1;return{key:'slip',st,R0,d:s,turn:-1,fast:1}}
  if(S.pick){const L=S.pick.L,u=S.pick.t/LOSTT.pick,d=Math.sign(L.x-b.position.x)||face,g0=bdLocal(R0,{x:L.x,y:L.y!=null?L.y-3:R0.y-3}),gx=bClamp(Math.abs(g0[0]),10,26);st={d,slope:Math.tan(an),crouch:bKey([[0,0],[.35,.95],[.6,.95],[1,0]],u),lean:bKey([[0,0],[.35,.42],[.6,.42],[1,0]],u),fA:[9,0],fB:[-9,0],hA:bKey([[0,[22,-32]],[.35,[gx,-6]],[.55,[gx,-6]],[.8,[16,-48]],[1,[-8,-50]]],u),hB:bKey([[0,[-22,-32]],[.35,[-8,-22]],[.6,[-8,-22]],[1,[-22,-32]]],u)};o.front='A';o.pickU=u;return{key:'pick',st,R0,d,turn:1}}
  if(S.dig){const u=Math.min(1,S.dig.t/QUICK.pack),w=Math.sin(T*15);st={d:face,slope:Math.tan(an),crouch:.18,fA:[8,0],fB:[-8,0],hB:[-13+w*3,-42+Math.cos(T*12)*4,null,1],hA:[14,-36],tilt:-.1,lean:-.05};o.far=face>0?'l':'r';o.look=-1;return{key:'dig',st,R0,d:face,turn:1}}
  if(!gnd&&T-S.gnd>.05){BV.air=1;const up=vy<-1.2,far=Math.abs(vx)>3;if(far){key='leap';st={d:face,lean:.12,fA:up?[15,-9]:[16,-5],fB:up?[-15,-7]:[-9,-9],hA:up?[24,-60]:[27,-52],hB:up?[-26,-50]:[-25,-62]}}
    else if(up){key='up';st={d:face,crouch:-.05,hA:[29,-65],hB:[-28,-62],fA:[9,-9],fB:[-8,-3]}}else{key='fall';const w=T*12;st={d:face,hA:[33,-57+Math.sin(w)*4],hB:[-33,-57+Math.cos(w)*4],fA:[10,-4],fB:[-9,-7]}}
    if(vy>4.5)o.mouth='O';else o.mouth='o';st.lean=(st.lean||0)+lb*face*.6;return{key,st,R0,d:face,turn:1,fast:1}}
  if(BV.air&&gnd){BV.air=0;BV.land=T;BV.landV=BV.vy;if(BV.vy>3.2)bdDust(b.position.x,b.position.y+4,BV.vy>5?6:3)}
  const ld=T-BV.land,hard=BV.landV>5,L0=hard?.26:.15;
  if(ld<L0&&!mvx){const u=ld/L0;st={d:face,slope:Math.tan(an),crouch:(hard?.95:.6)*Math.sin(Math.PI*Math.min(1,u*.75+.25)),lean:.12,fA:[10,0],fB:[-10,0],hA:[23,-30],hB:[-23,-30]};return{key:'land',st,R0,d:face,turn:1,fast:1}}
  if(S.dizzy){const w=T*2.4,k=Math.sin(w);if(mvx){BV.ph+=o.dt*7;const q=Math.sin(BV.ph);st={d:face,sw:[q*.45,-q*.45,-q*.3,0]}}else st={d:face,fA:[9,0],fB:[-9,0],hA:[22,-34]};
    st.lean=k*.14*face;st.tilt=Math.cos(w)*.16;st.crouch=.2+Math.abs(k)*.15;st.hB=[-17,-70];st.slope=Math.tan(an);o.front='B';o.blink=1;o.mouth='pant';o.dizzy=1;return{key:'dizzy',st,R0,d:face,turn:1}}
  if(mvx){const wade=S.wade>4,hold=S.eq.hand,R=run?BRUN:BSTEP,wsp=bClamp(Math.abs(vx)/(TT.walk*(run?TT.dash:1)),.5,1.15);BV.ph+=o.dt*R.w*wsp*(wade?.62:1);const q=Math.sin(BV.ph),tired=S.stam<=0;
    key=run?'run':'walk';st={d:face,sw:[q*R.leg,-q*R.leg,-q*R.arm,-q*R.arm],bob:Math.abs(q)*R.bob,lean:R.lean+lb*face,slope:Math.tan(an)};BV.step=q;
    if(run)o.mouth='pant';
    if(wade){key='wade';st.sw=[q*.4,-q*.4,0,0];st.hA=[24,-54+q*5];st.hB=[-24,-54-q*5];st.lean+=.1;o.mouth='o'}
    else if(tired){st.lean+=.2;st.tilt=.12;st.sw=[q*.42,-q*.42,.25,.25];o.mouth='pant';o.sweat=1}
    else if(brace){const ag=bs!==face?1:-1;st.lean+=.24*ag;st.crouch=.12;st.sw[0]*=.8;st.sw[1]*=.8;if(ag>0){st.hA=[13,-76];o.front='A'}o.blink=1;key+='w'}
    else if(an*face<-.28){st.lean+=.13}else if(an*face>.28){st.lean-=.07}
    if(hold==='pole'&&!st.hA&&!run){st.hA=[23+q*7,-38-Math.max(0,q)*5]}
    return bdEat(o,{key,st,R0,d:face,turn:1},face)}
  // 立っている
  BV.ph=0;const idle=T-BV.idle;
  if(brace){const w=Math.sin(T*20)*.4;st={d:-bs,crouch:.42,lean:.22,fA:[12,0],fB:[-12,0],hA:[14,-75+w],hB:[4,-50+w],bob:0,slope:Math.tan(an)};o.front='A';o.blink=1;return bdEat(o,{key:'brace',st,R0,d:-bs,turn:1},face)}
  if(act){const u=(T-act.t)/act.dur;if(u>=1)BV.act=null;else{const k=Math.sin(Math.PI*u);
      if(act.k==='feet')st={d:face,crouch:k*.95,lean:k*.4,fA:[10,0],fB:[-8,0],hA:[bLerp(22,12,k),bLerp(-32,-8,k)],hB:[bLerp(-22,2,k),bLerp(-32,-8,k)]};
      else if(act.k==='head'){st={d:face,fA:[7,0],fB:[-7,0],hA:[bLerp(22,15,k),bLerp(-32,-84,k)],hB:[bLerp(-22,-15,k),bLerp(-32,-84,k)],tilt:.05*k};o.front='both'}
      else if(act.k==='body')st={d:face,fA:[7,0],fB:[-7,0],hA:[bLerp(22,4+Math.sin(u*14)*5,k),bLerp(-32,-44,k)],hB:[bLerp(-22,-4-Math.sin(u*14)*5,k),bLerp(-32,-36,k)]};
      else st={d:face,fA:[7,0],fB:[-7,0],hA:bKey([[0,[-6,-46]],[.4,[24,-58]],[1,[22,-34]]],u),hB:[-22,-32]};
      st.slope=Math.tan(an);return{key:'act',st,R0,d:face,turn:1}}}
  if(S.stam<TT.st.low&&!S.eat){const w=Math.sin(T*6);st={d:face,crouch:.3,lean:.34,fA:[10,0],fB:[-9,0],hA:[15,-21],hB:[-4,-21],bob:w*1.1,headY:w,slope:Math.tan(an)};o.mouth='pant';o.sweat=1;return{key:'tired',st,R0,d:face,turn:1}}
  if(S.wade>4)return bdEat(o,{key:'wadeS',st:{d:face,fA:[9,0],fB:[-9,0],hA:[25,-54+Math.sin(T*5)*3],hB:[-25,-54+Math.cos(T*5)*3],slope:Math.tan(an)},R0,d:face,turn:1},face);
  const cold=NV?NV.feel<-2&&(!S.eq.rain||S.warm<40):snY(b.position.y)&&!S.eq.rain;
  if(cold&&idle>1.6&&!S.eat&&idle%9<5){const w=Math.sin(T*11);o.front=null;return{key:'cold',st:{d:face,crouch:.15,fA:[6,0],fB:[-6,0],hA:[-6+w*3,-44],hB:[6-w*3,-38],bob:w*.35,headY:3,slope:Math.tan(an)},R0,d:face,turn:1}}
  st=bdIdle(idle,o);st.d=face;st.slope=Math.tan(an);st.lean=(st.lean||0)+lb*face;return bdMap(o,bdEat(o,{key:'idle'+(st.sw?st.hA?'w':'':'s'),st,R0,d:face,turn:1},face),face)}
// 食べる：左手（画面の左の手）で口へ運び、3回かじる。歩きながらでも手だけ重ねる
function bdEat(o,r,face){if(!S.eat)return r;const e=Math.min(1,S.eat.t/TT.st.eat),u=bClamp(Math.min(e*6,(1-e)*8),0,1),n=Math.cos(Math.PI*6*e),st=r.st,m=[(-6)*(face>0?1:-1)*face,-67-n*2],lk=face>0?'hB':'hA';
  st[lk]=[bLerp(-22,m[0]*1,u)*(face>0?1:-1),bLerp(-32,m[1],u)];st.tilt=(st.tilt||0)+(n<0?.05:0);o.front=face>0?'B':'A';o.mouth=n>0?'O':'chew';o.eat=e;o.eatS='l';r.key+='e';return r}
function bdDust(x,y,n){if(!S.fx)return;const snow=NV?snP(PL[S.plat]):snY(y);for(let i=0;i<n;i++)S.fx.push({puff:1,sm:1,x:x+(Math.random()-.5)*16,y:y-Math.random()*2,vx:(i%2?1:-1)*(.4+Math.random()*.9),vy:-Math.random()*.5,r:2+Math.random()*2.6,life:.45+Math.random()*.25,snow})}
// 紙の地図を開いて読む（登っている間の表示の Q）
function bdMap(o,r,face){if(typeof DV==='undefined'||!DV.map||S.mode!=='walk')return r;const st=r.st,q=Math.sin(T*1.7)*.6;st.hA=[13,-41+q];st.hB=[-13,-41+q];st.sw=st.sw||[0,0,0,0];st.tilt=(st.tilt||0)+.03*face;o.front='both';o.look=0;o.mouth=null;o.propMid=()=>{const x=(o.tn||0)*3,y=-47+q;G.save();G.translate(x,y);G.strokeStyle=BINK;G.lineWidth=2;for(const s of [-1,1]){G.fillStyle=s<0?'#f0e4bd':'#fbf3d6';G.beginPath();G.moveTo(0,-9);G.lineTo(s*17,-12);G.lineTo(s*17,8);G.lineTo(0,11);G.closePath();G.fill();G.stroke()}G.strokeStyle='#c8512a';G.lineWidth=1.8;G.beginPath();G.moveTo(-13,4);G.lineTo(-6,-1);G.lineTo(2,1);G.lineTo(11,-6);G.stroke();G.restore()};r.key='map';return r}
// 装備が変わったら、つける動きを1回だけ入れる
function bdGear(){const e=S.eq,k=[e.hand,e.feet,e.oxy,e.lamp,e.rain].join();if(BV.eq===null){BV.eq=k;BV.eo=Object.assign({},e);return}if(k===BV.eq)return;const o=BV.eo;BV.eq=k;BV.eo=Object.assign({},e);
  BV.act={k:o.feet!==e.feet?'feet':o.oxy!==e.oxy||o.lamp!==e.lamp?'head':o.rain!==e.rain?'body':'hand',t:T,dur:o.feet!==e.feet?.75:.5}}

/* ---- 山の上の登山者をかく（draw.js の drawChar から） ---- */
let BF=null;   // このこまの姿（汚れを重ねるときに、もう一度使う）
function bdFrame(){const dt=bClamp(T-BV.lastT,0,.1);if(T<BV.lastT)bdNew();BV.lastT=T;bdGear();const b=CH.base,moving=Math.abs(b.velocity.x)>.2||S.mode!=='walk'||S.eat||S.pick||S.dig||T-S.gnd>.2;if(moving||!BV.idle)BV.idle=T;
  const o={dt,arm:S.eq.rain?RAINC:RC.arm,leg:RC.leg,boot:RC.boot,hand:bdSkin(),rain:S.eq.rain,cramp:S.eq.feet==='cramp',oxy:S.eq.oxy,lamp:S.eq.lamp,sweat:0};
  if(T%3.7<.12||(T+1.3)%5.3<.1)o.blink=1;
  const r=bdPose(o);if(b.velocity.y>.5)BV.vy=b.velocity.y;
  if(typeof SNOWS!=='undefined'&&SNOWS.wipe&&S.mode==='walk'){const u=SNOWS.wipe.t;r.st.hA=[2+Math.sin(u*12)*13,-80];o.front='A'}   // 雪をぬぐう
  for(const k of ['front'])if(o[k]==='A'||o[k]==='B')o[k]=(o[k]==='A')===(r.d>0)?'r':'l';
  // 顔の向き：進む向きへ少し回す。ふり向くときは、いちど正面を通る
  let want=(r.turn||0)*(r.d||1);if(o.look)want=o.look*2*(r.d||1);BV.tn+=bClamp(want-BV.tn,-dt*16,dt*16);if(r.cut)BV.tn=want;
  let P=bdSolve(r.st);
  if(r.key!==BV.key){BV.P0=r.cut||(BV.P&&BV.P.back!==P.back)?null:BV.P;BV.t0=T;BV.key=r.key;BV.dur=r.fast?.09:.16}
  if(BV.P0){const u=(T-BV.t0)/BV.dur;if(u>=1)BV.P0=null;else P=bdMix(BV.P0,P,bEase(u))}
  BV.P=P;
  // 手に持つ道具
  const it=S.eq.hand,s=r.d>0?'r':'l';
  if(o.eat!=null){o.propS='l';const n=Math.min(3,Math.floor(o.eat*3+.15));o.prop=Q=>BGEAR.bar(Q.Al[2],Q.Al[3],1,n)}
  else if(it&&S.mode==='walk'&&!S.pick&&!S.dig&&!S.cheer){const sd=it==='pole'||o.front!==s?s:(s==='r'?'l':'r');o.propS=sd;const an=r.st.slope||0;
    o.prop=Q=>{const k=Q['A'+sd];if(it==='pole')BGEAR.pole(k[2],k[3],r.d,bClamp(k[2]*an,-7,7)+(T-S.gnd<.13?0:-8),(BV.key==='walk'?-r.d*.12:0));else if(it==='axe')BGEAR.axe(k[2],k[3],r.d,o.axeDig?-1.9:BV.key.startsWith('walk')||BV.key.startsWith('run')?.5:.2);else BGEAR.rope(k[2],k[3],r.d)}}
  if(o.pickU>.4&&o.pickU<.95&&typeof lostIcon==='function'){const L=S.pick.L;o.propS=s;o.prop=Q=>{const k=Q['A'+s];G.save();G.translate(k[2],k[3]-3);G.scale(1/PS,1/PS);lostIcon(L,0,0);G.restore()}}
  if(o.dizzy)o.over=Q=>{for(let i=0;i<3;i++){const a=T*3.2+i*2.09,x=Q.head[0]+Math.cos(a)*24,y=Q.head[1]-27+Math.sin(a)*6;G.fillStyle='#ffd34a';G.strokeStyle=BINK;G.lineWidth=1.2;G.beginPath();for(let j=0;j<10;j++){const q=j*Math.PI/5-1.57,rr=j%2?2.2:5;G.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr)}G.closePath();G.fill();G.stroke()}};
  BF={P,o,R0:r.R0,tn:Math.round(BV.tn),key:r.key}}
function drawBody(){if(!DIRTK||!BF)bdFrame();const {P,o,R0,tn}=BF;
  if(!DIRTK&&!S.dead&&T-S.gnd<.6&&(S.mode==='walk'||S.mode==='trip'||S.mode==='rest')){const h=T-S.gnd<.13?0:1,b=CH.base.position,p=PL[S.plat],gy=p&&b.x>=X0(p)&&b.x<=X1(p)?surf(p,b.x):b.y+5,k=bClamp(1-(gy-b.y-5)/60,.25,1);if(gy-b.y>-14){G.fillStyle=`rgba(0,0,0,${.24*k})`;G.save();G.translate(b.x,gy+.6);G.rotate(Math.atan(o.sl||0));G.beginPath();G.ellipse(0,0,14*k,2.6*k,h?0:(S.gndAng||0),0,7);G.fill();G.restore()}}
  const sv=NV&&S.warm<45&&!S.dead?Math.sin(T*57)*(45-S.warm)/45*1.1:0;   // 体が冷えると、ふるえる
  G.save();G.translate(R0.x+sv,R0.y);G.rotate(R0.a);G.scale(PS,PS);bdPaint(P,o,P.back?0:tn);G.restore()}
// ほかの画面（出発の準備・結果など）で使う立ち姿。x2＝2Dの絵、(cx,fy)＝足もと、h＝高さ、mode＝'idle'・'walk'・'cheer'・'sit'・'sad'
function bdFigure(x2,cx,fy,h,mode,t,eq){if(!ready())return;const sv=G,sT=T,sD=DIRTK;G=x2;T=t;DIRTK=null;try{const e=eq||{},o={arm:e.rain?RAINC:RC.arm,leg:RC.leg,boot:RC.boot,hand:bdSkin(),rain:e.rain,cramp:e.feet==='cramp',oxy:e.oxy,lamp:e.lamp,blink:t%3.7<.12?1:0};let st,tn=1;
    if(mode==='walk'||mode==='run'){const R=mode==='run'?BRUN:BSTEP,q=Math.sin(t*R.w);st={d:1,sw:[q*R.leg,-q*R.leg,-q*R.arm,-q*R.arm],bob:Math.abs(q)*R.bob,lean:R.lean}}
    else if(mode==='cheer'){const j=Math.abs(Math.sin(t*5));st={d:1,str:1.7,hA:[31,-70-j*9],hB:[-31,-70-j*9],fA:[8,-j*4],fB:[-8,-j*2],bob:j*8,crouch:(1-j)*.2};o.mouth='smile';tn=0}
    else if(mode==='sit'||mode==='sad'){st={d:1,sit:1,lean:mode==='sad'?.2:-.05,fA:[29,-1,-1],fB:[17,0,-1],hA:[19,-24],hB:mode==='sad'?[9,-22]:[-17,-14],headY:Math.sin(t*1.6)+(mode==='sad'?3:0),tilt:mode==='sad'?.12:0};if(mode==='sad')o.blink=1}
    else if(mode==='jump'){const j=Math.max(0,Math.sin(t*3.4));st={d:1,sw:[0,0,0,0],fA:[14,-4-j*20],fB:[-10,-j*13],hA:[26,-50-j*16],hB:[-24,-46-j*12],bob:j*22,lean:.08,crouch:(1-j)*.22};o.mouth=j>.4?'o':0}
    else if(mode==='brace'){const w=Math.sin(t*20)*.5;st={d:1,crouch:.42,lean:.22,fA:[12,0],fB:[-12,0],hA:[14,-75+w],hB:[4,-50+w]};o.front='A';o.blink=1}
    else if(mode==='pick'){const u=(Math.sin(t*2.2)+1)/2;st={d:1,crouch:.55*u,lean:.45*u,fA:[11,0],fB:[-9,0],hA:[27,-34+26*u],hB:[-6,-34]}}
    else if(mode==='climb'){const s=Math.sin(t*5.5);st={f:'B',d:1,hA:[23,-62-9*s],hB:[-23,-62+9*s],fA:[10,-Math.max(0,s)*12,-1],fB:[-10,-Math.max(0,-s)*12,1],tilt:s*.04,bob:Math.abs(Math.cos(t*5.5))*2}}
    else if(mode==='look'){const q=Math.sin(t*1.7);st={f:'B',d:1,hA:[17,-27+q*.5],hB:[-15,-25+q*.5],fA:[8,0,-1],fB:[-8,0,1],bob:Math.max(0,q)*.9,tilt:Math.sin(t*.45)*.05}}
    else{const q=Math.sin(t*2)*.05;st={d:1,sw:[0,0,q,q],bob:Math.max(0,Math.sin(t*2))*.8};tn=mode==='front'?0:1}
    const it=e.hand;if(it&&mode!=='climb'&&mode!=='cheer'){o.propS='r';o.prop=Q=>{const k=Q.Ar;it==='pole'?BGEAR.pole(k[2],k[3],1,0,mode==='walk'?-.12:0):it==='axe'?BGEAR.axe(k[2],k[3],1,.4):BGEAR.rope(k[2],k[3],1)}}
    const P=bdSolve(st);G.save();G.translate(cx,fy);G.scale(h/120,h/120);if(mode!=='climb'){G.fillStyle='rgba(0,0,0,.2)';G.beginPath();G.ellipse(0,1,26,4,0,0,7);G.fill()}bdPaint(P,o,P.back?0:tn);G.restore()}finally{G=sv;T=sT;DIRTK=sD}}
