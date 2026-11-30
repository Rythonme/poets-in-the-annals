# 史笔诗心 · Poets in the Annals

> 史书寥寥几笔，诗人波澜一生。

以正史本传中的「寥寥几笔」为锚点，把诗人一生的关键时刻、作品与行迹落到地图上，支持一生 / 一地 / 一时 / 对照四种视角，以及「同途同世 / 同途异世 / 异途同世 / 异途异世」四象限比较。

## 当前状态（2026-11-30）

- 仓库：中文名「史笔诗心」，英文名 **Poets in the Annals**，标识 `poets-in-the-annals`，地址 https://github.com/Rythonme/poets-in-the-annals （**私有**，未开 Pages）
- 人物：**40 人**（唐 22 / 五代南唐 1 / 宋 15 / 近代 2），每人 **10–11 个节点**
- 节点：**401 个**关键时刻，每节点含史笔句、出处、作品、古今地名、当年政区、置信度与异说
- 地点：**136 处**，历史政区仅作文字考据标注，未绘制未经查证的古代边界
- 比较：**8 条**四象限关系；A/B 级节点才可进入比较；A/B 占比 84%
- 发布形态：本地静态站可运行；40 人深度补齐已完成并首次提交到私有仓库；Pages 公开上线待合规复核后再启用

## 本地运行

站点为纯静态文件，零构建依赖：

```bash
# 方式一：直接打开 index.html（URL 深链改写会被浏览器限制，不影响浏览）
# 方式二：本地起静态服务，推荐
python -m http.server 8080
# 浏览器访问 http://127.0.0.1:8080
```

地图底图使用腾讯位置服务 GL JS。本地预览由 WorkBuddy 代理提供，前端不出现地图 Key。

## 目录结构

```
index.html                    页面骨架
assets/
  config.js                   母题 / 情绪 / 四象限 / 置信度 / 合规文案
  data-places.js              基础地点字典
  data-persons.js             P1 样板人物（李白、杜甫、苏轼，各 10+ 节点）
  data-comparisons.js         基础四象限比较
  data-batch-YYYY-MM.js       月度批次数据（人物 / 地点 / 比较）
  app.js                      批次合并、四视角、四象限、时间轴、深链
  style.css                   版式
docs/
  MONTHLY_PLAN.md             每月更新计划与验收门槛
  GITHUB_PAGES.md             公开站发布与合规清单
kanban.html / kanban_data.js  进展看板（只改数据文件即可刷新）
History_and_Poemer_设计方案_v0.1.md / v0.2.md
```

## 新增一个月的数据

1. 复制上一期批次文件为 `assets/data-batch-YYYY-MM.js`，修改 `id` 与 `label`。
2. 按紧凑字段补充 `places` / `persons` / `comparisons`：
   - 人物节点：`id, year, era, place, title, hist, src, work:{t,y,text,bg}, motifs, moods, conf, refs, note`
   - 置信度：`A`（三方互证）/ `B`（两类互证）/ `C`（单一文献或坐标存疑）/ `存疑`（不落针）
3. 在 `index.html` 中按月份顺序引入新批次脚本（放在 `app.js` 之前）。
4. 运行校验脚本（示例见 `docs/MONTHLY_PLAN.md`），确认引用零错误后再发布。

主程序会自动合并所有批次、按出生年排序人物，并在人物列表中按朝代分组。

## 数据边界与版权

- 诗词底库参考 `chinese-poetry`（MIT）；古文岛 / 古诗词网仅作生平与创作背景线索，不整站复制。
- 历史政区参考 CHGIS V6 / Hartwell（学术用途，非商用）；现代边界参考阿里云 DataV `area_selector` 导出的 GeoJSON，作为本地参照层，不作为在线底图。
- 地图底图只用腾讯 / 高德 / 百度 / 天地图；默认腾讯 GL JS，前端无 Key、GCJ-02；不使用 OSM / Google / Mapbox。
- 全站常驻「历史政区与疆域为示意性复原」提示；政权并立时必须标明归属。

代码采用 MIT 许可；原创文字、考据注释与数据整理采用 CC BY-NC-SA 4.0。第三方数据依各自许可单独遵守，详见 `LICENSE`。
