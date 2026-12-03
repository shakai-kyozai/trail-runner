// 3D版の車のモード（proto/truck3d.html）を開いて、少し走らせて写す
const ROOT=require('path').resolve(__dirname,'..')+'/',NM=process.env.NM||'/home/claude/r3/node_modules/';const {chromium}=require('playwright');
module.exports.open=async function(){const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.route('https://cdn.jsdelivr.net/npm/**',r=>{const u=new URL(r.request().url()).pathname.replace('/npm/','').replace(/@[\d.]+/,'');r.fulfill({path:NM+u,contentType:'application/javascript'})});
 await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await p.route('http://t3d.local/**',r=>{const f=ROOT+decodeURIComponent(new URL(r.request().url()).pathname).slice(1);if(!f.startsWith(ROOT+'proto/')||!require('fs').existsSync(f))return r.fulfill({status:404});r.fulfill({path:f,contentType:f.endsWith('.html')?'text/html':f.endsWith('.json')?'application/json':f.endsWith('.webp')?'image/webp':'model/gltf-binary'})});
 await p.goto('http://t3d.local/proto/truck3d.html');await p.waitForFunction(()=>window.TT&&TT.ready,null,{timeout:60000});if(!process.env.NOPLAY)await p.evaluate(()=>TT.play());await p.keyboard.press('Shift');return {b,p,errs}};
if(require.main===module)(async()=>{const {b,p,errs}=await module.exports.open();
 if(process.env.VEH){await p.evaluate(k=>{TT.SV.owned[k]=true;return TT.setVeh(k)},process.env.VEH)}
 await p.evaluate(()=>{TT.key.up=1});
 for(let k=0;k<6;k++){await p.waitForTimeout(1500);console.log(await p.evaluate(()=>{const S=TT.S,c=TT.chassis.position;return JSON.stringify({t:S.t.toFixed(1),x:c.x.toFixed(1),y:c.y.toFixed(1),z:c.z.toFixed(2),v:S.v.toFixed(2),rpm:Math.round(S.rpm),ped:S.pedal.toFixed(2),bst:S.boost.toFixed(2),spin:S.spin.join(''),surf:S.surf.join(','),roll:(S.roll*57).toFixed(0),fps:TT.fps.toFixed(0),lost:S.lost,msg:S.msg.slice(0,30)})}))}
 await p.screenshot({path:'/tmp/t3d.png',clip:{x:0,y:0,width:1280,height:720}});console.log(errs.slice(0,5));await b.close()})();
