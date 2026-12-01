# 史笔诗心 · 每月更新计划（2026-12 — 2027-11）

> **进度更新（2026-12-01）**：**后 60 人节点补齐已全部完成**——`2027-07` 至 `2027-12` 六个批次落库，50 人每人 10 节点（张若虚 7、张旭 8 如实定档），全库 **100 人 / 996 节点 / 217 地点 / 8 比较**，校验 0 错误（`tools/validate.js`），A+B 占 79.4%。事件 id 全局唯一（修复李煜/柳永/陆游/林逋/吴伟业前缀撞车），释义层 263 标题全覆盖。腾讯地图 Key 已上线，公开站鉴权恢复。后续月份转入**考据抽查复核、比较图谱扩充、历史政区快照试点**。下表为原基线。

## 总原则

- **一个月一个批次文件**：`assets/data-batch-YYYY-MM.js`，只追加、不覆写历史批次。
- **质量门禁**：每节点至少 2 处出处；A/B 级占比 ≥ 80%；C 级必须写「待考」；「存疑」不落针。
- **比较门禁**：只取 A/B 级节点；每格控制单一变量；异途异世必须绑定共同母题；每人每象限最多 5 条。
- **发布节奏**：每月最后一个周末冻结数据、跑校验、更新看板与变更日志，下月 1 日发布。
- **可复现**：任何界面状态都能由 URL 深链复现（`view/person/i/place/year/quad/cmp`）。

## 月度排期

| 月份 | 主题 | 交付内容 | 验收门槛 |
|---|---|---|---|
| **2026-12** | ✅ 40 人达成（已完成） | 补齐一期 30 人 + 新增 10 人；142 节点；8 条比较；柳宗元节点转入正式比较 | 40 人 / 142 节点；引用零错误；已兑现 |
| **2027-01** | ✅ 100 人达成 + 前端重构（已完成） | 新增 60 人（唐 22、宋 20、金元明清近代 18）；释义层 99% 覆盖；地图 ≤1/2 + 检索筛选 + 代表作原文释义 | 100 人 / 581 节点；引用零错误；已兑现 |
| **顺延** | 合规复核 → Pages 公测 | 100 人齐备后启动全量合规复核；通过后建公开站、启用 Pages、README / LICENSE / 合规清单上线 | 无前端 Key；页面合规提示常驻；深链在公开站可用 |
| **2027-02** | 初唐—盛唐深挖 | 4 人补至每人 10 节点（陈子昂、张九龄、王之涣、崔颢）；新增「同途异世」比较 3 条 | 新增 ≥ 30 节点；出处完整率 100% |
| **2027-03** | 边塞与漫游 | 高适、岑参、王昌龄、刘长卿补齐；新增边塞母题比较 | 新增 ≥ 40 节点；轮台 / 龙标等存疑坐标标注到位 |
| **2027-04** | 中唐贬谪群 | 韩愈、柳宗元、刘禹锡、元稹补齐；贬谪四象限专题 | 新增 ≥ 40 节点；比较均通过控制变量检查 |
| **2027-05** | 晚唐与词体初兴 | 白居易、李商隐、杜牧、李贺、温庭筠补齐；花间词线索 | 新增 ≥ 50 节点；A/B 占比 ≥ 80% |
| **2027-06** | 北宋词心 | 柳永、欧阳修、王安石、黄庭坚、秦观、周邦彦补齐 | 新增 ≥ 60 节点；汴京 / 江宁同城异政权标注清晰 |
| **2027-07** | 南渡与恢复 | 李清照、辛弃疾、陆游、张孝祥、范成大补齐 | 新增 ≥ 50 节点；金 / 宋辖境标注无歧义 |
| **2027-08** | 南宋末年 | 姜夔、杨万里、文天祥补齐；「离乱」母题专题 | 新增 ≥ 30 节点；零丁洋示意坐标注明范围 |
| **2027-09** | 近现代流寓 | 王国维、秋瑾补齐；近代上海 / 绍兴专题 | 新增 ≥ 20 节点；近代地名的政区归属准确 |
| **2027-10** | 历史政区层试点 | 选取 3 个年份做 CHGIS / Hartwell 快照试点；DataV 现代边界本地打包 | 每快照附来源与年代；仍标注「示意性复原」 |
| **2027-11** | 年度总审与 v1.0 | 全量考据复核、去重、比较图谱瘦身；发布 v1.0 与年度变更报告 | 40 人全 10 节点；可视化比较 ≤ 每象限 20 条；开源许可与引用页完备 |

## 每月固定操作清单

1. 备份上月批次文件，新建本月批次文件。
2. 按 SOP 六步考据：文献定位 → 古今对照 → 当年政区归属 → 坐标落点 → 置信度评级 → 人工复核。
3. 在 `index.html` 引入新批次脚本。
4. 跑数据校验（见下），确保 0 错误。
5. 本地预览四视角与四象限，检查深链、键盘、移动端。
6. 更新 `kanban_data.js` 任务状态与 `CHANGELOG.md`。
7. 提交 GitHub，确认 Pages 自动发布成功。
8. 追加当日工作日志到 `.workbuddy/memory/YYYY-MM-DD.md`。

## 校验脚本（Node）

```bash
node -e "
global.window={};
require('./assets/config.js');require('./assets/data-places.js');
require('./assets/data-persons.js');require('./assets/data-comparisons.js');
require('./assets/data-batch-2026-12.js'); // 按实际月份替换 / 增加
const W=window,PL=Object.assign({},W.PLACES),PE=W.PERSONS.slice(),CO=W.COMPARISONS.slice();
W.DATA_BATCHES.forEach(b=>{Object.assign(PL,b.places);(b.persons||[]).forEach(p=>PE.push(p));(b.comparisons||[]).forEach(c=>CO.push(c));});
let err=[],ids=new Set(PE.map(p=>p.id));
PE.forEach(p=>(p.events||[]).forEach(e=>{
  if(!PL[e.place]) err.push(e.id+' bad place');
  if(!['A','B','C','存疑'].includes(e.confidence||e.conf)) err.push(e.id+' bad conf');
}));
if(ids.size!==PE.length) err.push('duplicate person ids');
CO.forEach(c=>['p1','p2'].forEach(s=>{const x=c[s];
  if(x.personId&&!PE.find(p=>p.id===x.personId).events.some(e=>e.id===x.eventId)) err.push(c.id+' bad ref');
}));
console.log('ERRORS',err.length,err.join(' | '));
console.log('persons',PE.length,'events',PE.reduce((n,p)=>n+p.events.length,0),'comparisons',CO.length);
"
```

期望输出：`ERRORS 0`。任何非零错误都必须修复后再发布。
