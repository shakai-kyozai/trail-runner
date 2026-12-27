// 試しの自動プレイ（tg3.js と tvs.js で使う）。山道を進み、問題に答え、滑落したら標識を立てる
module.exports=async function addBot(p,acc){
await p.addInitScript(()=>{try{localStorage.setItem('tr_opt',JSON.stringify({q:'low',shake:0,flash:0,aq:1}))}catch(e){}window.__bopt={hut:1,riv:new URLSearchParams(location.search).get('riv')}});
await p.addInitScript(require('./botcore.js'));
await p.addInitScript(({acc})=>{window.__evlog=[];let bt=0;setInterval(()=>{const Y=window.TR;if(Y&&Y.S&&Y.S.state==='run'&&window.__bot)window.__bot()},16);
 setInterval(()=>{const bs=[...document.querySelectorAll('[data-c]')];if(bs.length&&bs.some(x=>!x.disabled)&&!window.__ans){window.__ans=1;
    setTimeout(()=>{window.__ans=0;const S=TR.S;if(!S||!S.ev)return;window.__evlog.push(S.ev.type);const q=S.ev.q;const c=Math.random()<acc?q.answer:(q.answer+1)%4;const btn=document.querySelector(`[data-c="${c}"]`);if(btn&&!btn.disabled)btn.click()},window.__ansDelay||300)}
    const nb=document.querySelector('#nb');if(nb&&!nb.disabled)nb.click();
    const np=document.querySelector('#nopr');if(np)np.click();
    // 世界の山：山と月をえらび、作戦の机で日・道・出発の時刻をえらぶ（window.__plan＝{k,mon,day,rt,st,sd,rn}。ない物は、はじめに出ているまま。sd・rn＝天気と山道の形の種）
    const Q=s=>document.querySelector(s),W=window.__plan||{};
    if(Q('#wmgo')&&!window.__wm){window.__wm=1;if(W.mon!=null&&Q(`[data-mo="${W.mon}"]`))Q(`[data-mo="${W.mon}"]`).click();if(W.k&&Q(`[data-mt="${W.k}"]`))Q(`[data-mt="${W.k}"]`).click();window.__shot&&window.__shot('world');setTimeout(()=>{const b=Q('#wmgo');if(b)b.click()},500)}
    const go=Q('#plgo');if(go&&!window.__dk){const n=window.__dn=(window.__dn||0)+1;window.__dk=1;const st=[...document.querySelectorAll('[data-st]')].findIndex(b=>b.classList.contains('on')||b.getAttribute('aria-selected')==='true');
      if(W.day!=null&&Q(`[data-dy="${W.day}"]`))Q(`[data-dy="${W.day}"]`).click();if(W.rt&&Q(`[data-rt="${W.rt}"]`))Q(`[data-rt="${W.rt}"]`).click();if(W.st!=null&&Q('[data-dt]'))for(let i=0;i<40;i++){const p=TR.PLN&&TR.PLN.P;if(!p||p.st===W.st)break;Q(`[data-dt="${p.st<W.st?1:-1}"]`).click()}
      {const p=TR.PLN&&TR.PLN.P;if(p){if(W.sd)p.sd=W.sd;if(W.rn)p.rn=W.rn}}window.__shot&&window.__shot('desk'+n);setTimeout(()=>{window.__dk=0;const b=Q('#plgo');if(b)b.click()},400)}
    // 小屋とキャンプ：問題が終わったら、つかれているときは休んでから出発する
    const cg=Q('#hutno');if(cg&&!cg.disabled&&!window.__holdHut&&Q('.camp')&&!Q('#hutq')&&!Q('[data-hc]')&&!Q('[data-rw]')&&!window.__cg){window.__cg=1;const S=TR.S,N=TR.NV,r=Q('[data-cp=rest]'),key=S.t.toFixed(1);window.__shot&&window.__shot('camp');
      const room=N?(N.turn-N.h)-(N.Q.eta-N.h):0;if(r&&!r.disabled&&window.__rk!==key&&(S.stam<60||S.warm<50)&&N&&N.turn-N.h>3){r.click();setTimeout(()=>{window.__rk=TR.S?TR.S.t.toFixed(1):'';window.__cg=0;window.__rest=(window.__rest||0)+1},2200)}else{setTimeout(()=>{window.__cg=0;const b=Q('#hutno');if(b&&!b.disabled)b.click()},350)}}
    // 出発の準備：予報に出た道具を入れ、残りに食料を入れる
    const pg=document.querySelector('#pgo')||document.querySelector('#prdy');
    if(pg&&!window.__prep&&document.querySelector('[data-gear]')){window.__prep=1;const needs=[...document.querySelectorAll('[data-need]')].map(e=>e.dataset.need);
      for(const b of [...document.querySelectorAll('[data-gear].on')]){const k=b.dataset.gear;const c=document.querySelector(`[data-gear="${k}"].on`);if(c)c.click()}
      for(const k of ['rope','oxy','cramp','rain','pole','axe','lamp'])if(needs.includes(k)){const b=document.querySelector(`[data-gear="${k}"]`);if(b&&!b.classList.contains('on')&&!b.disabled)b.click()}
      for(let i=0;i<4;i++){const f=document.querySelector('[data-food="1"]'),n=+((document.querySelector('.fn')||{}).textContent||0);if(f&&!f.disabled&&n<3)f.click()}
      window.__pack=JSON.parse(localStorage.getItem('trailPack')||'null');(document.querySelector('#pgo')||document.querySelector('#prdy')).click()}
    const hq=document.querySelector('#hutq');if(hq&&!hq.disabled&&!window.__holdHut)hq.click();
    const hc=[...document.querySelectorAll('[data-hc]')];if(hc.length&&hc.some(x=>!x.disabled)&&!window.__hans){window.__hans=1;setTimeout(()=>{window.__hans=0;const qt=(document.querySelector('.q')||{}).textContent;const h=(TR.C.huts||[]).find(h=>h.q&&h.q.text===qt);if(!h)return;window.__hut=(window.__hut||0)+1;const c=Math.random()<acc?h.q.answer:(h.q.answer+1)%4;const b=document.querySelector(`[data-hc="${c}"]`);if(b&&!b.disabled)b.click()},400)}
    // 小屋でもらう物：酸素がへっている高い山では酸素、ほかは食料
    const rl=[...document.querySelectorAll('[data-rw]')].filter(b=>!b.disabled),rw=rl.find(b=>b.dataset.rw==='oxy'&&TR.S&&TR.S.oxy<55)||rl[0];if(rw&&!window.__holdHut){window.__rw=(window.__rw||[]).concat(rw.dataset.rw);rw.click()}
    const ho=document.querySelector('#hutok');if(ho&&!ho.disabled)ho.click();
    const ph=document.querySelector('[data-ph]');if(ph&&document.querySelector('#mk')&&document.querySelector('#mk').disabled){ph.click()}
    const mk=document.querySelector('#mk');if(mk&&!mk.disabled)mk.click();},50);},{acc});
};
