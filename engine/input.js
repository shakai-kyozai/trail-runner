/* ===== 入力・はじめと終わり ===== */
const KM={ArrowLeft:'L',ArrowRight:'R',ShiftLeft:'S',ShiftRight:'S',ArrowUp:'U',ArrowDown:'D'};
// 音：最初に押したときに鳴らせるようにする。M で、音のあり・なし
addEventListener('pointerdown',()=>sndInit(),true);
addEventListener('keydown',e=>{sndInit();if(e.code==='KeyM'&&!e.repeat&&!(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))){sndToggle();e.preventDefault()}},true);
addEventListener('keydown',e=>{if(!canControl())return;
  if(KM[e.code]){KEY[KM[e.code]]=1;e.preventDefault()}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat&&S.mode==='walk')jumpQ=1}
  if(e.code==='KeyE'&&!e.repeat){e.preventDefault();snowWipe()}
  if(e.code==='KeyI'){if(S.mode==='walk')S.bag=!S.bag;else toast('リュックは、道に立っているときに開けます。',1.8)}
  const d=/^(Digit|Numpad)([1-8])$/.exec(e.code);if(d&&S.bag){useItem(ITEMS[+d[2]-1].k);e.preventDefault()}
  const lm={KeyF:'LH',KeyJ:'RH'}[e.code];if(lm&&!e.repeat&&(S.mode==='climb'||S.mode==='rope'||S.mode==='trav')){e.preventDefault();handPress(lm)}});
addEventListener('keyup',e=>{if(KM[e.code])KEY[KM[e.code]]=0});addEventListener('blur',()=>{KEY.L=KEY.R=KEY.S=KEY.U=KEY.D=0});
document.querySelectorAll('#pad [data-k],.pad [data-k]').forEach(b=>{const k=b.dataset.k;const on=e=>{e.preventDefault();KEY[k]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}},off=()=>{KEY[k]=0;b.classList.remove('on')};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off)});
document.querySelectorAll('[data-t],[data-a]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(!canControl())return;const t=b.dataset.t||{JUMP:'J',BAG:'BAG'}[b.dataset.a];
  if(t==='LH'||t==='RH'){handPress(t);return}if(t==='J'&&S.mode==='walk')jumpQ=1;if(t==='BAG'){if(S.mode==='walk')S.bag=!S.bag;else toast('リュックは、道に立っているときに開けます。',1.8)}}));
function toWorld(e){const r=cv.getBoundingClientRect();return{sx:(e.clientX-r.left)*LW/r.width,sy:(e.clientY-r.top)*LH/r.height,x:(e.clientX-r.left)*LW/r.width/Z+cam.x,y:(e.clientY-r.top)*LH/r.height/Z+cam.y}}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!S){hover=null;return}hover=toWorld(e)});cv.addEventListener('pointerleave',()=>hover=null);
cv.addEventListener('pointerdown',e=>{if(!canControl())return;const p=toWorld(e);
  {const B=SNOWS.btn;if(B&&p.sx>B.x&&p.sx<B.x+B.w&&p.sy>B.y&&p.sy<B.y+B.h){e.preventDefault();snowWipe();return}}
  if(S.bag){const B=BAG,i=Math.floor((p.sy-B.y-44)/B.rh);if(p.sx>B.x&&p.sx<B.x+B.w&&i>=0&&i<ITEMS.length){useItem(ITEMS[i].k);e.preventDefault();return}S.bag=false;return}
  if(S.mode==='rope'){e.preventDefault();handPress(S.rp.last==='LH'?'RH':'LH');return}
  if(S.mode==='trav'){e.preventDefault();handPress(S.tv.last==='LH'?'RH':'LH');return}
  // 深い川の岸：画面の上半分で吊り橋、下半分でロープ。吊り橋の上：上半分で奥の列、下半分で手前の列
  if(S.mode==='walk'&&S.choose){e.preventDefault();if(p.sy<LH/2)chooseBridge(S.choose);else startTrav(S.choose);return}
  if(S.mode==='walk'&&S.brg&&S.plat===S.brg.r.p){e.preventDefault();S.brg.lane=p.sy<LH/2?0:1;return}
  const rad=e.pointerType==='touch'?22:15;let w=S.cl?S.cl.w:null;
  if(!w&&S.mode==='walk'){const pl=PL[S.plat];if(pl.wall&&X1(pl)-CH.base.position.x<70&&!WL[pl.wall].rope)w=WL[pl.wall]}if(!w)return;
  let best=null,bd=rad;for(const h of w.holds){if(h.gone)continue;const d=Math.hypot(h.x-p.x,h.y-p.y);if(d<bd){bd=d;best=h}}if(!best)return;e.preventDefault();
  if(S.mode==='walk'){startWall(w);return}
  if(S.cl.mv){cmd('LH',best);return}const l=pickLimb(best);if(!l){toast(occupied(best)?'その手がかりは、もう使っています。':'そこには届きません。もう片方の手を先に上げます。',2);return}cmd(l,best)});
