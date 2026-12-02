// 出発の準備と練習の山の試し：準備の画面（レベル・予報・持ち物）を写し、練習の山を自動で登って、やることがそろうかを見る
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.screenshot({path:'/tmp/pr_select.png',clip:{x:0,y:100,width:1280,height:720}});
await p.click('[data-i="0"]');await p.waitForSelector('#nopr');await p.screenshot({path:'/tmp/pr_ask.png',clip:{x:0,y:100,width:1280,height:720}});
await p.click('#nopr');await p.waitForSelector('#pgo');await p.click('[data-lv="5"]');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/pr_prep.png',clip:{x:0,y:100,width:1280,height:720}});
const w=await p.evaluate(()=>[...document.querySelectorAll('[data-need]')].map(e=>e.dataset.need).join(','));console.log('needs lv5:',w);
await p.click('#bk');await p.waitForSelector('#prac');if(process.env.QUICK){await b.close();return}
await require('./bot.js')(p,1);await p.reload();await p.waitForSelector('#prac');await p.click('#prac');
await p.waitForFunction(()=>window.TR&&TR.S&&TR.S.practice,null,{timeout:20000});await p.waitForTimeout(12000);await p.screenshot({path:'/tmp/pr_prac.png',clip:{x:0,y:100,width:1280,height:720}});
await p.waitForSelector('#again',{timeout:300000}).catch(()=>{});
console.log('practice done:',await p.evaluate(()=>document.querySelector('.card')&&document.querySelector('.card').innerText.replace(/\s+/g,' ').slice(0,200)),errs);await b.close()})();
