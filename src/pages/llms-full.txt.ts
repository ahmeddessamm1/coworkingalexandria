// llms-full.txt — full text of every guide in one file, with sources, for AI assistants.
import type { APIRoute } from 'astro';
import { getGuides, guideUrl } from '../lib/guides';
import { SITE } from '../site.config';

export const GET: APIRoute = async () => {
  const parts: string[] = ['# Coworking Alexandria — full guide text', '', `Source: ${SITE.url}. Facts were checked on the dates shown; confirm time-sensitive details.`, ''];
  for (const lang of ['en', 'ar'] as const) {
    for (const g of await getGuides(lang)) {
      parts.push(`---`, '', `# ${g.data.title}`, '', `URL: ${SITE.url}${guideUrl(g)}`, `Language: ${lang}`, `Last checked: ${g.data.updated.toISOString().slice(0, 10)}`, '', g.body ?? '', '');
      if (g.data.sources.length) parts.push('Sources:', ...g.data.sources.map((s) => `- ${s.title}${s.publisher ? ` (${s.publisher})` : ''}: ${s.url}`), '');
    }
  }
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
