# 標高のタイル（AWS の Terrain Tiles、terrarium 形式：高さ＝R*256+G+B/256-32768）をとってきて、山ごとの高さの表（m）を作る。regions.py で cop=1 の山は Copernicus DEM、rema=1 の山は REMA を使う
# 使い方：python3 tools/world/dem.py 作業フォルダ   （作業フォルダに <山>.npy を置く）
import sys, os, math, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from PIL import Image
from regions import REG, NX, NY
def tx(lon, z): return (lon + 180) / 360 * 2 ** z
def ty(lat, z):
    r = math.radians(lat); return (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * 2 ** z
def box(k):
    R = REG[k]; w = R['km'] / 111.32 / math.cos(math.radians(R['lat'])); h = R['km'] * NY / NX / 110.95
    return R['lon'] - w / 2, R['lon'] + w / 2, R['lat'] - h / 2, R['lat'] + h / 2   # 西 東 南 北
def fetch(k, T):
    w, e, s, n = box(k); z = REG[k]['z']; J = []
    for x in range(math.floor(tx(w, z)), math.floor(tx(e, z)) + 1):
        for y in range(math.floor(ty(n, z)), math.floor(ty(s, z)) + 1):
            if not os.path.exists(f'{T}/{z}_{x}_{y}.png'): J.append(f'{z} {x} {y}')
    if J: subprocess.run(['xargs', '-P', '8', '-L', '1', 'sh', '-c', f'curl -s -f -m 40 -o {T}/$0_$1_$2.png https://s3.amazonaws.com/elevation-tiles-prod/terrarium/$0/$1/$2.png || echo NG $0 $1 $2'], input='\n'.join(J), text=True)
def mosaic(k, T):
    w, e, s, n = box(k); z = REG[k]['z']; x0, x1 = math.floor(tx(w, z)), math.floor(tx(e, z)); y0, y1 = math.floor(ty(n, z)), math.floor(ty(s, z))
    M = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), 'f4')
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            a = np.asarray(Image.open(f'{T}/{z}_{x}_{y}.png').convert('RGB')).astype('f4')
            M[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return M, x0, y0, z
def samp(M, X, Y):   # 双一次補間
    X = np.clip(X, 0, M.shape[1] - 1.001); Y = np.clip(Y, 0, M.shape[0] - 1.001); i = X.astype(int); j = Y.astype(int); u = X - i; v = Y - j
    return (M[j, i] * (1 - u) + M[j, i + 1] * u) * (1 - v) + (M[j + 1, i] * (1 - u) + M[j + 1, i + 1] * u) * v
def ll(k, a=.5, b=.5):   # 表のマスの中の点（a,b＝0〜1）の経度と緯度
    w, e, s, n = box(k); return w + (e - w) * (np.arange(NX) + a) / NX, n + (s - n) * (np.arange(NY) + b) / NY
def table_fn(k, W):   # 南極は REMA（rema.py）、cop=1 の山はコペルニクスの標高データ（cop.py）
    import importlib; rema = importlib.import_module('rema' if REG[k].get('rema') else 'cop'); A = np.zeros((NY, NX), 'f8'); K = 5
    for a in range(K):
        for b in range(K):
            lon, lat = ll(k, (a + .5) / K, (b + .5) / K); gx, gy = np.meshgrid(lon, lat); A += rema.height(W, gy, gx)
    return A / K / K
def table(k, T):   # NY×NX の表。1マスの中の 5×5 点を平均する（山頂はつぶれるので、あとで data の標高に合わせる）
    M, x0, y0, z = mosaic(k, T); w, e, s, n = box(k); A = np.zeros((NY, NX), 'f8'); K = 5
    for a in range(K):
        for b in range(K):
            lon = w + (e - w) * (np.arange(NX) + .5 + ((a + .5) / K - .5)) / NX; lat = n + (s - n) * (np.arange(NY) + .5 + ((b + .5) / K - .5)) / NY
            X = (np.array([tx(q, z) for q in lon]) - x0) * 256 - .5; Y = (np.array([ty(q, z) for q in lat]) - y0) * 256 - .5
            gx, gy = np.meshgrid(X, Y); A += samp(M, gx, gy)
    return A / K / K
def at(k, T, lat, lon):   # 地点の高さ（まわり1マスの最大と、その点）
    M, x0, y0, z = mosaic(k, T); X = (tx(lon, z) - x0) * 256 - .5; Y = (ty(lat, z) - y0) * 256 - .5
    return float(samp(M, np.array([X]), np.array([Y]))[0])
if __name__ == '__main__':
    W = sys.argv[1]; T = W + '/tiles'; os.makedirs(T, exist_ok=True); ks = sys.argv[2:] or list(REG)
    for k in ks:
        A = table_fn(k, W) if REG[k].get('rema') or REG[k].get('cop') else (fetch(k, T), table(k, T))[1]; np.save(f'{W}/{k}.npy', A.astype('f4')); print(k, A.shape, 'min %.0f max %.0f' % (A.min(), A.max()), 'cell %.0f m' % (REG[k]['km'] * 1000 / NX))
