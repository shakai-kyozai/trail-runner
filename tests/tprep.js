// 出発の準備と練習の山の試し：世界地図 → 机 → 持ち物の画面を写し（/tmp/pr_*.png）、練習の山を自動で登って、やることがそろうかを見る
// 使い方：node tests/tprep.js　環境変数 QUICK=1（準備の画面だけ）・PLAN=山,月(0〜11),日(0〜2),時刻（はじめは everest,4,0,3）
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:768}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));const shot=n=>p.screenshot({path:`/tmp/pr_${n}.png`});
const [k,mon,day,st]=(process.env.PLAN||'everest,4,0,3').split(',');
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await shot('select');
await p.click('[data-i="0"]');await p.waitForSelector('#nopr');await shot('ask');await p.click('#nopr');
// 世界地図：山をえらび、月をえらんで、机へ進む
await p.waitForSelector(`[data-mt="${k}"]`);await p.click(`[data-mt="${k}"]`);await p.waitForSelector(`[data-mo="${mon}"]`);await p.click(`[data-mo="${mon}"]`);await p.waitForTimeout(400);await shot('world');await p.click('#wmgo');
await p.waitForSelector('#plgo');await p.click(`[data-dy="${day}"]`).catch(()=>{});await p.waitForTimeout(500);await shot('desk');
// 手帳の3つの段（日・道・時刻）を進む
for(let i=0;i<6&&!await p.$('#pgo');i++){if(await p.$('#plgo'))await p.click('#plgo');await p.waitForTimeout(350)}
// 持ち物：足りない物を見て、手帳の行をおして入れる
await p.waitForSelector('#pgo');await p.waitForTimeout(400);await shot('prep');const need=()=>p.evaluate(()=>[...document.querySelectorAll('[data-need]')].map(e=>e.dataset.need+(e.classList.contains('has')?'○':e.classList.contains('warn')?'×':'')).join(','));
console.log('要る道具：',await need());
for(const q of ['#plgo','[data-mt]','#prac']){await p.click('#bk');await p.waitForSelector(q,{timeout:8000})}console.log('もどる：できました',errs);if(process.env.QUICK){await b.close();return}
await require('./bot.js')(p,1);await p.reload();await p.waitForSelector('#prac');await p.click('#prac');
await p.waitForFunction(()=>window.TR&&TR.S&&TR.S.practice,null,{timeout:20000});
// 地図（Q）と腕時計（T）は、自動の手が使わないので、ここで押す
await p.waitForTimeout(900);for(const k of ['KeyQ','KeyQ','KeyT','KeyT']){await p.keyboard.press(k);await p.waitForTimeout(1300)}await p.waitForTimeout(6000);await shot('prac');
await p.waitForSelector('#again',{timeout:300000}).catch(()=>{});
console.log('練習の山：',await p.evaluate(()=>document.querySelector('#ui').innerText.replace(/\s+/g,' ').slice(0,200)),errs);await b.close()})().catch(e=>{console.log('NG',e.message.slice(0,300));process.exit(1)});
