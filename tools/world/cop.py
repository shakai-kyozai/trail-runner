# コペルニクスの標高データ（Copernicus DEM GLO-30、30mきざみ）から高さを読む。AWS の公開の置き場所からタイルをとってくる（rasterio が要る）
import os, math, subprocess
import numpy as np
C = {}
def name(la, lo): return f"{'N' if la >= 0 else 'S'}{abs(la):02d}_00_{'E' if lo >= 0 else 'W'}{abs(lo):03d}"
def tile(W, la, lo):   # 南西のかどが la, lo（整数の度）のタイル
    if (la, lo) in C: return C[la, lo]
    import rasterio
    os.makedirs(W + '/cop', exist_ok=True); f = f'{W}/cop/{name(la, lo)}.tif'
    if not os.path.exists(f):
        n = f'Copernicus_DSM_COG_10_{name(la, lo)}_00_DEM'; subprocess.run(['curl', '-s', '-f', '-m', '300', '-o', f, f'https://copernicus-dem-30m.s3.amazonaws.com/{n}/{n}.tif'], check=True)
    with rasterio.open(f) as r: C[la, lo] = (r.read(1).astype('f4'), r.transform)
    return C[la, lo]
def height(W, la, lo):   # 緯度・経度の表（同じ形の numpy）の高さ（m）。双一次補間
    la = np.asarray(la, 'f8'); lo = np.asarray(lo, 'f8'); H = np.zeros(la.shape); a = np.floor(la).astype(int); o = np.floor(lo).astype(int)
    for y in np.unique(a):
        for x in np.unique(o):
            q = (a == y) & (o == x)
            if not q.any(): continue
            M, T = tile(W, int(y), int(x)); X = np.clip((lo[q] - T.c) / T.a - .5, 0, M.shape[1] - 1.001); Y = np.clip((la[q] - T.f) / T.e - .5, 0, M.shape[0] - 1.001)
            i = X.astype(int); j = Y.astype(int); u = X - i; v = Y - j
            H[q] = (M[j, i] * (1 - u) + M[j, i + 1] * u) * (1 - v) + (M[j + 1, i] * (1 - u) + M[j + 1, i + 1] * u) * v
    return H
