// Poets in the Annals 项目进展看板数据
// 任务状态变更后只需修改本文件，刷新 kanban.html 即可生效
window.KANBAN_DATA = {
  "project": "Poets in the Annals · 史笔诗心",
  "updated": "2026-12-08 21:10",
  "summary": {
    "total": 49,
    "done": 42,
    "doing": 0,
    "todo": 7,
    "blocked": 0
  },
  "tasks": [
    {
      "id": "P0-1",
      "phase": "P0 立项",
      "title": "检索同类项目，判断是否撞车",
      "desc": "三线检索完成。结论：外部撞车严重，需差异化定位。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P0-2",
      "phase": "P0 立项",
      "title": "拟定差异化设计方案 v0.1",
      "desc": "确定「史笔—诗心」定位与数据模型、技术架构、路线图。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P0-3",
      "phase": "P0 立项",
      "title": "用户拍板四项决策",
      "desc": "已确认：转向史笔诗心 / 一期 30 人 / 本地站先行并规划公开站 / 历史地图须考据 / 四象限比较。",
      "status": "已完成",
      "owner": "用户",
      "updated": "2026-11-30"
    },
    {
      "id": "P0-4",
      "phase": "P0 立项",
      "title": "升级设计方案至 v0.2",
      "desc": "新增全局逻辑架构、四象限比较体系、历史政区考据 SOP、30 人名单、双阶段发布路径。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P0-5",
      "phase": "P0 立项",
      "title": "确认 30 人名单与母题标签体系",
      "desc": "用户已同意 30 人名单（含王国维、秋瑾）与母题标签体系；后续扩展至 40 人。",
      "status": "已完成",
      "owner": "用户",
      "updated": "2026-11-30"
    },
    {
      "id": "P1-1",
      "phase": "P1 样板批",
      "title": "历史政区考据 SOP 落地与样例",
      "desc": "已在 30 个节点中落实 A/B/C 分级、出处与当年政区文字考据；未绘制未经查证的历史边界。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P1-2",
      "phase": "P1 样板批",
      "title": "建立 3 人样板数据（李白/杜甫/苏轼 × 10 节点）",
      "desc": "李白、杜甫、苏轼各 10 节点，共 30 个；字段含史笔句、作品、出处、置信度与异说。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P1-3",
      "phase": "P1 样板批",
      "title": "搭建静态站骨架与腾讯地图底图",
      "desc": "零构建静态站已建；腾讯 GL JS 代理模式无前端 Key；DataV 边界暂未绘制。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P1-4",
      "phase": "P1 样板批",
      "title": "实现史笔—诗心双栏对读组件",
      "desc": "左史书原文、右同期作品，点击反向定位地图站点。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P1-5",
      "phase": "P1 样板批",
      "title": "实现时间轴逐站播放与深链",
      "desc": "键盘控制、空格播放、四视角切换与 URL 深链均已实现。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-1",
      "phase": "P2 一期 30 人",
      "title": "完成 30 人约 300–450 个事件锚点",
      "desc": "分四批生产，每批过考据复核；A/B 级占比目标 ≥80%。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-2",
      "phase": "P2 一期 30 人",
      "title": "实现四象限比较体系",
      "desc": "8 条比较已上线，覆盖四象限；控制变量 + 母题纽带 + 数量上限均已落实。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-3",
      "phase": "P2 一期 30 人",
      "title": "实现一地/一时视角与情绪曲线",
      "desc": "地点切片、年份切片、情绪标签时序图；四视角联动不错位。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-4",
      "phase": "P2 一期 30 人",
      "title": "接入全唐诗宋词检索底库",
      "desc": "chinese-poetry 公有领域语料；分片加载，不强制落点。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-5",
      "phase": "P2 一期 30 人",
      "title": "考据数据自动校验脚本",
      "desc": "检查出处完整、置信度合法、坐标范围、年份顺序、比较关系约束。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-1",
      "phase": "P3 双站发布",
      "title": "DataV GeoJSON 本地打包与政区叠加",
      "desc": "现代边界作参照层，历史政区按年份快照叠加，不实时调用外部接口。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-2",
      "phase": "P3 双站发布",
      "title": "版权审查与数据来源页",
      "desc": "网站内容仅作线索；确认 CHGIS/Hartwell 授权；逐节点标注出处。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-3",
      "phase": "P3 双站发布",
      "title": "本地静态站验收",
      "desc": "40 人 / 142 节点本地静态站可运行；语法与数据引用校验零错误。",
      "status": "已完成",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-4",
      "phase": "P3 双站发布",
      "title": "公开在线站部署与多端测试",
      "desc": "自有腾讯 Key + Referer 白名单；占位符提交；桌面/移动测试。",
      "status": "待办",
      "owner": "待分配",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-6",
      "phase": "P2 扩至 40 人",
      "title": "人物扩充至 40 人",
      "desc": "新增 10 人（陈子昂、崔颢、张九龄、王之涣、刘长卿、姜夔、杨万里、范成大、张孝祥、文天祥），合计 40 人 / 142 节点 / 96 地点；引用校验 0 错误。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-7",
      "phase": "P2 扩至 40 人",
      "title": "制定每月更新计划",
      "desc": "docs/MONTHLY_PLAN.md：2026-12 至 2027-11 逐月主题、交付内容、验收门槛与固定操作清单。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-5",
      "phase": "P3 双站发布",
      "title": "GitHub Pages 发布准备",
      "desc": "README / LICENSE / CHANGELOG / 发布合规清单 / Pages workflow 已就绪，待 40 人数据冻结后上线。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-8",
      "phase": "P2 深度补齐",
      "title": "补齐唐前期 10 人至 10 节点",
      "desc": "2027-01 批次：王维、孟浩然、高适、岑参、陈子昂、张九龄、王之涣、崔颢、王昌龄、刘长卿各补 7 节点。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-9",
      "phase": "P2 深度补齐",
      "title": "补齐唐中晚与五代 11 人至 10 节点",
      "desc": "2027-02 批次：白居易、韩愈、柳宗元、刘禹锡、元稹、李商隐、杜牧、李贺、韦应物、温庭筠、李煜各补 7 节点。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-10",
      "phase": "P2 深度补齐",
      "title": "补齐宋代 14 人至 10 节点",
      "desc": "2027-03 批次：辛弃疾、李清照、柳永、欧阳修、王安石、黄庭坚、陆游、秦观、周邦彦、姜夔、杨万里、范成大、张孝祥、文天祥各补 7 节点。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P2-11",
      "phase": "P2 深度补齐",
      "title": "补齐近代 2 人并完成全量校验",
      "desc": "2027-04 批次：王国维、秋瑾各补 7 节点；全量 40 人 / 401 节点 / 136 地点 / 8 比较，引用错误 0，A/B 占 84%。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P3-6",
      "phase": "P3 双站发布",
      "title": "创建 GitHub 私有仓库并首次提交",
      "desc": "授权已完成；私有仓库 https://github.com/Rythonme/poets-in-the-annals 已建（PRIVATE，main），首次提交已推送。Pages workflow 因 OAuth 缺 workflow scope 暂缓，本地保留待上线补入。",
      "status": "已完成",
      "owner": "用户 + WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P4-1",
      "phase": "P4 前端重构",
      "title": "检索网页设计技巧并重构布局",
      "desc": "参考 NN/g 搜索UI/筛选器/列表条目原则；地图压缩至 ≤1/2；常驻检索框 + 朝代 chips + 排序 + 卡片密度 + 分组折叠；键盘让位输入框。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P4-2",
      "phase": "P4 前端重构",
      "title": "代表作原文 + 释义展示",
      "desc": "右侧详情强化为史笔句 + 代表作原文 + 释义 + 背景；新增 data-gloss.js 释义层，201 首作品 99% 覆盖（含卷次后缀主名匹配）。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P4-3",
      "phase": "P4 人物扩充",
      "title": "人物扩至 100 人",
      "desc": "新增 2027-05（唐 22）、2027-06（宋 20 + 金元明清近代 18）。总计 100 人 / 581 节点 / 149 地点 / 8 比较，引用错误 0，A/B 占 80%。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P4-4",
      "phase": "P4 人物扩充",
      "title": "100 人齐备后再做合规复核",
      "desc": "本地站合规复核通过（docs/COMPLIANCE_REVIEW.md）；两项上线阻塞项已解决，站点已公开上线并复验无明文 Key。",
      "status": "已完成",
      "owner": "用户 + WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P5-1",
      "phase": "P5 合规与发布",
      "title": "本地站合规复核（地图/数据/版权/隐私）",
      "desc": "100 人后复核完成：地图服务商与 Key、GCJ-02、考据分级、政区归属、第三方许可、版权与隐私全部通过；修复许可证旧英文名、页面许可入口、存疑落针防线。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P5-2",
      "phase": "P5 合规与发布",
      "title": "时间轴移至地图正下方",
      "desc": "时间轴从左栏改为地图下方横向站点条带，当前站点自动滚入可视区；左栏保留纯人物列表。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P5-3",
      "phase": "P5 合规与发布",
      "title": "GitHub Pages 公开上线",
      "desc": "地图直连方案落地（无Key无代理）→ workflow 授权（设备码）→ workflow 补入推送 → 转公开 → 开 Pages → 部署成功。在线地址 https://rythonme.github.io/poets-in-the-annals/ ，复验通过。",
      "status": "已完成",
      "owner": "用户 + WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P5-4",
      "phase": "P5 合规与发布",
      "title": "界面四项修复（时间轴/鉴权/全文链接/右栏）",
      "desc": "时间轴改网格铺满占比增大；地图动态加载 GL JS 并留 mapKey 配置槽（待用户申请腾讯 Key 填入）；作品卡加古诗文网全文外链；右栏新增诗人档案块。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-11-30"
    },
    {
      "id": "P5-5",
      "phase": "P5 合规与发布",
      "title": "后 60 人节点补齐（分月批次）",
      "desc": "2027-07 至 2027-12 六个批次全部完成：50 人各补 7 节点至 10 节点（张若虚 7、张旭 8 为史传所限如实定档）；全库 100 人 / 996 节点 / 217 地点 / 8 比较，校验 0 错误，A+B 占 79.4%。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-6",
      "phase": "P5 合规与发布",
      "title": "地图 Key 配置与公开站鉴权修复",
      "desc": "用户申请腾讯 WebGL JS Key 并绑定域名白名单 rythonme.github.io，填入 config.js；app.js 区分代理模式（不拼 Key）与直连模式（拼 Key）；线上部署复验通过。",
      "status": "已完成",
      "owner": "用户 + WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-7",
      "phase": "P5 合规与发布",
      "title": "数据卫生加固：事件 id 全局唯一",
      "desc": "发现并修复存量数据 4 组跨人物事件 id 撞车（李煜/柳永/陆游三方共用 ly 前缀、林逋 lb 撞李白、吴文英/吴伟业共用 wwy），精准改名并落库正式校验脚本 tools/validate.js。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-8",
      "phase": "P5 合规与发布",
      "title": "释义层补全至全覆盖",
      "desc": "data-gloss.js 从 218 条增至 279 条，263 个作品标题全部有白话释义覆盖（含精确主名/子名匹配），glossOf 五级匹配全通过。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-9",
      "phase": "P5 合规与发布",
      "title": "比较图谱扩充 8→23",
      "desc": "新增 cmp_09–cmp_23，四象限 6/6/6/5 均衡覆盖；全部 eventId/年份/地点经核验，控制变量与母题纽带纪律执行，出处 ≥2。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-10",
      "phase": "P5 合规与发布",
      "title": "CHGIS 历史政区快照试点（本地）",
      "desc": "管线 tools/build_chgis_snapshot.py 落库；清 1820 快照（32 省/320 府，含南海诸岛）本地图层开关可用；因 CHGIS EULA 禁再分发，派生数据不进仓库（docs/CHGIS_SNAPSHOT.md）。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P5-11",
      "phase": "P5 合规与发布",
      "title": "页面优化一批",
      "desc": "分享按钮（深链复制）、地图全图按钮、象限计数、移动端滚动约束、滚动条/微交互、favicon 与 OG 信息。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-01"
    },
    {
      "id": "P6-1",
      "phase": "P6 素材借鉴与扩充",
      "title": "四篇公众号素材评估",
      "desc": "江山时序/古诗库/宋词诗卡/唐诗诗卡评估完成，全部不下载整合（GPL 冲突与版权红线），产出可落地借鉴清单 docs/REFERENCE_UPDATE_2026-12-02.md。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-02"
    },
    {
      "id": "P6-2",
      "phase": "P6 素材借鉴与扩充",
      "title": "高优先级借鉴①：人生路线深链短链",
      "desc": "新增 route=1 参数与「人生路线」按钮：全程轨迹总览 + 站点一览卡，URL 即可分享复现；writeUrl/readUrl 拓展完成。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-02"
    },
    {
      "id": "P6-3",
      "phase": "P6 素材借鉴与扩充",
      "title": "高优先级借鉴②：比较条目互链",
      "desc": "比较卡甲/乙加「查看完整生平」跳转（定位到引用节点）；事件卡新增「亦见·相关比较」入口跳 compare 视图。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-02"
    },
    {
      "id": "P6-4",
      "phase": "P6 素材借鉴与扩充",
      "title": "100 人作品与轨迹扩充（+2 节点/人）",
      "desc": "2028-01 批次：10 组子代理并行生成 200 节点（143 篇系年作品与释义），张若虚/张旭如实定档；修复 15 处跨批次地点冲突，validate.js 0 错误。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-02"
    },
    {
      "id": "P7-1",
      "phase": "P7 扩至 200 人",
      "title": "新增 100 位诗人（先秦—近代）",
      "desc": "2028-02 批次：先秦两汉/魏晋/南北朝隋/唐宋金元明清近代全线覆盖，每人 5 个代表节点；+500 节点/+206 系年作品/+186 地点；校验 0 错误。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-07"
    },
    {
      "id": "P7-2",
      "phase": "P7 扩至 200 人",
      "title": "公元前纪年支持与朝代动态分组",
      "desc": "fmtYear 负数年份显示「前X年」，时间轴/卡片/路线/一时视角全适配；人物列表分组按最早生年动态排序（先秦→近代）。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-07"
    },
    {
      "id": "P7-3",
      "phase": "P7 扩至 200 人",
      "title": "新增人物骨架补齐（5→10 节点）",
      "desc": "2028-03 批次：2028-02 的 100 位新人物每人 +5 节点补至 10（张若虚史传所限 9），+500 节点/+116 系年作品/+62 地点；校验 0 错误，A+B 73.8%。",
      "status": "已完成",
      "owner": "WorkBuddy",
      "updated": "2026-12-08"
    }
  ]
};
