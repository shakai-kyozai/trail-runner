// 登頂スタンプの山の形（src/t5_log.js の STSIL）を、標高の表から作る。山の絵と同じ方角（va）から見た高さの線を、左から41点（0〜z＝0〜35）で取り出す
// 使い方：node tools/world/sil.js   → 山ごとの行を出すので、STSIL に書き写す
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../../engine/');
const src=['wdem.js','wdata.js','world.js'].map(f=>fs.readFileSync(R+f,'utf8')).join('\n').replace(/if\(typeof module[\s\S]*$/,'');
const W=new Function('rng','hashStr',src+';return{WMT,WNX,WNY,wLoad,wXY,wHt}')();
for(const m of W.WMT){const G=W.wLoad(m.k),t=W.wXY(G,m.nodes.top.la,m.nodes.top.lo),az=(m.va||0)*Math.PI/180,ux=Math.cos(az),uy=Math.sin(az),vx=Math.sin(az),vy=-Math.cos(az),low=Math.min(...Object.values(m.nodes).map(n=>n.h));
  const w=Math.min((m.h-low)*2.3,Math.min(W.WNX,W.WNY)*G.cw*.8)/G.cw,a=[];for(let i=0;i<=40;i++){const u=(i/40-.5)*w;let z=-1e9;for(let v=-w*.22;v<=w*.22;v+=.5){const x=t.x+ux*u+vx*v,y=t.y+uy*u+vy*v;if(x>=0&&y>=0&&x<=W.WNX-1&&y<=W.WNY-1)z=Math.max(z,W.wHt(G,x,y))}a.push(z)}
  const lo=Math.min(...a.filter(v=>v>-1e8)),k=35/(m.h-lo);console.log(`${m.k}:'${a.map(v=>Math.max(0,Math.min(35,Math.round((Math.max(v,lo)-lo)*k))).toString(36)).join('')}'`)}
