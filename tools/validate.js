// 数据校验脚本：node tools/validate.js
// 校验：人物 id 唯一、事件 id 全局唯一、地点引用存在、置信度合法、refs 非空、
// 史笔句存在、patches 目标人物存在、比较引用有效、孤儿地点提示。
// 兼容两套字段名：长式（historyQuote/historySource/confidence/sources）与
// 批次紧凑式（hist/src/conf/refs）。
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ASSETS = path.join(__dirname, "..", "assets");
const files = fs.readdirSync(ASSETS)
  .filter(f => f.startsWith("data-") && f.endsWith(".js") && f !== "data-gloss.js")
  .sort();

const ctx = { window: {} };
for (const f of files) {
  vm.runInNewContext(fs.readFileSync(path.join(ASSETS, f), "utf8"), ctx, { filename: f });
}
const W = ctx.window;
const BASE = (W.PERSONS || []).slice();          // 主数据人物（data-persons.js）
const BATCHES = W.DATA_BATCHES || [];
const PLACES = Object.assign({}, W.PLACES || {});
const COMPARISONS = (W.COMPARISONS || []).slice();

const PERSONS = BASE.slice();
BATCHES.forEach(b => {
  Object.assign(PLACES, b.places || {});
  (b.persons || []).forEach(p => PERSONS.push(p));
  (b.comparisons || []).forEach(c => COMPARISONS.push(c));
});

const errs = [];
const warnings = [];

// 人物 id 唯一
const personIds = new Set();
PERSONS.forEach(p => {
  if (personIds.has(p.id)) errs.push("人物 id 重复: " + p.id);
  personIds.add(p.id);
});

// 收集事件：主数据 + 批次 persons + patches（各只计一次）
const ownerOf = {};
const eventIds = new Set();
const allEvents = [];
function addEvent(pid, e, src) {
  if (eventIds.has(e.id)) { errs.push("事件 id 重复: " + e.id + " (" + src + ")"); return; }
  eventIds.add(e.id);
  ownerOf[e.id] = pid;
  allEvents.push({ pid, e, src });
}
BASE.forEach(p => (p.events || []).forEach(e => addEvent(p.id, e, "主数据")));
BATCHES.forEach(b => {
  const label = b.label || b.id || "未命名批次";
  (b.persons || []).forEach(p => (p.events || []).forEach(e => addEvent(p.id, e, label)));
  (b.patches || []).forEach(pt => {
    if (!personIds.has(pt.personId)) errs.push(label + " patch 目标人物不存在: " + pt.personId);
    (pt.events || []).forEach(e => addEvent(pt.personId, e, label));
  });
});

// 字段校验
let confCount = { A: 0, B: 0, C: 0, "存疑": 0 };
allEvents.forEach(({ pid, e }) => {
  const conf = e.confidence || e.conf;
  if (!["A", "B", "C", "存疑"].includes(conf)) errs.push(e.id + " 置信度非法: " + conf);
  else confCount[conf]++;
  if (!PLACES[e.place]) errs.push(e.id + " 地点不存在: " + e.place);
  if (!(e.refs || e.sources || []).length) errs.push(e.id + " 缺少引用 refs/sources");
  if (!(e.hist || e.historyQuote)) errs.push(e.id + " 缺少史笔句 hist/historyQuote");
  if (!e.year) errs.push(e.id + " 缺少年份 year");
});

// 比较引用
COMPARISONS.forEach(c => {
  ["p1", "p2"].forEach(s => {
    const x = c[s];
    if (x && x.personId && x.eventId) {
      if (!ownerOf[x.eventId]) errs.push(c.id + " 比较引用无效: " + x.personId + "/" + x.eventId);
      else if (ownerOf[x.eventId] !== x.personId) errs.push(c.id + " 事件归属不符: " + x.eventId + " 属于 " + ownerOf[x.eventId]);
    }
  });
});

// 孤儿地点
const usedPlaces = new Set(allEvents.map(x => x.e.place).concat(COMPARISONS.map(c => c.place).filter(Boolean)));
Object.keys(PLACES).forEach(k => { if (!usedPlaces.has(k)) warnings.push("地点未被引用: " + k); });

// 每人节点数与 A+B 占比
const cnt = {};
allEvents.forEach(x => cnt[x.pid] = (cnt[x.pid] || 0) + 1);
const under10 = PERSONS.filter(p => (cnt[p.id] || 0) < 10);
const total = allEvents.length;
console.log("=== 校验结果 ===");
console.log("人物:", PERSONS.length, " 事件:", total, " 地点:", Object.keys(PLACES).length, " 比较:", COMPARISONS.length);
console.log("置信度分布:", JSON.stringify(confCount), " A+B 占比:", ((confCount.A + confCount.B) / total * 100).toFixed(1) + "%");
console.log("节点数<10 的人物:", under10.length, under10.map(p => p.name + "(" + (cnt[p.id] || 0) + ")").join(" "));
if (errs.length) {
  console.log("ERRORS(" + errs.length + "):");
  errs.forEach(e => console.log("  - " + e));
} else {
  console.log("ERRORS 0");
}
if (warnings.length) {
  console.log("WARNINGS(" + warnings.length + "):");
  warnings.forEach(w => console.log("  - " + w));
}
process.exit(errs.length ? 1 : 0);
