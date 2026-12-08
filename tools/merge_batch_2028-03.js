// 合并 2028-03 批次临时文件 → assets/data-batch-2028-03.js，gloss → assets/data-gloss.js
// 目标：2028-02 批次的 100 位新人物每人 +5 节点（5→10），+500 节点
// 用法：node tools/merge_batch_2028-03.js
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

// 先加载现有库（含历史批次）供校验
global.window = {};
fs.readdirSync(path.join(ROOT, "assets")).filter(f => /^data-.*\.js$/.test(f) && f !== "data-hist-snapshots.js" && f !== "data-gloss.js" && !f.startsWith("_tmp")).forEach(f => require(path.join(ROOT, "assets", f)));
const PL = Object.assign({}, window.PLACES || {});
(window.DATA_BATCHES || []).forEach(b => Object.assign(PL, b.places || {}));
// 现有 200 人的事件 id 与 person id
const existPersons = window.PERSONS.slice();
(window.DATA_BATCHES || []).forEach(b => {
  (b.persons || []).forEach(p => existPersons.push(p));
  (b.patches || []).forEach(pt => { const t = existPersons.find(x => x.id === pt.personId); if (t) (pt.events || []).forEach(e => t.events.push(e)); });
});
const existPersonIds = new Set(existPersons.map(p => p.id));
const existEventIds = new Set(existPersons.flatMap(p => p.events.map(e => e.id)));
// 2028-02 目标 100 人（本批 patches 的合法 personId）
const batch2 = (window.DATA_BATCHES || []).find(b => b.label && String(b.label).startsWith("2028-02"));
const targetIds = new Set(batch2.persons.map(p => p.id));
const prefixByPerson = {};
batch2.persons.forEach(p => { prefixByPerson[p.id] = p.events[0].id.replace(/[0-9]+$/, ""); });
// 现有事件"同年同地"集合——按同一人物查重（同一年多位诗人同在一地属正常）
const yearPlaceByPerson = {};
existPersons.forEach(p => { yearPlaceByPerson[p.id] = new Set(p.events.map(e => e.year + "@" + e.place)); });

const groups = [];
for (let i = 0; i < 10; i++) {
  const f = path.join(ROOT, "assets", `_tmp_batch_2028-03_g${i}.js`);
  if (!fs.existsSync(f)) { console.error(`MISSING ${f}`); process.exit(1); }
  const w = {};
  new Function("window", fs.readFileSync(f, "utf8"))(w);
  if (!w.DATA_BATCHES || !w.DATA_BATCHES.length) { console.error(`EMPTY batch in g${i}`); process.exit(1); }
  groups.push(w.DATA_BATCHES[0]);
}

// 汇总与校验
const places = {};
const patches = [];
const gloss = {};
const seenEvent = new Map();
const errors = [];

for (let gi = 0; gi < groups.length; gi++) {
  const g = groups[gi];
  Object.keys(g.places || {}).forEach(k => {
    if (PL[k] || places[k]) errors.push(`place id 冲突: ${k} (g${gi})`);
  });
  Object.assign(places, g.places || {});
  (g.patches || []).forEach(pt => {
    if (!targetIds.has(pt.personId)) errors.push(`personId 不在 2028-02 目标集: ${pt.personId} (g${gi})`);
    const own = yearPlaceByPerson[pt.personId] || new Set();
    (pt.events || []).forEach(e => {
      if (seenEvent.has(e.id)) errors.push(`dup id ${e.id} (g${seenEvent.get(e.id)} vs g${gi})`);
      if (existEventIds.has(e.id)) errors.push(`event id 与现有库冲突: ${e.id}`);
      seenEvent.set(e.id, gi);
      const pre = prefixByPerson[pt.personId];
      if (pre && !new RegExp("^" + pre + "(0[6-9]|10)$").test(e.id)) errors.push(`event id 命名不符 ${pt.personId}: ${e.id} (应为 ${pre}06..10)`);
      if (["A", "B", "C", "存疑"].indexOf(e.conf) < 0) errors.push(`bad conf ${e.id}: ${e.conf}`);
      if (!e.hist) errors.push(`缺 hist ${e.id}`);
      if (e.year === undefined || e.year === null) errors.push(`缺 year ${e.id}`);
      if (!(e.refs || []).length) errors.push(`缺 refs ${e.id}`);
      if (e.place && !PL[e.place] && !places[e.place]) errors.push(`unknown place ${e.place} (${e.id})`);
      if (e.place && own.has(e.year + "@" + e.place)) errors.push(`同年同地重复: ${e.id} ${e.year}@${e.place}`);
      if (e.place) own.add(e.year + "@" + e.place);
      if (e.work) {
        const t = e.work.t;
        if (!t) { errors.push(`work missing t: ${e.id}`); return; }
        // gloss 键对齐：t 带「（节选）」尾缀时自动改写 gloss 键
        const strip = s => String(s).replace(/（节选）$/, "").trim();
        const base = strip(t);
        if (!(g.gloss || {})[t] && (g.gloss || {})[base]) g.gloss[base] = g.gloss[base]; // no-op keep
      }
    });
    patches.push(pt);
  });
  Object.assign(gloss, g.gloss || {});
}

// gloss 覆盖检查（对齐 work.t；容差：前缀/主名不强制，只查完全缺失）
patches.forEach(pt => (pt.events || []).forEach(e => {
  if (!e.work) return;
  const t = e.work.t;
  if (!gloss[t]) {
    const base = t.replace(/（节选）$/, "").trim();
    if (!gloss[base]) errors.push(`gloss 缺释义: ${t} (${e.id})`);
  }
}));

if (errors.length) { console.error("ERRORS:\n" + errors.join("\n")); process.exit(1); }

// 生成正式批次文件
const fmt = v => JSON.stringify(v);
const lines = [];
lines.push(`// 2028-03 批次：100 位新人物节点补齐（每人 +5 节点，5→10，尽量附系年作品与释义）。`);
lines.push(`// 由 10 个考据子代理分组生成，tools/merge_batch_2028-03.js 合并；勿手工重排。`);
lines.push(`window.DATA_BATCHES = window.DATA_BATCHES || [];`);
lines.push(`window.DATA_BATCHES.push({`);
lines.push(`  label: "2028-03",`);
lines.push(`  places: {`);
const placeKeys = Object.keys(places);
placeKeys.forEach((k, i) => lines.push(`    ${k}: ${fmt(places[k])}${i < placeKeys.length - 1 ? "," : ""}`));
lines.push(`  },`);
lines.push(`  patches: [`);
groups.forEach(g => (g.patches || []).forEach(pt => lines.push(`    ${fmt(pt)},`)));
if (lines[lines.length - 1].endsWith(",")) lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1);
lines.push(`  ],`);
lines.push(`  gloss: ${fmt(gloss)}`);
lines.push(`});`);
fs.writeFileSync(path.join(ROOT, "assets", "data-batch-2028-03.js"), lines.join("\n") + "\n");

// gloss 并入 data-gloss.js（键已存在则跳过）
const glossPath = path.join(ROOT, "assets", "data-gloss.js");
const glossSrc = fs.readFileSync(glossPath, "utf8");
const m = glossSrc.match(/window\.WORK_GLOSS = \{([\s\S]*?)\n\};/);
if (!m) { console.error("cannot locate WORK_GLOSS block"); process.exit(1); }
const existing = new Set([...glossSrc.matchAll(/"((?:[^"\\]|\\.)*)"\s*:/g)].map(x => JSON.parse(`"${x[1]}"`)));
const addLines = [];
let added = 0;
Object.keys(gloss).forEach(k => {
  if (existing.has(k)) return;
  existing.add(k);
  addLines.push(`  ${JSON.stringify(k)}: ${JSON.stringify(gloss[k])},`);
  added++;
});
if (addLines.length) {
  const block = m[0];
  const inner = m[1];
  const newBlock = `window.WORK_GLOSS = {${inner}\n${addLines.join("\n")}\n};`;
  fs.writeFileSync(glossPath, glossSrc.replace(block, newBlock));
}

// 统计
let nodes = 0, withWork = 0;
patches.forEach(pt => (pt.events || []).forEach(e => { nodes++; if (e.work) withWork++; }));
console.log(`OK batch-2028-03: places+${Object.keys(places).length}, nodes+${nodes}, withWork+${withWork}, gloss+${added} (dup skipped ${Object.keys(gloss).length - added})`);
