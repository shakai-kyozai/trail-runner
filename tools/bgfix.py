# 背景の山なみの絵（bg/far・mid・near.webp）を、自然に見えるように直す
#   1) 稜線のふちに残った白いにじみ（切りぬいたときの縁どり）を消す：ふちの数ピクセルを、少し内側の色でぬりなおす
#   2) 近い山（near）の下のはしで、森の絵がとぎれて平らな色になる所を、なだらかにつなぐ
# 使い方：python3 tools/bgfix.py 元の絵のフォルダ 出力先のフォルダ
import sys,os
import numpy as np
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
for n in ['far','mid','near']:
    im=np.asarray(Image.open(os.path.join(src,n+'.webp')).convert('RGBA')).astype(np.float32)
    H,W,_=im.shape;a=im[...,3]
    top=np.argmax(a>200,axis=0)            # 列ごとの、絵がはじまる行
    ok=a.max(axis=0)>200
    # 列ごとに、ふちより少し内側（5〜12ピクセル下）の色の平均をとり、横にもならして、ふちの色にする
    inner=np.zeros((W,3))
    for x in range(W):
        if ok[x]:t=top[x];inner[x]=im[min(H-1,t+5):min(H,t+13),x,:3].mean(axis=0)
    k=9;pad=np.pad(inner,((k,k),(0,0)),mode='edge');inner=np.stack([pad[i:i+2*k+1].mean(axis=0) for i in range(W)])
    for x in range(W):
        if not ok[x]:continue
        t=top[x]
        for y in range(max(0,t-3),min(H,t+5)):
            if a[y,x]>0:
                w=1 if y<t+2 else (t+5-y)/3
                im[y,x,:3]=im[y,x,:3]*(1-w)+inner[x]*w
        if t-1>=0:im[t-1,x,3]*=.5
    if n=='near':
        # 平らな色がはじまる行をさがす（行の色のばらつきが小さくなる所）
        sd=im[...,:3].std(axis=1).mean(axis=1)
        f=next((y for y in range(H//3,H) if sd[y]<4 and im[y,:,3].min()>250),None)
        if f:
            fill=im[f+2,:,:3].mean(axis=0);B=70
            for y in range(max(0,f-B),f):
                k=((y-(f-B))/B)**1.5;im[y,:,:3]=im[y,:,:3]*(1-k)+fill*k
            print(n,'fill row',f,fill.round())
    Image.fromarray(im.clip(0,255).astype(np.uint8),'RGBA').save(os.path.join(dst,n+'.webp'),quality=82)
    print(n,'ok')
