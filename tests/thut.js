// 山小屋の試し：看板・小屋に入るか・ごほうびの画面を写し（/tmp/hv_*.png）、食料がふえることを確かめる
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await require('./bot.js')(p,1);await p.addInitScript(()=>{window.__holdHut=1});
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.click('[data-i="0"]');
await p.waitForFunction(()=>window.TR&&TR.S&&TR.S.board&&TR.S.board.k==='hut',null,{timeout:120000});await p.screenshot({path:'/tmp/hv_board.png',clip:{x:0,y:0,width:1280,height:720}});
await p.waitForSelector('#hutq',{timeout:60000});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/hv_ask.png',clip:{x:0,y:0,width:1280,height:720}});
await p.click('#hutq');await p.waitForSelector('[data-rw]',{timeout:30000});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/hv_rw.png',clip:{x:0,y:0,width:1280,height:720}});
console.log(await p.evaluate(()=>[TR.S.food,Math.round(TR.S.oxy),!!TR.S.charm]));await p.click('[data-rw="food"]');await p.waitForTimeout(500);console.log(await p.evaluate(()=>[TR.S.state,TR.S.food]),errs);await b.close()})();
