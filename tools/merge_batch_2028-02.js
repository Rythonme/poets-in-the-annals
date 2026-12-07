// 合并 2028-02 批次临时文件 → assets/data-batch-2028-02.js，gloss → assets/data-gloss.js
// 用法：node tools/merge_batch_2028-02.js
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");

const groups = [];
for (let i = 0; i < 10; i++) {
  const f = path.join(ROOT, "assets", `_tmp_batch_2028-02_g${i}.js`);
  if (!fs.existsSync(f)) { console.error(`MISSING ${f}`); process.exit(1); }
  const w = {};
  new Function("window", fs.readFileSync(f, "utf8"))(w);
  if (!w.DATA_BATCHES || !w.DATA_BATCHES.length) { console.error(`EMPTY batch in g${i}`); process.exit(1); }
  groups.push(w.DATA_BATCHES[0]);
}

// 现有库（主数据 + 历史批次）
global.window = {};
fs.readdirSync(path.join(ROOT, "assets")).filter(f => /^data-.*\.js$/.test(f) && f !== "data-hist-snapshots.js" && f !== "data-gloss.js" && !f.startsWith("_tmp")).forEach(f => require(path.join(ROOT, "assets", f)));
const existPersonIds = new Set((window.PERSONS || []).map(p => p.id));
(window.DATA_BATCHES || []).forEach(b => (b.persons || []).forEach(p => existPersonIds.add(p.id)));
const PL = Object.assign({}, window.PLACES || {});
(window.DATA_BATCHES || []).forEach(b => Object.assign(PL, b.places || {}));

// 校验
const roster = JSON.parse(fs.readFileSync(path.join(ROOT, "docs", "_roster_2028-02.json"), "utf8"));
const prefixOf = {};
roster.groups.forEach(g => g.persons.forEach(p => { prefixOf[p.id] = p.prefix; }));
const places = {};
const persons = [];
const gloss = {};
const errors = [];
const eventIds = new Map();

for (let gi = 0; gi < groups.length; gi++) {
  const g = groups[gi];
  Object.assign(places, g.places || {});
  (g.persons || []).forEach(p => {
    if (existPersonIds.has(p.id)) errors.push(`person id 已存在: ${p.id} (g${gi})`);
    if (persons.some(x => x.id === p.id)) errors.push(`person id 组间重复: ${p.id}`);
    if (!(p.birth <= p.death)) errors.push(`birth/death 异常: ${p.id} ${p.birth}/${p.death}`);
    if (!p.intro) errors.push(`缺 intro: ${p.id}`);
    const prefix = prefixOf[p.id];
    if (!prefix) errors.push(`roster 中无此人: ${p.id}`);
    (p.events || []).forEach(e => {
      if (eventIds.has(e.id)) errors.push(`event id 重复: ${e.id} (g${eventIds.get(e.id)} vs g${gi})`);
      eventIds.set(e.id, gi);
      if (prefix && e.id.indexOf(prefix) !== 0) errors.push(`event id 命名不符 ${p.id}: ${e.id} (应为 ${prefix}NN)`);
      if (["A", "B", "C", "存疑"].indexOf(e.conf) < 0) errors.push(`bad conf ${e.id}: ${e.conf}`);
      if (!PL[e.place] && !places[e.place]) errors.push(`unknown place ${e.place} (${e.id})`);
      if (!(e.refs || []).length) errors.push(`缺 refs ${e.id}`);
      if (!e.hist) errors.push(`缺 hist ${e.id}`);
      if (!e.year) errors.push(`缺 year ${e.id}`);
      if (e.work && !e.work.t) errors.push(`work 缺 t ${e.id}`);
    });
    persons.push(p);
  });
  Object.assign(gloss, g.gloss || {});
}

// gloss 键与 work.t 对齐：子代理可能写成《…（节选）》——按去尾部括号后的主名对齐并重命名键
const stripTail = (t) => String(t || "").replace(/（[^）]*）\s*$/, "").replace(/:：.*$/, "");
persons.forEach(p => (p.events || []).forEach(e => {
  if (!e.work) return;
  const t = e.work.t;
  if (gloss[t]) return;
  const hit = Object.keys(gloss).find(k => stripTail(k) === stripTail(t) && stripTail(t).length);
  if (hit) {
    gloss[t] = gloss[hit];
    delete gloss[hit];
  }
}));

// gloss 键与 work.t 对齐检查
persons.forEach(p => (p.events || []).forEach(e => {
  if (e.work && !gloss[e.work.t]) errors.push(`gloss 缺释义: ${e.work.t} (${e.id})`);
}));

if (errors.length) { console.error("ERRORS:\n" + errors.join("\n")); process.exit(1); }

// 生成正式批次文件
const fmt = (v) => JSON.stringify(v);
const lines = [];
lines.push(`// 2028-02 批次：新增 100 位诗人（先秦两汉魏晋南北朝隋 43 + 唐补遗 18 + 宋补遗 9 + 金元 8 + 明 12 + 清近代 10）。`);
lines.push(`// 每人 5 个代表节点，公元前年份为负数。由 10 个考据子代理分组生成，tools/merge_batch_2028-02.js 合并；勿手工重排。`);
lines.push(`window.DATA_BATCHES = window.DATA_BATCHES || [];`);
lines.push(`window.DATA_BATCHES.push({`);
lines.push(`  label: "2028-02",`);
lines.push(`  places: {`);
const placeKeys = Object.keys(places);
placeKeys.forEach((k, i) => lines.push(`    ${k}: ${fmt(places[k])}${i < placeKeys.length - 1 ? "," : ""}`));
lines.push(`  },`);
lines.push(`  persons: [`);
persons.forEach((p, i) => lines.push(`    ${fmt(p)}${i < persons.length - 1 ? "," : ""}`));
lines.push(`  ],`);
lines.push(`  gloss: ${fmt(gloss)}`);
lines.push(`});`);
fs.writeFileSync(path.join(ROOT, "assets", "data-batch-2028-02.js"), lines.join("\n") + "\n");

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
  // 原块最后一项可能无逗号，插入前给 inner 补逗号
  const innerFixed = inner.trimEnd().endsWith(",") ? inner : inner.replace(/(\s*)$/, ',$1');
  const newBlock = `window.WORK_GLOSS = {${innerFixed}\n${addLines.join("\n").replace(/,$/, "")}\n};`;
  fs.writeFileSync(glossPath, glossSrc.replace(block, newBlock));
}

let nodes = 0, withWork = 0;
persons.forEach(p => (p.events || []).forEach(e => { nodes++; if (e.work) withWork++; }));
console.log(`OK batch-2028-02: places+${placeKeys.length}, persons+${persons.length}, nodes+${nodes}, withWork+${withWork}, gloss+${added} (dup skipped ${Object.keys(gloss).length - added})`);
