/* Atlas of Kitab al-Fitan — narrated, animated story player */
(function () {
  "use strict";
  const S = window.STORY, KB = window.KB, A = window.ASSETS || { art: {}, voice: { ar: {}, en: {} }, sprites: {}, cast: {} };
  const PL = new Map(KB.places.map((p) => [p.id, p]));
  const FIG = new Map(S.figures.map((f) => [f.id, f]));
  const SC = S.scenes;
  const PH = new Map(KB.phases.map((p) => [p.id, p]));
  const numAr = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  const CHS = (S.chapters || []).map((c, i) => {
    const h = KB.chapters[c.ch] || {}, ph = PH.get(h.phase) || {}, linked = c.scenes.map((id) => SC.find((x) => x.id === id)).filter(Boolean);
    const pl = (c.places || []).map((id) => PL.get(id)).filter(Boolean);
    return {
      i, id: "ch-" + c.ch, ch: c.ch, chapter: true, act: linked[0] ? linked[0].act : "future", phase: ph,
      title: { ar: h.ar, en: h.en }, narr: { ar: c.ar, en: c.en },
      when: { ar: "الفصل " + numAr(c.ch + 1) + " من ٦٤ · " + (ph.ar || ""), en: "Chapter " + (c.ch + 1) + " of 64 · " + (ph.en || "") },
      today: { ar: pl.map((p) => p.ar).join("، ") || "—", en: pl.map((p) => p.en).join(", ") || "—" },
      figures: c.figures || [], quotes: c.quotes || [], linked: linked.map((x) => x.id), artId: linked[0] ? linked[0].id : ((SC.find((x) => x.act !== "present" && x.figures.some((f) => (c.figures || []).filter((g) => g !== "prophet").includes(f))) || SC.find((x) => x.figures.some((f) => (c.figures || []).includes(f))) || SC[1]).id),
      anim: [{ t: "pins", places: c.places || [] }, ...(linked[0] ? linked[0].anim.map((a) => ({ ...a, delay: (a.delay || 0) + 1.5 })) : [])],
    };
  });
  let DATA = SC; // the sequence being played: the consolidated story or the chapters
  const CH = KB.chapters;
  const $ = (s, el = document) => el.querySelector(s);
  const initial = (ar) => ar.replace(/^(بنو |قبيلة |ذو )/, "").replace(/^ال/, "").trim().slice(0, 1);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------- text ----------------
  const T = {
    ar: {
      title: "أطلس كتاب الفتن", subtitle: "حكاية مصوّرة لكتاب نعيم بن حماد (ت ٢٢٨ هـ)", navStory: "الحكاية", navCast: "الشخصيات", navSources: "المصادر",
      past: "الماضي", present: "الحاضر", future: "المستقبل", pastSub: "ما وقع فعلًا", presentSub: "أين نحن اليوم", futureSub: "كما يرويه الكتاب",
      here: "أنت هنا · ١٤٤٨ هـ", scene: "مشهد", of: "من", who: "من في هذا المشهد", quote: "من نص الكتاب", narration: "الرواية رقم", read: "اقرأها كاملة",
      today: "اليوم", whenL: "متى", lang: "English", thread: "حكاية", allStory: "كل الحكاية",
      introLead: "كتاب الفتن لنعيم بن حماد من أقدم ما جُمع في أخبار الفتن وآخر الزمان: نحو ألفي رواية كُتبت قبل أكثر من ألف ومئتي سنة. هنا نرويه حكايةً مصوّرة على الخريطة، مشهدًا مشهدًا، بالصوت والصورة، من الماضي الذي وقع، إلى حاضرنا، إلى ما يقول الكتاب إنه سيأتي.",
      chainPast: "من خطبة النبي ﷺ إلى سقوط بني أمية وبني العباس: أحداث وقعت فعلًا، ورواها الكتاب بعد وقوعها.",
      chainPresent: "سنة ١٤٤٨ هـ: مضت كل التواريخ التي حدّدها الكتاب، وبقي ما لا تاريخ له.",
      chainFuture: "السفياني، المهدي، الملاحم، الدجال، عيسى، يأجوج ومأجوج، ثم العلامات الكبرى، كما يرويها الكتاب.",
      start: "ابدأ الحكاية الموحّدة ▶", byChapter: "حكاية كل فصل", byFigure: "اختر شخصية", sources: "تصفح المصادر",
      introNote: "كل اقتباس منقول حرفيًّا من نص الكتاب برقم روايته. الصور والأصوات تمثيل فني. الأنبياء والمهدي لا تُرسم وجوههم. كثير من روايات الكتاب ضعيف عند المحدثين؛ نروي ما في الكتاب ولا نتنبأ.",
      castTitle: "شخصيات الحكاية", castHint: "اختر شخصية لترى حكايتها كاملة عبر كل فصول الكتاب، ومن ترتبط بهم، وأين يذكرها الكتاب.",
      mentioned: "مذكور في", narrs: "رواية", scenesW: "مشاهد", watch: "▶ شاهد حكايته", readAll: "اقرأ كل رواياته", web: "شبكة العلاقات",
      webHint: "سُمك الخط = عدد الروايات التي يُذكران فيها معًا", rels: "علاقاته في الكتاب", chapters: "أين يذكره الكتاب (عبر الفصول)", together: "رواية مشتركة",
      variantL: "رواية بديلة في الكتاب", navChapters: "الفصول", chTitle: "فصول الكتاب", chHint: "رتّب نعيم بن حماد كتابه في ٦٤ فصلًا. لكل فصل هنا حكايته المروية بالصوت، مع خريطته ورواياته، ومشاهده في الحكاية الموحّدة.", chapterW: "الفصل", related: "في الحكاية الموحّدة", fromCh: "من روايات الفصل", allCh: "‹ كل الفصول", chMode: "حكاية الفصول", wholeMode: "الحكاية الموحّدة", narrN: "رواية", back: "‹ كل الشخصيات", hisScenes: "مشاهده في الحكاية", noVoice: "الصوت غير متاح في هذا المتصفح",
    },
    en: {
      title: "Atlas of Kitab al-Fitan", subtitle: "An illustrated story of Nu'aym ibn Hammad's book (d. 228 AH)", navStory: "Story", navCast: "Figures", navSources: "Sources",
      past: "The Past", present: "The Present", future: "The Future", pastSub: "what happened", presentSub: "where we are", futureSub: "as the book tells it",
      here: "You are here · 1448 AH", scene: "Scene", of: "of", who: "Who is in this scene", quote: "From the book", narration: "Narration", read: "read it in full",
      today: "Today", whenL: "When", lang: "عربي", thread: "Story of", allStory: "Whole story",
      introLead: "Kitab al-Fitan by Nu'aym ibn Hammad is one of the oldest collections about the trials and the end of times: some two thousand reports written down more than twelve centuries ago. Here it is told as an illustrated story on the map, scene by scene, with voice: from the past that happened, to our present, to what the book says is still to come.",
      chainPast: "From the Prophet's sermon to the fall of the Umayyads and the Abbasids: events that really happened, which the book recorded after the fact.",
      chainPresent: "1448 AH: every date the book named has passed. What remains has no date.",
      chainFuture: "The Sufyani, the Mahdi, the great wars, the Dajjal, Jesus, Gog and Magog, then the final signs, as the book tells them.",
      start: "Start the whole story ▶", byChapter: "Story by chapter", byFigure: "Choose a figure", sources: "Browse the sources",
      introNote: "Every quotation is copied word for word from the book, with its narration number. Pictures and voices are artistic. Prophets and the Mahdi are never shown with faces. Hadith scholars consider many of the book's reports weak; this tells what the book says, it does not predict.",
      castTitle: "Figures of the story", castHint: "Pick a figure to follow their whole story across every chapter of the book, see who they are connected to, and where the book mentions them.",
      mentioned: "Named in", narrs: "narrations", scenesW: "scenes", watch: "▶ Watch their story", readAll: "Read all their narrations", web: "Web of connections",
      webHint: "Line thickness = number of narrations naming both", rels: "Their relations in the book", chapters: "Where the book mentions them (across chapters)", together: "shared narrations",
      variantL: "An alternative report in the book", navChapters: "Chapters", chTitle: "The chapters of the book", chHint: "Nu'aym ibn Hammad arranged his book in 64 chapters. Each one has its own narrated story here, with its map, its reports, and its scenes in the whole story.", chapterW: "Chapter", related: "In the whole story", fromCh: "From this chapter's reports", allCh: "‹ All chapters", chMode: "Chapter stories", wholeMode: "The whole story", narrN: "narrations", back: "‹ All figures", hisScenes: "Their scenes in the story", noVoice: "Voice not available in this browser",
    },
  };
  const state = { lang: "ar", idx: 0, playing: false, voice: true, thread: null, view: "story", seen: new Set(), started: false };
  const t = (k) => T[state.lang][k] || k;
  const tx = (o) => (o ? o[state.lang] || o.ar || o.en || "" : "");

  // ---------------- map ----------------
  const map = L_map();
  function L_map() {
    const m = L.map("map", { zoomControl: false, attributionControl: true, worldCopyJump: true, minZoom: 3, maxZoom: 8, zoomSnap: 0.25 }).setView([30, 42], 4.5);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}", { attribution: "Tiles &copy; Esri — US National Park Service", maxZoom: 8 }).addTo(m);
    return m;
  }
  const zoomCtl = L.control.zoom({ position: "topleft" }).addTo(map);
  const todayLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", { maxZoom: 8, opacity: 0.9 });
  const areaLayer = L.layerGroup().addTo(map);
  const animLayer = L.layerGroup().addTo(map);
  const labelLayer = L.layerGroup().addTo(map);

  const pos = (id) => { const p = PL.get(id) || S.waypoints[id]; return p ? L.latLng(p.lat, p.lng) : null; };
  const SIDE = Object.fromEntries(S.figures.map((f) => [f.id, f.color]));
  Object.assign(SIDE, { neutral: "#8a6a3d", ashab: "#c2410c", fire: "#ea580c", prophet: "#d4a017" });
  const color = (side) => SIDE[side] || "#8a6a3d";

  // Sprite catalogue: generated art when present, emoji otherwise
  const SPR = {
    horseman: ["🏇", 38], footman: ["💂", 34], roman: ["🛡️", 34], camel: ["🐪", 36], ship: ["⛵", 34], crowd: ["👥", 34], light: ["✨", 40], beast: ["🌪️", 40],
    book: ["📜", 50], tower: ["🏯", 50], mosque: ["🕌", 56], palm: ["🌴", 26], olive: ["🌳", 24], deadtree: ["🍂", 22], door: ["🚪", 54], minaret: ["🕌", 58],
    comet: ["☄️", 52], city: ["🏙️", 52], river: ["🌊", 44], castle: ["🏰", 52], house: ["🏠", 46], treasure: ["💰", 40], kaaba: ["🕋", 54], dome: ["🕌", 60],
    granary: ["🌾", 44], cross: ["✝️", 40], walls: ["🏰", 64], lake: ["💧", 46],
  };
  const sprHTML = (name, size) => {
    const s = SPR[name] || ["•", 30], src = A.sprites[name];
    const px = size || s[1];
    return src ? `<img src="${src}" alt="" style="width:${px}px;height:${px}px">` : `<div class="emo" style="font-size:${Math.round(px * 0.72)}px;width:${px}px">${s[0]}</div>`;
  };

  // Soft territories, drawn as overlapping circles [lat, lng, radius km]
  const REG = {
    sham: [[34.3, 37.2, 300], [31.6, 35.4, 170]], iraq: [[33.0, 44.2, 330], [31.0, 46.5, 200]], hijaz: [[24.0, 39.3, 420]],
    egypt: [[29.5, 31.0, 330]], khurasan: [[36.5, 60.5, 450]],
    umayyad: [[39.0, -4.5, 420], [33.5, -4.0, 380], [34.0, 6.0, 420], [31.0, 16.0, 380], [27.5, 30.0, 450], [33.8, 37.0, 380], [33.0, 44.0, 380], [24.0, 41.0, 650], [32.0, 52.0, 550], [36.5, 61.0, 500], [27.0, 67.0, 400], [39.5, 44.0, 280]],
    abbasid: [[34.0, 6.0, 350], [31.0, 16.0, 380], [27.5, 30.0, 450], [33.8, 37.0, 380], [33.0, 44.0, 380], [24.0, 41.0, 650], [32.0, 52.0, 550], [36.5, 61.0, 500], [27.0, 67.0, 400], [39.5, 44.0, 280]],
    caliphate: [[27.5, 30.0, 420], [33.8, 37.0, 380], [33.0, 44.0, 380], [24.0, 41.0, 650], [32.0, 52.0, 500], [39.0, 34.0, 420]],
    dark: [[32.0, 52.0, 600], [33.0, 44.0, 420], [34.0, 37.5, 380], [24.0, 41.0, 600], [28.0, 30.0, 380]],
  };

  // ---------------- scene engine ----------------
  let token = 0, timers = [], rafs = [], sceneEndAt = 0, units = [], curSc = null;
  const later = (ms, fn) => { const my = token; timers.push(setTimeout(() => my === token && fn(), ms)); };
  const every = (ms, fn) => { const my = token; const id = setInterval(() => (my === token ? fn() : clearInterval(id)), ms); timers.push(id); return id; };
  function clearScene() {
    token++;
    timers.forEach((id) => { clearTimeout(id); clearInterval(id); }); timers = [];
    rafs.forEach(cancelAnimationFrame); rafs = [];
    areaLayer.clearLayers(); animLayer.clearLayers(); labelLayer.clearLayers();
    $("#fx").innerHTML = ""; units = [];
    document.body.classList.remove("drought", "shake");
    SFX.stopAll();
  }

  // ---------------- sound effects (original, generated) ----------------
  const SFX = (() => {
    const files = A.sfx || {}, live = new Set();
    const VOL = { gallop: 0.3, march: 0.3, battle: 0.42, clang: 0.5, horn: 0.45, rumble: 0.6, fire: 0.38, wind: 0.32, boom: 0.6, ships: 0.32, drone: 0.28, shimmer: 0.4 };
    let on = localStorage.getItem("fitan-sfx") !== "0";
    const fade = (a, to, ms, done) => {
      const from = a.volume, t0 = performance.now();
      const id = setInterval(() => { const f = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, from + (to - from) * f)); if (f >= 1) { clearInterval(id); done && done(); } }, 40);
    };
    const stop = (a, ms = 700) => { if (!a) return; fade(a, 0, ms, () => { a.pause(); live.delete(a); }); };
    function play(name, { loop = false, dur = 0, vol } = {}) {
      if (!on || !files[name] || state.view !== "story") return null;
      const a = new Audio(files[name]); a.loop = loop; a.volume = 0;
      a.play().then(() => fade(a, (vol ?? VOL[name] ?? 0.4) * (state.voice && state.playing ? 0.75 : 1), 350)).catch(() => {});
      live.add(a); a.onended = () => live.delete(a);
      if (dur) later(dur, () => stop(a));
      return a;
    }
    return {
      play, stop,
      stopAll() { live.forEach((a) => stop(a, 400)); },
      get on() { return on; },
      toggle() { on = !on; localStorage.setItem("fitan-sfx", on ? "1" : "0"); if (!on) this.stopAll(); return on; },
    };
  })();

  // ---------------- battlefield: two formations charge, fight, one side breaks ----------------
  const rnd = (a, b) => a + Math.random() * (b - a);
  function battlefield(ll, teams, { big = false, winner = 0 } = {}) {
    const my = token;
    const root = document.createElement("div"); root.className = "bf" + (big ? " big" : "");
    root.innerHTML = `<div class="bf-dust"></div><div class="bf-fx"></div>`;
    const fx = root.querySelector(".bf-fx");
    const mk = L.marker(ll, { interactive: false, zIndexOffset: 800, icon: L.divIcon({ className: "", iconSize: [0, 0], html: "" }) }).addTo(animLayer);
    mk.getElement().appendChild(root);
    const per = big ? 21 : 15, sx = big ? 1.25 : 1.1;
    const sol = [];
    teams.forEach((tm, ti) => {
      const dir = tm.dir; // -1 = enters from the left (faces right), +1 = from the right (faces left)
      for (let k = 0; k < per; k++) {
        const file = Math.floor(k / 3), rank = k % 3;
        const sub = tm.parts[k % tm.parts.length];
        const x = dir * (36 + file * 27) * sx + rnd(-3, 3), y = (rank - 1) * 24 * sx + (file % 2) * 10 + rnd(-2, 2);
        const el = document.createElement("div");
        el.className = "sol" + (dir > 0 ? " facel" : "");
        el.style.cssText = `left:${x}px;top:${y}px;z-index:${Math.round(200 + y)};--c:${color(sub.side)}`;
        el.innerHTML = `<div class="body">${k % 4 === 0 && sub.unit !== "light" ? '<div class="flag"></div>' : ""}${sprHTML(sub.unit, big ? 54 : 50)}</div>`;
        root.appendChild(el);
        sol.push({ el, team: ti, dir, file, x, y, alive: true });
      }
    });
    const charge = 1300, melee = big ? 6200 : 5000;
    // 1. charge
    sol.forEach((s) => s.el.animate([{ transform: `translateX(${s.dir * 170}px)`, opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: "translateX(0)", opacity: 1 }], { duration: charge + s.file * 90, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
    SFX.play("horn", { dur: 3500 });
    const loop = SFX.play("battle", { loop: true });
    // 2. melee
    later(charge, () => {
      document.body.classList.add("shake"); later(450, () => document.body.classList.remove("shake"));
      const flash = document.createElement("i"); flash.className = "impact"; fx.appendChild(flash); setTimeout(() => flash.remove(), 700);
      root.classList.add("fighting");
      sol.forEach((s) => {
        if (s.file > 1) return;
        s.lunge = s.el.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${-s.dir * rnd(8, 14)}px,-2px) rotate(${-s.dir * 9}deg)` }, { transform: "translate(0,0) rotate(0)" }], { duration: rnd(360, 620), iterations: Infinity, delay: rnd(0, 300) });
      });
      every(120, () => { // sparks along the front
        const sp = document.createElement("i"); sp.className = "spark";
        sp.style.cssText = `left:${rnd(-14, 14)}px;top:${rnd(-30, 26)}px`;
        fx.appendChild(sp); setTimeout(() => sp.remove(), 420);
      });
      every(260, () => { // arrows arcing from the rear ranks
        const from = sol.filter((s) => s.alive && s.file >= 2); if (!from.length) return;
        const s = from[Math.floor(Math.random() * from.length)], tx_ = -s.dir * rnd(40, 110), ty = rnd(-20, 20);
        const ar = document.createElement("i"); ar.className = "arrow"; fx.appendChild(ar);
        const kf = []; for (let i = 0; i <= 6; i++) { const f = i / 6, px = s.x + (tx_ - s.x) * f, py = s.y + (ty - s.y) * f - Math.sin(Math.PI * f) * 34, ang = Math.atan2((ty - s.y) / 6 - Math.cos(Math.PI * f) * 34 * Math.PI / 6, (tx_ - s.x) / 6) * 57.3; kf.push({ transform: `translate(${px}px,${py}px) rotate(${ang}deg)`, opacity: i === 6 ? 0 : 1 }); }
        ar.animate(kf, { duration: 650, easing: "linear" }).onfinish = () => ar.remove();
      });
      every(850, () => SFX.play("clang", { vol: rnd(0.25, 0.5) }));
      // casualties: the losing side loses more
      sol.forEach((s) => {
        const p = s.team === winner ? 0.18 : 0.55;
        if (Math.random() < p) later(rnd(500, melee - 400), () => {
          if (!s.alive) return; s.alive = false; s.lunge && s.lunge.cancel();
          s.el.classList.add("fallen");
          s.el.animate([{ transform: "rotate(0) translateY(0)" }, { transform: `rotate(${s.dir * 78}deg) translateY(8px)` }], { duration: 480, easing: "ease-in", fill: "forwards" });
        });
      });
    });
    // 3. one side breaks and flees; the winner plants its banner
    later(charge + melee, () => {
      if (my !== token) return;
      root.classList.remove("fighting");
      SFX.stop(loop, 1500);
      sol.forEach((s) => {
        if (!s.alive) return; s.lunge && s.lunge.cancel();
        if (s.team !== winner) {
          s.el.classList.toggle("facel"); // turn around
          s.el.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${s.dir * rnd(200, 260)}px)`, opacity: 0 }], { duration: rnd(1400, 2000), easing: "ease-in", fill: "forwards" });
        } else {
          s.el.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-s.dir * 26}px)` }], { duration: 1600, easing: "ease-out", fill: "forwards" });
        }
      });
      const w = teams[winner].parts[0];
      const banner = document.createElement("div"); banner.className = "victory"; banner.style.setProperty("--c", color(w.side));
      root.appendChild(banner);
      SFX.play("horn", { dur: 3000, vol: 0.35 });
    });
    sceneEndAt = Math.max(sceneEndAt, performance.now() + charge + melee + 2200);
    return root;
  }
  const km = (a, b) => a.distanceTo(b) / 1000;
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  function along(pts, cum, total, f) {
    const d = f * total;
    let i = 1; while (i < cum.length - 1 && cum[i] < d) i++;
    const seg = cum[i] - cum[i - 1] || 1, r = Math.min(1, Math.max(0, (d - cum[i - 1]) / seg));
    return L.latLng(pts[i - 1].lat + (pts[i].lat - pts[i - 1].lat) * r, pts[i - 1].lng + (pts[i].lng - pts[i - 1].lng) * r);
  }
  function label(latlng, text, side, dir = "top", offset = [0, -30]) {
    if (!text) return null;
    return L.tooltip({ permanent: true, direction: dir, offset, className: "lab", interactive: false })
      .setLatLng(latlng).setContent(`<span style="color:${color(side)}">■</span> ${esc(text)}`).addTo(labelLayer);
  }

  const H = {
    march(an) {
      const pts = an.path.map(pos).filter(Boolean);
      if (pts.length < 2) return;
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + km(pts[i - 1], pts[i]));
      const total = cum[cum.length - 1];
      const dur = Math.min(10000, Math.max(4200, 2600 + total * 1.6));
      const n = an.n || 3, c = color(an.side);
      const trail = L.polyline([pts[0]], { color: c, weight: 3, opacity: 0.85, className: "trail", interactive: false }).addTo(animLayer);
      const list = [];
      for (let k = 0; k < n; k++) {
        const row = Math.floor(k / 3), col = k % 3;
        const dx = (col - 1) * 30 + (row % 2) * 15, dy = row * 20 - (col === 1 ? 6 : 0);
        const flag = k === 0 || (an.unit !== "crowd" && k % 4 === 0);
        const cls = an.unit === "ship" ? "ship" : an.unit === "crowd" || an.unit === "footman" ? "slow" : "";
        const icon = L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="unit ${cls}" data-k="${k}" style="--c:${c}"><div class="u" style="margin-left:${dx}px;margin-top:${dy}px">${flag && an.unit !== "light" ? '<div class="flag"></div>' : ""}${sprHTML(an.unit)}</div></div>` });
        // rear ranks sit lower on screen, so they must draw in front: order by row, then column
        const mk = L.marker(pts[0], { icon, interactive: false, keyboard: false, zIndexOffset: row * 10 + col }).addTo(animLayer);
        list.push({ mk, delay: k * 110 });
      }
      const dest = an.path[an.path.length - 1];
      units.push({ dest, list, side: an.side, unit: an.unit, from: pts[pts.length - 2] });
      const snd = an.unit === "ship" ? "ships" : an.unit === "horseman" || an.unit === "camel" || an.unit === "roman" ? "gallop" : an.unit === "footman" || an.unit === "crowd" ? "march" : null;
      if (snd) SFX.play(snd, { loop: true, dur: dur + 600 });
      const dusty = ["horseman", "camel", "roman", "footman", "crowd"].includes(an.unit);
      let lastPuff = 0;
      let lab = null;
      const t0 = performance.now(), my = token;
      const step = (now) => {
        if (my !== token) return;
        let allDone = true;
        list.forEach((u, k) => {
          const f = Math.min(1, Math.max(0, (now - t0 - u.delay) / dur));
          if (f < 1) allDone = false;
          const ll = along(pts, cum, total, ease(f));
          const prev = u.ll; u.ll = ll; u.mk.setLatLng(ll);
          if (prev) {
            const a = map.latLngToLayerPoint(prev), b = map.latLngToLayerPoint(ll);
            const el = u.mk.getElement() && u.mk.getElement().querySelector(".u");
            if (el && Math.abs(b.x - a.x) > 0.3) el.classList.toggle("flip", b.x < a.x);
          }
          if (k === 0 && dusty && f > 0 && f < 1 && now - lastPuff > 170) { // dust kicked up behind the vanguard
            lastPuff = now;
            const p = L.marker(ll, { interactive: false, zIndexOffset: -50, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<i class="puff" style="--dx:${rnd(-8, 8)}px"></i>` }) }).addTo(animLayer);
            setTimeout(() => animLayer.removeLayer(p), 1300);
          }
          if (k === 0) {
            const done = [pts[0]]; for (let i = 1; i < pts.length; i++) { if (cum[i] <= ease(f) * total) done.push(pts[i]); }
            done.push(ll); trail.setLatLngs(done);
            if (!lab && an.label && f > 0.05) lab = label(ll, tx(an.label), an.side);
            if (lab) lab.setLatLng(ll);
          }
        });
        if (!allDone) rafs.push(requestAnimationFrame(step));
        else {
          list.forEach((u) => { const el = u.mk.getElement(); if (el) el.querySelector(".unit").classList.add("slow"); });
          if (lab) later(2200, () => { const e = lab.getElement(); if (e) { e.style.transition = "opacity 1s"; e.style.opacity = "0.45"; } });
        }
      };
      rafs.push(requestAnimationFrame(step));
      sceneEndAt = Math.max(sceneEndAt, performance.now() + dur + n * 110);
    },
    area(an) {
      const circles = REG[an.region]; if (!circles) return;
      const c = color(an.side);
      if (an.side === "dajjal") SFX.play("drone", { dur: 9000 });
      const shapes = circles.map(([la, ln, r]) => L.circle([la, ln], { radius: r * 1000, color: c, weight: 0, fillColor: c, fillOpacity: 0, className: "area-path", interactive: false }).addTo(areaLayer));
      requestAnimationFrame(() => shapes.forEach((s) => s.setStyle({ fillOpacity: an.side === "neutral" ? 0.12 : 0.2 })));
      if (an.label) later(600, () => label(L.latLng(circles[0][0], circles[0][1]), tx(an.label), an.side, "center", [0, 0]));
      if (an.fadeOut) later(an.fadeOut * 1000, () => shapes.forEach((s) => s.setStyle({ fillOpacity: 0 })));
    },
    building(an) {
      const ll = pos(an.at); if (!ll) return;
      const s = SPR[an.sprite] || ["•", 40];
      L.marker(ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="sprite"><div class="sp" style="width:${s[1]}px;height:${s[1]}px">${sprHTML(an.sprite)}</div></div>` }) }).addTo(animLayer);
      if (an.label) label(ll, tx(an.label), an.side || "neutral", "bottom", [0, 8]);
    },
    trees(an) {
      const c = pos(an.at); if (!c) return;
      for (let k = 0; k < (an.n || 4); k++) {
        const a = k * 2.399, r = 0.25 + (k % 3) * 0.22;
        const ll = L.latLng(c.lat + Math.sin(a) * r * 0.8, c.lng + Math.cos(a) * r);
        const s = SPR[an.sprite] || ["🌳", 24];
        L.marker(ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="sprite tree"><div class="sp" style="width:${s[1]}px;height:${s[1]}px;animation-delay:${k * 0.12}s">${sprHTML(an.sprite)}</div></div>` }) }).addTo(animLayer);
      }
    },
    battle(an) {
      const ll = pos(an.at); if (!ll) return;
      if (an.symbolic) { // no fighting figures: a quiet marker only
        L.marker(ll, { interactive: false, zIndexOffset: 500, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="battle${an.big ? " big" : ""}"><div class="smoke"></div><div class="b">⚔️</div></div>` }) }).addTo(animLayer);
        if (an.label) label(ll, tx(an.label), "fire", "top", [0, -32]);
        return;
      }
      // the armies that marched here leave the map and enter the battlefield
      const groups = units.filter((u) => u.dest === an.at && u.side);
      groups.forEach((g) => { g.done = true; g.list.forEach((x) => { const el = x.mk.getElement(); if (el) { el.style.transition = "opacity .5s"; el.style.opacity = "0"; } }); });
      const parts = []; // one entry per side, with where it came from
      groups.forEach((g) => { const p = parts.find((x) => x.side === g.side); if (p) p.n += g.list.length; else parts.push({ side: g.side, unit: g.unit === "light" ? "horseman" : g.unit, n: g.list.length, from: g.from }); });
      const win = an.win || (parts.length ? parts.slice().sort((a, b) => b.n - a.n)[0].side : "neutral");
      if (!parts.some((p) => p.side === win)) parts.push({ side: win, unit: "horseman", n: 4 });
      if (parts.length < 2) parts.push({ side: an.vs || "neutral", unit: an.vsUnit || (an.vs === "rum" ? "roman" : "footman"), n: 4 });
      const W = parts.filter((p) => p.side === win), Lo = parts.filter((p) => p.side !== win);
      const lng = (p) => (p.from ? p.from.lng : ll.lng + (p === W[0] ? -1 : 1));
      const wDir = lng(W[0]) <= ll.lng ? -1 : 1;
      const teams = [{ parts: W, dir: wDir }, { parts: Lo, dir: -wDir }];
      // camera dives into the battle, centred in the open part of the map (beside the card)
      const z = Math.max(map.getZoom(), an.big ? 6.4 : 6.7), cardW = window.innerWidth > 980 ? 470 : 0;
      const c = map.unproject(map.project(ll, z).add([(state.lang === "ar" ? 1 : -1) * cardW / 2, -40]), z);
      map.flyTo(c, z, { duration: 1.1, easeLinearity: 0.2 });
      battlefield(ll, teams, { big: an.big, winner: 0 });
      if (an.label) label(ll, tx(an.label), "fire", "top", [0, an.big ? -78 : -66]);
      if (curSc) later(9200, () => frame(sceneBounds(curSc)));
    },
    dissolve(an) { // followers melt away before the light (Ludd)
      units.filter((u) => u.dest === an.at && u.side === an.side).forEach((u) => u.list.forEach((x, k) => setTimeout(() => { const el = x.mk.getElement(); if (el) el.querySelector(".unit").classList.add("sink"); }, 300 + k * 260)));
      const ll = pos(an.at); if (ll && an.label) label(ll, tx(an.label), an.side, "bottom", [0, 30]);
    },
    pins(an) {
      (an.places || []).forEach((id, k) => {
        const ll = pos(id), p = PL.get(id); if (!ll || !p) return;
        later(300 + k * 450, () => {
          L.marker(ll, { interactive: false, zIndexOffset: 300, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="pin"><i></i></div>` }) }).addTo(animLayer);
          label(ll, tx(p), "neutral", "top", [0, -14]);
        });
      });
    },
    sfx(an) { SFX.play(an.name, { dur: (an.dur || 0) * 1000 }); },
    glow(an) {
      const ll = pos(an.at); if (!ll) return;
      SFX.play("shimmer", { dur: 5000 });
      L.marker(ll, { interactive: false, zIndexOffset: 600, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="glow${an.big ? " big" : ""}" style="--c:${color(an.side)}"><div class="ray"></div><div class="g"></div></div>` }) }).addTo(animLayer);
      if (an.label) label(ll, tx(an.label), an.side, "top", [0, an.big ? -70 : -50]);
    },
    shield(an) {
      const ll = pos(an.at); if (!ll) return;
      L.marker(ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="shield"><div class="sh"></div></div>` }) }).addTo(animLayer);
      if (an.label) label(ll, tx(an.label), "isa", "bottom", [0, 30]);
    },
    fires(an) {
      SFX.play("fire", { loop: true, dur: 7000 });
      [].concat(an.at).forEach((id, j) => {
        const c = pos(id); if (!c) return;
        for (let k = 0; k < 3; k++) {
          const ll = L.latLng(c.lat + (k - 1) * 0.18, c.lng + ((k * 7) % 3 - 1) * 0.22);
          later(j * 300 + k * 150, () => L.marker(ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="fire"><div class="f">🔥</div></div>` }) }).addTo(animLayer));
        }
      });
    },
    swallow(an) {
      const ll = pos(an.at); if (!ll) return;
      SFX.play("rumble", { dur: 6000 }); later(300, () => { document.body.classList.add("shake"); later(900, () => document.body.classList.remove("shake")); });
      L.marker(ll, { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="crack"><div class="c"></div></div>` }) }).addTo(animLayer);
      later(900, () => units.filter((u) => u.dest === an.at).forEach((u) => u.list.forEach((x, k) => setTimeout(() => { const el = x.mk.getElement(); if (el) el.querySelector(".unit").classList.add("sink"); }, k * 120))));
      if (an.label) later(1200, () => label(ll, tx(an.label), "sufyani", "bottom", [0, 30]));
    },
    stamp(an) {
      const ll = pos(an.at); if (!ll) return;
      L.marker(ll, { interactive: false, zIndexOffset: 900, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="stamp"><div class="st">${esc(tx(an.label))}</div></div>` }) }).addTo(animLayer);
    },
    drain(an) {
      const ll = pos(an.at); if (!ll) return;
      animLayer.eachLayer((l) => { if (l.getLatLng && l.getLatLng().equals(ll)) { const el = l.getElement && l.getElement(); const sp = el && el.querySelector(".sp"); if (sp) { sp.style.transition = "transform 3s, opacity 3s"; sp.style.opacity = "0.15"; } } });
      if (an.label) label(ll, tx(an.label), "yajuj", "bottom", [0, 30]);
    },
    firefront(an) {
      const pts = an.path.map(pos).filter(Boolean);
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + km(pts[i - 1], pts[i]));
      const total = cum[cum.length - 1], dur = 9000;
      SFX.play("fire", { loop: true, dur: dur });
      const mk = L.marker(pts[0], { interactive: false, icon: L.divIcon({ className: "", iconSize: [0, 0], html: `<div class="firefront"><div class="ff"></div></div>` }) }).addTo(animLayer);
      const glow = L.polyline([pts[0]], { color: "#ff6a00", weight: 26, opacity: 0.35, lineCap: "round", interactive: false }).addTo(areaLayer);
      const lab = an.label ? label(pts[0], tx(an.label), "fire") : null;
      const t0 = performance.now(), my = token;
      const step = (now) => {
        if (my !== token) return;
        const f = Math.min(1, (now - t0) / dur), ll = along(pts, cum, total, f);
        mk.setLatLng(ll); if (lab) lab.setLatLng(ll);
        const done = [pts[0]]; for (let i = 1; i < pts.length; i++) if (cum[i] <= f * total) done.push(pts[i]); done.push(ll); glow.setLatLngs(done);
        if (f < 1) rafs.push(requestAnimationFrame(step));
      };
      rafs.push(requestAnimationFrame(step));
      sceneEndAt = Math.max(sceneEndAt, performance.now() + dur);
    },
    beast(an) { H.march({ ...an, unit: "beast", side: "dabba", n: 1 }); },
    drought() { document.body.classList.add("drought"); SFX.play("wind", { loop: true, dur: 9000 }); },
    sunwest() { SFX.play("drone", { dur: 10000 }); later(2500, () => SFX.play("boom")); $("#fx").innerHTML = `<div class="sunwest-overlay"></div><div class="sunwest-sun"></div>`; sceneEndAt = Math.max(sceneEndAt, performance.now() + 10000); },
    fadeall() { SFX.play("boom"); SFX.play("drone", { dur: 7000 }); $("#fx").innerHTML = `<div class="fadeall"></div>`; sceneEndAt = Math.max(sceneEndAt, performance.now() + 7000); },
  };

  function sceneBounds(sc) {
    const pts = [];
    (sc.anim || []).forEach((an) => {
      [].concat(an.path || [], an.at || [], an.places || []).forEach((id) => { const p = pos(id); if (p) pts.push(p); });
      if (an.region && REG[an.region]) REG[an.region].forEach(([la, ln, r]) => { const d = r / 111; pts.push(L.latLng(la - d * 0.7, ln - d * 0.7), L.latLng(la + d * 0.7, ln + d * 0.7)); });
    });
    return pts.length ? L.latLngBounds(pts) : L.latLngBounds([[12, -5], [45, 70]]);
  }
  function frame(b) {
    const cardW = window.innerWidth > 980 ? 470 : 0, bottomPad = window.innerWidth > 980 ? 30 : Math.round(window.innerHeight * 0.45);
    const rtl = state.lang === "ar";
    const opt = { duration: 1.2, maxZoom: 6.5, paddingTopLeft: [rtl ? 40 : cardW + 20, 40], paddingBottomRight: [rtl ? cardW + 20 : 40, bottomPad] };
    if (b.getNorthEast().distanceTo(b.getSouthWest()) < 60000) map.flyTo(b.getCenter(), 6, { duration: 1.2 });
    else map.flyToBounds(b.pad(0.12), opt);
  }

  function titleCard(sc) {
    const fx = $("#fx"), el = document.createElement("div");
    el.className = "titlecard " + sc.act;
    el.innerHTML = `<div class="tc-act">${sc.chapter ? esc(tx(sc.when)) : esc(t(sc.act)) + " · " + esc(tx(sc.when))}</div><div class="tc-title">${esc(tx(sc.title))}</div>`;
    fx.appendChild(el); later(2600, () => el.classList.add("out")); later(3600, () => el.remove());
  }

  // ---------------- sequence / threads ----------------
  const seq = () => (DATA === CHS ? CHS : state.thread ? SC.filter((s) => s.figures.includes(state.thread)) : SC);
  function setMode(m) { DATA = m === "chapter" ? CHS : SC; if (m === "chapter") setThread(null); document.body.classList.toggle("chmode", m === "chapter"); }
  function show(i, { auto } = {}) {
    clearScene();
    state.idx = i;
    const sc = DATA[i]; curSc = sc;
    titleCard(sc);
    state.seen.add(sc.id);
    sceneEndAt = performance.now() + 1500;
    renderCard(sc);
    renderActs();
    frame(sceneBounds(sc));
    const my = token;
    later(1300, () => (sc.anim || []).forEach((an) => later((an.delay || 0) * 1000, () => H[an.t] && H[an.t](an))));
    speak(sc, my);
    history.replaceState(null, "", "#" + (sc.chapter ? "chapter=" + (sc.ch + 1) : (state.thread ? `thread=${state.thread}&` : "") + "scene=" + sc.id));
  }
  function next(d = 1) {
    const list = seq(), cur = list.findIndex((s) => s.i === state.idx);
    const k = cur < 0 ? 0 : cur + d;
    if (k < 0 || k >= list.length) { setPlaying(false); return; }
    show(list[k].i, { auto: true });
  }
  function setPlaying(on) {
    state.playing = on;
    $("#playBtn").textContent = on ? "❚❚" : "▶";
    if (!on) { stopVoice(); }
    else speak(DATA[state.idx], token);
  }

  // ---------------- voice ----------------
  const audio = $("#voice");
  let sentenceEls = [], speechTimer = null;
  function stopVoice() { audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); clearInterval(speechTimer); }
  function highlight(frac) {
    if (!sentenceEls.length) return;
    const tot = sentenceEls.reduce((a, e) => a + e.textContent.length, 0);
    let acc = 0;
    sentenceEls.forEach((e) => { const a = acc / tot; acc += e.textContent.length; const b = acc / tot; e.classList.toggle("on", frac >= a && frac < b); e.classList.toggle("done", frac >= b); });
    $("#audioFill").style.width = Math.round(frac * 100) + "%";
  }
  function sceneDone(my) {
    if (my !== token || !state.playing) return;
    const wait = Math.max(1600, sceneEndAt - performance.now() + 1200);
    later(wait, () => next(1));
  }
  function speak(sc, my) {
    stopVoice();
    highlight(0);
    if (!state.playing) return;
    const text = tx(sc.narr);
    const file = (A.voice[state.lang] || {})[sc.id];
    if (state.voice && file) {
      audio.src = file;
      audio.ontimeupdate = () => audio.duration && highlight(audio.currentTime / audio.duration);
      audio.onended = () => { highlight(1); sceneDone(my); };
      audio.play().catch(() => fallbackTimer(text, my));
    } else if (state.voice && window.speechSynthesis && !file) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = state.lang === "ar" ? "ar-SA" : "en-US";
      u.rate = state.lang === "ar" ? 0.92 : 1;
      const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.startsWith(state.lang));
      if (v) u.voice = v;
      u.onboundary = (e) => highlight(e.charIndex / text.length);
      u.onend = () => { highlight(1); sceneDone(my); };
      u.onerror = () => fallbackTimer(text, my);
      speechSynthesis.speak(u);
    } else fallbackTimer(text, my);
  }
  function fallbackTimer(text, my) {
    const dur = Math.max(7000, text.length * (state.lang === "ar" ? 70 : 55));
    const t0 = performance.now();
    clearInterval(speechTimer);
    speechTimer = setInterval(() => {
      if (my !== token) return clearInterval(speechTimer);
      const f = (performance.now() - t0) / dur; highlight(Math.min(1, f));
      if (f >= 1) { clearInterval(speechTimer); sceneDone(my); }
    }, 200);
  }

  // ---------------- rendering ----------------
  function medal(id, size = 22) {
    const f = FIG.get(id); if (!f) return "";
    const img = A.cast[id];
    return `<span class="medal" style="background:${f.color};width:${size}px;height:${size}px">${img ? `<img src="${img}" alt="">` : esc(initial(f.ar))}</span>`;
  }
  function renderCard(sc) {
    const card = $("#card");
    card.classList.add("swap");
    setTimeout(() => {
      const list = seq(), pos_ = list.findIndex((s) => s.i === sc.i) + 1;
      const sentences = tx(sc.narr).split(/(?<=[.!؟?])\s+/);
      const art = A.art[sc.artId || sc.id];
      const q = sc.quote;
      card.innerHTML = `
        <div class="art">${art ? `<img src="${art}" alt="">` : `<div class="ph">۞</div>`}
          <span class="act ${sc.act}">${sc.chapter ? esc(t("chapterW") + " " + (state.lang === "ar" ? numAr(sc.ch + 1) : sc.ch + 1)) : t(sc.act) + " · " + t(sc.act + "Sub")}</span>
          <span class="num">${t("scene")} ${pos_} ${t("of")} ${list.length}${state.thread ? " · " + esc(tx(FIG.get(state.thread))) : ""}</span></div>
        <div class="body">
          <h1>${esc(tx(sc.title))}</h1>
          <div class="meta">${sc.variant ? `<span class="pill variant">↔ ${t("variantL")}</span>` : ""}<span class="pill when">⏳ ${esc(tx(sc.when))}</span><button class="pill today" id="todayBtn" title="${t("today")}">🗺️ ${t("today")}: ${esc(tx(sc.today))}</button></div>
          <div class="narr">${sentences.map((s) => `<span class="s">${esc(s)}</span>`).join(" ")}</div>
          ${q && q.ar ? `<div class="sec">${t("quote")}</div><div class="quote"><div class="qa">«${esc(q.ar)}»</div>${state.lang === "en" ? `<div class="qe">“${esc(q.en)}”</div>` : ""}
            <div class="qs">${t("narration")} #${esc(q.id)} · <a href="explorer.html#narr=${encodeURIComponent(q.id)}" target="_blank" rel="noopener">${t("read")} ↗</a></div></div>` : ""}
          ${sc.quotes && sc.quotes.length ? `<div class="sec">${t("fromCh")}</div>${sc.quotes.slice(0, 3).map((q) => `<div class="quote small"><div class="qa">«${esc(q.ar)}…»</div><div class="qs">${t("narration")} #${esc(q.id)} · <a href="explorer.html#narr=${encodeURIComponent(q.id)}" target="_blank" rel="noopener">${t("read")} ↗</a></div></div>`).join("")}` : ""}
          ${sc.linked && sc.linked.length ? `<div class="sec">${t("related")}</div><div class="who">${sc.linked.map((id) => { const x = SC.find((y) => y.id === id); return `<button data-scene="${id}">🎬 ${esc(tx(x.title))}</button>`; }).join("")}</div>` : ""}
          ${sc.figures.length ? `<div class="sec">${t("who")}</div><div class="who">${sc.figures.map((id) => `<button data-fig="${id}">${medal(id)}${esc(tx(FIG.get(id)))}</button>`).join("")}</div>` : ""}
        </div>`;
      sentenceEls = [...card.querySelectorAll(".narr .s")];
      card.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => openFigure(b.dataset.fig)));
      card.querySelectorAll("[data-scene]").forEach((b) => (b.onclick = () => { setMode("story"); show(SC.findIndex((x) => x.id === b.dataset.scene)); }));
      $("#todayBtn").onclick = () => { const on = !document.body.classList.contains("today"); document.body.classList.toggle("today", on); on ? todayLayer.addTo(map) : map.removeLayer(todayLayer); };
      card.classList.remove("swap");
    }, 250);
  }
  function renderActs() {
    if (DATA === CHS) {
      const groups = []; CHS.forEach((c) => { const g = groups[groups.length - 1]; if (g && g.ph === c.phase) g.list.push(c); else groups.push({ ph: c.phase, list: [c] }); });
      $("#acts").innerHTML = `<div class="legend"><div>${t("chMode")}</div></div><div class="track chtrack">${groups.map((g) => `<div class="act-seg ch" style="flex:${g.list.length};--pc:${g.ph.color || "#8a6a3d"}"><h3>${esc(tx(g.ph))}</h3><div class="dots">${g.list.map((c) => `<button class="dot num${c.i === state.idx ? " on" : ""}${state.seen.has(c.id) ? " seen" : ""}" data-i="${c.i}" title="${esc(tx(c.title))}">${c.ch + 1}</button>`).join("")}</div></div>`).join("")}</div>`;
      $("#acts").querySelectorAll(".dot").forEach((b) => (b.onclick = () => { closeIntro(); setView("story"); show(+b.dataset.i); }));
      return;
    }
    const inSeq = new Set(seq().map((s) => s.i));
    const acts = ["past", "present", "future"];
    $("#acts").innerHTML = `<div class="legend">${acts.map((a) => `<div>${t(a)} · ${t(a + "Sub")}</div>`).join("")}</div>
      <div class="track">${acts.map((a) => {
        const list = SC.filter((s) => s.act === a);
        return `<div class="act-seg ${a}" style="flex:${Math.max(list.length, 4)}"><h3>${t(a)} <small>${t(a + "Sub")}</small></h3>
          ${a === "present" ? `<span class="here">▼ ${t("here")}</span>` : ""}
          <div class="dots">${list.map((s) => `<button class="dot${s.i === state.idx ? " on" : ""}${inSeq.has(s.i) ? "" : " dim"}${state.seen.has(s.id) ? " seen" : ""}" data-i="${s.i}" title="${esc(tx(s.title))}" style="${A.art[s.id] ? `background-image:url('${A.art[s.id]}')` : `background:${a === "past" ? "#8a6a3d" : a === "present" ? "#2f6f8f" : "#7a2e2e"}`}"></button>`).join("")}</div></div>`;
      }).join("")}</div>`;
    $("#acts").querySelectorAll(".dot").forEach((b) => (b.onclick = () => { if (!inSeq.has(+b.dataset.i)) setThread(null); closeIntro(); setView("story"); show(+b.dataset.i); }));
  }
  function renderThreadChip() {
    const el = $("#threadChip");
    if (!state.thread) { el.hidden = true; return; }
    const f = FIG.get(state.thread);
    el.hidden = false;
    el.innerHTML = `<span class="dot" style="background:${f.color}"></span>${t("thread")}: <b>${esc(tx(f))}</b><button title="${t("allStory")}">✕</button>`;
    el.querySelector("button").onclick = () => { setThread(null); renderActs(); renderCard(DATA[state.idx]); };
  }
  function setThread(id) { state.thread = id; renderThreadChip(); }

  // ---------------- intro ----------------
  function renderIntro() {
    $("#intro").innerHTML = `<div class="in">
      <h1>${t("title")}</h1>
      <p class="lead">${t("introLead")}</p>
      <div class="chain">
        <div class="seg past"><h4>${t("past")}</h4><p>${t("chainPast")}</p></div>
        <div class="seg present"><h4>${t("present")}</h4><p>${t("chainPresent")}</p></div>
        <div class="seg future"><h4>${t("future")}</h4><p>${t("chainFuture")}</p></div>
      </div>
      <div class="go"><button class="primary" id="goStart">${t("start")}</button><button id="goCh">${t("byChapter")}</button><button id="goCast">${t("byFigure")}</button><a href="explorer.html">${t("sources")}</a></div>
      <p class="note">${t("introNote")}</p></div>`;
    $("#goStart").onclick = () => { closeIntro(); show(state.idx); setPlaying(true); };
    $("#goCast").onclick = () => { closeIntro(); setView("cast"); };
    $("#goCh").onclick = () => { closeIntro(); setView("chapters"); };
  }
  function closeIntro() { $("#intro").hidden = true; state.started = true; }

  // ---------------- cast & figure pages ----------------
  function setView(v) {
    state.view = v;
    document.querySelectorAll(".nav [data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === v));
    $("#castView").hidden = v !== "cast";
    $("#chView").hidden = v !== "chapters";
    if (v === "cast") { setPlaying(false); renderCast(); }
    if (v === "chapters") { setPlaying(false); renderChapters(); }
  }
  function renderChapters() {
    const v = $("#chView"), groups = [];
    CHS.forEach((c) => { const g = groups[groups.length - 1]; if (g && g.ph === c.phase) g.list.push(c); else groups.push({ ph: c.phase, list: [c] }); });
    v.innerHTML = `<h2>${t("chTitle")}</h2><p class="hint">${t("chHint")}</p>${groups.map((g) => `<h3 class="phase" style="--pc:${g.ph.color}">${esc(tx(g.ph))}</h3><div class="ch-grid">${g.list.map((c) => {
      const art = A.art[c.artId]; const n = (KB.narrations || []).filter((x) => x.c === c.ch).length;
      return `<button class="chcard" data-i="${c.i}" style="--pc:${g.ph.color}"><div class="cimg" style="${art ? `background-image:url('${art}')` : ""}"><span class="cn">${state.lang === "ar" ? numAr(c.ch + 1) : c.ch + 1}</span>${A.voice[state.lang] && A.voice[state.lang][c.id] ? '<span class="cv">🔊</span>' : ""}</div>
        <div class="ct">${esc(tx(c.title))}</div><div class="cm">${state.lang === "ar" ? numAr(n) : n} ${t("narrN")} ${c.figures.slice(0, 4).map((id) => medal(id, 18)).join("")}</div></button>`; }).join("")}</div>`).join("")}`;
    v.querySelectorAll(".chcard").forEach((b) => (b.onclick = () => { setMode("chapter"); setView("story"); show(+b.dataset.i); setPlaying(true); }));
    v.scrollTop = 0;
  }
  function portrait(f, h) {
    const img = A.cast[f.id];
    return `<div class="por" style="${h ? `height:${h}px;` : ""}${img ? `background-image:url('${img}')` : `background:linear-gradient(135deg, ${f.color}, #2b2118)`}">${img ? "" : `<div class="ini">${esc(f.ar)}</div>`}</div>`;
  }
  function renderCast() {
    const v = $("#castView");
    v.innerHTML = `<h2>${t("castTitle")}</h2><p class="hint">${t("castHint")}</p><div class="cast-grid">${S.figures.map((f) => {
      const st = S.figStats[f.id];
      return `<button class="fig" data-fig="${f.id}">${portrait(f)}<div class="tx"><div class="nm">${esc(tx(f))}</div><div class="rl">${esc(state.lang === "ar" ? f.roleAr : f.roleEn)}</div>
        <div class="ct">${st.count ? `${t("mentioned")} ${st.count} ${t("narrs")} · ` : ""}${st.scenes.length} ${t("scenesW")}</div></div></button>`;
    }).join("")}</div>`;
    v.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => openFigure(b.dataset.fig)));
    v.scrollTop = 0;
  }
  function openFigure(id) {
    setView("cast");
    const f = FIG.get(id), st = S.figStats[id], v = $("#castView");
    // connections: typed relations + co-occurrence counts
    const nb = new Map();
    S.relations.filter((r) => r.a === id || r.b === id).forEach((r) => { const o = r.a === id ? r.b : r.a; nb.set(o, { ...(nb.get(o) || {}), rel: r }); });
    S.cooccur.filter((c) => c.a === id || c.b === id).forEach((c) => { const o = c.a === id ? c.b : c.a; if (c.count >= 2 || nb.has(o)) nb.set(o, { ...(nb.get(o) || {}), co: c }); });
    const others = [...nb.entries()].sort((x, y) => ((y[1].co || {}).count || 0) - ((x[1].co || {}).count || 0));
    const W = 640, Hh = 420, cx = W / 2, cy = Hh / 2, R = 160;
    const nodes = others.map(([oid, info], k) => { const a = (2 * Math.PI * k) / others.length - Math.PI / 2; return { oid, info, x: cx + Math.cos(a) * R * 1.35, y: cy + Math.sin(a) * R }; });
    const maxCo = Math.max(1, ...others.map(([, i]) => (i.co || {}).count || 0));
    const svg = `<svg viewBox="0 0 ${W} ${Hh}" role="img">
      ${nodes.map((n) => { const w = 1.5 + (((n.info.co || {}).count || 0) / maxCo) * 9; const of = FIG.get(n.oid); return `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="${of.color}" stroke-opacity=".55" stroke-width="${w}" ${n.info.rel ? "" : 'stroke-dasharray="4 4"'}/>`; }).join("")}
      <defs>${[id, ...nodes.map((n) => n.oid)].filter((x) => A.cast[x]).map((x) => `<clipPath id="cp-${x}" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>`).join("")}</defs>
      ${nodes.map((n) => { const of = FIG.get(n.oid); const c = (n.info.co || {}).count; const im = A.cast[n.oid]; return `<g class="nd" data-fig="${n.oid}" style="cursor:pointer"><circle cx="${n.x}" cy="${n.y}" r="27" fill="${of.color}"/>
        ${im ? `<image href="${im}" x="${n.x - 24}" y="${n.y - 24}" width="48" height="48" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp-${n.oid})"/>` : `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">${esc(initial(of.ar))}</text>`}
        <text x="${n.x}" y="${n.y + 42}" text-anchor="middle" font-size="13" fill="#2b2118" font-weight="600">${esc(tx(of))}</text>
        ${c ? `<text x="${n.x}" y="${n.y + 57}" text-anchor="middle" class="lbl">${c} ${t("together")}</text>` : ""}</g>`; }).join("")}
      <circle cx="${cx}" cy="${cy}" r="44" fill="${f.color}" stroke="#a87b2d" stroke-width="4"/>
      ${A.cast[id] ? `<image href="${A.cast[id]}" x="${cx - 40}" y="${cy - 40}" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp-${id})"/>
      <text x="${cx}" y="${cy + 66}" text-anchor="middle" fill="#2b2118" font-size="17" font-weight="700">${esc(tx(f))}</text>` : `<text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">${esc(tx(f))}</text>`}</svg>`;
    const chs = Object.entries(st.byChapter).sort((a, b) => b[1] - a[1]);
    const maxC = Math.max(1, ...chs.map((c) => c[1]));
    const scenes = st.scenes.map((sid) => SC.find((s) => s.id === sid));
    v.innerHTML = `<button class="btn ghost" id="castBack">${t("back")}</button>
      <div class="figpage" style="margin-top:14px">
        <div class="side">${portrait(f, 260)}<h2>${esc(tx(f))}</h2><p>${esc(state.lang === "ar" ? f.roleAr : f.roleEn)}</p>
          <p style="color:var(--ink-soft)">${st.count ? `${t("mentioned")} <b>${st.count}</b> ${t("narrs")} · ` : ""}<b>${scenes.length}</b> ${t("scenesW")}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">${scenes.length ? `<button class="btn" id="watchBtn">${t("watch")}</button>` : ""}${f.tag ? `<a class="btn ghost" style="text-decoration:none" href="explorer.html#tag=${f.tag}" target="_blank" rel="noopener">${t("readAll")} ↗</a>` : ""}</div>
          ${scenes.length ? `<div class="sec" style="margin-top:18px">${t("hisScenes")}</div>${scenes.map((s) => `<div class="relrow"><span class="medal" style="background:${s.act === "past" ? "#8a6a3d" : s.act === "present" ? "#2f6f8f" : "#7a2e2e"}">${s.i + 1}</span><div><b data-scene="${s.i}">${esc(tx(s.title))}</b><br><small>${esc(tx(s.when))}</small></div></div>`).join("")}` : ""}
        </div>
        <div>
          ${others.length ? `<h3>${t("web")}</h3><div class="web">${svg}</div><p class="hint" style="font-size:13px">${t("webHint")}</p>` : ""}
          ${others.filter(([, i]) => i.rel).length ? `<h3>${t("rels")}</h3>${others.filter(([, i]) => i.rel).map(([oid, i]) => `<div class="relrow">${medal(oid, 30)}<div><b data-fig="${oid}">${esc(tx(FIG.get(oid)))}</b> — ${esc(tx(i.rel))}
            ${i.rel.n && i.rel.n.length ? `<br><small>${i.rel.n.map((n) => `<a href="explorer.html#narr=${n}" target="_blank" rel="noopener">#${n}</a>`).join(" · ")}</small>` : ""}${i.co ? `<small> · ${i.co.count} ${t("together")}</small>` : ""}</div></div>`).join("")}` : ""}
          ${chs.length ? `<div class="chapters"><h3>${t("chapters")}</h3>${chs.map(([c, n]) => `<div class="chrow"><a href="explorer.html#tag=${f.tag}&chapter=${c}" target="_blank" rel="noopener">${+c + 1}. ${esc(state.lang === "ar" ? CH[c].ar : CH[c].en)} <small style="color:var(--ink-soft)">(${n})</small></a><div class="bar" style="width:${Math.round((n / maxC) * 100)}%"></div></div>`).join("")}</div>` : ""}
        </div></div>`;
    $("#castBack").onclick = renderCast;
    const w = $("#watchBtn"); if (w) w.onclick = () => { setThread(id); setView("story"); show(scenes[0].i); setPlaying(true); };
    v.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => openFigure(b.dataset.fig)));
    v.querySelectorAll("[data-scene]").forEach((b) => (b.onclick = () => { setThread(id); setView("story"); show(+b.dataset.scene); }));
    v.scrollTop = 0;
  }

  // ---------------- language ----------------
  function applyLang() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.body.className = document.body.className.replace(/lang-\w+/, "lang-" + state.lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.title = state.lang === "ar" ? "أطلس كتاب الفتن — حكاية مصوّرة" : "Atlas of Kitab al-Fitan — an illustrated story";
    $("#langBtn").textContent = t("lang");
    zoomCtl.setPosition(state.lang === "ar" ? "topleft" : "topright");
    renderIntro(); renderThreadChip();
    if (state.view === "cast") renderCast();
    if (state.view === "chapters") renderChapters();
    if (state.started) show(state.idx); else renderActs();
  }

  // ---------------- wiring ----------------
  $("#playBtn").onclick = () => { closeIntro(); setView("story"); if (!state.started) show(state.idx); setPlaying(!state.playing); };
  $("#nextBtn").onclick = () => { closeIntro(); setView("story"); next(1); };
  $("#prevBtn").onclick = () => { closeIntro(); setView("story"); next(-1); };
  $("#langBtn").onclick = () => { state.lang = state.lang === "ar" ? "en" : "ar"; stopVoice(); applyLang(); };
  const sfxBtn = $("#sfxBtn");
  const paintSfx = () => { sfxBtn.classList.toggle("off", !SFX.on); sfxBtn.title = SFX.on ? "Sound effects on" : "Sound effects off"; };
  sfxBtn.onclick = () => { SFX.toggle(); paintSfx(); }; paintSfx();
  $("#voiceBtn").onclick = () => { state.voice = !state.voice; $("#voiceBtn").classList.toggle("off", !state.voice); $("#voiceBtn").textContent = state.voice ? "🔊" : "🔇"; if (state.playing) speak(DATA[state.idx], token); };
  document.querySelectorAll(".nav [data-view]").forEach((b) => (b.onclick = () => { closeIntro(); if (b.dataset.view === "story" && DATA === CHS) { setMode("story"); state.idx = 0; } setView(b.dataset.view); if (b.dataset.view === "story" && (!document.querySelector("#card .body") || curSc && curSc.chapter)) show(state.idx); }));
  document.addEventListener("keydown", (e) => {
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === " ") { e.preventDefault(); $("#playBtn").click(); }
    else if (e.key === (state.lang === "ar" ? "ArrowLeft" : "ArrowRight")) $("#nextBtn").click();
    else if (e.key === (state.lang === "ar" ? "ArrowRight" : "ArrowLeft")) $("#prevBtn").click();
  });
  if (window.speechSynthesis) speechSynthesis.getVoices();

  // start
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("lang") === "en") state.lang = "en";
  applyLang();
  if (h.get("thread") && FIG.has(h.get("thread"))) setThread(h.get("thread"));
  const si = SC.findIndex((s) => s.id === h.get("scene"));
  const chn = +h.get("chapter");
  if (h.get("figure") && FIG.has(h.get("figure"))) { closeIntro(); openFigure(h.get("figure")); }
  else if (chn >= 1 && chn <= CHS.length) { closeIntro(); setMode("chapter"); show(chn - 1); }
  else if (h.get("view") === "chapters") { closeIntro(); setView("chapters"); }
  else if (si >= 0) { closeIntro(); show(si); }
  else { renderActs(); frame(L.latLngBounds([[15, -5], [45, 70]])); }
})();
