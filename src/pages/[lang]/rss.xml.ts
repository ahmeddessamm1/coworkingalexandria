import type { APIRoute } from 'astro';
import { getGuides, guideUrl } from '../../lib/guides';
import { LANGS, SITE, type Lang } from '../../site.config';
import { t } from '../../i18n/ui';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const s = t(lang);
  const guides = (await getGuides(lang)).sort((a, b) => +b.data.updated - +a.data.updated);
  const items = guides.map((g) => `<item><title>${esc(g.data.title)}</title><link>${SITE.url}${guideUrl(g)}</link><guid>${SITE.url}${guideUrl(g)}</guid><description>${esc(g.data.description)}</description><pubDate>${g.data.updated.toUTCString()}</pubDate></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(s.siteName)}</title><link>${SITE.url}/${lang}/</link><description>${esc(s.tagline)}</description><language>${lang}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
