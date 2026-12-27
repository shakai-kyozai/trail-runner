# 標高の表（作業フォルダの <山>.npy）を、1字ずつの文字に縮めて engine/wdem.js を作る
# 使い方：python3 tools/world/enc.py 作業フォルダ　（作業フォルダに <山>.npy のない山は、いまの engine/wdem.js の行をそのまま残す）
# 縮め方：高さを u（m）きざみの整数にし、左＋上−左上 との差を1字で書く。1字に入らない差は「!」のあとに3字で書く（読む側は engine/world.js の wLoad）
import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from regions import REG, NX, NY
from dem import box
CH = [chr(c) for c in range(35, 127) if c not in (92, 96)]; B = len(CH); MID = B // 2   # 「"」「!」「\」「`」は使わない
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../engine/wdem.js')
old = {m.group(1): m.group(0) for m in re.finditer(r'^(\w+):\{w:.*\}(?=,?$|\};$)', open(OUT, encoding='utf-8').read(), re.M)} if os.path.exists(OUT) else {}
W = sys.argv[1]; out = []; tot = 0
for k in REG:
    if not os.path.exists(f'{W}/{k}.npy'): out.append(old[k]); tot += len(old[k]); print(k, 'いまの行を残す'); continue
    A = np.load(f'{W}/{k}.npy').astype('f8'); mn = int(np.floor(A.min())); rg = A.max() - mn
    for u in (1, 2, 3, 4, 5, 6):
        q = np.round((A - mn) / u).astype(int); p = np.zeros_like(q); p[1:, 1:] = q[1:, :-1] + q[:-1, 1:] - q[:-1, :-1]; p[0, 1:] = q[0, :-1]; p[1:, 0] = q[:-1, 0]
        d = q - p; bad = int((np.abs(d) > MID - 1).sum())
        if bad < NX * NY * .012: break
    s = []
    for v in d.ravel():
        if abs(v) <= MID - 1: s.append(CH[v + MID])
        else:
            n = v + 300000; s.append('!' + CH[n // B // B] + CH[n // B % B] + CH[n % B])
    s = ''.join(s); w, e, so, n = box(k); tot += len(s)
    # 読みもどして確かめる
    r = np.zeros((NY, NX), int); i = 0
    for j in range(NY):
        for t in range(NX):
            c = s[i]; i += 1
            if c == '!': v = CH.index(s[i]) * B * B + CH.index(s[i + 1]) * B + CH.index(s[i + 2]) - 300000; i += 3
            else: v = CH.index(c) - MID
            r[j, t] = v + ((r[j, t - 1] if t else 0) + (r[j - 1, t] if j else 0) - (r[j - 1, t - 1] if t and j else 0))
    assert i == len(s) and np.abs(r * u + mn - A).max() <= u / 2 + .01, k
    out.append(f'{k}:{{w:{w:.5f},e:{e:.5f},s:{so:.5f},n:{n:.5f},u:{u},m:{mn},d:{json.dumps(s, ensure_ascii=False)}}}'); print(k, 'u', u, 'bad', bad, len(s))
open(OUT, 'w', encoding='utf-8').write(
 '/* 世界の山の標高の表（作られるもの。直さない。作り方 tools/world/）\n'
 '   もとのデータ：AWS Terrain Tiles（Mapzen／Tilezen。SRTM・GMTED2010・ETOPO1・国ごとの標高データをまとめたもの）、ビンソン山は REMA（Polar Geospatial Center）、\n'
 '   旭岳・宮之浦岳・玉山・キナバル山・シナイ山・オリンポス山・ベン・ネビス山・マウナロア山・チンボラソ山・K2 は Copernicus DEM GLO-30（© DLR e.V. 2010-2014, © Airbus Defence and Space GmbH 2014-2018、COPERNICUS のもとで EU と ESA が提供） */\n'
 f'const WNX={NX},WNY={NY},WDEM={{\n' + ',\n'.join(out) + '};\n')
print('total', tot)
