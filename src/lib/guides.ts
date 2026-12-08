import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../site.config';

export type Guide = CollectionEntry<'guides'>;

export async function getGuides(lang: Lang): Promise<Guide[]> {
  const all = await getCollection('guides', (g) => g.data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const guideUrl = (g: Guide) => `/${g.data.lang}/guides/${g.data.urlSlug}/`;

export async function alternatesFor(g: Guide): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection('guides', (x) => x.data.key === g.data.key);
  return Object.fromEntries(all.map((x) => [x.data.lang, guideUrl(x)]));
}

export function readingMinutes(body: string | undefined, lang: Lang) {
  const words = (body ?? '').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / (lang === 'ar' ? 180 : 220)));
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
}

/** "5 min read" / Arabic with correct number agreement (دقيقة، دقيقتين، 3–10 دقايق، 11+ دقيقة). */
export function readingLabel(body: string | undefined, lang: Lang) {
  const n = readingMinutes(body, lang);
  if (lang === 'en') return `${n} min read`;
  return n === 1 ? 'دقيقة قراية' : n === 2 ? 'دقيقتين قراية' : n <= 10 ? `${n} دقايق قراية` : `${n} دقيقة قراية`;
}
