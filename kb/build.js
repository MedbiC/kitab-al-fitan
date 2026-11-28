// Builds the knowledge base for the interactive map from the extracted book text.
//
//   pdftotext -enc UTF-8 alftn-naim-bn-hmad.pdf kb/source/book.txt
//   node kb/build.js
//
// Output: site/data/kb.js (window.KB = {...}) and site/data/kb.json
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const chapters = require("./chapters");
const places = require("./places");
const tags = require("./tags");
const { phases, events } = require("./events");

const AR = "\\u0621-\\u064A"; // Arabic letters
const notArBefore = `(?<![${AR}])`;
const notArAfter = `(?![${AR}])`;

// ---------- 1. Load and normalise the text ----------
let raw = fs.readFileSync(path.join(__dirname, "source", "book.txt"), "utf8");
let text = raw
  .normalize("NFKC") // Arabic presentation forms -> standard letters
  .replace(/[‎‏‪-‮]/g, "") // bidi control marks
  .replace(/\f/g, "\n")
  .replace(/ـ/g, "") // tatweel
  .replace(/االله/g, "الله") // the ligature ﷲ was preceded by an alif in the PDF
  .replace(/صلى عليه وسلم/g, "صلى الله عليه وسلم");

// ---------- 2. Locate chapter headings ----------
const chapterPos = [];
let from = 0;
chapters.forEach((ch, i) => {
  let at, len;
  if (ch.re) {
    const r = new RegExp(ch.re, "g");
    r.lastIndex = from;
    const mm = r.exec(text);
    at = mm ? mm.index + 1 : -1; // skip the leading newline
    len = mm ? mm[0].length : 0;
  } else {
    at = text.indexOf(ch.ar, from);
    len = ch.ar.length;
  }
  if (at < 0) throw new Error(`Chapter heading not found: ${ch.ar}`);
  chapterPos.push(at);
  from = at + len;
});
// Heading text as it appears (heading may wrap to the next line until the first narration marker)
const chapterOut = chapters.map((ch, i) => {
  const start = chapterPos[i];
  const rest = text.slice(start, start + 400);
  const m = rest.search(/\s-\s*[٠-٩]+|أخبرنا الشيخ/);
  const full = (m > 0 ? rest.slice(0, m) : ch.ar).replace(/\s+/g, " ").trim();
  return { i, ar: full, en: ch.en, phase: ch.phase };
});

// ---------- 3. Split narrations ----------
const toInt = (s) => parseInt([...s].map((c) => c.charCodeAt(0) - 0x0660).join(""), 10);
const markerRe = /(?:^|\s)-\s*([٠-٩]+)/g;
const marks = [];
let m;
while ((m = markerRe.exec(text))) marks.push({ n: toInt(m[1]), at: m.index, body: m.index + m[0].length });

function chapterOf(offset) {
  let c = 0;
  for (let i = 0; i < chapterPos.length; i++) if (chapterPos[i] <= offset) c = i;
  return c;
}

// Arabic number words -> integer
const UNITS = { واحد: 1, واحدة: 1, إحدى: 1, احدى: 1, اثنين: 2, اثنتين: 2, اثنان: 2, اثنتان: 2, اثنتي: 2, اثني: 2, إثنا: 2, اثنا: 2, إثنتي: 2,
  ثلاث: 3, ثلاثة: 3, أربع: 4, أربعة: 4, خمس: 5, خمسة: 5, ست: 6, ستة: 6, سبع: 7, سبعة: 7, ثمان: 8, ثماني: 8, ثمانية: 8, تسع: 9, تسعة: 9 };
const TEN = { عشر: 10, عشرة: 10 };
const TENS = { عشرين: 20, عشرون: 20, ثلاثين: 30, ثلاثون: 30, أربعين: 40, أربعون: 40, خمسين: 50, خمسون: 50, ستين: 60, ستون: 60,
  سبعين: 70, سبعون: 70, ثمانين: 80, ثمانون: 80, تسعين: 90, تسعون: 90 };
const HUND = { مئة: 100, مائة: 100, مئتين: 200, مائتين: 200, مئتي: 200, مائتي: 200, ثلاثمئة: 300, ثلاثمائة: 300, ثلثمائة: 300,
  أربعمئة: 400, أربعمائة: 400, خمسمئة: 500, خمسمائة: 500, ستمئة: 600, ستمائة: 600, سبعمئة: 700, سبعمائة: 700, ثمانمئة: 800, ثمانمائة: 800,
  تسعمئة: 900, تسعمائة: 900, ألف: 1000, الف: 1000 };
function numWord(tok) {
  let w = tok.replace(/^و/, "");
  for (const cand of [w, w.replace(/^ال/, ""), w.replace(/^ب/, ""), w.replace(/^بال/, "")]) {
    if (cand in UNITS) return { v: UNITS[cand], k: "u" };
    if (cand in TEN) return { v: 10, k: "t" };
    if (cand in TENS) return { v: TENS[cand], k: "x" };
    if (cand in HUND) return { v: HUND[cand], k: "h" };
  }
  return null;
}
const DUR_UNITS = { يوما: "day", يوم: "day", أيام: "day", ليلة: "day", ليال: "day", شهرا: "month", شهر: "month", أشهر: "month", شهور: "month",
  سنة: "year", سنين: "year", سنوات: "year", عاما: "year", أعوام: "year", ساعة: "hour", جمعة: "week" };
function extractNumbers(t) {
  const toks = t.split(/\s+/);
  const years = [], durations = [];
  for (let i = 0; i < toks.length; i++) {
    const first = numWord(toks[i]);
    if (!first) continue;
    let j = i, total = 0, hasHund = false, parts = [];
    while (j < toks.length) {
      const w = numWord(toks[j]);
      if (!w) break;
      parts.push(toks[j]);
      if (w.k === "t" && parts.length > 1) { total += 10; }
      else if (w.k === "h" && w.v === 100 && parts.length > 1 && numWord(toks[j - 1]) && numWord(toks[j - 1]).k === "u" && !toks[j].startsWith("و")) {
        // "ثلاث مئة" written as two words
        total += numWord(toks[j - 1]).v * 100 - numWord(toks[j - 1]).v; hasHund = true;
      } else { total += w.v; if (w.k === "h") hasHund = true; }
      j++;
    }
    const phrase = parts.join(" ");
    const before = toks.slice(Math.max(0, i - 2), i).join(" ");
    const after = toks[j] || "";
    const unit = DUR_UNITS[after.replace(/^و/, "")];
    const yearCtx = /سنة|السنة|عام|العام/.test(before) || /^(?:سنة|عاما|من)$/.test(after) ||
      (/^(?:في|وفي|بعد|رأس)$/.test(before.split(" ").pop()) && parts.some((x) => /^و?ال/.test(x)));
    const isCount = /^(?:ألف|الف|رجل|رجلا|فارس|ألفا|وثلاثة|وأربعة)/.test(after);
    if (hasHund && total >= 100 && total < 1500 && yearCtx && !isCount) {
      years.push({ v: total, phrase: (before.split(" ").pop() + " " + phrase).trim() });
    } else if (unit && total > 0) {
      durations.push({ v: total, u: unit, phrase: phrase + " " + after });
    }
    i = j - 1;
  }
  return { years, durations };
}

// Compile place matchers
function wordRe(p) {
  if (p.startsWith("re:")) return p.slice(3);
  const esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let alt = esc;
  if (p.startsWith("ال")) alt = `${esc}|لل${esc.slice(2)}`; // للكوفة
  return `${notArBefore}(?:وب|فب|ول|فل|وك|[وفبلك])?(?:${alt})${notArAfter}`;
}
const placeMatchers = places.map((pl) => ({
  id: pl.id,
  re: new RegExp(pl.patterns.map(wordRe).join("|"), "g"),
  ctx: pl.context ? new RegExp(pl.context) : null,
}));
const tagMatchers = tags.map((t) => ({ id: t.id, re: new RegExp(t.re) }));

const PROPHET = /رسول الله صلى الله عليه|النبي صلى الله عليه|قال رسول الله|عن رسول الله|سمعت رسول الله|عن النبي|قال النبي/;
const ISRA = /(?:^|\s)(?:كعب(?! بن)|كعب الأحبار|تبيع|وهب بن منبه|دانيال)/;

const narrations = [];
for (let i = 0; i < marks.length; i++) {
  const mk = marks[i];
  let end = i + 1 < marks.length ? marks[i + 1].at : text.length;
  // Cut at a chapter heading or a volume break that falls inside this narration
  for (const cp of chapterPos) if (cp > mk.body && cp < end) end = cp;
  let body = text.slice(mk.body, end);
  const vol = body.search(/آخر الجزء|آخر كتاب الفتن/);
  if (vol > 0) body = body.slice(0, vol);
  body = body.replace(/\s+/g, " ").replace(/ISLAM.*$/, "").trim();

  // Isnad / matn split (heuristic): the first "قال" not followed by more transmission terms
  let matnAt = 0, authority = "";
  const qre = /(?:^|\s)(?:قال|قالت|يقول|أنه قال|أن رسول الله)\s/g;
  let q;
  while ((q = qre.exec(body))) {
    const ahead = body.slice(q.index + q[0].length, q.index + q[0].length + 45);
    if (!/^(?:حدثنا|حدثني|أخبرنا|أخبرني|سمعت|عن )/.test(ahead)) { matnAt = q.index; break; }
  }
  const isnad = matnAt ? body.slice(0, matnAt) : body.slice(0, 120);
  const lastAn = Math.max(isnad.lastIndexOf(" عن "), isnad.lastIndexOf("سمع "), isnad.lastIndexOf("حدثنا "), isnad.lastIndexOf("حدثني "));
  authority = (lastAn >= 0 ? isnad.slice(lastAn).replace(/^\s*(?:عن|سمع|سمعت|حدثنا|حدثني)\s*/, "") : "").replace(/رضى الله عنهما?|رضي الله عنهما?/g, "").trim();
  authority = authority.split(" ").slice(0, 6).join(" ");

  let source = "other";
  if (ISRA.test(" " + authority)) source = "isra";
  else if (PROPHET.test(body)) source = "prophet";

  const p = [];
  for (const pm of placeMatchers) {
    pm.re.lastIndex = 0;
    if (pm.re.test(body) && (!pm.ctx || pm.ctx.test(body))) p.push(pm.id);
  }
  const g = tagMatchers.filter((tm) => tm.re.test(body)).map((tm) => tm.id);
  const nums = extractNumbers(body);

  const rec = { n: mk.n, c: chapterOf(mk.at), s: source, a: authority, t: body };
  if (matnAt) rec.m = matnAt;
  if (p.length) rec.p = p;
  if (g.length) rec.g = g;
  if (nums.years.length) rec.y = nums.years;
  if (nums.durations.length) rec.d = nums.durations;
  narrations.push(rec);
}

// Repair obvious misprints in the printed numbering (e.g. 586, 687, 588 -> 587)
for (let i = 1; i < narrations.length - 1; i++) {
  const prev = narrations[i - 1].n, cur = narrations[i].n, next = narrations[i + 1].n;
  if (cur !== prev + 1 && next === prev + 2) { narrations[i].printed = cur; narrations[i].n = prev + 1; }
}
// Duplicate numbers get a suffix key so every narration has a unique id
const seen = new Map();
for (const r of narrations) { const k = seen.get(r.n) || 0; seen.set(r.n, k + 1); r.id = k ? r.n + "-" + (k + 1) : String(r.n); }
// Sanity: numbering continuity
const nums = narrations.map((r) => r.n);
const gaps = [];
for (let i = 1; i < nums.length; i++) if (nums[i] !== nums[i - 1] + 1) gaps.push(`${nums[i - 1]}->${nums[i]}`);

// ---------- 4. Curated events: attach narration references ----------
const byNum = new Map(narrations.map((r) => [r.n, r]));
const eventsOut = events.map((ev, idx) => {
  let refs = new Set(ev.refs || []);
  if (ev.query) {
    const re = new RegExp(ev.query);
    const inCh = ev.chapters ? new Set(ev.chapters) : null;
    for (const r of narrations) {
      if (inCh && !inCh.has(r.c)) continue;
      if (re.test(r.t)) refs.add(r.n);
    }
  }
  refs = [...refs].filter((n) => byNum.has(n)).sort((a, b) => a - b);
  return { ...ev, order: idx + 1, refs, query: undefined, chapters: undefined };
});

// Place counts
const placeCount = {};
for (const r of narrations) for (const id of r.p || []) placeCount[id] = (placeCount[id] || 0) + 1;
const placesOut = places.map(({ patterns, context, ...rest }) => ({ ...rest, count: placeCount[rest.id] || 0 }));
const tagsOut = tags.map(({ re, ...rest }) => rest);

const KB = {
  meta: {
    title: "Kitab al-Fitan — Nu'aym ibn Hammad al-Marwazi (d. 228 AH / 843 CE)",
    builtAt: new Date().toISOString(),
    narrations: narrations.length,
    numberingGaps: gaps,
    note: "Places, tags, source classes, dates and isnad/matn splits are detected automatically by keyword and are approximate.",
  },
  phases, chapters: chapterOut, places: placesOut, tags: tagsOut, events: eventsOut, narrations,
};

fs.mkdirSync(path.join(ROOT, "site", "data"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "site", "data", "kb.json"), JSON.stringify(KB));
fs.writeFileSync(path.join(ROOT, "site", "data", "kb.js"), "window.KB = " + JSON.stringify(KB) + ";\n");

// ---------- Report ----------
console.log(`narrations: ${narrations.length} (first #${nums[0]}, last #${nums[nums.length - 1]}), gaps: ${gaps.join(", ") || "none"}`);
console.log(`sources: ` + JSON.stringify(narrations.reduce((a, r) => ((a[r.s] = (a[r.s] || 0) + 1), a), {})));
console.log(`tagged with a place: ${narrations.filter((r) => r.p).length}; with a year: ${narrations.filter((r) => r.y).length}; with a duration: ${narrations.filter((r) => r.d).length}`);
console.log("places: " + placesOut.filter((p) => p.count).sort((a, b) => b.count - a.count).map((p) => `${p.id}:${p.count}`).join(" "));
console.log("unused places: " + placesOut.filter((p) => !p.count).map((p) => p.id).join(" "));
console.log("tags: " + tagsOut.map((t) => `${t.id}:${narrations.filter((r) => (r.g || []).includes(t.id)).length}`).join(" "));
console.log("events without refs: " + (eventsOut.filter((e) => !e.refs.length).map((e) => e.id).join(" ") || "none"));
console.log("event refs: " + eventsOut.map((e) => `${e.id}:${e.refs.length}`).join(" "));

// ---------- 5. Story, cast and interconnections ----------
const story = require("./story");
const { figures, relations } = require("./figures");
const WAYPOINTS = {
  "sea-crete": { lat: 34.6, lng: 24.5 }, "sea-cyprus": { lat: 34.4, lng: 33.0 }, "sea-red": { lat: 18.5, lng: 40.2 },
};
const placeIds = new Set(places.map((p) => p.id));
const problems = [];
const norm = (s) => s.replace(/\s+/g, " ");
const scenesOut = story.map((sc, i) => {
  const out = { ...sc, i };
  if (sc.quote) {
    const r = narrations.find((x) => { const t = norm(x.t), k = t.indexOf(norm(sc.quote.from)); return k >= 0 && (!sc.quote.to || t.indexOf(norm(sc.quote.to), k) >= 0); });
    if (!r) { problems.push(`quote not found [${sc.id}]: ${sc.quote.from}`); }
    else {
      const t = norm(r.t), a = t.indexOf(norm(sc.quote.from));
      let b = a + norm(sc.quote.from).length;
      if (sc.quote.to) { const k = t.indexOf(norm(sc.quote.to), a); if (k < 0) problems.push(`quote end not found [${sc.id}]: ${sc.quote.to}`); else b = k + norm(sc.quote.to).length; }
      out.quote = { ...sc.quote, n: r.n, id: r.id, ar: t.slice(a, b), src: r.s };
    }
  }
  for (const an of sc.anim || []) {
    const ids = [].concat(an.path || [], an.at || []);
    for (const id of ids) if (!placeIds.has(id) && !WAYPOINTS[id] && !["umayyad"].includes(id)) problems.push(`unknown place [${sc.id}]: ${id}`);
  }
  for (const f of sc.figures) if (!figures.find((x) => x.id === f)) problems.push(`unknown figure [${sc.id}]: ${f}`);
  return out;
});

// Interconnections computed from the narrations: chapter spread and co-occurrence
const figStats = {};
for (const f of figures) {
  const list = f.tag ? narrations.filter((r) => (r.g || []).includes(f.tag)) : [];
  const byChapter = {};
  list.forEach((r) => (byChapter[r.c] = (byChapter[r.c] || 0) + 1));
  figStats[f.id] = { count: list.length, byChapter, scenes: scenesOut.filter((s) => s.figures.includes(f.id)).map((s) => s.id), refs: list.map((r) => r.id) };
}
const co = [];
for (let i = 0; i < figures.length; i++) for (let j = i + 1; j < figures.length; j++) {
  const a = figures[i], b = figures[j];
  if (!a.tag || !b.tag) continue;
  const both = narrations.filter((r) => (r.g || []).includes(a.tag) && (r.g || []).includes(b.tag));
  if (both.length) co.push({ a: a.id, b: b.id, count: both.length, refs: both.map((r) => r.id) });
}
// ---- chapter stories: one narrated story per chapter of the book ----
const chapterStories = require("./chapter-stories.js").map((c) => {
  const narr = narrations.filter((n) => c.refs.includes(String(n.id)));
  return { ...c, scenes: scenesOut.filter((sc) => (sc.chapters || []).includes(c.ch)).map((sc) => sc.id),
    quotes: c.refs.map((id) => { const n = narrations.find((x) => String(x.id) === String(id)); return n ? { id: n.id, ar: norm(n.t).slice(n.m || 0).trim().slice(0, 220) } : null; }).filter(Boolean) };
});
const STORY = { scenes: scenesOut, figures, relations, figStats, cooccur: co, waypoints: WAYPOINTS, chapters: chapterStories };
fs.writeFileSync(path.join(ROOT, "site", "data", "story.js"), "window.STORY = " + JSON.stringify(STORY) + ";\n");
console.log(`story: ${scenesOut.length} scenes (${["past", "present", "future"].map((a) => a + " " + scenesOut.filter((s) => s.act === a).length).join(", ")}); quotes resolved: ${scenesOut.filter((s) => s.quote && s.quote.ar).length}`);
console.log("figures: " + figures.map((f) => `${f.id}:${figStats[f.id].count}n/${figStats[f.id].scenes.length}s`).join(" "));
console.log("top co-occurrence: " + co.sort((x, y) => y.count - x.count).slice(0, 12).map((c) => `${c.a}+${c.b}:${c.count}`).join(" "));
if (problems.length) { console.log("PROBLEMS:\n  " + problems.join("\n  ")); process.exitCode = 1; }
