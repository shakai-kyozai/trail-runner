// みんなで登るの試し。Firebase のまね（fbmock.js）を立て、人数分の画面で同じ部屋に入り、山頂か滑落まで進める。人数は環境変数 N（2〜4。はじめは3）、窓の大きさは VP（幅x高さ）
const ROOT=require('path').resolve(__dirname,'..')+'/';
const {chromium}=require('playwright');const {spawn}=require('child_process');
const PORT=9400+Math.floor(Math.random()*90),FBU='http://127.0.0.1:'+PORT;
(async()=>{const srv=spawn('node',[__dirname+'/fbmock.js',String(PORT)]);await new Promise(r=>srv.stdout.once('data',r));
const b=await chromium.launch();const errs=[];
const N=Math.max(2,Math.min(4,+process.env.N||3));
const who=[{uid:'a',acc:1,help:'rope'},{uid:'b',acc:1,help:'time'},{uid:'c',acc:0,delay:4500,help:'cut'},{uid:'d',acc:1,delay:1500,help:'rope'}].slice(0,N);
const pages=[],VP=(process.env.VP||'1280x900').split('x').map(Number);
for(const w of who){const p=await b.newPage({viewport:{width:VP[0],height:VP[1]}});p.on('pageerror',e=>errs.push(w.uid+': '+e.message));
  await p.route('**/matter-js@0.19.0/**',r=>r.fulfill({path:ROOT+'lib/matter.min.js',contentType:'application/javascript'}));
  await p.route('**/simplex-noise@2.4.0/**',r=>r.fulfill({path:ROOT+'lib/simplex-noise.js',contentType:'application/javascript'}));
  await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  await require('./bot.js')(p,w.acc);
  // 部屋を作る人（A）の作戦：環境変数 PLAN＝山,月(0〜11),日(0〜2),出発の時刻（はじめは高尾山・11月・1日目・7時）
  {const [k,mon,day,st]=(process.env.PLAN||'takao,10,0,7').split(',');await p.addInitScript(o=>{window.__plan=o},{k,mon:+mon,day:+day,st:+st})}
  await p.addInitScript(w=>{window.__ansDelay=w.delay||300;setInterval(()=>{const h=document.querySelector(`#vsh [data-h="${w.help}"]`);if(h)setTimeout(()=>h.click(),1200)},1300)},w);
  await p.goto('file://'+ROOT+'t.html#fb='+encodeURIComponent(FBU)+'&uid='+w.uid);pages.push(p)}
const [A,B,Cc]=pages,last=pages[N-1];
await A.waitForSelector('[data-v]');await A.click('[data-v="0"]');await A.waitForSelector('#mkr');await A.click('#mkr');await A.waitForSelector('#go',{timeout:60000});
for(const p of pages.slice(1)){await p.waitForSelector('[data-v]');await p.click('[data-v="0"]');await p.waitForSelector('[data-r]');if(p===B)await p.screenshot({path:'/tmp/vs_lobby.png'});await p.click('[data-r]');await p.waitForSelector('#lv')}
await A.waitForSelector('#go:not([disabled])');await A.waitForTimeout(800);await A.screenshot({path:'/tmp/vs_room.png'});const roomTxt=await A.evaluate(()=>document.querySelector('#ui').innerText);await A.click('#go');
await Promise.all(pages.map(p=>p.waitForFunction(()=>window.TR&&TR.S&&TR.S.state==='run',null,{timeout:20000})));
const seeds=await Promise.all(pages.map(p=>p.evaluate(()=>TR.C.seed)));const lens=await Promise.all(pages.map(p=>p.evaluate(()=>TR.C.legs.length+':'+TR.C.plats.length+':'+TR.C.walls.length)));
let res=[];for(let k=0;k<1400;k++){await A.waitForTimeout(250);res=await Promise.all(pages.map(p=>p.evaluate(()=>window.__last||null)));if(res.every(Boolean))break;
  if(k===40)await A.screenshot({path:'/tmp/vs_a.png'});if(k===41)await last.screenshot({path:'/tmp/vs_c.png'});if(!global.hs&&Cc&&await B.$('#vsh:not([hidden]) [data-u="c"]')){global.hs=1;await B.screenshot({path:'/tmp/vs_help.png'})}}
const out=res.map((r,i)=>r&&{u:who[i].uid,mode:r.r.mode,players:r.r.players,place:r.r.place,sum:r.r.summit,by:r.r.fellBy,helped:r.r.helped,rescuedBy:r.r.rescuedBy,room:r.r.roomId,ans:r.r.answered,c:r.r.correct});
await A.screenshot({path:'/tmp/vs_res.png'});const tab=await A.evaluate(()=>{const e=document.querySelector('#vsres');return e?e.innerText.replace(/\s+/g,' '):''});
for(const p of pages){const a=await p.$('#again');if(a)await a.click()}
await A.waitForTimeout(800);const left=await (await fetch(FBU+'/trail.json')).json();
console.log(roomTxt.replace(/\s+/g,' ').slice(0,160));console.log('same course:',lens.join(' / '),seeds.join(' '));console.log(JSON.stringify(out));console.log('result table:',tab);
console.log('left in db:',JSON.stringify(left));console.log('errors:',errs.slice(0,5));
await b.close();srv.kill()})();
