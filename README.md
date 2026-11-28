# Atlas of Kitab al-Fitan

A narrated, animated history book of *Kitab al-Fitan* by Nu'aym ibn Hammad al-Marwazi (d. 228 AH / 843 CE), built from `alftn-naim-bn-hmad.pdf`. Arabic first, with an English toggle.

- **The story** (`index.html`): 37 scenes in three acts (past, present at 1448 AH, and what the book says is to come). Each scene has a painted illustration, an animated map (armies on horseback, battles, buildings, trees), a voiceover with the current sentence highlighted, a verbatim quote with its narration number, and where the place is today.
- **Story by chapter**: each of the book's 64 chapters has its own narrated story (Arabic and English), its places on the map, quotes from its reports, and links to its scenes in the whole story.
- **Battles and sound**: armies charge, fight and break on the map; original sound effects (hooves, steel, earthquake, fire, wind) play under the narration and can be muted with 🥁.
- **The figures**: every figure (the Mahdi, the Sufyani, Jesus, the Dajjal…) has a page with a web of connections counted from the narrations, typed relations with narration numbers, the chapters that mention them, and a "watch their story" button that plays only their scenes.
- **The sources** (`explorer.html`): the full map and search over all 2,002 narrations.

The Prophet ﷺ, Jesus and the Mahdi are never shown with a face; they appear as light or from behind.

## Run it

```powershell
node serve.js
```

Then open http://localhost:8080. You can also open `site/index.html` directly in a browser. The map tiles and Leaflet load from the internet.

Live site: https://medbic.github.io/kitab-al-fitan/

The site is published from the `gh-pages` branch, which holds the contents of `site/`. To publish an update after rebuilding:

```powershell
git add -A; git commit -m "Update atlas"; git push origin main
```

```powershell
git push origin $(git subtree split --prefix site main):refs/heads/gh-pages --force
```

The `site/` folder also works on any other static host (Netlify, Cloudflare Pages). It needs no build step.

## What's inside

| Path | What it is |
|---|---|
| `kb/source/book.txt` | Text extracted from the PDF (`pdftotext -enc UTF-8`) |
| `kb/chapters.js` | The book's 64 chapter headings with English titles, grouped into 11 phases |
| `kb/places.js` | Gazetteer of about 100 historical places with Arabic spelling variants and modern coordinates |
| `kb/tags.js` | Figures, peoples and signs detected by keyword (the Sufyani, the Mahdi, the Dajjal, the Romans, black banners…) |
| `kb/events.js` | The curated storyline: 52 events with phase, time type, places, movement routes and the narrations that support them |
| `kb/figures.js` | 17 figures and the typed relations between them, each with narration numbers |
| `kb/story.js` | The 37 story scenes: voiceover script (Arabic and English), quote, art prompt and map animation |
| `kb/chapter-stories.js` | The 64 chapter stories (Arabic, English, supporting narration ids, figures, places), written from each chapter's narrations |
| `kb/voice-ar.js` | Fully diacritized Arabic voiceover script for the 39 scenes |
| `kb/build.js` | Parses all 2,002 narrations, resolves scene quotes, counts figure co-occurrences, and writes `site/data/kb.js`, `kb.json` and `story.js` |
| `kb/optimize-assets.sh` | Resizes the original illustrations in `assets-src/` (not committed) into `site/assets/` and runs `kb/assets.js` |
| `site/` | The website: `index.html` + `story.js` (story player), `explorer.html` + `app.js` (sources), `assets/` (art, sprites, portraits, voice) |

After editing anything in `kb/`, rebuild:

```powershell
node kb/build.js
```

`kb.json` is the whole knowledge base as plain JSON, so you can reuse it in another app.

## Time model

- **Historical**: events the book refers to that actually happened, with real dates (e.g. Uthman, 35 AH / 656 CE).
- **Dated in the book**: prophecies for which a narration states an explicit Hijri year (e.g. the 210–300 AH countdown). All of these dates have passed.
- **Sequence only**: no date, just the book's order and any stated length (e.g. "40 days").

## Caveats

The illustrations, voiceover (Grady voice; Arabic via ElevenLabs v4) and sound effects are AI-generated. The book often has conflicting reports; the whole story follows one consistent line and says where the book differs. Places, tags, years and the "source of the report" class are detected automatically and are approximate. Ancient sites and regions have approximate coordinates, and routes are illustrative. Hadith scholars consider much of this book weak, so verify a report's grading before relying on it.
