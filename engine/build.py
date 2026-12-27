# 物理の試しコースを1つのページにまとめる
import re,json
import os
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);os.chdir(HERE)
src=open(os.path.join(ROOT,'proto/index.html')).read();js=src[src.index('<script>')+8:src.index('</script>')]
def block(start):
    i=js.index(start);j=js.index('{',i);d=0
    for k in range(j,len(js)):
        if js[k]=='{':d+=1
        elif js[k]=='}':
            d-=1
            if d==0:return js[i:k+1]
def line(start):
    i=js.index(start);return js[i:js.index('\n',i)]
bg='\n'.join([line('const lerpC='),block('function ridge('),block('function drawBg(').replace('function drawBg(','function drawBgProc(')])
wx='\n'.join([line('const WP=[]'),block('function drawWeather(')]).replace('P.x','CH.base.position.x').replace('P.y','CH.base.position.y')
rig=json.load(open(os.path.join(ROOT,'data/rig.json')))['samples'][0]['avatarRig']
rigjs='const RIGDATA='+json.dumps({'front':rig['front'],'back':rig['back'],'pivot':rig['pivot'],'pivotBack':rig['pivotBack']},ensure_ascii=False).replace('</','<\\/')+';'
import re as _re
fix=lambda s:_re.sub(r'\bVH\b','LH',_re.sub(r'\bVW\b','LW',s)).replace('g.setTransform(1,0,0,1,0,0)','g.setTransform(KS,0,0,KS,0,0)')
draw=open('draw.js').read().replace('//@@BG@@',fix(bg)).replace('//@@WEATHER@@',fix(wx))
alist=json.load(open(os.path.join(ROOT,'assets/list.json')))
draw=draw.replace('/*@@ALIST@@*/{}',json.dumps(alist,separators=(',',':')))
import base64
AEMB={n:'data:image/webp;base64,'+base64.b64encode(open(os.path.join(ROOT,'assets',n+'.webp'),'rb').read()).decode() for k in alist for n in alist[k]}
code='\n'.join([rigjs,open('wdem.js').read(),open('wdata.js').read(),open('gen.js').read(),open('world.js').read(),open('env.js').read(),open('core.js').read(),open('alp.js').read(),open('river.js').read(),open('lure.js').read(),open('inv.js').read(),open('sound.js').read(),open('body.js').read(),open('flat.js').read(),open('nvbg.js').read(),open('hud.js').read(),open('dhud.js').read(),open('alpart.js').read(),open('veg.js').read(),draw,open('pshell.js').read(),open('input.js').read()])
open('engine_draw.js','w').write(draw)
html=open('page.html').read().replace('/*@@CODE@@*/','window.__yamaAssets='+json.dumps(AEMB)+';\n'+code)
open('index.html','w').write(html);print(len(html))
