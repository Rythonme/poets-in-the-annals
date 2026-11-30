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

  const state = {
    view: "life",
    personId: "li_bai",
    eventIndex: 0,
    placeId: "huangzhou",
    year: 1082,
    quadrant: "同途同世",
    cmpIndex: 0,
    playing: false,
    timer: null
  };

  const el = {
    views: document.getElementById("views"),
    leftTitle: document.getElementById("leftTitle"),
    leftContent: document.getElementById("leftContent"),
    rightContent: document.getElementById("rightContent"),
    mapTag: document.getElementById("mapTag"),
    mapCaption: document.getElementById("mapCaption"),
    timelineBox: document.getElementById("timelineBox"),
    yearRange: document.getElementById("yearRange"),
    yearLabel: document.getElementById("yearLabel"),
    eventList: document.getElementById("eventList"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    btnPlay: document.getElementById("btnPlay")
  };

  const colors = { ink: "#3c3a35", red: "#a4352b", blue: "#3d6a8c", white: "#fffdf7" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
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

  function svgDot(color, r) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26">' +
      '<circle cx="13" cy="13" r="' + r + '" fill="' + color + '" stroke="#fffdf7" stroke-width="2"/>' +
      '</svg>';
    return "data:image/svg+xml," + encodeURIComponent(svg);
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

  function jumpToEvent(eventId) {
    const found = allEvents().find(function (x) { return x.e.id === eventId; });
    if (!found) return;
    state.personId = found.p.id;
    state.eventIndex = found.p.events.indexOf(found.e);
    state.view = "life";
    syncViewButtons();
    render();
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
    const workHtml = ev.work ?
      '<div class="card-block">' +
        '<div class="label">诗心 · 作品</div>' +
        '<div class="card-title">' + esc(ev.work.title) + "</div>" +
        '<div class="card-sub">约 ' + esc(ev.work.year) + " 年</div>" +
        '<div class="work-text">' + esc(ev.work.text) + "</div>" +
        '<div class="work-bg">' + esc(ev.work.background) + "</div>" +
      "</div>" : '<div class="card-block"><div class="label">诗心 · 作品</div><div class="hint">此节点为生平起点，暂无系年作品。</div></div>';

    return '<div class="card-block">' +
      '<div class="label">史笔 · 正史一句</div>' +
      '<div class="card-title">' + esc(p.name) + " · " + esc(ev.title) + "</div>" +
      '<div class="card-sub">' + esc(ev.year) + " 年 · " + esc(ev.era) + " · " + esc(p.dynasty) + "</div>" +
      '<div class="quote">' + esc(ev.historyQuote) + "</div>" +
      '<div class="quote-source">—— ' + esc(ev.historySource) + "</div>" +
      '<div class="field"><span class="k">古地名</span><span class="v">' + esc(pl.ancient || "") + "</span></div>" +
      '<div class="field"><span class="k">当年归属</span><span class="v">' + esc(pl.regime || "") + "</span></div>" +
      '<div class="field"><span class="k">今地名</span><span class="v">' + esc(pl.modern || "") + "</span></div>" +
      '<div class="field"><span class="k">考据说明</span><span class="v">' + esc(ev.note || pl.note || "") + "</span></div>" +
      '<div class="tags"><span class="tag conf-' + esc(ev.confidence) + '">置信度 ' + esc(ev.confidence) + "</span>" +
      tagHtml(motifLabels, "motif") + tagHtml(moodLabels, "mood") + "</div>" +
      '<div class="hint" style="margin-top:8px">出处：' + esc((ev.sources || []).join("；")) + "</div>" +
      "</div>" + workHtml + '<div class="footer-note">' + esc(CFG.notice) + "</div>";
  }

  function comparisonCard(cmp) {
    const q = CFG.quadrants[cmp.quadrant] || {};
    return '<div class="card-block">' +
      '<div class="label">四象限比较</div>' +
      '<div class="card-title">' + esc(cmp.quadrant) + "</div>" +
      '<div class="card-sub">' + esc(q.desc || "") + " · 母题：" + esc(cmp.motif) + "</div>" +
      "</div>" +
      '<div class="card-block"><div class="label">甲 · ' + esc(cmp.p1.name) + "</div>" +
      '<div class="card-title" style="font-size:14px">' + esc(cmp.p1.event) + "</div>" +
      '<div class="card-sub">' + esc(cmp.p1.place || (PLACES[cmp.place] || {}).modern || "") + " · " + esc(cmp.p1.work) + "</div></div>" +
      '<div class="card-block"><div class="label">乙 · ' + esc(cmp.p2.name) + "</div>" +
      '<div class="card-title" style="font-size:14px">' + esc(cmp.p2.event) + "</div>" +
      '<div class="card-sub">' + esc(cmp.p2.place || (PLACES[cmp.place] || {}).modern || "") + " · " + esc(cmp.p2.work) + "</div></div>" +
      '<div class="card-block"><div class="label">对读</div>' +
      '<div class="work-text">' + esc(cmp.narrative) + "</div>" +
      '<div class="hint" style="margin-top:8px">置信度：' + esc(cmp.confidence) + " · 出处：" + esc((cmp.sources || []).join("；")) + "</div>" +
      (cmp.pending ? '<div class="hint" style="margin-top:6px;color:#a9762b">外部参照节点，二期补齐后转为正式比较。</div>' : "") +
      "</div>" + '<div class="footer-note">' + esc(CFG.notice) + "</div>";
  }

  // ---------- 四种视角 ----------
  function renderPersonList() {
    const order = ["唐", "五代南唐", "宋", "近代"];
    const groups = order.map(function (dyn) {
      return { dyn: dyn, list: PERSONS.filter(function (p) { return p.dynasty === dyn; }) };
    }).filter(function (g) { return g.list.length; });
    PERSONS.forEach(function (p) {
      if (!order.some(function (d) { return d === p.dynasty; })) {
        let g = groups.find(function (x) { return x.dyn === p.dynasty; });
        if (!g) { g = { dyn: p.dynasty, list: [] }; groups.push(g); }
        g.list.push(p);
      }
    });
    const items = groups.map(function (g) {
      return '<div class="person-group">' + esc(g.dyn) + " · " + g.list.length + "人</div>" +
        g.list.map(function (p) {
          return '<div class="person-item' + (p.id === state.personId ? " active" : "") +
            '" data-person="' + esc(p.id) + '"><div class="name">' + esc(p.name) +
            '</div><div class="meta">' + esc(p.birth) + "–" + esc(p.death) + " · " + p.events.length + "节点</div></div>";
        }).join("");
    }).join("");
    return '<div class="person-list">' + items + "</div>";
  }

  function renderTimeline() {
    const p = currentPerson();
    el.timelineBox.style.display = "block";
    el.yearRange.max = String(p.events.length - 1);
    el.yearRange.value = String(state.eventIndex);
    const ev = currentEvent();
    el.yearLabel.textContent = ev.year + " 年 · " + ev.era;
    el.eventList.innerHTML = p.events.map(function (e, i) {
      return '<div class="event-item' + (i === state.eventIndex ? " active" : "") +
        (e.confidence === "C" ? " conf-C" : "") + '" data-i="' + i + '">' +
        '<span class="yr">' + esc(e.year) + '</span><span>' + esc(e.title) + "</span></div>";
    }).join("");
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
    el.eventList.querySelectorAll("[data-i]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.eventIndex = parseInt(n.getAttribute("data-i"), 10);
        render();
      });
    });
  }

  function renderLife() {
    const p = currentPerson();
    const ev = currentEvent();
    el.leftTitle.textContent = "人物 · 一生";
    el.leftContent.innerHTML = renderPersonList() +
      '<div class="card-block" style="margin-top:12px"><div class="label">生平</div><div class="hint">' + esc(p.intro) + "</div></div>";
    renderTimeline();
    bindLeftCommon();
    el.rightContent.innerHTML = eventCard(ev, p, state.eventIndex);
    el.mapTag.textContent = "一生 · " + p.name;
    drawMap(
      p.events.map(function (e, i) {
        return { id: "e:" + i, place: e.place, style: i === state.eventIndex ? "red" : "ink" };
      }),
      [{ places: p.events.map(function (e) { return e.place; }), style: "red" }],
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
        return '<div class="card-block"><div class="label">' + esc(x.p.name) + " · " + esc(x.e.year) + "</div>" +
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
    el.mapTag.textContent = "一地 · " + pl.ancient;
    drawMap([{ id: "place:" + state.placeId, place: state.placeId, style: "red" }], [], pl);
  }

  function renderTime() {
    el.timelineBox.style.display = "none";
    el.leftTitle.textContent = "年份 · 一时";
    const years = Array.from(new Set(allEvents().map(function (x) { return x.e.year; }))).sort(function (a, b) { return a - b; });
    if (years.indexOf(state.year) < 0) state.year = years[0];
    el.leftContent.innerHTML = '<div class="event-list">' + years.map(function (y) {
      return '<div class="event-item' + (y === state.year ? " active" : "") + '" data-year="' + y + '">' +
        '<span class="yr">' + y + '</span><span>年</span></div>';
    }).join("") + "</div>";
    el.leftContent.querySelectorAll("[data-year]").forEach(function (n) {
      n.addEventListener("click", function () {
        state.year = parseInt(n.getAttribute("data-year"), 10);
        render();
      });
    });
    const items = allEvents().filter(function (x) { return x.e.year === state.year; });
    el.rightContent.innerHTML = '<div class="card-block"><div class="label">时代切片</div>' +
      '<div class="card-title">' + esc(state.year) + " 年</div>" +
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
    el.mapTag.textContent = "一时 · " + state.year + " 年";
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
      return '<button class="quad-btn' + (q === state.quadrant ? " active" : "") + '" data-quad="' + esc(q) + '">' + esc(q) + "</button>";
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
    if (!cmp) { el.mapTag.textContent = "对照 · " + state.quadrant; return; }
    el.mapTag.textContent = "对照 · " + cmp.quadrant;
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
    if (state.view === "life") { q.set("person", state.personId); q.set("i", String(state.eventIndex)); }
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
    if (q.get("i")) state.eventIndex = Math.max(0, parseInt(q.get("i"), 10) || 0);
    if (q.get("place") && PLACES[q.get("place")]) state.placeId = q.get("place");
    if (q.get("year")) state.year = parseInt(q.get("year"), 10) || 1037;
    if (q.get("quad") && CFG.quadrants[q.get("quad")]) state.quadrant = q.get("quad");
    if (q.get("cmp")) state.cmpIndex = Math.max(0, parseInt(q.get("cmp"), 10) || 0);
  }

  function render() {
    syncViewButtons();
    if (state.view === "life") renderLife();
    else if (state.view === "place") renderPlace();
    else if (state.view === "time") renderTime();
    else renderCompare();
    writeUrl();
  }

  function bind() {
    el.views.querySelectorAll("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.view = b.getAttribute("data-view");
        if (state.playing) stopPlay();
        render();
      });
    });
    el.btnPrev.addEventListener("click", function () {
      state.eventIndex = Math.max(0, state.eventIndex - 1);
      render();
    });
    el.btnNext.addEventListener("click", function () {
      state.eventIndex = Math.min(currentPerson().events.length - 1, state.eventIndex + 1);
      render();
    });
    el.btnPlay.addEventListener("click", togglePlay);
    el.yearRange.addEventListener("input", function () {
      state.eventIndex = parseInt(el.yearRange.value, 10);
      render();
    });
    document.addEventListener("keydown", function (e) {
      if (state.view !== "life") return;
      if (e.key === "ArrowLeft") { state.eventIndex = Math.max(0, state.eventIndex - 1); render(); }
      else if (e.key === "ArrowRight") { state.eventIndex = Math.min(currentPerson().events.length - 1, state.eventIndex + 1); render(); }
      else if (e.key === " ") { e.preventDefault(); togglePlay(); }
    });
  }

  readUrl();
  initMap();
  bind();
  render();
})();
