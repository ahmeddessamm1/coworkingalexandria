# SEO checklist — coworkingalexandria.com & alexandriaoffices.com

Status as of 6 Dec 2026. The same checklist applies to both sites.

## ✅ Done (in the code, both sites)
- [x] `robots.txt` — all crawlers allowed (incl. AI/answer engines), both sitemaps listed, llms.txt referenced
- [x] XML sitemap (`/sitemap-index.xml`) with en/ar `hreflang` alternates and accurate `<lastmod>` for guides
- [x] Image sitemap (`/sitemap-images.xml`)
- [x] `llms.txt` (site map for AI assistants) and `llms-full.txt` (full text of all guides + sources)
- [x] RSS feeds: `/en/rss.xml`, `/ar/rss.xml`
- [x] Canonical URLs; `hreflang` en / ar / x-default on every page
- [x] Structured data: Organization, WebSite, Article (dateModified, citations, image), BreadcrumbList, ItemList, DefinedTermSet (glossary), LocalBusiness info on place pages
- [x] Open Graph + Twitter `summary_large_image` cards; branded default share image; per-page photo cards
- [x] Favicons (SVG + PNG), apple-touch-icon, web manifest
- [x] Custom 404 page (noindex)
- [x] Security and caching headers (`public/_headers`, read by Cloudflare Pages)
- [x] Optimized responsive photos (AVIF/WebP, lazy-loaded), bilingual alt text, visible license credits
- [x] Static HTML, minimal JavaScript, mobile-first and accessible (lang/dir, skip link, focus states)
- [x] Internal linking: hub pages (neighborhoods/districts), related guides, breadcrumbs, glossary
- [x] Placeholders for Google / Bing verification tags and social profiles (`src/site.config.ts`)

## 🔴 Needs you (in order of impact)
1. [x] **Go live** — live on Cloudflare (Workers, auto-deploy on every push to `main`), HTTPS forced, both domains + `www` attached. Verified 6 Dec: Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and CCBot all get 200s, no challenges.
   - [ ] Optional: Cloudflare **Rules → Redirect Rules → "Redirect from WWW to root"** template, so `www` 301-redirects (canonical tags already point to the bare domain).
2. [ ] **Google Search Console** — add each domain (DNS TXT verification in Cloudflare), submit `sitemap-index.xml` and `sitemap-images.xml`. Check "Pages" and "Core Web Vitals" after 2–4 weeks.
3. [ ] **Bing Webmaster Tools** — import from Search Console and submit the sitemaps (Bing's index also feeds Copilot and several AI search tools).
4. [ ] **Crawler Hints** — Caching → Configuration → Crawler Hints → On (can't be set via API token).
5. [x] **Cloudflare bot settings** — Block AI bots OFF, crawler protection OFF, Bot Fight Mode OFF, robots.txt not managed by Cloudflare (verified via API).
6. [ ] **Google Analytics 4** — create a property per site and send me the measurement IDs; link GA4 to Search Console.
7. [ ] **Email on each domain** (Cloudflare Email Routing is free) so `hello@…` addresses work — a trust signal for readers and Google.
8. [ ] **Social profiles** (Instagram/Facebook for coworking; LinkedIn/Facebook for offices) — send me the URLs to add to the Organization schema.
9. [ ] **Form key** (Web3Forms, free) so the suggestion and contact forms work.
10. [ ] **Decide on an author/editor name** shown on guides (E-E-A-T). A real person with a short bio is stronger than an anonymous brand.
11. [ ] **Google Business Profile** — skip: online-only guides aren't eligible without a real physical location. Don't create one with a fake address.

## 🟡 I can do next (on-site)
- [x] Photos on 10 of 12 neighborhood pages (Gleem and Roushdy still need a suitable licensed photo)
- [ ] Keyword research in Arabic and English, mapped to pages; tune titles/descriptions to real search terms
- [ ] FAQ sections on top guides (answers long-tail and AI questions directly)
- [ ] Place pages: confirmed opening hours, map coordinates and an interactive map (OpenStreetMap)
- [ ] "Best for X in <area>" pages once ≥3 verified places exist per area
- [ ] Next content batches from `CONTENT-PLAN.md` (~20 pages per batch)
- [ ] A few contextual links between the two sites where genuinely helpful (e.g. virtual offices → alexandriaoffices.com)
- [ ] Post-launch: Lighthouse/PageSpeed audit, fix anything under 90; check rich results in Google's Rich Results Test
- [ ] Quarterly fact re-check of every guide; update `updated:` dates

## 🟢 Off-site (the biggest long-term ranking factor)
- [ ] "Listed on" badges for approved coworking spaces to put on their websites (links back)
- [ ] Outreach to local media and blogs (Egyptian Streets, Enterprise, Scoop Empire, student unions) with original data
- [ ] Original data: Alexandria workspace price index, freelancer survey → press-worthy, linkable
- [ ] Share every new guide on social media and in relevant groups; WhatsApp channel
- [ ] Helpful answers on Reddit/Quora (r/Egypt, r/digitalnomad) linking guides where they genuinely answer the question
