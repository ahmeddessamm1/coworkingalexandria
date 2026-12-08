# coworkingalexandria.com

Independent bilingual (English / Egyptian Arabic) guide to coworking spaces, work-friendly cafés and study spots in Alexandria, Egypt.

- **Stack:** [Astro](https://astro.build) static site → Cloudflare Pages
- **Content:** `src/content/guides/{en,ar}/*.md` — each guide has an EN and AR version sharing the same `key`
- **Places:** `src/data/places.json` — only entries with `"approved": true` are ever published
- **Settings:** `src/site.config.ts` (Google Analytics ID, form key, contact email)

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |

## Deploy (Cloudflare Pages)

Build command `npm run build`, output directory `dist`, Node 22.

## Editorial rules

Every factual claim must link to a source in the guide's `sources` frontmatter. Prefer official sources, then established news outlets and law firms. When sources disagree, say so and give the range.

Places are only published after the site owner approves them (`"approved": true` in `src/data/places.json`).

## Brand assets

`node scripts/make-brand-assets.mjs` regenerates `favicon.svg`, the PNG icons, `og-default.png` and the manifest.
The share image text uses Readex Pro, so install it as a system font first (convert the Fontsource woff2 files to TTF
with fontTools and copy them to `~/.fonts`). Brand colours: sea `#0b5a8e`, deep sea `#073f63`, tram yellow `#ffc83a`, ink `#0c1b29`.
