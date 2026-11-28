// Scans site/assets and writes site/data/assets.js so the story only requests files that exist.
//   node kb/assets.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "site");
const scan = (dir) => {
  const out = {}, abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return out;
  for (const f of fs.readdirSync(abs)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp|mp3|wav|ogg|m4a)$/i);
    if (m) out[m[1]] = `${dir}/${f}`.split(path.sep).join("/");
  }
  return out;
};
const A = { art: scan("assets/art"), sprites: scan("assets/sprites"), cast: scan("assets/cast"), sfx: scan("assets/sfx"), voice: { ar: scan("assets/voice/ar"), en: scan("assets/voice/en") } };
fs.writeFileSync(path.join(root, "data", "assets.js"), "window.ASSETS = " + JSON.stringify(A, null, 1) + ";\n");
console.log(Object.entries(A).map(([k, v]) => k + ":" + (k === "voice" ? `ar ${Object.keys(v.ar).length}, en ${Object.keys(v.en).length}` : Object.keys(v).length)).join("  "));
