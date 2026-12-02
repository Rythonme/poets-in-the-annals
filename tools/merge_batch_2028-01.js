// 合并 2028-01 批次临时文件 → assets/data-batch-2028-01.js，gloss → assets/data-gloss.js
// 用法：node tools/merge_batch_2028-01.js
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

const groups = [];
for (let i = 0; i < 10; i++) {
  const f = path.join(ROOT, "assets", `_tmp_batch_2028-01_g${i}.js`);
  if (!fs.existsSync(f)) { console.error(`MISSING ${f}`); process.exit(1); }
  const w = {};
  new Function("window", fs.readFileSync(f, "utf8"))(w);
  if (!w.DATA_BATCHES || !w.DATA_BATCHES.length) { console.error(`EMPTY batch in g${i}`); process.exit(1); }
  groups.push(w.DATA_BATCHES[0]);
}

// 汇总
const places = {};
const patches = [];
const gloss = {};
const seenEvent = new Map(); // id -> groupId
const errors = [];
const patchPersonIds = new Set(groups.flatMap(g => (g.patches || []).map(p => p.personId)));

for (let gi = 0; gi < groups.length; gi++) {
  const g = groups[gi];
  Object.assign(places, g.places || {});
  (g.patches || []).forEach(pt => {
    (pt.events || []).forEach(e => {
      if (seenEvent.has(e.id)) errors.push(`dup id ${e.id} (g${seenEvent.get(e.id)} vs g${gi})`);
      seenEvent.set(e.id, gi);
      if (["A", "B", "C", "存疑"].indexOf(e.conf) < 0) errors.push(`bad conf ${e.id}: ${e.conf}`);
      if (!e.work) return;
      const t = e.work.t;
      if (!t) { errors.push(`work missing t: ${e.id}`); return; }
      if (gloss[t] && gloss[t] !== (g.gloss || {})[t]) errors.push(`gloss conflict: ${t}`);
    });
  });
  Object.assign(gloss, g.gloss || {});
}

// 节点不落新地点的引用检查（place 必须在现有库、历史批次或本批新增中）
global.window = {};
fs.readdirSync(path.join(ROOT, "assets")).filter(f => /^data-.*\.js$/.test(f) && f !== "data-hist-snapshots.js" && f !== "data-gloss.js" && !f.startsWith("_tmp")).forEach(f => require(path.join(ROOT, "assets", f)));
const PL = Object.assign({}, window.PLACES || {});
(window.DATA_BATCHES || []).forEach(b => Object.assign(PL, b.places || {}));
Object.assign(PL, places);
groups.forEach(g => (g.patches || []).forEach(pt => (pt.events || []).forEach(e => {
  if (!PL[e.place]) errors.push(`unknown place ${e.place} (${e.id})`);
  if (!patchPersonIds.has(pt.personId)) errors.push(`unknown personId ${pt.personId}`);
})));

if (errors.length) { console.error("ERRORS:\n" + errors.join("\n")); process.exit(1); }

// 生成正式批次文件
const fmt = (v) => JSON.stringify(v);
const lines = [];
lines.push(`// 2028-01 批次：100 人作品与轨迹扩充（每人 +2 节点，尽量附系年作品与释义）。`);
lines.push(`// 由 10 个考据子代理分组生成，tools/merge_batch_2028-01.js 合并；勿手工重排。`);
lines.push(`window.DATA_BATCHES = window.DATA_BATCHES || [];`);
lines.push(`window.DATA_BATCHES.push({`);
lines.push(`  label: "2028-01",`);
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
fs.writeFileSync(path.join(ROOT, "assets", "data-batch-2028-01.js"), lines.join("\n") + "\n");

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
groups.forEach(g => (g.patches || []).forEach(pt => (pt.events || []).forEach(e => { nodes++; if (e.work) withWork++; })));
console.log(`OK batch-2028-01: places+${Object.keys(places).length}, nodes+${nodes}, withWork+${withWork}, gloss+${added} (dup skipped ${Object.keys(gloss).length - added})`);
