/* スマホ・タブレット用の画面ボタン。
   ゲームのキー操作（W・A・S・D・スペース・M・Q・F・E・R・G・Z・X・L・C・Y・H・Esc）を、画面のボタンから送る。
   stage.html と america.html の両方で使う。パソコンでは表示しない（?touch=1 を付けると表示して試せる）。 */
(()=>{
  const isTouch=matchMedia('(pointer:coarse)').matches||('ontouchstart' in window)||/[?&]touch=1/.test(location.search);
  if(!isTouch)return;
  document.documentElement.classList.add('touch');
  const css=`
  html.touch,html.touch body{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  #tc{position:fixed;inset:0;pointer-events:none;z-index:5;font-family:"BIZ UDPGothic","BIZ UDPゴシック",sans-serif}
  #tc .b{position:absolute;pointer-events:auto;display:flex;align-items:center;justify-content:center;flex-direction:column;
    background:rgba(16,20,27,.6);border:1px solid rgba(255,255,255,.24);border-radius:18px;color:#f3f5f8;font-weight:700;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
    box-shadow:0 4px 14px rgba(0,0,0,.35);touch-action:none;-webkit-tap-highlight-color:transparent;line-height:1.15;text-align:center}
  #tc .b.on{background:rgba(243,245,248,.95);color:#0d1117;border-color:#fff}
  #tc .b small{font-size:11px;font-weight:400;opacity:.8}
  #tc .big{width:clamp(64px,17vmin,96px);height:clamp(64px,17vmin,96px);font-size:clamp(20px,5.5vmin,30px)}
  #tc .mid{width:clamp(54px,13vmin,76px);height:clamp(46px,11vmin,62px);font-size:clamp(12px,3.2vmin,15px)}
  #tc .sm{width:clamp(50px,12vmin,66px);height:clamp(34px,8.5vmin,46px);font-size:clamp(11px,3vmin,14px);border-radius:12px}
  #tcL{left:calc(14px + env(safe-area-inset-left,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px))}
  #tcR{right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px))}
  #tcL,#tcR,#tcTool{position:absolute;pointer-events:none}
  #tcL .b,#tcR .b,#tcTool .b{position:relative;display:inline-flex;margin:5px}
  #tcTool{right:calc(8px + env(safe-area-inset-right,0px));top:calc(clamp(56px,14vh,80px) + env(safe-area-inset-top,0px));display:grid;grid-template-columns:repeat(3,auto);justify-items:end}
  #tcTool .b.sm{width:clamp(48px,11vmin,62px);height:clamp(30px,7.6vmin,40px);font-size:clamp(10px,2.7vmin,13px)}
  #tcTool .b{margin:3px}
  #tcRot{position:fixed;left:0;right:0;top:calc(10px + env(safe-area-inset-top,0px));text-align:center;pointer-events:none;z-index:6}
  #tcRot span{display:inline-block;background:rgba(45,52,54,.82);color:#fff;border-radius:999px;padding:.35em 1em;font-size:13px}
  @media (orientation:landscape){#tcRot{display:none}}
  html.touch #paperWrap{overflow:auto;align-items:center;justify-content:center}
  html.touch #paper.zoom{max-width:none;max-height:none;width:220vw;transform:none}
  html.touch .card{padding:1em 1.1em;width:calc(100% - 1.6em);margin:.6em}
  html.touch .card h1{font-size:1.3em}
  html.touch .card{font-size:14px}
  @media (max-height:500px){html.touch .card p{line-height:1.55;margin:.3em 0}}
  html.touch .job{flex-wrap:wrap}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const ui=document.createElement('div');ui.id='tc';ui.hidden=true;
  ui.innerHTML=`
   <div id="tcL"><div class="b big" data-hold="KeyA">◀</div><div class="b big" data-hold="KeyD">▶</div></div>
   <div id="tcR"><div class="b mid" data-hold="Space">ブレーキ</div><div class="b mid" data-hold="KeyS">バック</div><div class="b big" data-hold="KeyW">アクセル</div></div>
   <div id="tcTool">
     <div class="b sm" data-tap="KeyM" data-map="1">地図</div>
     <div class="b sm" data-tap="Escape">メニュー</div>
     <div class="b sm" data-tap="KeyQ" data-opt="winch">ウィンチ</div>
     <div class="b sm" data-hold="KeyF" data-opt="winch">巻く</div>
     <div class="b sm" data-tap="KeyE">乗りかえ</div>
     <div class="b sm" data-tap="KeyC">車を<br>切りかえ</div>
     <div class="b sm" data-tap="KeyV">視点</div>
     <div class="b sm" data-tap="KeyZ">カメラ</div>
     <div class="b sm" data-tap="KeyR">道にもどる</div>
     <div class="b sm" data-tap="KeyX">ロー<br>ハイ</div>
     <div class="b sm" data-tap="KeyL">デフ<br>ロック</div>
     <div class="b sm" data-tap="KeyY">給油</div>
     <div class="b sm" data-tap="KeyH">ライト</div>
     <div class="b sm" data-tap="KeyG" data-opt="repair">整備</div>
     <div class="b sm" data-tap="KeyT" data-opt="fix">荷物を固定</div>
   </div>
   <div id="tcRot"><span>横向きにすると遊びやすくなります</span></div>`;
  const send=(code,type)=>dispatchEvent(new KeyboardEvent(type,{code,key:code,bubbles:true}));
  for(const b of ui.querySelectorAll('.b')){
    const hold=b.dataset.hold,tap=b.dataset.tap;let pid=null;
    const down=e=>{e.preventDefault();if(pid!==null)return;pid=e.pointerId;try{b.setPointerCapture(pid)}catch(_){}b.classList.add('on');if(hold)send(hold,'keydown');else{send(tap,'keydown');send(tap,'keyup')}if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}};
    const up=e=>{if(e.pointerId!==pid)return;pid=null;b.classList.remove('on');if(hold)send(hold,'keyup')};b._release=()=>{if(pid===null)return;pid=null;b.classList.remove('on');if(hold)send(hold,'keyup')};
    b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
    b.addEventListener('contextmenu',e=>e.preventDefault());
  }
  const add=()=>{document.body.appendChild(ui);
    /* 紙の地図：タップで拡大・縮小（拡大中は指でずらして見る） */
    const pw=document.getElementById('paper');if(pw)pw.addEventListener('click',()=>pw.classList.toggle('zoom'));
    /* ブラウザの拡大や引っぱって更新を止める */
    document.addEventListener('gesturestart',e=>e.preventDefault());
    document.addEventListener('touchmove',e=>{if(!e.target.closest('.card,#paperWrap'))e.preventDefault()},{passive:false});
  };
  if(document.body)add();else addEventListener('DOMContentLoaded',add);
  /* ゲームの状態に合わせて、出すボタンを変える */
  setInterval(()=>{const T=window.TT;const m=T&&T.mode;const play=m==='play',map=m==='map';ui.hidden=!(play||map);if(ui.hidden||map){for(const b of ui.querySelectorAll('.b'))if(b._release&&!b.dataset.map)b._release()}if(ui.hidden)return;
    for(const b of ui.querySelectorAll('.b')){let show=play||(map&&b.dataset.map);if(show&&b.dataset.opt==='winch')show=!!(T&&T.winchOK);if(show&&b.dataset.opt==='repair')show=!!(T&&T.canRepair);if(show&&b.dataset.opt==='fix')show=!!(T&&T.cargoLoose);b.style.display=show?'':'none'}},200);
})();
