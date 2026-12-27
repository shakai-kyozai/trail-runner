/* ===== 山の世界の物で見せる表示（腕時計・紙の地図・腰の道具・体のまわりの輪など） =====
   wchDraw＝腕時計（作戦の机でも、登っている間でも使う） */
// 腕時計。o＝｛h いまの時刻, sr・ss 日の出・日の入り, a・b＝時刻のはんい（だいだい色の帯）, alt 標高, f 登った割合（0〜1。外の輪）, mk 外の輪の印 [[割合,'hut'|'camp'],…], warn 時間がないとき, strap バンド｝
function wchDraw(x,cx,cy,r,o){const A=h=>((h%12)+12)%12/12*Math.PI*2-Math.PI/2,INK='#17120d';x.save();x.translate(cx,cy);x.scale(r/80,r/80);x.lineJoin='round';x.lineCap='round';x.textBaseline='middle';x.textAlign='center';
  // ケースと、りゅうず
  x.fillStyle='#5b625a';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.roundRect(76,-8,11,16,3);x.fill();x.stroke();x.fillStyle='#3a413b';x.beginPath();x.arc(0,0,79,0,7);x.fill();x.stroke();x.fillStyle='#697066';x.beginPath();x.arc(0,0,74,0,7);x.arc(0,0,60,0,7,true);x.fill();
  // 外の輪：標高（左下から時計回りに、登山口 → 山頂）
  if(o.f!=null){const a0=Math.PI*.75,al=Math.PI*1.5,r1=67;x.lineCap='butt';x.strokeStyle='#22291f';x.lineWidth=10;x.beginPath();x.arc(0,0,r1,a0,a0+al);x.stroke();x.strokeStyle='#f08a3c';x.lineWidth=6.5;if(o.f>.003){x.beginPath();x.arc(0,0,r1,a0,a0+al*Math.min(1,o.f));x.stroke()}
    for(const [f,t] of o.mk||[]){const a=a0+al*f;x.save();x.rotate(a+Math.PI/2);x.translate(0,-r1);x.fillStyle=f<=o.f?'#fff3d6':'#c9cdbb';x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();if(t==='top'){x.moveTo(-6,5);x.lineTo(0,-6);x.lineTo(6,5)}else{x.moveTo(-5,5);x.lineTo(-5,-1);x.lineTo(0,-6);x.lineTo(5,-1);x.lineTo(5,5)}x.closePath();x.fill();x.stroke();x.restore()}
    const a=a0+al*wCl(o.f,0,1);x.save();x.rotate(a+Math.PI/2);x.translate(0,-r1);x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=2;x.beginPath();x.moveTo(0,8);x.lineTo(-6,-7);x.lineTo(6,-7);x.closePath();x.fill();x.stroke();x.restore();x.lineCap='round'}
  // 文字ばん
  x.fillStyle='#171c1b';x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.arc(0,0,60,0,7);x.fill();x.stroke();
  if(o.a!=null){const n=Math.min(11.99,o.b-o.a);x.lineCap='butt';x.strokeStyle='rgba(240,138,60,.85)';x.lineWidth=8;x.beginPath();x.arc(0,0,55,A(o.a),A(o.a)+n/12*Math.PI*2);x.stroke();x.lineCap='round'}
  for(let i=0;i<60;i++){const a=i*Math.PI/30,b=i%5===0;x.strokeStyle=b?'#f4efe0':'rgba(244,239,224,.45)';x.lineWidth=b?2.6:1.1;x.beginPath();x.moveTo(Math.cos(a)*(b?50:53),Math.sin(a)*(b?50:53));x.lineTo(Math.cos(a)*57,Math.sin(a)*57);x.stroke()}
  x.fillStyle='#f4efe0';x.font=UIF(13);for(const i of o.alt!=null?[12,2,10,3,9,4,8]:[12,1,2,3,4,5,6,7,8,9,10,11]){const a=i/6*Math.PI-Math.PI/2;x.fillText(i,Math.cos(a)*41,Math.sin(a)*41+1)}
  // 日の出・日の入りの印
  if(o.ss>o.sr&&o.ss<24)for(const [h,c] of [[o.ss,'#ff9d52'],[o.sr,'#ffd35c']]){if(o.only&&h===o.sr)continue;const a=A(h);x.save();x.translate(Math.cos(a)*56,Math.sin(a)*56);x.rotate(a+Math.PI/2);x.fillStyle=c;x.strokeStyle=INK;x.lineWidth=1.6;x.beginPath();x.arc(0,2,6,Math.PI,0);x.closePath();x.fill();x.stroke();x.restore()}
  // 午前・午後のしるしと、標高
  const h=((o.h%24)+24)%24,nt=o.ss>o.sr?h<o.sr||h>o.ss:o.ss!==24&&o.sr===o.ss;if(o.alt!=null){x.font=UIF(17);x.fillStyle='#fff';x.fillText(altS(o.alt),0,23);x.font=UIF(9.500,0);x.fillStyle='#c9cdbb';x.fillText('m',0,36)}
  x.font=UIF(9.500,0);x.fillStyle='#c9cdbb';x.fillText(h<12?'午前':'午後',0,o.alt!=null?-22:22);
  // 針
  const hd=(a,l,w,c,t)=>{x.strokeStyle=INK;x.lineWidth=w+3.4;x.beginPath();x.moveTo(-Math.cos(a)*(t||6),-Math.sin(a)*(t||6));x.lineTo(Math.cos(a)*l,Math.sin(a)*l);x.stroke();x.strokeStyle=c;x.lineWidth=w;x.stroke()};hd(A(h),29,5.4,o.warn?'#ff8a66':'#f7f2e2');hd((h%1)*Math.PI*2-Math.PI/2,46,3.6,o.warn?'#ff8a66':'#f7f2e2',9);x.fillStyle='#e8792f';x.strokeStyle=INK;x.lineWidth=1.8;x.beginPath();x.arc(0,0,4.6,0,7);x.fill();x.stroke();
  // ガラスの光
  x.fillStyle='rgba(255,255,255,.09)';x.beginPath();x.ellipse(-16,-24,36,20,-.6,0,7);x.fill();if(nt){x.fillStyle='rgba(120,220,170,.08)';x.beginPath();x.arc(0,0,59,0,7);x.fill()}
  x.restore()}
