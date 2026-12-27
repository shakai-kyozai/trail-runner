import json
css=open('src/style.css').read(); mk=open('src/markup.html').read(); js=open('src/main.js').read()
head="""/* トレイルランナー（ソーシャルトレイルの山登りゲーム。「?page=game」で読みこむ。#game の中に画面を作る） */
(function(){
'use strict';
var CSS=%s, MARKUP=%s;
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
if(!document.querySelector('link[href*="BIZ+UDPGothic"]')){var lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap';document.head.appendChild(lk)}
if(!document.querySelector('link[href*="BIZ+UDPMincho"]')){var lm=document.createElement('link');lm.rel='stylesheet';lm.href='https://fonts.googleapis.com/css2?family=BIZ+UDPMincho:wght@400;700&display=swap';document.head.appendChild(lm)}
var host=document.getElementById('game')||document.body;var root=document.createElement('div');root.id='yg';root.innerHTML=MARKUP;host.appendChild(root);
var ld=document.getElementById('gameLoading');if(ld)ld.remove();
try{var cs=document.currentScript&&document.currentScript.src;if(cs&&/^https?:/.test(cs))window.__yamaBase=cs.replace(/[^\/]*$/,'')}catch(e){}
function ldjs(u,has){return new Promise(function(ok){if(has())return ok();var sc=document.createElement('script');sc.src=u;sc.onload=ok;sc.onerror=ok;document.head.appendChild(sc);setTimeout(ok,8000)})}
window.__yamaLibs=Promise.all([ldjs('https://cdn.jsdelivr.net/npm/simplex-noise@2.4.0/simplex-noise.js',function(){return !!window.SimplexNoise}),ldjs('https://cdn.jsdelivr.net/npm/matter-js@0.19.0/build/matter.min.js',function(){return !!window.Matter})]);
})();
(function(){
""" % (json.dumps(css,ensure_ascii=False), json.dumps(mk,ensure_ascii=False))
game=head+js.replace("'use strict';","'use strict';",1)+"\n})();\n"
open('game.js','w').write(game)
import base64
alist=json.load(open("assets/list.json"));aemb={n:"data:image/webp;base64,"+base64.b64encode(open("assets/"+n+".webp","rb").read()).decode() for k in alist for n in alist[k]}
emb={n:"data:image/webp;base64,"+base64.b64encode(open("bg/"+n+".webp","rb").read()).decode() for n in ["sky","far","mid","near","volcano","npfar","npterr","nphigh","npgorge"]}
page="""<title>トレイルランナー 試作</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=BIZ+UDPGothic:wght@400;700&display=swap">
<style>:root{color-scheme:dark}html,body{height:100%%}body{margin:0;background:#1d2a33;color:#fff;font-family:"BIZ UDPGothic","BIZ UDPゴシック",sans-serif;padding-left:max(0px,env(safe-area-inset-left,0px));padding-right:max(0px,env(safe-area-inset-right,0px))}#game{width:100%%;height:100vh}.m{padding:24px;font-size:18px}</style>
<div id="game"></div><p class="m" id="gameLoading">山の入口を開いています…</p>
<script>window.__yamaBG=%s;window.__yamaAssets=%s</script>
<script>
%s
</script>
""" % (json.dumps(emb),json.dumps(aemb),game)
open('page.html','w').write(page)
open('t.html','w').write('<!doctype html><html><head><meta charset="utf-8"></head><body>'+page+'</body></html>')
print(len(game))
