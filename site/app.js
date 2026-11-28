/* Atlas of Kitab al-Fitan — interactive map of the knowledge base built by kb/build.js */
(function () {
  "use strict";
  const KB = window.KB;
  if (!KB) { document.body.innerHTML = "<p style='padding:2em'>Knowledge base not found. Run <code>node kb/build.js</code>.</p>"; return; }

  // ---------- indexes ----------
  const PLACES = new Map(KB.places.map((p) => [p.id, p]));
  const PHASES = new Map(KB.phases.map((p) => [p.id, p]));
  const CH = KB.chapters;
  const NARR = KB.narrations;
  const byNum = new Map();
  const byId = new Map();
  NARR.forEach((r, i) => { r._i = i; if (!byNum.has(r.n)) byNum.set(r.n, r); byId.set(r.id, r); });
  const EVENTS = KB.events;
  const EVBY = new Map(EVENTS.map((e) => [e.id, e]));
  const TAGS = new Map(KB.tags.map((t) => [t.id, t]));
  const phaseOfN = (r) => CH[r.c].phase;
  const phaseColor = (id) => (PHASES.get(id) || {}).color || "#666";
  const evCite = new Map(); // narration number -> events citing it
  EVENTS.forEach((e) => e.refs.forEach((n) => { if (!evCite.has(n)) evCite.set(n, []); evCite.get(n).push(e); }));

  // dominant phase per place (for colouring the "all places" map)
  const placePhase = {};
  NARR.forEach((r) => (r.p || []).forEach((id) => {
    placePhase[id] = placePhase[id] || {};
    const ph = phaseOfN(r);
    placePhase[id][ph] = (placePhase[id][ph] || 0) + 1;
  }));
  const domPhase = (id) => { const o = placePhase[id]; if (!o) return 1; return +Object.keys(o).sort((a, b) => o[b] - o[a])[0]; };

  const SOURCES = {
    prophet: { en: "Attributed to the Prophet", tip: "The text contains a chain or wording that attributes it to the Prophet (detected automatically)." },
    isra: { en: "Ka'b / Tubay' / Wahb", tip: "The last authority is Ka'b al-Ahbar, Tubay' or Wahb ibn Munabbih: transmitters of earlier scriptural lore (isra'iliyyat)." },
    other: { en: "Companion / Successor", tip: "Attributed to a Companion or a later authority, not to the Prophet." },
  };
  const ahToCe = (ah) => Math.round(ah * 0.970229 + 621.5643);

  // ---------- state ----------
  const state = {
    mode: "story", tab: "story",
    phases: new Set(KB.phases.map((p) => p.id)),
    sources: new Set(Object.keys(SOURCES)),
    tag: "", chapter: "", q: "",
    current: null, // {type:'event'|'place'|'narr', id}
    history: [],
    playing: null,
  };

  // ---------- helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const normAr = (s) => s.replace(/[ً-ْٰـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
  const hasLatin = (s) => /[a-z]/i.test(s);
  function arPattern(q) {
    const cls = { "ا": "[اأإآٱ]", "أ": "[اأإآٱ]", "إ": "[اأإآٱ]", "آ": "[اأإآٱ]", "ي": "[يىئ]", "ى": "[يىئ]", "ه": "[هة]", "ة": "[هة]", "و": "[وؤ]" };
    return [...normAr(q).trim()].map((c) => (c === " " ? "\\s+" : (cls[c] || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) + "[\\u064B-\\u0652]*")).join("");
  }
  function highlight(text, terms) {
    const pats = terms.filter(Boolean).map(arPattern).filter(Boolean);
    if (!pats.length) return esc(text);
    const re = new RegExp(pats.join("|"), "g");
    let out = "", last = 0, m;
    while ((m = re.exec(text))) { if (!m[0]) { re.lastIndex++; continue; } out += esc(text.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>"; last = m.index + m[0].length; }
    return out + esc(text.slice(last));
  }
  function passN(r, opts = {}) {
    if (!state.phases.has(phaseOfN(r))) return false;
    if (!state.sources.has(r.s)) return false;
    if (state.tag && !(r.g || []).includes(state.tag)) return false;
    if (!opts.ignoreChapter && state.chapter !== "" && r.c !== +state.chapter) return false;
    if (!opts.ignoreQuery && state.q && !hasLatin(state.q)) {
      r._norm = r._norm || normAr(r.t);
      if (!r._norm.includes(normAr(state.q).trim())) return false;
    }
    return true;
  }
  const visibleEvents = () => EVENTS.filter((e) => state.phases.has(e.phase));
  const timeBadge = (t) => `<span class="badge ${t.kind}">${t.kind === "historical" ? "Historical" : t.kind === "dated" ? "Dated in the book" : "Sequence only"}</span>`;
  const placeName = (id) => (PLACES.get(id) || { en: id }).en;

  // ---------- map ----------
  const map = L.map("map", { zoomControl: true, worldCopyJump: true, minZoom: 2 }).setView([31, 42], 4);
  const bases = {
    "Light": L.layerGroup([
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles &copy; Esri — Esri, HERE, Garmin, &copy; OpenStreetMap contributors", maxZoom: 16 }),
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 }),
    ]),
    "Streets": L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }),
    "Satellite": L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles &copy; Esri", maxZoom: 18 }),
  };
  bases.Light.addTo(map);
  L.control.layers(bases, null, { position: "topright" }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);
  const placeLayer = L.layerGroup().addTo(map);
  const storyLayer = L.layerGroup().addTo(map);
  const focusLayer = L.layerGroup().addTo(map);

  function placeTooltip(p, count) {
    return `<div class="tip"><b>${esc(p.en)}</b> <span class="ar">${esc(p.ar)}</span><br>${esc(p.modern)}${p.country ? ", " + esc(p.country) : ""}${count != null ? `<br>${count} narration${count === 1 ? "" : "s"}` : ""}${p.approx ? "<br><i>approximate location / region</i>" : ""}</div>`;
  }

  function renderPlaces() {
    placeLayer.clearLayers();
    if (state.mode !== "places") return;
    const counts = {};
    NARR.forEach((r) => { if (passN(r)) (r.p || []).forEach((id) => (counts[id] = (counts[id] || 0) + 1)); });
    KB.places.filter((p) => counts[p.id]).sort((a, b) => counts[b.id] - counts[a.id]).forEach((p) => {
      const c = counts[p.id], col = phaseColor(domPhase(p.id)), region = p.kind === "region" || p.kind === "river";
      const mk = L.circleMarker([p.lat, p.lng], {
        radius: 4 + Math.sqrt(c) * 1.9, color: region ? col : "#fff", weight: region ? 2 : 1.5, dashArray: region ? "4 4" : null,
        fillColor: col, fillOpacity: region ? 0.12 : 0.8,
      });
      mk.bindTooltip(placeTooltip(p, c), { direction: "top", offset: [0, -4] });
      mk.on("click", () => go({ type: "place", id: p.id }));
      mk.addTo(placeLayer);
    });
  }

  function renderStoryMarkers() {
    storyLayer.clearLayers();
    if (state.mode !== "story") return;
    const groups = {};
    visibleEvents().forEach((e) => {
      const pid = (e.places || []).find((id) => PLACES.has(id));
      if (!pid) return;
      (groups[pid] = groups[pid] || []).push(e);
    });
    Object.entries(groups).forEach(([pid, evs]) => {
      const p = PLACES.get(pid);
      evs.forEach((e, k) => {
        let dx = 0, dy = 0;
        if (evs.length > 1) { const a = (2 * Math.PI * k) / evs.length - Math.PI / 2, rr = 12 + evs.length * 2.2; dx = Math.cos(a) * rr; dy = Math.sin(a) * rr; }
        const active = state.current && state.current.type === "event" && state.current.id === e.id;
        const icon = L.divIcon({ className: "", html: `<div class="evm${active ? " active" : ""}" style="background:${phaseColor(e.phase)}">${e.order}</div>`, iconSize: [22, 22], iconAnchor: [11 - dx, 11 - dy] });
        const mk = L.marker([p.lat, p.lng], { icon, riseOnHover: true, zIndexOffset: active ? 1000 : 0 });
        mk.bindTooltip(`<div class="tip"><b>${e.order}. ${esc(e.en)}</b><br><span class="ar">${esc(e.ar)}</span><br>${esc(e.time.label)}</div>`, { direction: "top", offset: [dx, dy - 10] });
        mk.on("click", () => go({ type: "event", id: e.id }));
        mk.addTo(storyLayer);
      });
    });
  }

  function arrowAt(a, b, color) {
    const pa = map.latLngToLayerPoint(a), pb = map.latLngToLayerPoint(b);
    const deg = (Math.atan2(pb.x - pa.x, -(pb.y - pa.y)) * 180) / Math.PI;
    const mid = L.latLng((a.lat + b.lat) / 2, (a.lng + b.lng) / 2);
    return L.marker(mid, { interactive: false, icon: L.divIcon({ className: "arrow-icon", html: `<div style="color:${color};transform:rotate(${deg}deg)"></div>`, iconSize: [0, 0] }) });
  }

  let focusSpec = null; // {places:[], route:[], color}
  function drawFocus(fit) {
    focusLayer.clearLayers();
    if (!focusSpec) return;
    const { places, route, color } = focusSpec;
    const pts = [];
    if (route && route.length > 1) {
      const ll = route.map((id) => PLACES.get(id)).filter(Boolean).map((p) => L.latLng(p.lat, p.lng));
      L.polyline(ll, { color: "#fff", weight: 7, opacity: 0.8, interactive: false }).addTo(focusLayer);
      L.polyline(ll, { color, weight: 3.5, opacity: 0.95, className: "route-path", interactive: false }).addTo(focusLayer);
      for (let i = 0; i < ll.length - 1; i++) arrowAt(ll[i], ll[i + 1], color).addTo(focusLayer);
      ll.forEach((x) => pts.push(x));
    }
    (places || []).map((id) => PLACES.get(id)).filter(Boolean).forEach((p) => {
      const ll = L.latLng(p.lat, p.lng);
      pts.push(ll);
      L.circleMarker(ll, { radius: 10, color, weight: 2, fill: false, className: "pulse", interactive: false }).addTo(focusLayer);
      L.circleMarker(ll, { radius: 6, color: "#fff", weight: 2, fillColor: color, fillOpacity: 1 })
        .bindTooltip(placeTooltip(p), { permanent: places.length <= 6, direction: "right", offset: [8, 0], className: "plabel" })
        .on("click", () => go({ type: "place", id: p.id }))
        .addTo(focusLayer);
    });
    if (fit && pts.length) {
      if (pts.length === 1) map.flyTo(pts[0], Math.max(Math.min(map.getZoom(), 7), 5), { duration: 0.8 });
      else map.flyToBounds(L.latLngBounds(pts).pad(0.35), { duration: 0.8, maxZoom: 7 });
    }
  }
  map.on("zoomend", () => drawFocus(false));

  // ---------- legend / player ----------
  let legendOpen = true;
  function renderLegend() {
    const el = $("#legend");
    el.classList.toggle("collapsed", !legendOpen);
    el.onclick = (ev) => { if (ev.target.closest(".lg-toggle")) { legendOpen = !legendOpen; renderLegend(); } };
    if (state.mode === "places") {
      el.innerHTML = `<button class="lg-toggle">${legendOpen ? "–" : "+"}</button><div><b>All places</b> — size = number of narrations</div><div class="lg-grid">` +
        KB.phases.filter((p) => state.phases.has(p.id)).map((p) => `<div class="li"><span class="sw" style="background:${p.color}"></span>${p.id}. ${esc(p.en)}</div>`).join("") + `</div>` +
        `<div class="li"><span class="ring"></span>Region or approximate location</div><div style="margin-top:4px;color:#6b6f76">Colour = the phase that mentions the place most</div>`;
    } else {
      el.innerHTML = `<button class="lg-toggle">${legendOpen ? "–" : "+"}</button><div><b>Storyline</b> — numbered markers follow the book's order</div><div class="li"><span class="sw" style="background:#b91c1c"></span>Colour = phase</div><div class="li" style="align-items:flex-start"><svg width="22" height="10"><line x1="0" y1="5" x2="22" y2="5" stroke="#555" stroke-width="2.5" stroke-dasharray="5 4"/></svg>Movement (illustrative path between named places)</div>`;
    }
  }
  function setNow() {
    const c = state.current;
    const el = $("#nowLabel");
    if (c && c.type === "event") { const e = EVBY.get(c.id); el.innerHTML = `<b>${e.order}.</b> ${esc(e.en)} <span style="color:#6b6f76">· ${esc(e.time.label)}</span>`; }
    else if (c && c.type === "place") el.innerHTML = `📍 ${esc(placeName(c.id))}`;
    else if (c && c.type === "narr") el.innerHTML = `Narration #${esc(c.id)}`;
    else el.textContent = "Select an event, or press play";
  }

  // ---------- filters ----------
  function renderFilters() {
    const el = $("#filters");
    if (state.tab === "about") { el.innerHTML = ""; return; }
    const phaseChips = KB.phases.map((p) => `<button class="chip${state.phases.has(p.id) ? "" : " off"}" data-phase="${p.id}" title="${esc(p.en)} — click to toggle, double-click to show only this phase"><span class="dot" style="background:${p.color}"></span>${p.id}</button>`).join("");
    const srcChips = Object.entries(SOURCES).map(([k, v]) => `<button class="chip${state.sources.has(k) ? "" : " off"}" data-src="${k}" title="${esc(v.tip)}"><span class="badge ${k}" style="padding:0 4px">${k === "prophet" ? "ﷺ" : k === "isra" ? "K" : "C"}</span>${esc(v.en)}</button>`).join("");
    const tagOpts = ["figure", "people", "sign"].map((g) => `<optgroup label="${g === "figure" ? "Figures" : g === "people" ? "Peoples & dynasties" : "Signs & themes"}">` +
      KB.tags.filter((t) => t.group === g).map((t) => `<option value="${t.id}"${state.tag === t.id ? " selected" : ""}>${esc(t.en)}</option>`).join("") + "</optgroup>").join("");
    let html = `<div class="flabel">Phases</div>${phaseChips}<div class="flabel">Source of the report</div>${srcChips}
      <div class="flabel">Figure, people or sign</div><select class="sel" id="tagSel"><option value="">All</option>${tagOpts}</select>`;
    if (state.tab === "narr") html += `<div class="flabel">Chapter</div><select class="sel" id="chSel"><option value="">All chapters</option>${CH.map((c) => `<option value="${c.i}"${String(state.chapter) === String(c.i) ? " selected" : ""}>${c.i + 1}. ${esc(c.en)}</option>`).join("")}</select>`;
    el.innerHTML = html;
    el.querySelectorAll("[data-phase]").forEach((b) => {
      b.onclick = () => { const id = +b.dataset.phase; state.phases.has(id) ? state.phases.delete(id) : state.phases.add(id); if (!state.phases.size) state.phases.add(id); refresh(); };
      b.ondblclick = () => { state.phases = new Set([+b.dataset.phase]); refresh(); };
    });
    el.querySelectorAll("[data-src]").forEach((b) => (b.onclick = () => { const k = b.dataset.src; state.sources.has(k) ? state.sources.delete(k) : state.sources.add(k); if (!state.sources.size) state.sources.add(k); refresh(); }));
    $("#tagSel").onchange = (e) => { state.tag = e.target.value; refresh(); };
    const chSel = $("#chSel"); if (chSel) chSel.onchange = (e) => { state.chapter = e.target.value; refresh(); };
  }

  // ---------- panel views ----------
  const panel = $("#panel");
  function narrCard(r, terms = [], clamp = true) {
    const isn = r.m ? r.t.slice(0, r.m) : "", mat = r.m ? r.t.slice(r.m) : r.t;
    const long = r.t.length > 420;
    const places = (r.p || []).map((id) => `<button data-place="${id}">📍 ${esc(placeName(id))}</button>`).join("");
    const tags = (r.g || []).filter((t) => TAGS.has(t)).map((t) => `<span class="badge">${esc(TAGS.get(t).en)}</span>`).join("");
    const yrs = (r.y || []).map((y) => `<span class="badge dated">${y.v} AH ≈ ${ahToCe(y.v)} CE</span>`).join("");
    return `<div class="narr${long && clamp ? " clamp" : ""}">
      <div class="narr-h"><button class="n" data-narr="${r.id}">#${esc(r.id)}</button><span class="badge ${r.s}" title="${esc(SOURCES[r.s].tip)}">${esc(SOURCES[r.s].en)}</span><span class="ch">${esc(CH[r.c].en)}</span></div>
      <div class="txt" lang="ar"><span class="isnad">${highlight(isn, terms)}</span>${highlight(mat, terms)}</div>
      ${long && clamp ? `<button class="more">Show full text</button>` : ""}
      ${places || tags || yrs ? `<div class="narr-meta">${places}${tags}${yrs}</div>` : ""}
    </div>`;
  }
  function wireCards(root) {
    root.querySelectorAll("[data-place]").forEach((b) => (b.onclick = () => go({ type: "place", id: b.dataset.place })));
    root.querySelectorAll("[data-narr]").forEach((b) => (b.onclick = () => go({ type: "narr", id: b.dataset.narr })));
    root.querySelectorAll("[data-event]").forEach((b) => (b.onclick = () => go({ type: "event", id: b.dataset.event })));
    root.querySelectorAll(".narr .more").forEach((b) => (b.onclick = () => { b.closest(".narr").classList.remove("clamp"); b.remove(); }));
  }
  function narrList(container, list, terms) {
    let shown = 0;
    const more = () => {
      const chunk = list.slice(shown, shown + 40);
      shown += chunk.length;
      const div = document.createElement("div");
      div.innerHTML = chunk.map((r) => narrCard(r, terms)).join("");
      container.appendChild(div);
      wireCards(div);
      const old = container.querySelector(".loadmore"); if (old) old.remove();
      if (shown < list.length) {
        const b = document.createElement("button"); b.className = "loadmore"; b.textContent = `Show more (${list.length - shown} left)`; b.onclick = more; container.appendChild(b);
      }
    };
    if (!list.length) container.innerHTML = `<div class="empty">No narrations match the current filters.</div>`;
    else more();
  }

  function viewStory() {
    const vis = visibleEvents();
    panel.innerHTML = KB.phases.filter((p) => state.phases.has(p.id)).map((p) => {
      const evs = vis.filter((e) => e.phase === p.id);
      return `<div class="phase-h"><span class="num" style="background:${p.color}">${p.id}</span><span class="t">${esc(p.en)}</span><span class="ar">${esc(p.ar)}</span></div>` +
        evs.map((e) => `<button class="item${state.current && state.current.id === e.id ? " active" : ""}" data-event="${e.id}"><div class="t">${e.order}. ${esc(e.en)}</div>
          <div class="s">${timeBadge(e.time)}<span>${esc(e.time.label)}</span><span>· ${e.refs.length} narrations</span></div></button>`).join("");
    }).join("");
    wireCards(panel);
  }
  function viewPlaces() {
    const counts = {};
    NARR.forEach((r) => { if (passN(r)) (r.p || []).forEach((id) => (counts[id] = (counts[id] || 0) + 1)); });
    const list = KB.places.filter((p) => counts[p.id]).sort((a, b) => counts[b.id] - counts[a.id]);
    panel.innerHTML = `<div class="plain">` + list.map((p) => `<button class="item" data-place="${p.id}"><div class="row"><span class="t">${esc(p.en)}</span><span class="ar" style="color:#6b6f76">${esc(p.ar)}</span><span class="count">${counts[p.id]}</span></div>
      <div class="s"><span>${esc(p.modern)}${p.country ? ", " + esc(p.country) : ""}</span>${p.approx ? "<span>· approx.</span>" : ""}</div></button>`).join("") + `</div>` +
      `<div class="empty">${list.length} places match. Places only mentioned outside the current filters are hidden.</div>`;
    wireCards(panel);
  }
  function viewNarr() {
    const q = state.q.trim();
    if (q && hasLatin(q)) {
      const ql = q.toLowerCase();
      const evs = EVENTS.filter((e) => (e.en + " " + e.summary).toLowerCase().includes(ql));
      const pls = KB.places.filter((p) => (p.en + " " + p.modern + " " + p.country).toLowerCase().includes(ql));
      panel.innerHTML = `<div class="detail"><div class="section-h">Events (${evs.length})</div>${evs.map((e) => `<button class="item plain" style="padding-left:0" data-event="${e.id}"><div class="t">${e.order}. ${esc(e.en)}</div></button>`).join("") || "<div class='empty'>None</div>"}
        <div class="section-h">Places (${pls.length})</div>${pls.map((p) => `<button class="item" style="padding-left:0" data-place="${p.id}"><div class="t">${esc(p.en)}</div><div class="s">${esc(p.modern)}</div></button>`).join("") || "<div class='empty'>None</div>"}
        <div class="note">The narrations are in Arabic. Type Arabic words to search them, e.g. <span class="ar">السفياني</span>, <span class="ar">دمشق</span>, or a number like <b>#1009</b>.</div></div>`;
      wireCards(panel);
      return;
    }
    const list = NARR.filter((r) => passN(r));
    panel.innerHTML = `<div class="detail" style="padding-bottom:0"><div class="section-h"><span>${list.length} narrations</span><span>${q ? "matching “" + esc(q) + "”" : "all, in book order"}</span></div></div><div class="detail" id="nlist" style="padding-top:0"></div>`;
    narrList($("#nlist"), list, [q]);
  }
  function viewAbout() {
    const m = KB.meta;
    const src = NARR.reduce((a, r) => ((a[r.s] = (a[r.s] || 0) + 1), a), {});
    panel.innerHTML = `<div class="about">
      <div class="stats"><div class="stat"><b>${m.narrations}</b><span>narrations</span></div><div class="stat"><b>${CH.length}</b><span>chapters</span></div><div class="stat"><b>${EVENTS.length}</b><span>storyline events</span></div>
      <div class="stat"><b>${KB.places.filter((p) => p.count).length}</b><span>places mapped</span></div><div class="stat"><b>${NARR.filter((r) => r.p).length}</b><span>narrations with a place</span></div><div class="stat"><b>${NARR.filter((r) => r.y).length}</b><span>narrations with a year</span></div></div>
      <p><b>Kitab al-Fitan</b> by Nu'aym ibn Hammad al-Marwazi (d. 228 AH / 843 CE) is one of the earliest surviving collections of reports about the trials and the end of times. This atlas places every narration and the book's storyline on a modern map.</p>
      <h3>How to use it</h3>
      <ul><li><b>Storyline</b>: the book's events in its own order. Press ▶ to play through them, or use ← →.</li>
      <li><b>All places</b>: every place named in the narrations. Click one to read what the book says about it.</li>
      <li><b>Hijri calendar</b> (bottom): historical events with their real dates, years the book states explicitly (◆), and every narration that contains a year (ticks).</li>
      <li>Filter by phase, by source of the report, or by figure. Double-click a phase chip to show only that phase.</li></ul>
      <h3>Three kinds of time</h3>
      <ul><li><span class="badge historical">Historical</span> things that happened, such as the killing of Uthman or the Abbasid revolution, with real dates.</li>
      <li><span class="badge dated">Dated in the book</span> prophecies for which a narration gives an explicit Hijri year. All of these years have passed.</li>
      <li><span class="badge sequence">Sequence only</span> the book gives no date, only an order and sometimes a length (e.g. "40 days").</li></ul>
      <h3>How the data was built</h3>
      <p>The PDF text was split into its ${m.narrations} numbered narrations and ${CH.length} chapters. Place names (${KB.places.length} in the gazetteer, with Arabic spelling variants), figures and themes, years and durations were then detected by keyword. Each storyline event links to the narrations that support it.</p>
      <h3>Caveats</h3>
      <ul><li>Automatic detection is approximate. A word can be missed or matched wrongly, so always read the Arabic text.</li>
      <li>"Source of the report" is a heuristic based on the wording, not a hadith grading.</li>
      <li>Coordinates for ancient sites and regions are approximate. Routes are illustrative straight lines between places the narrations name, not roads.</li>
      <li>Hadith scholars consider much of this book weak. Many reports come from Ka'b al-Ahbar (${src.isra} detected) and later authorities, and Nu'aym himself is a disputed narrator. Check a report's grading before relying on it.</li></ul>
      <p class="note">Built ${esc(m.builtAt.slice(0, 10))}. To rebuild, run <code>node kb/build.js</code>. Edit <code>kb/places.js</code>, <code>kb/events.js</code> or <code>kb/tags.js</code> to refine the knowledge base.</p>
    </div>`;
  }

  function viewEvent(id) {
    const e = EVBY.get(id), ph = PHASES.get(e.phase);
    const refs = e.refs.map((n) => byNum.get(n)).filter(Boolean);
    const shown = refs.filter((r) => passN(r, { ignoreChapter: true, ignoreQuery: true }));
    const idx = visibleEvents().findIndex((x) => x.id === id);
    panel.innerHTML = `<div class="detail">
      <button class="back" id="backBtn">‹ Back</button>
      <div><span class="badge" style="background:${ph.color};color:#fff;border-color:${ph.color}">Phase ${ph.id} · ${esc(ph.en)}</span> <span class="badge">Event ${e.order} of ${EVENTS.length}</span></div>
      <h2>${esc(e.en)}</h2><div class="ar-title" dir="rtl">${esc(e.ar)}</div>
      <p>${esc(e.summary)}</p>
      <dl class="kv"><dt>Time</dt><dd>${timeBadge(e.time)} ${esc(e.time.label)}${e.time.kind === "dated" ? "<br><small style='color:#6b6f76'>" + e.time.ah.map((a) => a + " AH ≈ " + ahToCe(a) + " CE").join(" · ") + "</small>" : ""}</dd>
      ${e.duration ? `<dt>Duration</dt><dd>${esc(e.duration)}</dd>` : ""}
      <dt>Places</dt><dd>${e.places.length ? `<div class="placechips">${e.places.filter((x) => PLACES.has(x)).map((x) => `<button data-place="${x}">📍 ${esc(placeName(x))}</button>`).join("")}</div>` : "<i>No specific place (worldwide)</i>"}</dd>
      ${e.route && e.route.length > 1 ? `<dt>Movement</dt><dd>${e.route.map(placeName).map(esc).join(" → ")}<br><small style="color:#6b6f76">Illustrative path between places the narrations name.</small></dd>` : ""}
      </dl>
      <div style="display:flex;gap:8px">${idx > 0 ? `<button class="loadmore" style="margin:0" id="evPrev">‹ Previous event</button>` : ""}${idx < visibleEvents().length - 1 ? `<button class="loadmore" style="margin:0" id="evNext">Next event ›</button>` : ""}</div>
      <div class="section-h"><span>Narrations (${shown.length}${shown.length !== refs.length ? " of " + refs.length + ", filtered" : ""})</span></div>
      <div id="nlist"></div></div>`;
    wireCards(panel);
    narrList($("#nlist"), shown, [state.q && !hasLatin(state.q) ? state.q : ""]);
    const p = $("#evPrev"), n = $("#evNext");
    if (p) p.onclick = () => step(-1); if (n) n.onclick = () => step(1);
  }
  function viewPlace(id) {
    const p = PLACES.get(id);
    const all = NARR.filter((r) => (r.p || []).includes(id));
    const list = all.filter((r) => passN(r, { ignoreChapter: true, ignoreQuery: true }));
    const evs = EVENTS.filter((e) => (e.places || []).includes(id) || (e.route || []).includes(id));
    const byPh = {}; all.forEach((r) => (byPh[phaseOfN(r)] = (byPh[phaseOfN(r)] || 0) + 1));
    panel.innerHTML = `<div class="detail">
      <button class="back" id="backBtn">‹ Back</button>
      <h2>${esc(p.en)}</h2><div class="ar-title" dir="rtl">${esc(p.ar)}</div>
      <dl class="kv"><dt>Today</dt><dd>${esc(p.modern)}${p.country ? ", " + esc(p.country) : ""}</dd><dt>Type</dt><dd>${esc(p.kind)}${p.approx ? " · approximate" : ""}</dd>
      <dt>Coordinates</dt><dd>${p.lat.toFixed(3)}, ${p.lng.toFixed(3)} · <a href="https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lng}#map=9/${p.lat}/${p.lng}" target="_blank" rel="noopener">OpenStreetMap ↗</a></dd>
      <dt>Mentioned</dt><dd>${all.length} narrations</dd></dl>
      ${Object.keys(byPh).length ? `<div class="placechips">${Object.entries(byPh).map(([ph, c]) => `<span class="chip"><span class="dot" style="background:${phaseColor(+ph)}"></span>${esc(PHASES.get(+ph).en)} · ${c}</span>`).join("")}</div>` : ""}
      ${evs.length ? `<div class="section-h">Storyline events here</div>${evs.map((e) => `<button class="item" style="padding-left:8px" data-event="${e.id}"><div class="t"><span class="dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${phaseColor(e.phase)}"></span> ${e.order}. ${esc(e.en)}</div></button>`).join("")}` : ""}
      <div class="section-h"><span>Narrations (${list.length}${list.length !== all.length ? " of " + all.length + ", filtered" : ""})</span></div><div id="nlist"></div></div>`;
    wireCards(panel);
    narrList($("#nlist"), list, [p.ar.replace(/^ال/, "")]);
  }
  function viewNarration(id) {
    const r = byId.get(String(id)) || byNum.get(+id);
    if (!r) { panel.innerHTML = `<div class="empty">Narration #${esc(id)} not found.</div>`; return; }
    const evs = evCite.get(r.n) || [];
    const prev = NARR[r._i - 1], next = NARR[r._i + 1];
    panel.innerHTML = `<div class="detail"><button class="back" id="backBtn">‹ Back</button>
      <h2>Narration #${esc(r.id)}</h2>${r.printed ? `<div class="note">Printed as #${r.printed} in the source (a misprint in the numbering).</div>` : ""}
      <dl class="kv"><dt>Chapter</dt><dd>${r.c + 1}. ${esc(CH[r.c].en)}<br><span class="ar" style="color:#6b6f76">${esc(CH[r.c].ar)}</span></dd>
      <dt>Phase</dt><dd><span class="chip"><span class="dot" style="background:${phaseColor(phaseOfN(r))}"></span>${esc(PHASES.get(phaseOfN(r)).en)}</span></dd>
      <dt>Source</dt><dd><span class="badge ${r.s}">${esc(SOURCES[r.s].en)}</span><br><small style="color:#6b6f76">${esc(SOURCES[r.s].tip)}</small></dd>
      ${r.a ? `<dt>Authority</dt><dd class="ar">${esc(r.a)}</dd>` : ""}
      ${r.d ? `<dt>Durations</dt><dd>${r.d.map((d) => `<span class="badge">${d.v} ${d.u}${d.v > 1 ? "s" : ""}</span>`).join(" ")}</dd>` : ""}
      ${evs.length ? `<dt>Events</dt><dd>${evs.map((e) => `<button class="chip" data-event="${e.id}" style="margin:0 4px 4px 0">${e.order}. ${esc(e.en)}</button>`).join("")}</dd>` : ""}
      </dl>${narrCard(r, [state.q && !hasLatin(state.q) ? state.q : ""], false)}
      <div style="display:flex;justify-content:space-between">${prev ? `<button class="loadmore" style="margin:0" data-narr="${prev.id}">‹ #${prev.id}</button>` : "<span></span>"}${next ? `<button class="loadmore" style="margin:0" data-narr="${next.id}">#${next.id} ›</button>` : ""}</div></div>`;
    wireCards(panel);
  }

  function renderPanel() {
    const c = state.current;
    if (c) {
      if (c.type === "event") viewEvent(c.id);
      else if (c.type === "place") viewPlace(c.id);
      else viewNarration(c.id);
      const b = $("#backBtn");
      if (b) b.onclick = back;
    } else if (state.tab === "story") viewStory();
    else if (state.tab === "places") viewPlaces();
    else if (state.tab === "narr") viewNarr();
    else viewAbout();
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === state.tab));
  }

  // ---------- navigation ----------
  function applyFocus(fit) {
    const c = state.current;
    if (!c) focusSpec = null;
    else if (c.type === "event") { const e = EVBY.get(c.id); focusSpec = { places: e.places, route: e.route, color: phaseColor(e.phase) }; }
    else if (c.type === "place") focusSpec = { places: [c.id], color: phaseColor(domPhase(c.id)) };
    else { const r = byId.get(String(c.id)) || byNum.get(+c.id); focusSpec = r ? { places: r.p || [], color: phaseColor(phaseOfN(r)) } : null; }
    drawFocus(fit);
    if (c && c.type === "event" && !EVBY.get(c.id).places.length && fit) map.flyTo([30, 40], 3, { duration: 0.8 });
  }
  function go(target, opts = {}) {
    if (!opts.noHistory) state.history.push(state.current);
    state.current = target;
    if (target && target.type === "event") state.tab = "story";
    if (!opts.keepPlay) stopPlay();
    updateHash();
    renderPanel(); renderStoryMarkers(); renderTimeline(); setNow(); applyFocus(true);
    panel.scrollTop = 0;
  }
  function back() {
    stopPlay();
    state.current = state.history.length ? state.history.pop() : null;
    updateHash(); renderPanel(); renderStoryMarkers(); renderTimeline(); setNow(); applyFocus(!!state.current);
  }
  function step(d, keepPlay) {
    const vis = visibleEvents();
    let i = state.current && state.current.type === "event" ? vis.findIndex((e) => e.id === state.current.id) : -1;
    i = i < 0 ? (d > 0 ? 0 : vis.length - 1) : i + d;
    if (i < 0 || i >= vis.length) { stopPlay(); return false; }
    go({ type: "event", id: vis[i].id }, { keepPlay });
    return true;
  }
  function stopPlay() { if (state.playing) { clearInterval(state.playing); state.playing = null; $("#playBtn").textContent = "▶"; } }
  function togglePlay() {
    if (state.playing) return stopPlay();
    if (state.mode !== "story") setMode("story");
    if (!(state.current && state.current.type === "event")) step(1, true);
    state.playing = setInterval(() => { if (!step(1, true)) stopPlay(); }, 5500);
    $("#playBtn").textContent = "❚❚";
  }
  function setMode(m) {
    state.mode = m;
    document.querySelectorAll(".mode-switch button").forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
    renderPlaces(); renderStoryMarkers(); renderLegend();
  }
  function refresh() {
    renderFilters(); renderPanel(); renderPlaces(); renderStoryMarkers(); renderTimeline(); renderLegend();
  }
  function updateHash() {
    const c = state.current;
    const h = c ? `${c.type}=${encodeURIComponent(c.id)}` : "";
    history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
  }

  // ---------- timeline ----------
  function renderTimeline() {
    const vis = EVENTS; // keep the full order visible; hidden phases are faded
    const seq = $("#seqTrack");
    const N = vis.length;
    const x = (i) => ((i + 0.5) / N) * 100;
    let html = "";
    KB.phases.forEach((p) => {
      const idx = vis.map((e, i) => (e.phase === p.id ? i : -1)).filter((i) => i >= 0);
      if (!idx.length) return;
      const a = (idx[0] / N) * 100, b = ((idx[idx.length - 1] + 1) / N) * 100;
      html += `<div class="seg" style="left:${a}%;width:${b - a}%;background:${p.color}"></div><div class="seg-label" style="left:${a}%;width:${b - a}%" title="${esc(p.en)}">${p.id}. ${esc(p.en)}</div>`;
    });
    vis.forEach((e, i) => {
      const on = state.phases.has(e.phase), act = state.current && state.current.type === "event" && state.current.id === e.id;
      html += `<button class="ev-dot${act ? " active" : ""}" data-event="${e.id}" style="left:${x(i)}%;background:${phaseColor(e.phase)};${on ? "" : "opacity:.2"}" title="${e.order}. ${esc(e.en)} — ${esc(e.time.label)}"></button>`;
    });
    seq.innerHTML = html;

    // Hijri axis 0–320 AH
    const dt = $("#dateTrack"), MAX = 320, X = (ah) => (Math.min(ah, MAX) / MAX) * 100;
    let h = `<div class="axis" style="top:31px"></div>`;
    for (let a = 0; a <= 300; a += 50) h += `<div class="tick" style="left:${X(a)}%;top:31px"><span style="top:6px">${a} AH · ${ahToCe(a)}</span></div>`;
    const lanes = [];
    EVENTS.filter((e) => e.time.kind === "historical").forEach((e) => {
      const a = e.time.ah[0], b = e.time.ah[e.time.ah.length - 1] + 1.5;
      let lane = lanes.findIndex((end) => end < a); if (lane < 0) { lane = lanes.length; lanes.push(0); } lanes[lane] = b + 2;
      const act = state.current && state.current.id === e.id;
      h += `<button class="hbar${act ? " active" : ""}" data-event="${e.id}" style="left:${X(a)}%;width:${X(b) - X(a)}%;top:${2 + Math.min(lane, 2) * 8}px;height:6px;background:${phaseColor(e.phase)}" title="${esc(e.en)} — ${esc(e.time.label)}"></button>`;
    });
    EVENTS.filter((e) => e.time.kind === "dated").forEach((e) => e.time.ah.forEach((a) => {
      const act = state.current && state.current.id === e.id;
      h += `<button class="dmark${act ? " active" : ""}" data-event="${e.id}" style="left:${X(a)}%;top:26px" title="${esc(e.en)} — ${a} AH ≈ ${ahToCe(a)} CE"></button>`;
    }));
    NARR.forEach((r) => (r.y || []).forEach((y) => { if (y.v <= MAX) h += `<button class="nmark" data-narr="${r.id}" style="left:${X(y.v)}%;top:35px" title="Narration #${r.id}: ${y.v} AH ≈ ${ahToCe(y.v)} CE"></button>`; }));
    h += `<div class="tick" style="left:100%;top:31px;transform:translateX(-100%)"><span style="left:auto;right:0;top:-18px;color:#9a9a9a">today ≈ 1448 AH →</span></div>`;
    dt.innerHTML = h;
    wireCards($("#timeline"));
  }

  // ---------- wiring ----------
  document.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => {
    state.tab = b.dataset.tab; state.current = null; state.history = []; stopPlay();
    if (state.tab === "places") setMode("places"); else if (state.tab === "story") setMode("story");
    updateHash(); refresh(); setNow(); applyFocus(false);
  }));
  document.querySelectorAll(".mode-switch button").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
  $("#prevBtn").onclick = () => step(-1);
  $("#nextBtn").onclick = () => step(1);
  $("#playBtn").onclick = togglePlay;
  let st;
  $("#globalSearch").oninput = (e) => {
    clearTimeout(st);
    st = setTimeout(() => {
      const q = e.target.value.trim();
      const num = q.match(/^#?\s*(\d{1,4})$/) || q.match(/^#?\s*([٠-٩]{1,4})$/);
      if (num) { const n = [...num[1]].map((c) => (/[٠-٩]/.test(c) ? c.charCodeAt(0) - 0x0660 : c)).join(""); go({ type: "narr", id: n }); return; }
      state.q = q; state.tab = "narr"; state.current = null; state.history = [];
      refresh(); setNow(); applyFocus(false);
    }, 250);
  };
  document.addEventListener("keydown", (e) => {
    if (/input|select|textarea/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === " ") { e.preventDefault(); togglePlay(); }
    else if (e.key === "Escape") back();
  });

  // ---------- start ----------
  refresh();
  setNow();
  const hm = location.hash.match(/^#(event|place|narr)=(.+)$/);
  if (hm) {
    const id = decodeURIComponent(hm[2]);
    if (hm[1] === "place" && PLACES.has(id)) { setMode("places"); state.tab = "places"; }
    go({ type: hm[1], id }, { noHistory: true });
  } else if (/^#(tag|chapter)=/.test(location.hash)) {
    // Deep link from the story's figure pages: #tag=mahdi&chapter=23
    const hp = new URLSearchParams(location.hash.slice(1));
    if (TAGS.has(hp.get("tag"))) state.tag = hp.get("tag");
    if (hp.get("chapter") && CH[+hp.get("chapter")]) state.chapter = hp.get("chapter");
    state.tab = "narr";
    refresh();
  }
})();
