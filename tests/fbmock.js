// 試し用の Realtime Database のまね（REST と EventSource のうち、ゲームが使う分だけ）
// node tests/fbmock.js 9411  →  http://127.0.0.1:9411
const http=require('http');
let root=null,seq=0;const subs=[];
const parts=p=>p.split('/').filter(Boolean).map(decodeURIComponent);
const get=(ks)=>{let o=root;for(const k of ks){if(!o||typeof o!=='object')return null;o=o[k];if(o===undefined)return null}return o===undefined?null:o};
const clean=v=>{if(Array.isArray(v))return v.map(clean);if(v&&typeof v==='object'){if(v['.sv']==='timestamp')return Date.now();const o={};for(const k in v){const c=clean(v[k]);if(c!==null)o[k]=c}return Object.keys(o).length?o:null}return v};
function set(ks,v){v=clean(v);if(!ks.length){root=v;return}
  if(!root||typeof root!=='object')root={};let o=root;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=='object')o[ks[i]]={};o=o[ks[i]]}
  if(v===null)delete o[ks[ks.length-1]];else o[ks[ks.length-1]]=v}
function notify(ks){if(process.env.DBG)console.error('notify',ks.join('/'),subs.map(s=>s.ks.join('/')));for(const s of subs){const a=s.ks,n=Math.min(a.length,ks.length);let same=true;for(let i=0;i<n;i++)if(a[i]!==ks[i]){same=false;break}if(!same)continue;
  if(ks.length>=a.length)send(s,'put',{path:'/'+ks.slice(a.length).join('/'),data:get(ks)});else send(s,'put',{path:'/',data:get(a)})}}
const send=(s,ev,d)=>s.res.write(`event: ${ev}\ndata: ${JSON.stringify(d)}\n\n`);
const pushId=()=>'-'+Date.now().toString(36).padStart(10,'0')+(seq++).toString(36).padStart(5,'0');
http.createServer((req,res)=>{
  const H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,PUT,POST,PATCH,DELETE,OPTIONS','Access-Control-Allow-Headers':'*'};
  if(req.method==='OPTIONS'){res.writeHead(204,H);return res.end()}
  const u=new URL(req.url,'http://x');const ks=parts(u.pathname.replace(/\.json$/,''));const silent=u.searchParams.get('print')==='silent';
  let body='';req.on('data',c=>body+=c);req.on('end',()=>{
    const done=v=>{if(silent){res.writeHead(204,H);return res.end()}res.writeHead(200,Object.assign({'Content-Type':'application/json'},H));res.end(JSON.stringify(v))};
    if(req.method==='GET'&&/event-stream/.test(req.headers.accept||'')){res.writeHead(200,Object.assign({'Content-Type':'text/event-stream','Cache-Control':'no-cache'},H));
      const s={ks,res};subs.push(s);send(s,'put',{path:'/',data:get(ks)});res.on('close',()=>{const i=subs.indexOf(s);if(i>=0)subs.splice(i,1)});return}
    if(req.method==='GET')return done(get(ks));
    const v=body?JSON.parse(body):null;
    if(req.method==='PUT'){set(ks,v);notify(ks);return done(get(ks))}
    if(req.method==='DELETE'){set(ks,null);notify(ks);return done(null)}
    if(req.method==='POST'){const id=pushId();set([...ks,id],v);notify([...ks,id]);return done({name:id})}
    if(req.method==='PATCH'){for(const k in v){const kk=[...ks,...parts(k)];set(kk,v[k]);notify(kk)}return done(v)}
    res.writeHead(400,H);res.end()})}).listen(+process.argv[2]||9411,'127.0.0.1',()=>console.log('fbmock ready'));
