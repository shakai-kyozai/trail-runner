# 南極（ビンソン山）の標高：REMA（Reference Elevation Model of Antarctica、Polar Geospatial Center）の 32m のタイルを読む
# タイルは https://pgc-opendata-dems.s3.us-west-2.amazonaws.com/rema/mosaics/v2.0/32m/<行_列>/<行_列>_32m_v2.0_dem.tif を 作業フォルダ/rema/<行_列>.tif に置く
# 使うもの：pip install tifffile imagecodecs。高さは だ円体の高さなので、GEOID を引いて海面からの高さに近づける
import math, numpy as np
GEOID = -18
def ps(lat, lon):   # 南極の平射図法（EPSG:3031）
    f = 1 / 298.257223563; e = math.sqrt(2 * f - f * f); k = lambda la: np.tan(np.pi / 4 - la / 2) / ((1 - e * np.sin(la)) / (1 + e * np.sin(la))) ** (e / 2)
    la = np.radians(-np.asarray(lat, 'f8')); lc = math.radians(71); mc = math.cos(lc) / math.sqrt(1 - e * e * math.sin(lc) ** 2); r = 6378137.0 * mc * k(la) / k(lc)
    lo = np.radians(np.asarray(lon, 'f8')); return r * np.sin(lo), r * np.cos(lo)
_C = {}
def load(W):
    if W in _C: return _C[W]
    import tifffile
    a = tifffile.imread(f'{W}/rema/32_18.tif'); b = tifffile.imread(f'{W}/rema/31_18.tif')   # 上（y 100〜200km）と下（0〜100km）
    n = 3125; ta = tifffile.TiffFile(f'{W}/rema/32_18.tif').pages[0].tags; tb = tifffile.TiffFile(f'{W}/rema/31_18.tif').pages[0].tags
    G = [(a, ta[33922].value, ta[33550].value), (b, tb[33922].value, tb[33550].value)]; _C[W] = G; return G
def height(W, lat, lon):
    x, y = ps(lat, lon); out = np.full(np.shape(x), np.nan, 'f8')
    for A, t, s in load(W):
        X = (x - t[3]) / s[0] - .5; Y = (t[4] - y) / s[1] - .5; ok = (X >= 0) & (Y >= 0) & (X < A.shape[1] - 1) & (Y < A.shape[0] - 1) & np.isnan(out)
        i = np.clip(X.astype(int), 0, A.shape[1] - 2); j = np.clip(Y.astype(int), 0, A.shape[0] - 2); u = X - i; v = Y - j
        q = np.stack([A[j, i], A[j, i + 1], A[j + 1, i], A[j + 1, i + 1]]).astype('f8'); q[q < -1000] = np.nan
        h = (q[0] * (1 - u) + q[1] * u) * (1 - v) + (q[2] * (1 - u) + q[3] * u) * v; h = np.where(np.isnan(h), np.nanmean(q, 0), h); out = np.where(ok, h, out)
    return out - GEOID
