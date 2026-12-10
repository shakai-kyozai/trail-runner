# Midjourney の画像を、ゲームで使う軽い画像（webp）にする
#   白い背景の物 → 背景を消して透明にする／黒い背景の光やけむり → 明るさを透明度にする／テクスチャ → 小さくする
import sys,os,json
import numpy as np
from PIL import Image
from scipy import ndimage
src,dst=sys.argv[1],sys.argv[2]
os.makedirs(dst,exist_ok=True)
fs=sorted(f for f in os.listdir(src) if f.lower().endswith('.png'))
KIND=[('snowcapped_grey_boulder','prop_snowrock','blue',200),('alpine_cushion_plants','prop_flora','white',200),('bamboo_marker_pole','prop_pole','blue',(120,260)),('lightning_bolt','fx_lightning','black',(160,320)),('powder_snow','fx_snow','black',(200,200)),('glacial_blue_ice','prop_ice','white',150),
 ('coiled_red_climbing_rope','icon_rope','white',96),('orange_waterproof','icon_rain','white',96),('headlamp','icon_lamp','white',96),('ice_axe','icon_axe','white',96),
 ('steel_crampons','icon_cramp','white',96),('trekking_poles','icon_pole','white',96),('oxygen_cylinder','icon_oxy','white',96),('rice_balls','icon_food','white',96),
 ('dwarf_stone_pine','prop_haimatsu','white',200),('smooth_light_grey_granite','tex_slab','tex',256),('steep_mountainside_covere','tex_forest','tex',256),
 ('scree_slope','tex_scree','tex',256),('vertical_dark_granite','tex_cliff','tex',256),('weathered_grey_granite_mo','tex_rock','tex',256),('wind-packed_alpine_snow','tex_snow','tex',256),
 ('rock_step_block','prop_step','white',170),('fallen_tree_log','prop_log','white',220),('granite_boulder','prop_boulder','white',150),('conifer_tree','prop_pine','white',220),
 ('cairn','prop_cairn','white',150),('brown_dust','fx_dust','black',(220,220)),('summit_post','prop_summit','white',220),('trail_signpost','prop_sign','white',200),('sea_of_clouds','fx_clouds','black',(1024,256)),
 # 落とし物（遺失物）。Gemini で作った画像は、ファイル名を lost_bottle.png のようにしてから入れる
 ('lost_bottle','lost_bottle','white',72),('lost_glove','lost_glove','white',72),('lost_map','lost_map','white',72),('lost_cap','lost_cap','white',72),('lost_compass','lost_compass','white',72),('lost_binoc','lost_binoc','white',72)]
cnt={};out={}
def white_cut(im,holes=False):
    a=np.asarray(im.convert('RGB')).astype(np.float32);mn=a.min(2);mx=a.max(2)
    near=(mn>222)&(mx-mn<24)
    lab,n=ndimage.label(near);edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]).tolist()))-{0}
    bg=np.isin(lab,list(edge))
    # 枝のすき間などに残った白い穴も消す（木・ハイマツ・倒木）
    if holes:
        sz=ndimage.sum(near,lab,index=np.arange(n+1));big=np.where(sz>25)[0];bg|=np.isin(lab,big[big>0])
    alpha=np.where(bg,0,255).astype(np.float32)
    # ふちの白いにじみを消す
    ring=ndimage.binary_dilation(bg,iterations=2)&~bg
    whit=np.clip((mn-170)/85,0,1);alpha[ring]*=(1-whit[ring])
    alpha=ndimage.gaussian_filter(alpha,.7)
    return Image.fromarray(np.dstack([a,alpha]).clip(0,255).astype(np.uint8),'RGBA')
def blue_cut(im):
    # 青一色の背景をぬく。背景より青みが強い所（背景・影）はすき通らせ、雪や岩の白・灰色は残す
    a=np.asarray(im.convert('RGB')).astype(np.float32);bd=np.concatenate([a[0],a[-1],a[:,0],a[:,-1]]);bg=np.median(bd,0)
    blu=a[...,2]-np.maximum(a[...,0],a[...,1]);bb=max(20.0,bg[2]-max(bg[0],bg[1]))
    al=np.clip((bb*.72-blu)/(bb*.45),0,1)
    lab,n=ndimage.label(al<.05);edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]).tolist()))-{0}
    al=np.where(np.isin(lab,list(edge)),0,np.maximum(al,np.where(al<.05,1,al)))
    al=ndimage.gaussian_filter(al,.7)
    # ふちに残った青みをへらす
    rgb=a.copy();m=np.maximum(a[...,0],a[...,1]);rgb[...,2]=np.where(al<.98,np.minimum(a[...,2],m+12),a[...,2])
    return Image.fromarray(np.dstack([rgb,al*255]).clip(0,255).astype(np.uint8),'RGBA')
def black_cut(im):
    a=np.asarray(im.convert('RGB')).astype(np.float32);al=a.max(2)
    al=np.clip((al-6)*1.15,0,255)
    rgb=np.where(al[...,None]>0,a/np.maximum(al[...,None],1)*255,0).clip(0,255)
    return Image.fromarray(np.dstack([rgb,al]).astype(np.uint8),'RGBA')
def trim(im):
    bb=im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox();return im.crop(bb) if bb else im
for f in fs:
    k=next((k for k in KIND if k[0] in f),None)
    if not k:print('skip',f);continue
    key,name,mode,size=k;cnt[name]=cnt.get(name,0)+1;nm=name+'_'+str(cnt[name])
    im=Image.open(os.path.join(src,f))
    if mode=='tex':
        im=im.convert('RGB').resize((size,size),Image.LANCZOS)
        # つなぎ目が見えないように、半分ずらした絵とまぜる（ふちはずらした絵、中は元の絵）
        A=np.asarray(im).astype(np.float32);B=np.roll(A,(size//2,size//2),(0,1))
        r=np.minimum(np.arange(size),size-1-np.arange(size))/(size*.28);r=np.clip(r,0,1);r=r*r*(3-2*r)
        w=np.minimum(r[:,None],r[None,:])[...,None]
        Image.fromarray((A*w+B*(1-w)).clip(0,255).astype(np.uint8)).save(os.path.join(dst,nm+'.webp'),quality=78)
    else:
        im=white_cut(im,name in ('prop_pine','prop_haimatsu','prop_log','prop_flora','lost_binoc')) if mode=='white' else blue_cut(im) if mode=='blue' else black_cut(im)
        im=trim(im)
        im.thumbnail(size if isinstance(size,tuple) else (size,size),Image.LANCZOS)
        im.save(os.path.join(dst,nm+'.webp'),quality=82)
    out.setdefault(name,[]).append(nm)
# 3Dから作った絵（山小屋・看板）は tools/render3d/render.js で作るので、今ある list.json から引きつぐ
_old=os.path.join(dst,'list.json')
if os.path.exists(_old):
    for k,v in json.load(open(_old)).items():
        if k not in out and all(os.path.exists(os.path.join(dst,n+'.webp')) for n in v):out[k]=v
json.dump(out,open(os.path.join(dst,'list.json'),'w'),ensure_ascii=False,indent=0)
print(json.dumps({k:len(v) for k,v in out.items()},ensure_ascii=False))
