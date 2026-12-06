import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://coworkingalexandria.com';

// Accurate <lastmod> for guides: read `updated` + `urlSlug` from each guide's frontmatter.
const lastmod = new Map();
for (const lang of ['en', 'ar']) {
  for (const f of readdirSync(`./src/content/guides/${lang}`)) {
    const fm = readFileSync(`./src/content/guides/${lang}/${f}`, 'utf8').split('---')[1] ?? '';
    const slug = fm.match(/^urlSlug:\s*(.+)$/m)?.[1]?.trim();
    const updated = fm.match(/^updated:\s*(.+)$/m)?.[1]?.trim();
    if (slug && updated) lastmod.set(`${SITE}/${lang}/guides/${slug}/`, new Date(updated).toISOString());
  }
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } },
      filter: (page) => !page.endsWith('/404/'),
      serialize: (item) => (lastmod.has(item.url) ? { ...item, lastmod: lastmod.get(item.url) } : item),
    }),
  ],
});
