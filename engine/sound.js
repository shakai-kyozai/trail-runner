/* ===== 音 =====
   assets/snd/ の mp3 を Web Audio で鳴らす。環境音（風・雨・吹雪・足音・呼吸）は、ようすに合わせて大きさを変えながらくり返す。
   音は、最初に画面を押した（キーを押した）あとに鳴りはじめる（ブラウザの決まり）。M キーで、音のあり・なしを切りかえる。 */
const SNDLIST={wind:['wind_1','wind_2','wind_3','wind_4'],rain:['rain_1'],blizzard:['blizzard_1'],breath:['breath_1','breath_2'],step:['step_1'],cramp:['cramp_1'],
  climb:['climb_1','climb_2','climb_3','climb_4'],rope:['rope_1','rope_2','rope_3'],axe:['axe_1'],rockfall:['rockfall_1'],avalanche:['avalanche_1'],slide:['slide_1'],scream:['scream_1']};
// 大きさ（0〜1）。先生が変えるときは、ここの数だけを変える
const SNDVOL={master:.8,wind:.55,rain:.45,blizzard:.6,breath:.3,step:.35,cramp:.4,climb:.5,rope:.5,axe:.7,rockfall:.8,avalanche:.85,slide:.7,scream:.6};
const SND={on:true,ctx:null,out:null,buf:{},loops:{},pick:{}};window.__snd=SND;   // 試験で読む
try{SND.on=localStorage.getItem('trailSound')!=='0'}catch(e){}
function sndBase(){return window.__yamaSndBase||(window.__yamaBase?window.__yamaBase+'assets/snd/':null)}
function sndInit(){if(SND.ctx){if(SND.ctx.state==='suspended')SND.ctx.resume().catch(()=>{});return}const base=sndBase();if(!base)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{SND.ctx=new AC()}catch(e){return}
  SND.out=SND.ctx.createGain();SND.out.gain.value=SND.on?SNDVOL.master:0;SND.out.connect(SND.ctx.destination);
  for(const k in SNDLIST)for(const n of SNDLIST[k])fetch(base+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(a=>SND.ctx.decodeAudioData(a)).then(b=>{SND.buf[n]=b}).catch(()=>{})}
function sndToggle(){SND.on=!SND.on;try{localStorage.setItem('trailSound',SND.on?'1':'0')}catch(e){}if(SND.out)SND.out.gain.setTargetAtTime(SND.on?SNDVOL.master:0,SND.ctx.currentTime,.05);
  if(typeof toast==='function')toast(SND.on?'音を出します（M で切りかえ）。':'音を消しました（M で切りかえ）。',1.6);sndInit()}
function sndBuf(kind,i){const L=(SNDLIST[kind]||[]).filter(n=>SND.buf[n]);if(!L.length)return null;return SND.buf[L[(i==null?Math.floor(Math.random()*L.length):i)%L.length]]}
// 1回だけ鳴らす
function sndPlay(kind,vol,rate){if(!SND.ctx||!SND.on)return;const b=sndBuf(kind);if(!b)return;const s=SND.ctx.createBufferSource(),g=SND.ctx.createGain();
  s.buffer=b;s.playbackRate.value=rate||(.94+Math.random()*.12);g.gain.value=(SNDVOL[kind]||.5)*(vol==null?1:vol);s.connect(g);g.connect(SND.out);s.start()}
// くり返す音の大きさを決める（0 で止まっていく）
function sndLoop(kind,vol,rate){if(!SND.ctx)return;let L=SND.loops[kind];const t=SND.ctx.currentTime,v=(SNDVOL[kind]||.5)*Math.max(0,vol);
  if(!L){if(v<.002)return;const b=sndBuf(kind,SND.pick[kind]);if(!b)return;const s=SND.ctx.createBufferSource(),g=SND.ctx.createGain();s.buffer=b;s.loop=true;
    s.loopStart=.03;s.loopEnd=b.duration-.03;g.gain.value=0;s.connect(g);g.connect(SND.out);s.start(0,Math.random()*b.duration*.8);L=SND.loops[kind]={s,g,off:0}}
  L.g.gain.setTargetAtTime(v,t,.25);if(rate)L.s.playbackRate.setTargetAtTime(rate,t,.1);
  if(v<.002){L.off+=1;if(L.off>120){try{L.s.stop()}catch(e){}delete SND.loops[kind]}}else L.off=0}
function sndStopAll(){for(const k in SND.loops){const L=SND.loops[k];try{L.g.gain.setTargetAtTime(0,SND.ctx.currentTime,.3);L.s.stop(SND.ctx.currentTime+1.2)}catch(e){}delete SND.loops[k]}}
// 山を登りはじめるときに、くり返す音（風など）の種類を選びなおす
function sndNewClimb(){sndStopAll();for(const k in SNDLIST)SND.pick[k]=Math.floor(Math.random()*SNDLIST[k].length)}
// 音のファイルがない音は、その場で作って鳴らす：thunder 雷・buzz 静電気・hammer 支点を打つ・whump 雪が動く・crack 石がはがれる・tick 時計・paper 紙をめくる・stamp はんこ・shutter カメラのシャッター・tap ボタン・go 主のボタン（カラビナをかける）・ok 正解・ng まちがい・top 山頂
let SNOISE=null;
function sndSyn(k,vol){if(!SND.ctx||!SND.on)return;const c=SND.ctx,t=c.currentTime,v=vol==null?1:vol;if(!SNOISE){SNOISE=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=SNOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const nz=(at,len,type,f0,f1,g0,q)=>{const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=SNOISE;f.type=type;f.Q.value=q||.8;f.frequency.setValueAtTime(f0,t+at);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+at+len);g.gain.setValueAtTime(.0001,t+at);g.gain.exponentialRampToValueAtTime(Math.max(.0002,g0*v),t+at+Math.min(.03,len*.2));g.gain.exponentialRampToValueAtTime(.0001,t+at+len);s.connect(f);f.connect(g);g.connect(SND.out);s.start(t+at,Math.random());s.stop(t+at+len+.05)},
    os=(at,len,type,f0,f1,g0)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t+at);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+at+len);g.gain.setValueAtTime(g0*v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+len);o.connect(g);g.connect(SND.out);o.start(t+at);o.stop(t+at+len+.05)};
  if(k==='thunder'){nz(0,.18,'highpass',1800,700,.5);nz(.02,2.6,'lowpass',420,70,1.3);nz(.5,1.4,'lowpass',240,60,.8);nz(1.1,1.7,'lowpass',210,60,.9);nz(2,1.9,'lowpass',170,50,.7)}
  else if(k==='buzz'){for(let i=0;i<5;i++)nz(i*.07,.05,'bandpass',3400+Math.random()*1800,2600,.95,6)}
  else if(k==='hammer'){os(0,.22,'triangle',2350,2100,.22);os(0,.1,'square',3900,3300,.05);nz(0,.05,'highpass',2500,1800,.2)}
  else if(k==='whump'){os(0,.55,'sine',96,34,.9);nz(0,.5,'lowpass',260,60,.7)}
  else if(k==='crack'){for(const d of [0,.09,.21,.34])nz(d,.06,'bandpass',900+Math.random()*900,500,.85,2)}
  else if(k==='tick'){os(0,.03,'square',2600,1900,.09)}
  else if(k==='paper'){nz(0,.16,'highpass',2200,4200,.16);nz(.13,.2,'bandpass',3000,1700,.12,1)}
  else if(k==='stamp'){os(0,.12,'sine',150,60,.7);nz(0,.09,'lowpass',900,200,.5)}
  else if(k==='shutter'){nz(0,.03,'bandpass',4200,2600,.5,2);os(0,.03,'square',900,300,.12);nz(.09,.05,'bandpass',3000,1500,.45,2);os(.09,.04,'square',600,200,.1)}
  else if(k==='tap'){os(0,.05,'triangle',540,250,.13);nz(0,.025,'bandpass',2100,1200,.12,1.2)}
  else if(k==='go'){os(0,.07,'triangle',390,170,.17);nz(0,.03,'bandpass',1700,900,.13,1.2);os(.08,.1,'triangle',2050,1860,.05);nz(.08,.03,'highpass',3200,2600,.07)}
  else if(k==='ok'){os(0,.22,'sine',784,784,.17);os(.11,.42,'sine',1175,1175,.17);os(.11,.3,'triangle',2350,2350,.02)}
  else if(k==='ng'){os(0,.26,'sine',190,128,.36);nz(0,.12,'lowpass',520,160,.26)}
  else if(k==='top'){const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(1500,t+.9);f.frequency.linearRampToValueAtTime(600,t+3.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.15*v,t+.5);g.gain.setValueAtTime(.15*v,t+1.5);g.gain.exponentialRampToValueAtTime(.0001,t+3.8);f.connect(g);g.connect(SND.out);
    for(const [h,at] of [[130.8,0],[196,.06],[261.6,.12],[329.6,.34],[392,.56],[523.3,.8]])for(const d of [-4,4]){const o=c.createOscillator(),e=c.createGain();o.type='triangle';o.frequency.value=h;o.detune.value=d;e.gain.setValueAtTime(.0001,t+at);e.gain.linearRampToValueAtTime(.3,t+at+.25);o.connect(e);e.connect(f);o.start(t+at);o.stop(t+3.9)}}}
// 1こまごとに、ようすに合わせて環境音の大きさを変える
function sndTick(){if(!SND.ctx)return;if(!S||!C){for(const k in SND.loops)sndLoop(k,0);return}
  const play=!S.dead&&S.state!=='done',calm=S.state&&S.state!=='run'&&S.state!=='fall'?.45:1,b=CH&&CH.base;
  const hi=b?Math.max(0,Math.min(1,-b.position.y/C.H)):0,wv=Math.abs(WIND.v||0);
  sndLoop('wind',play?Math.min(1,(LV.wind||0)*(.35+.65*wv)+(S.burst?.35:0))*(.6+.4*hi)*calm:0);
  sndLoop('rain',play&&LV.rain?LV.rain*calm:0);
  sndLoop('blizzard',play&&LV.blizzard?(.4+.6*hi)*calm:0);
  sndLoop('breath',play&&S.eq&&S.eq.oxy?calm:0);
  const walk=play&&S.state==='run'&&S.mode==='walk'&&b&&T-S.gnd<.15&&Math.abs(b.velocity.x)>.35,sp=b?Math.min(1.5,Math.max(.7,Math.abs(b.velocity.x)/2.1)):1;
  const cr=S.eq&&S.eq.feet==='cramp';sndLoop('step',walk&&!cr?1:0,sp);sndLoop('cramp',walk&&cr?1:0,sp)}
