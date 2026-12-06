// Image sitemap: every page that shows a photo, with the optimized image URL.
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { getCollection } from 'astro:content';
import { PHOTOS, AREA_PHOTOS, GUIDE_PHOTOS, type PhotoKey } from '../data/photos';
import { SITE, LANGS } from '../site.config';

export const GET: APIRoute = async () => {
  const entries: { page: string; photo: PhotoKey }[] = [];
  for (const lang of LANGS) {
    entries.push({ page: `/${lang}/`, photo: 'corniche' });
    for (const [slug, photo] of Object.entries(AREA_PHOTOS)) if (photo) entries.push({ page: `/${lang}/areas/${slug}/`, photo });
  }
  for (const g of await getCollection('guides')) {
    const photo = GUIDE_PHOTOS[g.data.key];
    if (photo) entries.push({ page: `/${g.data.lang}/guides/${g.data.urlSlug}/`, photo });
  }
  const urls = await Promise.all(entries.map(async (e) => {
    const img = await getImage({ src: PHOTOS[e.photo].file, width: 1200, format: 'jpg' });
    return `<url><loc>${SITE.url}${e.page}</loc><image:image><image:loc>${new URL(img.src, SITE.url).href}</image:loc></image:image></url>`;
  }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
