const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await require('./bot.js')(p,+(process.env.ACC||1));
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.click(`[data-i="${process.env.MI||0}"]`);
let res=null,k=0,tr=[];for(;k<(+process.env.MAXK||330)&&!res;k++){await p.waitForTimeout(250);res=await p.evaluate(()=>window.__last||null);
  if(k%8==0)tr.push(await p.evaluate(()=>{const S=TR.S;if(!S||!S.mode)return'';return S.state+':'+S.mode+':'+S.plat+':'+Math.round(TR.CH.base.position.x)+':st'+Math.round(S.stam)+':q'+S.qi+':t'+Math.round(S.t)}));
  if(process.env.SHOT&&k%process.env.SHOT==3)await p.screenshot({path:`m_${k}.png`,clip:{x:0,y:0,width:1280,height:720}});}
if(process.env.TR)console.log(tr.join(' | '));
console.log(JSON.stringify(res&&{sum:res.r.summit,by:res.r.fellBy,sec:res.r.seconds,ans:res.r.answered,c:res.r.correct,mark:res.r.mark,err:res.err}),await p.evaluate(()=>window.__evlog.join(',')),errs.slice(0,3));
await b.close()})();
