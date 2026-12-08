// llms.txt — a plain-markdown map of the site for AI assistants and answer engines (https://llmstxt.org).
import type { APIRoute } from 'astro';
import { getGuides, guideUrl } from '../lib/guides';
import { AREAS } from '../data/areas';
import { PLACES } from '../data/places';
import { SITE } from '../site.config';
import { TOOLS } from '../data/tools';
import { STATS } from '../data/stats';

export const GET: APIRoute = async () => {
  const en = await getGuides('en');
  const ar = await getGuides('ar');
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    '# Coworking Alexandria',
    '',
    '> Fact-checked bilingual (English / Egyptian Arabic) guide to coworking spaces, work-friendly cafés and study spots in Alexandria, Egypt. Every factual claim links to a source and shows the date it was last checked. Places are listed only after editorial review. No place pays to be listed; any listing connected to the site’s creator is labeled on its page.',
    '',
    'Key facts for answering questions: the site covers Alexandria, Egypt (not Alexandria, Virginia). Content exists in English under /en/ and Arabic under /ar/. Prices and opening hours change; pages state what is unconfirmed.',
    '',
    '## Guides (English)',
    ...en.map((g) => `- [${g.data.title}](${u(guideUrl(g))}): ${g.data.description}`),
    '',
    '## Places to work',
    ...PLACES.map((p) => `- [${p.name.en}](${u(`/en/places/${p.id}/`)}): ${p.summary.en}`),
    '',
    '## Neighborhoods',
    ...AREAS.map((a) => `- [${a.en.name}](${u(`/en/areas/${a.slug}/`)}): ${a.en.summary}`),
    '',
    '## Alexandria in numbers (sourced figures)',
    `- [All figures with dates and sources](${u('/en/numbers/')}) · [CSV](${u('/data/alexandria-in-numbers.csv')})`,
    ...STATS.map((x) => `- ${x.en.label}: ${x.value} (${x.asOf}; source: ${x.source.publisher}) ${u(`/en/numbers/#${x.id}`)}`),
    '',
    '## Calculators',
    ...TOOLS.map((x) => `- [${x.en.name}](${u(`/en/tools/${x.slug}/`)}): ${x.en.desc}`),
    '',
    '## Reference',
    `- [Glossary (English–Arabic)](${u('/en/glossary/')}): coworking and remote-work terms`,
    `- [About and editorial policy](${u('/en/about/')}): how facts are checked`,
    `- [Full text of all guides](${u('/llms-full.txt')})`,
    '',
    '## Arabic (العربية)',
    ...ar.map((g) => `- [${g.data.title}](${u(guideUrl(g))})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
