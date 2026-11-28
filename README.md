# Atlas of Kitab al-Fitan

An interactive map and knowledge base for *Kitab al-Fitan* by Nu'aym ibn Hammad al-Marwazi (d. 228 AH / 843 CE), built from `alftn-naim-bn-hmad.pdf`.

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
| `kb/build.js` | Parses all 2,002 narrations and writes `site/data/kb.js` and `site/data/kb.json` |
| `site/` | The website (Leaflet map, storyline player, Hijri timeline, place and narration browser) |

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

Places, tags, years and the "source of the report" class are detected automatically and are approximate. Ancient sites and regions have approximate coordinates, and routes are illustrative. Hadith scholars consider much of this book weak, so verify a report's grading before relying on it.
