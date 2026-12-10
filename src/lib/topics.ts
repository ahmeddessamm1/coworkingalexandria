// Guides grouped into reader topics (home page and guides index). Keys not listed fall into "More guides".
import type { Guide } from './guides';
import type { Lang } from '../site.config';

export const TOPICS: { id: string; en: string; ar: string; keys: string[] }[] = [
  { id: 'choose', en: 'Choosing where to work', ar: 'تختار تشتغل فين', keys: ['choose', 'compare', 'cafe', 'meeting-rooms', 'neighborhoods'] },
  { id: 'remote', en: 'Remote work and daily life', ar: 'الشغل ريموت والحياة اليومية', keys: ['nomad', 'power', 'home-internet', 'time-zones', 'transport', 'raml-tram', 'weather', 'ramadan', 'gulf-clients', 'remote-rights', 'north-coast', 'sea-view', 'vs-cairo'] },
  { id: 'money', en: 'Freelancing and money', ar: 'الفريلانس والفلوس', keys: ['start-freelancing', 'startup-funding', 'tech-training', 'ai-freelancers', 'tax', 'creators-tax', 'rates-inflation', 'payments', 'receive-1000', 'banking', 'social-insurance', 'health-insurance'] },
  { id: 'study', en: 'Studying', ar: 'المذاكرة', keys: ['study', 'baccalaureate', 'alexu', 'aast'] },
];

export function byTopic(guides: Guide[], lang: Lang) {
  const used = new Set<string>();
  const groups = TOPICS.map((t) => {
    const items = guides.filter((g) => t.keys.includes(g.data.key));
    items.forEach((g) => used.add(g.data.key));
    return { id: t.id, title: t[lang], items };
  });
  const rest = guides.filter((g) => !used.has(g.data.key));
  if (rest.length) groups.push({ id: 'more', title: lang === 'ar' ? 'أدلة تانية' : 'More guides', items: rest });
  return groups.filter((g) => g.items.length > 0);
}
