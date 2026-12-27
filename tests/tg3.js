const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').split('\n')[1]));
await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
await require('./bot.js')(p,+(process.env.ACC||1));
if(process.env.PLAN){const [k,mon,day,st,rt,sd,rn]=process.env.PLAN.split(',');await p.addInitScript(w=>{window.__plan=w},{k,mon:+mon,day:+day,st:+st,rt,sd,rn})}   // PLAN=山,月,日,時刻[,道,天気の種,形の種]（「作戦」に出た組で、同じ山をもう一度登る）
await p.goto('file://'+ROOT+'t.html');await p.waitForSelector('[data-i]');await p.click(`[data-i="${process.env.MI||0}"]`);
if(process.env.SPEED)await p.evaluate(v=>{window.__speed=v},+process.env.SPEED);   // 早送り（2 くらいまで）
let res=null,k=0,tr=[];for(;k<(+process.env.MAXK||330)&&!res;k++){await p.waitForTimeout(250);res=await p.evaluate(()=>window.__last||null);
  if(process.env.DBG&&k%30==29)console.log('DBG',await p.evaluate(()=>{const S=TR.S;if(!S)return'';const C=TR.C,x=TR.CH.base.position.x,li=C.legs.findIndex(l=>l.p===S.plat),L=C.legs[li],n=C.legs[li+1];return JSON.stringify({m:S.mode,st:S.state,h:S.eq.hand,stam:Math.round(S.stam),food:S.food,plat:S.plat,x:Math.round(x),li,L:L&&[Math.round(L.a),Math.round(L.b)],nx:n&&(n.w?'w'+(TR.WL[n.w].rope?'R':''):'p'),gnd:Math.round((S.t-S.gnd)*100),K:[TR.KEY.L,TR.KEY.R],t:Math.round(S.t),blog:(window.__blog||[]).slice(-4)})}));
  if(k%8==0)tr.push(await p.evaluate(()=>{const S=TR.S;if(!S||!S.mode)return'';return S.state+':'+S.mode+':'+S.plat+':'+Math.round(TR.CH.base.position.x)+':st'+Math.round(S.stam)+':q'+S.qi+':t'+Math.round(S.t)}));
  if(process.env.HUTSHOT){const st=await p.evaluate(()=>TR.S?(TR.S.state+(TR.S.board?':board':'')):'');for(const [key,f] of [['hut','/tmp/hut_ask.png'],['quiz2','/tmp/hut_q.png'],['hutres','/tmp/hut_res.png'],[':board','/tmp/hut_board.png']]){if(!global['s'+key]&&(st===key||st.endsWith(key)||(key==='quiz2'&&await p.$('[data-hc]')))){global['s'+key]=1;await p.screenshot({path:f,clip:{x:0,y:0,width:1280,height:720}})}}}
  if(process.env.SHOT&&k%process.env.SHOT==3)await p.screenshot({path:`m_${k}.png`,clip:{x:0,y:0,width:1280,height:720}});}
if(process.env.TR)console.log(tr.join(' | '));
console.log('作戦',await p.evaluate(()=>{const P=TR.NV&&TR.NV.P;return P?[P.k,P.mon,P.day,P.st,P.rt,P.sd,P.rn].join(' '):''}));
console.log(JSON.stringify(res&&{sum:res.r.summit,by:res.r.fellBy,sec:res.r.seconds,ans:res.r.answered,c:res.r.correct,mark:res.r.mark,err:res.err}),await p.evaluate(()=>window.__evlog.join(',')),'huts',await p.evaluate(()=>[JSON.stringify((TR.C&&TR.C.huts||[]).map(h=>[h.p,Math.round(h.x),Math.round(h.rx),h.done,h.told,!!h.q])),window.__hut||0,(window.__rw||[]).join('/')]),errs.slice(0,3));
await b.close()})();
