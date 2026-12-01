# -*- coding: utf-8 -*-
"""
CHGIS V6 -> 历史政区快照图层 管线脚本（本地运行，产物不进仓库）

用途：把 CHGIS V6 1820 年省界/府界 shp 转为前端可用的简化 GeoJSON 图层（JS 文件），
坐标由西安 1980 高斯克吕格投影转 WGS84，再转 GCJ-02（与腾讯地图一致）。

许可约束（CHGIS V6 EULA）：仅限学术研究/教育用途，禁止商用、禁止以任何电子媒介
再分发。因此本脚本产物 assets/data-hist-snapshots.js 已列入 .gitignore，
只用于本地预览，不随公开仓库分发。

用法（需先从 https://dataverse.harvard.edu/dataverse/chgis_v6 下载 1820 Layers UTF8）：
  1. 解压 pref/prov 两个 shp 到项目根目录 _data_chgis/pref 与 _data_chgis/prov
  2. 安装依赖：pip install pyshp pyproj
  3. 运行：python tools/build_chgis_snapshot.py
输出：assets/data-hist-snapshots.js（前端自动检测加载，缺失时静默降级）

引用（强制）："CHGIS Version 6." (c) Fairbank Center for Chinese Studies and the
Institute for Chinese Historical Geography at Fudan University, Dec 2016.
"""
import math
import os
import sys

import shapefile
from pyproj import CRS, Transformer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHGIS = os.path.join(ROOT, "_data_chgis")
OUT = os.path.join(ROOT, "assets", "data-hist-snapshots.js")

# 简化容差（度）：0.02° 约 2 公里，示意级展示足够
TOL_PREF = 0.02
TOL_PROV = 0.015

# 西安 1980 / Gauss-Kruger 6度带（带号前缀东偏移），中央经线 111（第 19 带）
CRS_XIAN80 = CRS.from_proj4(
    "+proj=tmerc +lat_0=0 +lon_0=111 +k=1 +x_0=19500000 +y_0=0 "
    "+a=6378140 +rf=298.257 +units=m +no_defs"
)
TR = Transformer.from_crs(CRS_XIAN80, CRS.from_epsg(4326), always_xy=True)


def wgs84_to_gcj02(lng, lat):
    """WGS84 -> GCJ-02（国测局火星坐标，标准近似算法）"""
    if lng < 72.004 or lng > 137.8347 or lat < 0.8293 or lat > 55.8271:
        return lng, lat
    a = 6378245.0
    ee = 0.00669342162296594323
    dlat = -100.0 + 2.0 * lng + 3.0 * lat + 0.2 * lat * lat + 0.1 * lng * lat + 0.2 * math.sqrt(abs(lng))
    dlat += (20.0 * math.sin(6.0 * lng * math.pi) + 20.0 * math.sin(2.0 * lng * math.pi)) * 2.0 / 3.0
    dlat += (20.0 * math.sin(lat * math.pi) + 40.0 * math.sin(lat / 3.0 * math.pi)) * 2.0 / 3.0
    dlat += (160.0 * math.sin(lat / 12.0 * math.pi) + 320.0 * math.sin(lat * math.pi / 30.0)) * 2.0 / 3.0
    dlng = 300.0 + lng + 2.0 * lat + 0.1 * lng * lng + 0.1 * lng * lat + 0.1 * math.sqrt(abs(lng))
    dlng += (20.0 * math.sin(6.0 * lng * math.pi) + 20.0 * math.sin(2.0 * lng * math.pi)) * 2.0 / 3.0
    dlng += (20.0 * math.sin(lng * math.pi) + 40.0 * math.sin(lng / 3.0 * math.pi)) * 2.0 / 3.0
    dlng += (150.0 * math.sin(lng / 12.0 * math.pi) + 300.0 * math.sin(lng / 30.0 * math.pi)) * 2.0 / 3.0
    radlat = lat / 180.0 * math.pi
    magic = math.sin(radlat)
    magic = 1 - ee * magic * magic
    sqrtmagic = math.sqrt(magic)
    dlat = (dlat * 180.0) / ((a * (1 - ee)) / (magic * sqrtmagic) * math.pi)
    dlng = (dlng * 180.0) / (a / sqrtmagic * math.cos(radlat) * math.pi)
    return lng + dlng, lat + dlat


def ring_area(pts):
    """鞋带公式近似面积（平方度），用于丢弃碎环"""
    s = 0.0
    n = len(pts)
    for i in range(n):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % n]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2.0


def simplify(pts, tol):
    """Douglas-Peucker 简化（迭代实现，避免递归深度限制）"""
    n = len(pts)
    if n < 5:
        return pts
    keep = [False] * n
    keep[0] = keep[n - 1] = True
    stack = [(0, n - 1)]
    while stack:
        lo, hi = stack.pop()
        if hi <= lo + 1:
            continue
        ax, ay = pts[lo]
        bx, by = pts[hi]
        dx, dy = bx - ax, by - ay
        norm = math.hypot(dx, dy) or 1e-12
        dmax, imax = -1.0, lo
        for i in range(lo + 1, hi):
            px, py = pts[i]
            d = abs(dy * (px - ax) - dx * (py - ay)) / norm
            if d > dmax:
                dmax, imax = d, i
        if dmax > tol:
            keep[imax] = True
            stack.append((lo, imax))
            stack.append((imax, hi))
    return [p for p, k in zip(pts, keep) if k]


def simplify_ring(pts, tol):
    """闭合环简化：先按距首点最远的点分割成两条链，分别 DP 后拼接；
    小环（碎岛）不简化，避免简化后少于 4 点被丢弃"""
    n = len(pts)
    if n < 5:
        return pts
    if n <= 40:
        return pts
    k = max(range(n), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
    if k == 0:
        return pts
    a = simplify(pts[:k + 1], tol)
    b = simplify(pts[k:] + [pts[0]], tol)
    return a[:-1] + b


def rings_of(shape):
    """把 shp 的 parts 切成独立环，坐标转 WGS84"""
    pts = shape.points
    parts = list(shape.parts) + [len(pts)]
    out = []
    for i in range(len(parts) - 1):
        seg = pts[parts[i]:parts[i + 1]]
        conv = [TR.transform(x, y) for x, y in seg]
        out.append(conv)
    return out


def field(rec, name):
    """按字段名安全取值（图层字段差异兼容）"""
    try:
        v = getattr(rec, name)
        return v or ""
    except AttributeError:
        return ""


TYPE_FIX = {"Zhiliting": "直隶厅"}


def process_layer(path, tol, min_area):
    r = shapefile.Reader(path)
    feats = []
    for rec, shp in zip(r.iterRecords(), r.iterShapes()):
        name = field(rec, "NAME_CH")
        ftype = TYPE_FIX.get(field(rec, "TYPE_CH"), field(rec, "TYPE_CH"))
        rings = []
        for ring in rings_of(shp):
            sim = simplify_ring(ring, tol)
            if len(sim) < 4:
                continue
            if ring_area(sim) < min_area:
                continue
            rings.append(sim)
        if not rings:
            continue
        big = max(rings, key=ring_area)
        cx = sum(p[0] for p in big) / len(big)
        cy = sum(p[1] for p in big) / len(big)
        feats.append({
            "name": name,
            "type": ftype,
            "rings": [[[round(wgs84_to_gcj02(x, y)[0], 3), round(wgs84_to_gcj02(x, y)[1], 3)] for x, y in ring] for ring in rings],
            "center": [round(wgs84_to_gcj02(cx, cy)[0], 3), round(wgs84_to_gcj02(cx, cy)[1], 3)],
        })
    return feats


def main():
    pref = os.path.join(CHGIS, "pref", "v6_1820_pref_pgn_utf.shp")
    prov = os.path.join(CHGIS, "prov", "v6_1820_prov_pgn_utf.shp")
    for p in (pref, prov):
        if not os.path.exists(p):
            print("缺少数据文件：%s" % p)
            print("请按脚本头部说明下载 CHGIS V6 1820 Layers UTF8 并解压到 _data_chgis/")
            sys.exit(1)

    print("处理省界 …")
    # 省界 min_area=0：南海诸岛等碎岛多边形必须保留，不得因面积阈值丢弃
    provinces = process_layer(prov, TOL_PROV, 0.0)
    print("处理府界 …")
    prefectures = process_layer(pref, TOL_PREF, 0.0)

    js = """// 历史政区快照 · 本地试点（本文件不进仓库，见 .gitignore）
// 数据来源：CHGIS Version 6. (c) Fairbank Center for Chinese Studies and the
// Institute for Chinese Historical Geography at Fudan University, Dec 2016.
// 许可：学术研究/教育用途，禁止商用与再分发（CHGIS V6 EULA）。
// 坐标：GCJ-02；由 CHGIS 西安1980 高斯投影坐标转换而来，边界为示意性复原。
// 生成：python tools/build_chgis_snapshot.py
window.HIST_SNAPSHOTS = {
  meta: {
    citation: "CHGIS Version 6. (c) Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University, Dec 2016.",
    license: "CHGIS V6 EULA：学术非商用，禁止再分发；本图层仅限本地研究预览。",
    disclaimer: "历史疆界为示意性复原，非权属表达；仅作教学与研究参照。"
  },
  snapshots: [
    {
      id: "qing1820",
      label: "清 · 嘉庆二十五年（1820）",
      provinces: %s,
      prefectures: %s
    }
  ]
};
""" % (json_str(provinces), json_str(prefectures))

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(js)
    size = os.path.getsize(OUT)
    print("输出 %s（%.1f KB，省 %d 个，府 %d 个）" % (OUT, size / 1024, len(provinces), len(prefectures)))
    if size > 3 * 1024 * 1024:
        print("警告：文件超过 3MB，建议增大简化容差 TOL_PREF/TOL_PROV")


def json_str(obj):
    """紧凑序列化（无空格，减少体积）"""
    import json
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
