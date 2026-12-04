// 3D版を自動で走らせる。MODE=care（低速・アクセル加減・よける・デフロック・ウインチ）／MODE=rough（高速でふみっぱなし）
const {open}=require('./t3d.js');
(async()=>{const {b,p,errs}=await open();const SMALL=process.env.SMALL!=='0';if(SMALL)await p.setViewportSize({width:640,height:360});await p.evaluate(l=>{window.LIMIT=l;window.MAXSTEP=+(window.__ms||12)},+(process.env.LIMIT||150000));const mode=process.env.MODE||'care';if(process.env.TRACE)await p.evaluate(()=>window.TRACE=1);
if(process.env.VEH)await p.evaluate(k=>TT.setVeh(k),process.env.VEH);if(process.env.SEED)await p.evaluate(s=>{window.SEED=s},process.env.SEED);if(process.env.DF)await p.evaluate(d=>{window.DF=d},+process.env.DF);await p.evaluate(()=>{window.NOQUIZ=1});
for(const lv of (process.env.LVS||'1,2,3,4,5').split(',').map(x=>isNaN(+x)?x:+x)){await p.evaluate(([lv,mode])=>{TT.lv=lv;if(window.DF)TT.df=window.DF;TT.seed=window.SEED||'a1';return TT.reset().then(()=>{if(mode==='rough')TT.gearT()})},[lv,mode]);
 const r=await p.evaluate(async mode=>{const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const t0=performance.now(),log=[];let stuck=0,maxRoll=0,lastX=0,lastT=0,ev=[];
  while(performance.now()-t0<(window.LIMIT||150000)){await new Promise(r=>setTimeout(r,40));const S=TT.S,c=TT.chassis.position,C=TT.C;if(S.done)break;
   maxRoll=Math.max(maxRoll,Math.abs(S.roll));if(window.TRACE&&S.t-(window._lt||0)>(window.TRACE_DT||1)){window._lt=S.t;log.push([Math.round(c.x),'d'+TT.road(c.x,c.z).d.toFixed(1),Math.round(S.roll*57),S.v.toFixed(1),S.gear[0],(S.steer).toFixed(2),S.surf.map(s=>s[0]).join(''),'sp'+S.spin.join(''),'sk'+Math.max(...S.sink).toFixed(2),'r'+Math.round(S.rpm),'p'+S.pedal.toFixed(1),C.feats.filter(f=>f.a<c.x+6&&f.b>c.x-4).map(f=>f.t+f.sd).join('/')].join(' '))}
   if(S.dead){if(S.hard||stuck>=4){ev.push(S.msg.slice(0,14)+'@'+Math.round(c.x));break}stuck++;ev.push(S.msg.slice(0,14)+'@'+Math.round(c.x));TT.winchFront();window._wt=S.t;if(!TT.winch){break}continue}
   // 進めないときは、少し下がってから、横にずらした位置で、もう一度ためす（ふつうの運転のしかた）
   if(S.t<(window._rv||0)){TT.key.up=0;TT.key.down=1;TT.key.left=TT.key.right=0;continue}
   if(c.x>C.hut-6){TT.key.up=0;TT.key.down=S.v>.5?1:0;TT.key.left=TT.key.right=0;continue}
   if(mode==='rough'){TT.key.up=1;const rd=TT.road(c.x,c.z),yr=S.yaw+rd.th,dy=clamp(rd.d*.22,-.2,.2);TT.key.left=yr<dy-.03?1:0;TT.key.right=yr>dy+.03?1:0;continue}
   // 先の地形を見て、通る位置を決める
   let tz=0,hl=0,hr=0;for(const f of C.feats){if(f.a>c.x+14||f.b<c.x-2)continue;if(f.sd==='L')hl=1;if(f.sd==='R')hr=1}tz=hl&&!hr?1:hr&&!hl?-1:0;
   // 橋・せまい道の手前と上では、まん中を通る。道のはしから車がはみ出さないようにする
   const rd=TT.road(c.x,c.z),tight=C.bridges.some(z=>c.x>z.a-12&&c.x<z.b+3)||C.narrows.some(z=>c.x>z.a-18&&c.x<z.b+3)||C.forks.some(B=>Math.abs(c.x-B.xa)<22||Math.abs(c.x-B.xb)<22);if(tight)tz=0;
   // 片側だけに障害物があるときは、反対側いっぱいに寄せる（車体が障害物にかからないように）
   {const lim=Math.max(0,rd.hw-TT.vw/2-.35);tz=tz>0?lim:tz<0?-lim:0;if(!tight&&S.t<(window._ofT||0))tz=clamp(tz+window._of,-lim,lim)}
   const yr=S.yaw+rd.th,dy=clamp((rd.d-tz)*(tight?.35:.22),-.2,.2);TT.key.left=yr<dy-.03?1:0;TT.key.right=yr>dy+.03?1:0;
   const hard=S.surf.some(s=>s==='mud'||s==='water')||C.feats.some(f=>(f.t==='mud'||f.t==='river'||f.t==='step')&&f.a<c.x+10&&f.b>c.x-4);
   if((hard||S.v<1.2)&&S.gear==='high')TT.gearT();if(!hard&&S.gear==='low'&&S.v>3.2&&Math.abs(S.roll)<.12)TT.gearT();
   const anyMud=S.surf.some(s=>s==='mud'),sp=S.spin.some(x=>x);if(sp&&(anyMud||Math.abs(S.v)<1)&&!S.lock){TT.lockT();window._lk=S.t}if(S.lock&&!anyMud&&!sp&&S.t-(window._lk||0)>6)TT.lockT();
   const curv=Math.abs(TT.road(c.x+9,TT.zcAt(c.x+9)).th-rd.th)>.22;const logNear=C.feats.some(f=>(f.t==='log'||(f.t==='rock'&&f.h>.2))&&f.a<c.x+9&&f.b>c.x-3);if(logNear&&S.gear==='high')TT.gearT();
   const vt=logNear?1.5:hard?2.2:(tight||curv)?2.6:(S.gear==='high'?4.5:3.6),spinning=S.spin.some(x=>x);TT.key.up=(S.v<vt&&!(spinning&&S.pedal>.5))?1:0;TT.key.down=S.v>vt+(logNear?.6:1.5)?1:0;
   if(TT.winch&&S.v>1.2&&S.t-(window._wt||0)>4)TT.doWinch();
   if(S.t-lastT>12){if(c.x-lastX<3&&!TT.winch){if(!TT.winchFront()){window._rv=S.t+2.5;window._of=window._of>0?-1.3:1.3;window._ofT=S.t+14}window._wt=S.t;ev.push('止まった@'+Math.round(c.x))}lastX=c.x;lastT=S.t}}
  const S=TT.S;return{log:window.TRACE?log.join('\n'):'',lv:TT.S&&TT.C.len,done:S.done,stuck,ev:ev.join(' '),x:Math.round(TT.chassis.position.x),hut:Math.round(TT.C.hut),t:Math.round(S.t),lost:S.lost,maxRoll:Math.round(maxRoll*57),fps:Math.round(TT.fps)}},mode);
 if(r.log){console.log(r.log);delete r.log}console.log(lv,JSON.stringify(r));await p.evaluate(()=>{for(const k in TT.key)TT.key[k]=0});await p.screenshot({path:`/tmp/t3d_${mode}_${lv}.png`,clip:{x:0,y:0,width:SMALL?640:1280,height:SMALL?360:720}})}
console.log(errs.slice(0,5));await b.close()})();
