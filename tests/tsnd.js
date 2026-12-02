// 音の試し：assets/snd の mp3 を読みこみ、歩く・風などの環境音がくり返し鳴ることを確かめる（音そのものは聞かない）
const ROOT=require('path').resolve(__dirname,'..')+'/';const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await p.route('http://snd.local/**',r=>{const n=new URL(r.request().url()).pathname.slice(1);const f=ROOT+'assets/snd/'+n;if(!/^[a-z_0-9]+\.mp3$/.test(n)||!fs.existsSync(f))return r.fulfill({status:404});r.fulfill({path:f,contentType:'audio/mpeg',headers:{'Access-Control-Allow-Origin':'*'}})});
await require('./bot.js')(p,1);await p.addInitScript(()=>{window.__yamaSndBase='http://snd.local/'});
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.click('[data-i="'+(process.env.MI||0)+'"]');
const seen={};for(let k=0;k<80;k++){await p.waitForTimeout(250);const s=await p.evaluate(()=>{const S=window.__snd;return{n:Object.keys(S.buf).length,loops:Object.keys(S.loops).filter(k=>S.loops[k].g.gain.value>.01),st:S.ctx&&S.ctx.state}});for(const l of s.loops)seen[l]=1;if(k===79||k===5)console.log(JSON.stringify(s))}
console.log('loops heard:',Object.keys(seen).join(','),errs);await b.close()})();
