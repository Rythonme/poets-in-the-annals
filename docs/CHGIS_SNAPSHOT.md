# CHGIS 历史政区快照 · 本地试点

> 状态：**试点**（清 1820 一帧）。仅限本地预览，**不随仓库分发**。

## 为什么不进仓库

CHGIS V6 EULA 明确：学术研究/教育用途免费，**禁止商用、禁止以电子媒介或网络下载方式再分发**（含修改后的派生数据）。本项目是公开仓库，因此：

- 仓库内只保留**管线脚本** `tools/build_chgis_snapshot.py` 与本文档；
- 派生图层 `assets/data-hist-snapshots.js` 已列入 `.gitignore`，只在本地生成；
- 公开站点无此文件时自动降级：地图下方不出现政区快照开关，其余功能不受影响。

## 本地启用步骤

1. 从 [Harvard Dataverse · CHGIS V6 1820 Layers UTF8](https://doi.org/10.7910/DVN/ST5KKM) 下载
   `v6_1820_prov_pgn_utf.zip` 与 `v6_1820_pref_pgn_utf.zip`（及 EULA/README）。
2. 解压到项目根目录 `_data_chgis/prov/` 与 `_data_chgis/pref/`（目录已 gitignore）。
3. 安装依赖：`pip install pyshp pyproj`。
4. 运行：`python tools/build_chgis_snapshot.py` → 生成 `assets/data-hist-snapshots.js`（约 0.8 MB）。
5. 本地打开 index.html，地图左下角 caption 出现「清 · 嘉庆二十五年（1820）政区快照（示意）」开关，
   勾选后绘制 32 省 / 320 府边界与省名标注。

## 管线说明

| 环节 | 处理 |
|---|---|
| 坐标转换 | CHGIS 西安 1980 高斯克吕格投影（带号前缀东偏移）→ WGS84 → GCJ-02（与腾讯地图一致） |
| 边界简化 | Douglas-Peucker：省界 0.015°、府界 0.02°；≤40 点的小环（含南海诸岛碎岛）不简化 |
| 领土完整性 | 南海诸岛（万里长沙/千里石塘/曾母暗沙/东沙/中沙）无条件保留，禁止因面积阈值丢弃 |
| 字段清洗 | 残留英文类名（Zhiliting 等）归一为中文 |

## 展示规范

- 图层 caption 必须标注：**示意性复原，不替代严谨测绘成果，非权属表达**；
- 必须显示 CHGIS 强制引用：*"CHGIS Version 6." (c) Fairbank Center for Chinese Studies and the Institute for Chinese Historical Geography at Fudan University, Dec 2016.*
- 涉及清代疆域的历史表述遵循中国官方历史叙事。

## 后续扩展（待议）

- 增补 1911 帧（同管道，替换输入文件即可）；
- 唐/宋帧需 CHGIS Time Series（1350—1911 有多边形，更早时段府界有空缺，点数据可用）；
- 若未来获得再分发许可或改用可分发数据源，再评估公开站内置。
