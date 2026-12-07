// 史笔诗心 · 前端交互逻辑
(function () {
  "use strict";

  const CFG = window.APP_CONFIG;
  const BATCHES = window.DATA_BATCHES || [];

  // 月度批次合并：主数据保持不动，新批次文件按 id 顺序追加即可。
  const PLACES = Object.assign({}, window.PLACES);
  const PERSONS = window.PERSONS.slice();
  const COMPARISONS = window.COMPARISONS.slice();

  function normEvent(e) {
    return {
      id: e.id, year: e.year, era: e.era || "", place: e.place, title: e.title,
      historyQuote: e.hist || "", historySource: e.src || "",
      work: e.work ? {
        title: e.work.t, year: e.work.y || e.year,
        text: e.work.text || "", background: e.work.bg || ""
      } : null,
      motifs: e.motifs || [], moods: e.moods || [],
      confidence: e.conf || "B", sources: e.refs || [], note: e.note || ""
    };
  }

  BATCHES.forEach(function (b) {
    Object.assign(PLACES, b.places || {});
    (b.persons || []).forEach(function (p) {
      PERSONS.push({
        id: p.id, name: p.name, courtesy: p.courtesy || "", dynasty: p.dynasty,
        birth: p.birth, death: p.death, birthplace: p.birthplace || "",
        intro: p.intro || "", tier: p.tier || b.label,
        events: (p.events || []).map(normEvent)
      });
    });
    // 深度补齐批次：向既有人物追加节点，不改动主数据文件。
    (b.patches || []).forEach(function (pt) {
      const target = PERSONS.find(function (p) { return p.id === pt.personId; });
      if (target) (pt.events || []).forEach(function (e) { target.events.push(normEvent(e)); });
    });
    (b.comparisons || []).forEach(function (c) { COMPARISONS.push(c); });
  });

  // 时间顺序：出生年升序，便于在人物列表中形成历史长河。
  PERSONS.sort(function (a, b) { return a.birth - b.birth; });
  PERSONS.forEach(function (p) {
    p.events.sort(function (a, b) { return a.year - b.year; });
  });

  const GLOSS = window.WORK_GLOSS || {};

  const state = {
    view: "life",
    personId: "li_bai",
    eventIndex: 0,
    routeView: false,
    placeId: "huangzhou",
    year: 1082,
    quadrant: "同途同世",
    cmpIndex: 0,
    playing: false,
    timer: null,
    query: "",
    dynasty: "全部",
    sort: "birth",
    cardMode: "standard",
    collapsed: {}
  };

  const el = {
    views: document.getElementById("views"),
    leftTitle: document.getElementById("leftTitle"),
    leftContent: document.getElementById("leftContent"),
    rightContent: document.getElementById("rightContent"),
    mapTag: document.getElementById("mapTag"),
    mapTagText: document.getElementById("mapTagText"),
    btnFit: document.getElementById("btnFit"),
    shareBtn: document.getElementById("shareBtn"),
    mapCaption: document.getElementById("mapCaption"),
    timelineBox: document.getElementById("timelineBox"),
    yearRange: document.getElementById("yearRange"),
    yearLabel: document.getElementById("yearLabel"),
    eventList: document.getElementById("eventList"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    btnPlay: document.getElementById("btnPlay"),
    btnRoute: document.getElementById("btnRoute"),
    search: document.getElementById("globalSearch"),
    searchClear: document.getElementById("searchClear"),
    regimeToggle: document.getElementById("regimeToggle"),
    regimeToggleBox: document.getElementById("regimeToggleBox"),
    regimeToggleLabel: document.getElementById("regimeToggleLabel"),
    dynastyFilters: document.getElementById("dynastyFilters"),
    sortSelect: document.getElementById("sortSelect"),
    cardModeBtn: document.getElementById("cardModeBtn"),
    collapseBtn: document.getElementById("collapseBtn"),
    resultLine: document.getElementById("resultLine")
  };

  const colors = { ink: "#3c3a35", red: "#a4352b", blue: "#3d6a8c", white: "#fffdf7" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // 公元前纪年：负数年份显示为「前 X 年」，用于先秦两汉人物
  function fmtYear(y) {
    const n = Number(y);
    if (isNaN(n)) return String(y == null ? "" : y);
    return n < 0 ? "前" + (-n) : String(n);
  }

  function person(id) { return PERSONS.find(function (p) { return p.id === id; }) || PERSONS[0]; }
  function currentPerson() { return person(state.personId); }
  function currentEvent() {
    const p = currentPerson();
    return p.events[Math.min(state.eventIndex, p.events.length - 1)];
  }
  function eventById(personId, eventId) {
    const p = person(personId);
    return p.events.find(function (e) { return e.id === eventId; });
  }
  function allEvents() {
    const out = [];
    PERSONS.forEach(function (p) {
      p.events.forEach(function (e) { out.push({ p: p, e: e }); });
    });
    return out;
  }
  function placeKeyOfEvent(e) { return e.place; }
  function latlngOf(key) {
    const pl = PLACES[key];
    return pl ? new TMap.LatLng(pl.latlng[0], pl.latlng[1]) : null;
  }

  // ---------- 地图 ----------
  let map = null, markerLayer = null, trailLayer = null, trail2Layer = null;
  let regimeLayer = null, regimeLabelLayer = null;

  function svgDot(color, r) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26">' +
      '<circle cx="13" cy="13" r="' + r + '" fill="' + color + '" stroke="#fffdf7" stroke-width="2"/>' +
      '</svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  // 动态加载腾讯 GL JS：直连模式（公开站/file://）且配置了 Key 时带 key 加载
  // （Key 须在腾讯位置服务控制台绑定域名白名单）；本地代理模式（_TMapSecurityConfig
  // 存在）由代理负责鉴权，不拼 Key，避免 Referer 校验冲突。
  function loadMapSdk(done) {
    if (typeof TMap !== "undefined") { done(); return; }
    const proxied = typeof window._TMapSecurityConfig === "object" && window._TMapSecurityConfig;
    const s = document.createElement("script");
    let url = "https://map.qq.com/api/gljs?v=1.exp";
    if (CFG.mapKey && !proxied) url += "&key=" + encodeURIComponent(CFG.mapKey);
    s.src = url;
    s.onload = done;
    s.onerror = function () {
      document.getElementById("map").innerHTML =
        '<div style="padding:40px;color:#8c8679">地图组件加载失败，文字与考据内容仍可正常使用。</div>';
    };
    document.head.appendChild(s);
  }

  function initMap() {
    if (typeof TMap === "undefined") {
      document.getElementById("map").innerHTML =
        '<div style="padding:40px;color:#8c8679">地图组件未能加载，文字与考据内容仍可正常使用。请在本地静态服务下打开本页。</div>';
      return;
    }
    map = new TMap.Map("map", {
      zoom: 5,
      center: new TMap.LatLng(32.5, 111.0)
    });
    markerLayer = new TMap.MultiMarker({
      map: map,
      styles: {
        ink: new TMap.MarkerStyle({ width: 26, height: 26, src: svgDot(colors.ink, 6) }),
        red: new TMap.MarkerStyle({ width: 26, height: 26, src: svgDot(colors.red, 9) }),
        blue: new TMap.MarkerStyle({ width: 26, height: 26, src: svgDot(colors.blue, 9) })
      },
      geometries: []
    });
    trailLayer = new TMap.MultiPolyline({
      map: map,
      styles: {
        red: new TMap.PolylineStyle({ color: colors.red, width: 3, borderWidth: 1, borderColor: colors.white, lineCap: "round" }),
        blue: new TMap.PolylineStyle({ color: colors.blue, width: 3, borderWidth: 1, borderColor: colors.white, lineCap: "round" }),
        faint: new TMap.PolylineStyle({ color: "#b9b2a3", width: 2, lineCap: "round" })
      },
      geometries: []
    });
    // 历史政区快照图层（本地试点：CHGIS 派生数据缺失时静默降级）
    regimeLayer = new TMap.MultiPolygon({
      map: map,
      styles: {
        prov: new TMap.FillStyle({
          color: "rgba(197,178,132,0.10)",
          borderColor: "#8c7f5e",
          borderWidth: 2
        }),
        pref: new TMap.FillStyle({
          color: "rgba(0,0,0,0)",
          borderColor: "#b7ab8d",
          borderWidth: 1
        })
      },
      geometries: []
    });
    regimeLabelLayer = new TMap.MultiLabel({
      map: map,
      styles: {
        prov: new TMap.LabelStyle({
          color: "#6b5f45",
          size: 12,
          enableCollision: true
        })
      },
      geometries: []
    });
    markerLayer.on("click", function (evt) {
      const id = evt.geometry && evt.geometry.id;
      if (!id) return;
      if (state.view === "life" && id.indexOf("e:") === 0) {
        state.eventIndex = parseInt(id.slice(2), 10);
        render();
      } else if (state.view === "compare" && id.indexOf("cmp:") === 0) {
        jumpToEvent(id.slice(4));
      } else if (state.view === "place" || state.view === "time") {
        jumpToEvent(id.replace(/^[^:]+:/, ""));
      }
    });
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function toggleRegime() {
    if (!regimeLayer || !regimeLabelLayer) return;
    const snap = (window.HIST_SNAPSHOTS || {}).snapshots && window.HIST_SNAPSHOTS.snapshots[0];
    if (!snap) return;
    if (!el.regimeToggle.checked) {
      regimeLayer.setGeometries([]);
      regimeLabelLayer.setGeometries([]);
      return;
    }
    let seq = 0;
    const polys = [];
    (snap.provinces || []).forEach(function (f) {
      (f.rings || []).forEach(function (ring, ri) {
        polys.push({
          id: "regime:p" + (seq++),
          styleId: "prov",
          paths: ring.map(function (pt) { return new TMap.LatLng(pt[1], pt[0]); })
        });
      });
    });
    (snap.prefectures || []).forEach(function (f) {
      (f.rings || []).forEach(function (ring) {
        polys.push({
          id: "regime:f" + (seq++),
          styleId: "pref",
          paths: ring.map(function (pt) { return new TMap.LatLng(pt[1], pt[0]); })
        });
      });
    });
    regimeLayer.setGeometries(polys);
    regimeLabelLayer.setGeometries((snap.provinces || []).map(function (f, i) {
      return {
        id: "regime:l" + i,
        styleId: "prov",
        position: new TMap.LatLng(f.center[1], f.center[0]),
        content: f.name
      };
    }));
  }

  function jumpToEvent(eventId) {
    const found = allEvents().find(function (x) { return x.e.id === eventId; });
    if (!found) return;
    state.personId = found.p.id;
    state.eventIndex = found.p.events.indexOf(found.e);
    state.view = "life";
    state.routeView = false;
    syncViewButtons();
    render();
  }

  // 「亦见」式互指：比较条目 ↔ 人物节点 双向跳转
  function jumpToComparison(cmpId) {
    const idx = COMPARISONS.findIndex(function (c) { return c.id === cmpId; });
    if (idx < 0) return;
    const c = COMPARISONS[idx];
    state.view = "compare";
    state.quadrant = c.quadrant;
    const sameQuad = COMPARISONS.filter(function (x) { return x.quadrant === c.quadrant; });
    const i = sameQuad.findIndex(function (x) { return x.id === cmpId; });
    state.cmpIndex = i >= 0 ? i : 0;
    if (state.playing) stopPlay();
    syncViewButtons();
    render();
  }

  // 涉及某节点（人物 + 事件 id）的比较条目
  function comparisonsOfEvent(personId, eventId) {
    return COMPARISONS.map(function (c) { return c; }).filter(function (c) {
      return ["p1", "p2"].some(function (s) {
        return c[s] && c[s].personId === personId && c[s].eventId === eventId;
      });
    });
  }

  function drawMap(markers, trails, focus) {
    if (!map) return;
    markerLayer.setGeometries(markers.map(function (m) {
      return { id: m.id, styleId: m.style || "ink", position: latlngOf(m.place) };
    }).filter(function (g) { return g.position; }));
    trailLayer.setGeometries((trails || []).map(function (t, i) {
      return {
        id: "trail" + i,
        styleId: t.style || "faint",
        paths: t.places.map(latlngOf).filter(Boolean)
      };
    }));
    const pts = markers.map(function (m) { return latlngOf(m.place); }).filter(Boolean);
    if (!pts.length) return;
    try {
      const bounds = new TMap.LatLngBounds(pts[0], pts[0]);
      pts.forEach(function (p) { bounds.extend(p); });
      map.fitBounds(bounds, { padding: 70 });
    } catch (err) {
      const lat = pts.reduce(function (s, p) { return s + p.lat; }, 0) / pts.length;
      const lng = pts.reduce(function (s, p) { return s + p.lng; }, 0) / pts.length;
      map.setCenter(new TMap.LatLng(lat, lng));
      map.setZoom(5);
    }
  }

  // ---------- 检索 / 释义辅助 ----------
  function baseName(t) {
    return String(t || "").split(/[·:：]/)[0]
      .replace(/[一二三四五六七八九十百]+首$/, "").replace(/\s/g, "");
  }

  function glossOf(work) {
    if (!work) return "";
    const g = work.gloss || work.yi;
    if (g) return g;
    const t = work.title || work.t || "";
    if (GLOSS[t]) return GLOSS[t];
    const key = t.replace(/[·:：\s]/g, "");
    const base = baseName(t);
    const keys = Object.keys(GLOSS);
    // 去标点全等
    let hit = keys.find(function (k) { return k.replace(/[·:：\s]/g, "") === key; });
    if (hit) return GLOSS[hit];
    // 主名匹配（处理「某某·明月几时有」「某某七首·其四」等后缀）
    hit = keys.find(function (k) { return baseName(k) === base; });
    if (hit) return GLOSS[hit];
    // 取 · 之后的子名匹配（如「永州八记·小石潭记」→「小石潭记」）
    const sub = String(t).indexOf("·") >= 0 ? String(t).split(/[·:：]/).slice(1).join("·") : "";
    if (sub && GLOSS[sub]) return GLOSS[sub];
    if (sub) {
      hit = keys.find(function (k) { return baseName(k) === baseName(sub); });
      if (hit) return GLOSS[hit];
    }
    // 库中键名是目标主名的前缀或反之（如「清平调」对「清平调词三首」）
    hit = keys.find(function (k) { const kb = baseName(k); return kb.length >= 2 && base.indexOf(kb) === 0; });
    return hit ? GLOSS[hit] : "";
  }

  function highlight(text, q) {
    const s = esc(text);
    if (!q) return s;
    const term = esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try { return s.replace(new RegExp(term, "gi"), function (m) { return "<mark>" + m + "</mark>"; }); }
    catch (err) { return s; }
  }

  function workTitle(e) {
    return e.work ? (e.work.title || e.work.t || "") : "";
  }

  // 作品全文外链：古诗文网搜索页（公版诗词，合规外链）
  function fullTextUrl(e) {
    const t = workTitle(e);
    if (!t) return "";
    return "https://so.gushiwen.cn/search.aspx?value=" + encodeURIComponent(t.split(/[·:：]/)[0]);
  }

  function personMatches(p, q) {
    if (!q) return true;
    const hay = [p.name, p.courtesy || "", p.birthplace || "", p.intro || "", p.dynasty || ""]
      .concat(p.events.map(function (e) { return e.title + " " + workTitle(e); })).join(" ").toLowerCase();
    return hay.indexOf(q.toLowerCase()) >= 0;
  }

  // ---------- 卡片 ----------
  function tagHtml(items, cls) {
    return (items || []).map(function (k) {
      const label = k;
      return '<span class="tag ' + cls + '">' + esc(label) + "</span>";
    }).join("");
  }

  function eventCard(ev, p, idx) {
    const pl = PLACES[ev.place] || {};
    const motifLabels = (ev.motifs || []).map(function (k) {
      return CFG.motifs[k] ? CFG.motifs[k].label : k;
    });
    const moodLabels = (ev.moods || []).map(function (k) {
      return CFG.moods[k] ? CFG.moods[k].label : k;
    });

    // 诗心 · 代表作：原文 + 释义 + 创作背景，并列出该人物其它系年作品便于跳转
    let workHtml = '<div class="card-block"><div class="label">诗心 · 代表作</div>';
    if (ev.work) {
      const gloss = glossOf(ev.work);
      workHtml += '<div class="card-title">' + esc(ev.work.title) + "</div>" +
        '<div class="card-sub">约 ' + fmtYear(ev.work.year) + " 年 · 作于「" + esc(pl.ancient || pl.modern || "") + "」</div>" +
        '<div class="work-original">' + esc(ev.work.text) + "</div>";
      if (gloss) {
        workHtml += '<div class="work-gloss-label">释义</div><div class="work-gloss">' + esc(gloss) + "</div>";
      }
      if (ev.work.background) {
        workHtml += '<div class="work-bg">创作背景：' + esc(ev.work.background) + "</div>";
      }
      const ftUrl = fullTextUrl(ev);
      if (ftUrl) {
        workHtml += '<a class="full-text-link" target="_blank" rel="noopener" href="' + esc(ftUrl) + '">在古诗文网查看全文 ↗</a>';
      }
    } else {
      workHtml += '<div class="hint">此节点暂无系年作品，可点选下方其它站点查看代表作。</div>';
    }
    const otherWorks = p.events.map(function (e, i) {
      return { e: e, i: i };
    }).filter(function (x) { return x.e.work && x.i !== idx; });
    if (otherWorks.length) {
      workHtml += '<div class="work-nav">' + otherWorks.slice(0, 8).map(function (x) {
        return '<button type="button" data-work-i="' + x.i + '">' +
          esc(workTitle(x.e)) + " · " + fmtYear(x.e.year) + "</button>";
      }).join("") + "</div>";
    }
    workHtml += "</div>";

    let relatedCmps = "";
    const cmps = comparisonsOfEvent(p.id, ev.id);
    if (cmps.length) {
      relatedCmps = '<div class="card-block"><div class="label">亦见 · 相关比较</div>' +
        '<div class="work-nav">' + cmps.map(function (c) {
          return '<button type="button" data-cmp-jump="' + esc(c.id) + '">对读 · ' +
            esc(c.p1.name) + " × " + esc(c.p2.name) + " · " + esc(c.motif) + "</button>";
        }).join("") + "</div></div>";
    }

    return '<div class="card-block">' +
      '<div class="label">史笔 · 正史一句</div>' +
      '<div class="card-title">' + esc(p.name) + " · " + esc(ev.title) + "</div>" +
      '<div class="card-sub">' + fmtYear(ev.year) + " 年 · " + esc(ev.era) + " · " + esc(p.dynasty) + "</div>" +
      '<div class="quote">' + esc(ev.historyQuote) + "</div>" +
      '<div class="quote-source">—— ' + esc(ev.historySource) + "</div>" +
      '<div class="field"><span class="k">古地名</span><span class="v">' + esc(pl.ancient || "") + "</span></div>" +
      '<div class="field"><span class="k">当年归属</span><span class="v">' + esc(pl.regime || "") + "</span></div>" +
      '<div class="field"><span class="k">今地名</span><span class="v">' + esc(pl.modern || "") + "</span></div>" +
      '<div class="field"><span class="k">考据说明</span><span class="v">' + esc(ev.note || pl.note || "") + "</span></div>" +
      '<div class="tags"><span class="tag conf-' + esc(ev.confidence) + '">置信度 ' + esc(ev.confidence) + "</span>" +
      tagHtml(motifLabels, "motif") + tagHtml(moodLabels, "mood") + "</div>" +
      '<div class="hint" style="margin-top:8px">出处：' + esc((ev.sources || []).join("；")) + "</div>" +
      "</div>" + workHtml + relatedCmps + '<div class="footer-note">' + esc(CFG.notice) + "</div>";
  }

  function comparisonCard(cmp) {
    const q = CFG.quadrants[cmp.quadrant] || {};
    const sideLink = function (side, label) {
      if (!side || !side.personId) return "";
      return '<button type="button" class="cmp-link" data-cmp-person="' + esc(side.personId) +
        '" data-cmp-event="' + esc(side.eventId || "") + '">查看' + label + "完整生平 →</button>";
    };
    return '<div class="card-block">' +
      '<div class="label">四象限比较</div>' +
      '<div class="card-title">' + esc(cmp.quadrant) + "</div>" +
      '<div class="card-sub">' + esc(q.desc || "") + " · 母题：" + esc(cmp.motif) + "</div>" +
      "</div>" +
      '<div class="card-block"><div class="label">甲 · ' + esc(cmp.p1.name) + "</div>" +
      '<div class="card-title" style="font-size:14px">' + esc(cmp.p1.event) + "</div>" +
      '<div class="card-sub">' + esc(cmp.p1.place || (PLACES[cmp.place] || {}).modern || "") + " · " + esc(cmp.p1.work) + "</div>" +
      sideLink(cmp.p1, "甲") + "</div>" +
      '<div class="card-block"><div class="label">乙 · ' + esc(cmp.p2.name) + "</div>" +
      '<div class="card-title" style="font-size:14px">' + esc(cmp.p2.event) + "</div>" +
      '<div class="card-sub">' + esc(cmp.p2.place || (PLACES[cmp.place] || {}).modern || "") + " · " + esc(cmp.p2.work) + "</div>" +
      sideLink(cmp.p2, "乙") + "</div>" +
      '<div class="card-block"><div class="label">对读</div>' +
      '<div class="work-text">' + esc(cmp.narrative) + "</div>" +
      '<div class="hint" style="margin-top:8px">置信度：' + esc(cmp.confidence) + " · 出处：" + esc((cmp.sources || []).join("；")) + "</div>" +
      (cmp.pending ? '<div class="hint" style="margin-top:6px;color:#a9762b">外部参照节点，二期补齐后转为正式比较。</div>' : "") +
      "</div>" + '<div class="footer-note">' + esc(CFG.notice) + "</div>";
  }

  // ---------- 四种视角 ----------
  function renderDynastyChips() {
    const counts = {};
    PERSONS.forEach(function (p) { counts[p.dynasty] = (counts[p.dynasty] || 0) + 1; });
    const dyns = ["全部"].concat(Object.keys(counts));
    el.dynastyFilters.innerHTML = dyns.map(function (d) {
      const n = d === "全部" ? PERSONS.length : counts[d];
      return '<button type="button" class="chip' + (state.dynasty === d ? " active" : "") +
        '" data-dyn="' + esc(d) + '">' + esc(d) + '<span class="num">' + n + "</span></button>";
    }).join("");
  }

  function filteredPersons() {
    const q = state.query.trim();
    let list = PERSONS.filter(function (p) {
      return (state.dynasty === "全部" || p.dynasty === state.dynasty) && personMatches(p, q);
    });
    if (state.sort === "name") {
      list = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "zh"); });
    } else if (state.sort === "events") {
      list = list.slice().sort(function (a, b) { return b.events.length - a.events.length || a.birth - b.birth; });
    } else {
      list = list.slice().sort(function (a, b) { return a.birth - b.birth; });
    }
    return list;
  }

  function renderPersonList() {
    const q = state.query.trim();
    const list = filteredPersons();
    el.resultLine.innerHTML = (q || state.dynasty !== "全部")
      ? '检索到 <b>' + list.length + "</b> 位诗人" + (q ? '（含"' + esc(q) + '"）' : "")
      : "共 <b>" + list.length + "</b> 位诗人 · 按" +
        (state.sort === "name" ? "姓名" : state.sort === "events" ? "节点数" : "生年") + "排列";

    // 朝代分组：按各组最早生年动态排序，支持先秦—近代全时段
    const dynMinBirth = {};
    list.forEach(function (p) {
      if (!(p.dynasty in dynMinBirth) || p.birth < dynMinBirth[p.dynasty]) dynMinBirth[p.dynasty] = p.birth;
    });
    const groupNames = Object.keys(dynMinBirth).sort(function (a, b) {
      return dynMinBirth[a] - dynMinBirth[b];
    });
    const items = groupNames.map(function (dyn) {
      const gl = list.filter(function (p) { return p.dynasty === dyn; });
      const collapsed = !!state.collapsed[dyn];
      return '<div class="person-group' + (collapsed ? " collapsed" : "") + '" data-group="' + esc(dyn) + '">' +
        '<span>' + esc(dyn) + " · " + gl.length + "人</span><span class=\"caret\">▼</span></div>" +
        (collapsed ? "" : gl.map(function (p) {
          const hit = q ? p.events.find(function (e) { return workTitle(e).toLowerCase().indexOf(q.toLowerCase()) >= 0; }) : null;
          return '<div class="person-item' + (p.id === state.personId ? " active" : "") +
            '" data-person="' + esc(p.id) + '"><div class="name">' + highlight(p.name, q) +
            '</div><div class="meta">' + fmtYear(p.birth) + "–" + fmtYear(p.death) + " · " + p.events.length + "节点</div>" +
            (hit ? '<div class="work-hit">作品命中：<em>' + esc(workTitle(hit)) + "</em></div>" : "") +
            "</div>";
        }).join(""));
    }).join("");
    return '<div class="person-list' + (state.cardMode === "compact" ? " compact" : "") + '">' +
      (items || '<div class="no-result">未找到匹配的诗人。<br>试试搜索姓名、作品名或地点。</div>') + "</div>";
  }

  function renderTimeline() {
    const p = currentPerson();
    el.timelineBox.style.display = "block";
    el.yearRange.max = String(p.events.length - 1);
    el.yearRange.value = String(state.eventIndex);
    const ev = currentEvent();
    el.yearLabel.textContent = fmtYear(ev.year) + " 年 · " + ev.era;
    el.eventList.innerHTML = p.events.map(function (e, i) {
      return '<div class="event-item' + (i === state.eventIndex ? " active" : "") +
        (e.confidence === "C" ? " conf-C" : "") + '" data-i="' + i + '">' +
        '<span class="yr">' + fmtYear(e.year) + '</span><span>' + esc(e.title) + "</span></div>";
    }).join("");
    // 横向站点条：让当前站点保持在可视范围内
    const activeStop = el.eventList.querySelector(".event-item.active");
    if (activeStop && typeof activeStop.scrollIntoView === "function") {
      activeStop.scrollIntoView({ block: "nearest", inline: "center" });
    }
  }

  function bindLeftCommon() {
    el.leftContent.querySelectorAll("[data-person]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.personId = n.getAttribute("data-person");
        state.eventIndex = 0;
        if (state.playing) stopPlay();
        render();
      });
    });
    el.leftContent.querySelectorAll("[data-group]").forEach(function (n) {
      n.addEventListener("click", function () {
        const g = n.getAttribute("data-group");
        state.collapsed[g] = !state.collapsed[g];
        renderPersonListIntoLeft();
      });
    });
    el.eventList.querySelectorAll("[data-i]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.eventIndex = parseInt(n.getAttribute("data-i"), 10);
        render();
      });
    });
  }

  // 只重绘人物列表（分组折叠用），不改时间轴与地图
  function renderPersonListIntoLeft() {
    const intro = el.leftContent.querySelector(".card-block");
    const introHtml = intro ? intro.outerHTML : "";
    el.leftContent.innerHTML = renderPersonList() + introHtml;
    bindLeftCommon();
  }

  function renderLife() {
    const p = currentPerson();
    el.leftTitle.textContent = "人物 · 一生";
    renderDynastyChips();
    el.leftContent.innerHTML = renderPersonList() + introCard();
    el.mapTagText.textContent = "一生 · " + p.name;

    // 人生路线总览：全程轨迹 + 站点一览，URL 携带 route=1 即为可分享的路线短链
    if (state.routeView) {
      el.timelineBox.style.display = "none";
      if (el.btnRoute) el.btnRoute.textContent = "逐站";
      el.mapTagText.textContent = "人生路线 · " + p.name;
      const stops = p.events.map(function (e, i) {
        return '<div class="route-stop" data-route-stop="' + i + '">' +
          '<span class="yr">' + fmtYear(e.year) + "</span>" +
          '<span class="t">' + esc(e.title) + "</span>" +
          '<span class="pl">' + esc((PLACES[e.place] || {}).modern || "") + "</span>" +
          (e.work ? '<span class="wk">' + esc(workTitle(e)) + "</span>" : "") +
          "</div>";
      }).join("");
      el.rightContent.innerHTML =
        '<div class="card-block"><div class="label">人生路线 · 共 ' + p.events.length + " 站</div>" +
        '<div class="card-title">' + esc(p.name) + "（" + fmtYear(p.birth) + "–" + fmtYear(p.death) + "）</div>" +
        '<div class="hint">此页链接即人生路线短链，复制分享后他人打开可复现全程轨迹。点击任一站进入逐站对读。</div></div>' +
        '<div class="card-block"><div class="label">站点一览</div><div class="route-stops">' + stops + "</div></div>" +
        profileCard(p) + '<div class="footer-note">' + esc(CFG.notice) + "</div>";
      el.rightContent.querySelectorAll("[data-route-stop]").forEach(function (n) {
        n.addEventListener("click", function () {
          state.eventIndex = parseInt(n.getAttribute("data-route-stop"), 10);
          state.routeView = false;
          if (el.btnRoute) el.btnRoute.textContent = "人生路线";
          render();
        });
      });
      // 考据规范：置信度「存疑」的节点不落针、不连线
      const mappable = p.events.filter(function (e) { return (e.confidence || e.conf || "B") !== "存疑"; });
      drawMap(
        mappable.map(function (e) { return { id: "r:" + e.id, place: e.place, style: "ink" }; }),
        [{ places: mappable.map(function (e) { return e.place; }), style: "red" }],
        null
      );
      return;
    }
    if (el.btnRoute) el.btnRoute.textContent = "人生路线";

    const ev = currentEvent();
    renderTimeline();
    bindLeftCommon();
    el.rightContent.innerHTML = eventCard(ev, p, state.eventIndex) + profileCard(p);
    el.rightContent.querySelectorAll("[data-work-i]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.eventIndex = parseInt(b.getAttribute("data-work-i"), 10);
        render();
      });
    });
    el.rightContent.querySelectorAll("[data-person]").forEach(function (n) {
      n.addEventListener("click", function (e) {
        e.preventDefault();
        state.personId = n.getAttribute("data-person");
        state.eventIndex = 0;
        if (state.playing) stopPlay();
        render();
      });
    });
    el.rightContent.querySelectorAll("[data-cmp-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        jumpToComparison(b.getAttribute("data-cmp-jump"));
      });
    });
    el.mapTagText.textContent = "一生 · " + p.name;
    // 考据规范：置信度「存疑」的节点不落针、不连线
    const mappable = p.events.filter(function (e) { return (e.confidence || e.conf || "B") !== "存疑"; });
    drawMap(
      p.events.map(function (e, i) {
        if ((e.confidence || e.conf || "B") === "存疑") return null;
        return { id: "e:" + i, place: e.place, style: i === state.eventIndex ? "red" : "ink" };
      }).filter(Boolean),
      [{ places: mappable.map(function (e) { return e.place; }), style: "red" }],
      ev.place
    );
  }

  function renderPlace() {
    el.timelineBox.style.display = "none";
    el.leftTitle.textContent = "地点 · 一地";
    const used = {};
    allEvents().forEach(function (x) { used[x.e.place] = true; });
    const keys = Object.keys(used);
    el.leftContent.innerHTML = '<div class="event-list">' + keys.map(function (k) {
      const pl = PLACES[k];
      return '<div class="event-item' + (k === state.placeId ? " active" : "") +
        '" data-place="' + esc(k) + '"><span class="yr">' + esc(pl.ancient) + '</span><span>' + esc(pl.modern) + "</span></div>";
    }).join("") + "</div>";
    el.leftContent.querySelectorAll("[data-place]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.placeId = n.getAttribute("data-place");
        render();
      });
    });
    const pl = PLACES[state.placeId] || PLACES.huangzhou;
    const items = allEvents().filter(function (x) { return x.e.place === state.placeId; });
    el.rightContent.innerHTML = '<div class="card-block"><div class="label">地点档案</div>' +
      '<div class="card-title">' + esc(pl.ancient) + "</div>" +
      '<div class="card-sub">' + esc(pl.modern) + " · " + esc(pl.regime) + "</div>" +
      '<div class="field"><span class="k">置信度</span><span class="v">' + esc(pl.confidence) + "</span></div>" +
      '<div class="hint" style="margin-top:8px">' + esc(pl.note) + "</div></div>" +
      (items.length ? items.map(function (x) {
        return '<div class="card-block"><div class="label">' + esc(x.p.name) + " · " + fmtYear(x.e.year) + "</div>" +
          '<div class="card-title" style="font-size:14px">' + esc(x.e.title) + "</div>" +
          '<div class="quote" style="font-size:12px">' + esc(x.e.historyQuote) + "</div>" +
          '<div class="card-sub" style="margin-top:6px">作品：' + esc(x.e.work ? x.e.work.title : "无") +
          ' · <a href="#" data-jump="' + esc(x.e.id) + '" style="color:#a4352b">进入此站</a></div></div>';
      }).join("") : '<div class="card-block"><div class="hint">此地点暂无样板节点。</div></div>') +
      '<div class="footer-note">' + esc(CFG.notice) + "</div>";
    el.rightContent.querySelectorAll("[data-jump]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        jumpToEvent(a.getAttribute("data-jump"));
      });
    });
    el.mapTagText.textContent = "一地 · " + pl.ancient;
    drawMap([{ id: "place:" + state.placeId, place: state.placeId, style: "red" }], [], pl);
  }

  function renderTime() {
    el.timelineBox.style.display = "none";
    el.leftTitle.textContent = "年份 · 一时";
    const years = Array.from(new Set(allEvents().map(function (x) { return x.e.year; }))).sort(function (a, b) { return a - b; });
    if (years.indexOf(state.year) < 0) state.year = years[0];
    el.leftContent.innerHTML = '<div class="event-list">' + years.map(function (y) {
      return '<div class="event-item' + (y === state.year ? " active" : "") + '" data-year="' + y + '">' +
        '<span class="yr">' + fmtYear(y) + '</span><span>年</span></div>';
    }).join("") + "</div>";
    el.leftContent.querySelectorAll("[data-year]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.year = parseInt(n.getAttribute("data-year"), 10);
        render();
      });
    });
    const items = allEvents().filter(function (x) { return x.e.year === state.year; });
    el.rightContent.innerHTML = '<div class="card-block"><div class="label">时代切片</div>' +
      '<div class="card-title">' + fmtYear(state.year) + " 年</div>" +
      '<div class="card-sub">当年 ' + items.length + " 位诗人在样板库中有活动</div></div>" +
      (items.length ? items.map(function (x) {
        return '<div class="card-block"><div class="label">' + esc(x.p.name) + " · " + esc(x.e.era) + "</div>" +
          '<div class="card-title" style="font-size:14px">' + esc(x.e.title) + "</div>" +
          '<div class="card-sub">' + esc((PLACES[x.e.place] || {}).ancient || "") + " · " +
          esc(x.e.work ? x.e.work.title : "无") +
          ' · <a href="#" data-jump="' + esc(x.e.id) + '" style="color:#a4352b">进入此站</a></div></div>';
      }).join("") : '<div class="card-block"><div class="hint">该年份暂无样板节点。</div></div>') +
      '<div class="footer-note">' + esc(CFG.notice) + "</div>";
    el.rightContent.querySelectorAll("[data-jump]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        jumpToEvent(a.getAttribute("data-jump"));
      });
    });
    el.mapTagText.textContent = "一时 · " + fmtYear(state.year) + " 年";
    drawMap(items.map(function (x) {
      return { id: "t:" + x.e.id, place: x.e.place, style: "red" };
    }), [], null);
  }

  function renderCompare() {
    el.timelineBox.style.display = "none";
    el.leftTitle.textContent = "对照 · 四象限";
    const quads = Object.keys(CFG.quadrants);
    const list = COMPARISONS.filter(function (c) { return c.quadrant === state.quadrant; });
    if (!list.length) state.quadrant = quads[0];
    const shown = COMPARISONS.filter(function (c) { return c.quadrant === state.quadrant; });
    state.cmpIndex = Math.min(state.cmpIndex, Math.max(0, shown.length - 1));
    el.leftContent.innerHTML = '<div class="quad-select">' + quads.map(function (q) {
      const n = COMPARISONS.filter(function (c) { return c.quadrant === q; }).length;
      return '<button class="quad-btn' + (q === state.quadrant ? " active" : "") + '" data-quad="' + esc(q) + '">' + esc(q) + " " + n + "</button>";
    }).join("") + "</div>" +
      '<div class="hint" style="margin-bottom:10px">' + esc(CFG.quadrants[state.quadrant].desc) + "</div>" +
      '<div class="event-list">' + shown.map(function (c, i) {
        return '<div class="event-item' + (i === state.cmpIndex ? " active" : "") + '" data-cmp="' + i + '">' +
          '<span class="yr">' + esc(c.motif) + '</span><span>' + esc(c.p1.name) + " × " + esc(c.p2.name) + "</span></div>";
      }).join("") + "</div>" +
      '<div class="footer-note">约束：每次比较只变一个维度；异途异世须有共同母题；仅 A/B 级节点参与比较。</div>';
    el.leftContent.querySelectorAll("[data-quad]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.quadrant = n.getAttribute("data-quad");
        state.cmpIndex = 0;
        render();
      });
    });
    el.leftContent.querySelectorAll("[data-cmp]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.cmpIndex = parseInt(n.getAttribute("data-cmp"), 10);
        render();
      });
    });
    const cmp = shown[state.cmpIndex] || shown[0];
    el.rightContent.innerHTML = cmp ? comparisonCard(cmp) : '<div class="card-block"><div class="hint">该象限暂无样板数据。</div></div>';
    el.rightContent.querySelectorAll("[data-cmp-person]").forEach(function (b) {
      b.addEventListener("click", function () {
        const pid = b.getAttribute("data-cmp-person");
        const eid = b.getAttribute("data-cmp-event");
        if (eid && eventById(pid, eid)) { jumpToEvent(eid); return; }
        state.personId = pid;
        state.eventIndex = 0;
        state.view = "life";
        state.routeView = false;
        if (state.playing) stopPlay();
        syncViewButtons();
        render();
      });
    });
    if (!cmp) { el.mapTagText.textContent = "对照 · " + state.quadrant; return; }
    el.mapTagText.textContent = "对照 · " + cmp.quadrant;
    const marks = [];
    const trails = [];
    [["p1", "red"], ["p2", "blue"]].forEach(function (pair) {
      const side = cmp[pair[0]];
      if (!side.personId) return;
      const p = person(side.personId);
      trails.push({ places: p.events.map(function (e) { return e.place; }), style: pair[1] });
      p.events.forEach(function (e, i) {
        const isFocus = e.id === side.eventId;
        marks.push({ id: "cmp:" + e.id, place: e.place, style: isFocus ? pair[1] : "ink" });
      });
    });
    if (!marks.length && cmp.place) marks.push({ id: "cmp:place", place: cmp.place, style: "red" });
    drawMap(marks, trails, null);
  }

  // ---------- 播放与深链 ----------
  function stopPlay() {
    state.playing = false;
    if (state.timer) clearInterval(state.timer);
    state.timer = null;
    el.btnPlay.textContent = "▶";
  }

  function togglePlay() {
    if (state.playing) { stopPlay(); return; }
    if (state.view !== "life") { state.view = "life"; syncViewButtons(); }
    state.playing = true;
    el.btnPlay.textContent = "❚❚";
    state.timer = setInterval(function () {
      const p = currentPerson();
      if (state.eventIndex >= p.events.length - 1) { stopPlay(); return; }
      state.eventIndex += 1;
      render();
    }, 1400);
  }

  function syncViewButtons() {
    el.views.querySelectorAll("[data-view]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === state.view);
    });
  }

  function writeUrl() {
    const q = new URLSearchParams();
    q.set("view", state.view);
    if (state.view === "life") { q.set("person", state.personId); if (!state.routeView) q.set("i", String(state.eventIndex)); if (state.routeView) q.set("route", "1"); }
    if (state.view === "place") q.set("place", state.placeId);
    if (state.view === "time") q.set("year", String(state.year));
    if (state.view === "compare") { q.set("quad", state.quadrant); q.set("cmp", String(state.cmpIndex)); }
    try {
      history.replaceState(null, "", location.pathname + "?" + q.toString());
    } catch (err) {
      // 本地 file:// 打开时不允许改写地址，忽略即可
    }
  }

  function readUrl() {
    const q = new URLSearchParams(location.search);
    const v = q.get("view");
    if (v && ["life", "place", "time", "compare"].indexOf(v) >= 0) state.view = v;
    if (q.get("person") && PERSONS.some(function (p) { return p.id === q.get("person"); })) state.personId = q.get("person");
    state.routeView = q.get("route") === "1";
    if (q.get("i")) state.eventIndex = Math.max(0, parseInt(q.get("i"), 10) || 0);
    if (q.get("place") && PLACES[q.get("place")]) state.placeId = q.get("place");
    if (q.get("year")) state.year = parseInt(q.get("year"), 10) || 1037;
    if (q.get("quad") && CFG.quadrants[q.get("quad")]) state.quadrant = q.get("quad");
    if (q.get("cmp")) state.cmpIndex = Math.max(0, parseInt(q.get("cmp"), 10) || 0);
  }

  function render() {
    syncViewButtons();
    const toolbar = document.getElementById("toolbar");
    if (toolbar) toolbar.style.display = state.view === "life" ? "flex" : "none";
    if (state.view === "life") renderLife();
    else if (state.view === "place") renderPlace();
    else if (state.view === "time") renderTime();
    else renderCompare();
    writeUrl();
  }

  function bind() {
    // 政区快照开关：仅本地试点数据存在时可用
    if (el.regimeToggle && window.HIST_SNAPSHOTS && window.HIST_SNAPSHOTS.snapshots && window.HIST_SNAPSHOTS.snapshots.length) {
      el.regimeToggleBox.style.display = "inline-flex";
      const snap = window.HIST_SNAPSHOTS.snapshots[0];
      el.regimeToggleLabel.textContent = snap.label + " 政区快照（示意）";
      el.regimeToggle.addEventListener("change", toggleRegime);
    }
    el.views.querySelectorAll("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.view = b.getAttribute("data-view");
        state.routeView = false;
        if (state.playing) stopPlay();
        render();
      });
    });
    if (el.btnRoute) {
      el.btnRoute.addEventListener("click", function () {
        state.routeView = !state.routeView;
        if (state.playing) stopPlay();
        render();
      });
    }
    el.btnPrev.addEventListener("click", function () {
      state.eventIndex = Math.max(0, state.eventIndex - 1);
      render();
    });
    el.btnNext.addEventListener("click", function () {
      state.eventIndex = Math.min(currentPerson().events.length - 1, state.eventIndex + 1);
      render();
    });
    el.btnPlay.addEventListener("click", togglePlay);
    el.btnFit.addEventListener("click", function () {
      const marks = Object.keys(PLACES).map(function (k) {
        return { id: "all:" + k, place: k, style: "ink" };
      });
      drawMap(marks, [], null);
    });
    el.shareBtn.addEventListener("click", function () {
      const url = location.href;
      const done = function () {
        el.shareBtn.textContent = "已复制";
        setTimeout(function () { el.shareBtn.textContent = "分享"; }, 1600);
      };
      const fail = function () {
        el.shareBtn.textContent = "请手动复制";
        setTimeout(function () { el.shareBtn.textContent = "分享"; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url) ? done() : fail(); });
      } else if (fallbackCopy(url)) {
        done();
      } else {
        fail();
      }
    });
    el.yearRange.addEventListener("input", function () {
      state.eventIndex = parseInt(el.yearRange.value, 10);
      render();
    });

    // ---- 工具栏：检索 / 筛选 / 排序 / 密度 ----
    if (el.search) {
      el.search.addEventListener("input", function () {
        state.query = el.search.value;
        el.searchClear.classList.toggle("show", !!state.query);
        if (state.view !== "life") { state.view = "life"; syncViewButtons(); }
        render();
      });
    }
    if (el.searchClear) {
      el.searchClear.addEventListener("click", function () {
        el.search.value = ""; state.query = "";
        el.searchClear.classList.remove("show");
        render();
        el.search.focus();
      });
    }
    if (el.dynastyFilters) {
      el.dynastyFilters.addEventListener("click", function (e) {
        const b = e.target.closest("[data-dyn]");
        if (!b) return;
        state.dynasty = b.getAttribute("data-dyn");
        renderDynastyChips();
        renderPersonListIntoLeft();
      });
    }
    if (el.sortSelect) {
      el.sortSelect.addEventListener("change", function () {
        state.sort = el.sortSelect.value;
        if (state.view === "life") { el.leftContent.innerHTML = renderPersonList() + introCard(); bindLeftCommon(); }
      });
    }
    if (el.cardModeBtn) {
      el.cardModeBtn.addEventListener("click", function () {
        state.cardMode = state.cardMode === "standard" ? "compact" : "standard";
        el.cardModeBtn.textContent = "卡片：" + (state.cardMode === "standard" ? "标准" : "紧凑");
        if (state.view === "life") { el.leftContent.innerHTML = renderPersonList() + introCard(); bindLeftCommon(); }
      });
    }
    if (el.collapseBtn) {
      el.collapseBtn.addEventListener("click", function () {
        const keys = ["唐", "五代南唐", "宋", "近代"].filter(function (d) {
          return PERSONS.some(function (p) { return p.dynasty === d; });
        });
        const anyOpen = keys.some(function (d) { return !state.collapsed[d]; });
        keys.forEach(function (d) { state.collapsed[d] = anyOpen; });
        el.collapseBtn.textContent = anyOpen ? "展开分组" : "收起分组";
        if (state.view === "life") renderPersonListIntoLeft();
      });
    }

    document.addEventListener("keydown", function (e) {
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (state.view !== "life") return;
      if (e.key === "ArrowLeft") { state.eventIndex = Math.max(0, state.eventIndex - 1); render(); }
      else if (e.key === "ArrowRight") { state.eventIndex = Math.min(currentPerson().events.length - 1, state.eventIndex + 1); render(); }
      else if (e.key === " ") { e.preventDefault(); togglePlay(); }
    });
  }

  function introCard() {
    const p = currentPerson();
    return '<div class="card-block" style="margin-top:12px"><div class="label">生平</div><div class="hint">' + esc(p.intro) + "</div></div>";
  }

  // 诗人档案：轨迹统计 + 母题 + 同代诗人 + 前后人物导航（丰富右栏下方）
  function profileCard(p) {
    const years = p.events.map(function (e) { return e.year; });
    const span = Math.max.apply(null, years) - Math.min.apply(null, years);
    const works = p.events.filter(function (e) { return e.work; }).length;
    const placeSet = {};
    p.events.forEach(function (e) { placeSet[e.place] = 1; });
    const placeCount = Object.keys(placeSet).length;
    const motifCount = {};
    p.events.forEach(function (e) {
      (e.motifs || []).forEach(function (m) { motifCount[m] = (motifCount[m] || 0) + 1; });
    });
    const motifs = Object.keys(motifCount).sort(function (a, b) { return motifCount[b] - motifCount[a]; })
      .map(function (k) { return CFG.motifs[k] ? CFG.motifs[k].label : k; });
    const peers = PERSONS.filter(function (x) { return x.id !== p.id && Math.abs(x.birth - p.birth) <= 40; }).slice(0, 8);
    const idx = PERSONS.indexOf(p);
    const prev = PERSONS[idx - 1], next = PERSONS[idx + 1];
    let h = '<div class="card-block profile-block"><div class="label">诗人档案</div>';
    h += '<div class="profile-stats">' +
      '<span><b>' + p.events.length + "</b>节点</span>" +
      '<span><b>' + span + "</b>年跨度</span>" +
      '<span><b>' + placeCount + "</b>处地点</span>" +
      '<span><b>' + works + "</b>首系年作品</span></div>";
    if (motifs.length) h += '<div class="profile-row"><span class="k">常见母题</span><span class="v">' + motifs.map(esc).join("、") + "</span></div>";
    if (peers.length) h += '<div class="profile-row"><span class="k">生年相近</span><span class="v">' +
      peers.map(function (x) { return '<a href="#" data-person="' + esc(x.id) + '">' + esc(x.name) + "</a>"; }).join(" · ") + "</span></div>";
    h += '<div class="profile-nav">';
    if (prev) h += '<button type="button" data-person="' + esc(prev.id) + '">← ' + esc(prev.name) + "</button>";
    if (next) h += '<button type="button" data-person="' + esc(next.id) + '">' + esc(next.name) + " →</button>";
    h += "</div></div>";
    return h;
  }

  readUrl();
  bind();
  render();
  loadMapSdk(function () { initMap(); render(); });
})();
